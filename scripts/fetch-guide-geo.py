"""Fetch OpenStreetMap geometry + named points for the v9 landmark guide maps.

Run: uv run --no-project python scripts/fetch-guide-geo.py [slug ...]
Reads data/guides.json (slug -> {bbox: [s, w, n, e]}) and writes
data/geo/guides/<slug>.json for every guide that has none yet (or the slugs
given). Same base layers as scripts/fetch-venue-geo.py, plus named points
(viewpoints, gates, parking, trailheads, beaches, toilets, peaks) so the
renderer can number the stops the page names. Which points appear on a map
is decided in data/guides.json, not here.
Data © OpenStreetMap contributors, ODbL; credited on every rendered map.
"""
import json, os, sys, time, urllib.parse, urllib.request

OUT = "data/geo/guides"
UA = {"User-Agent": "central-coast-maps/1.0"}
API = "https://overpass-api.de/api/interpreter"

def base_kind(t):
    if "highway" in t:
        h = t["highway"]
        if h in ("motorway", "trunk", "primary", "motorway_link", "trunk_link", "primary_link"): return "road1"
        if h in ("secondary", "tertiary", "secondary_link", "tertiary_link"): return "road2"
        if h in ("residential", "unclassified", "living_street", "service", "pedestrian", "road"): return "road3"
        if h in ("footway", "path", "cycleway", "steps", "track", "bridleway"): return "path"
        return None
    if t.get("natural") == "coastline": return "coast"
    if t.get("natural") == "water" or "water" in t: return "water"
    if t.get("waterway") in ("river", "stream"): return "stream"
    if t.get("natural") in ("beach", "sand"): return "beach"
    if t.get("leisure") in ("park", "golf_course", "nature_reserve", "garden") or t.get("boundary") == "protected_area" or t.get("landuse") in ("forest", "meadow", "grass") or t.get("natural") in ("wood", "scrub"): return "green"
    if t.get("amenity") == "parking": return "parkingArea"
    if "building" in t: return "building"
    return None

def point_kind(t):
    if t.get("tourism") == "viewpoint": return "viewpoint"
    if t.get("barrier") in ("gate", "toll_booth", "entrance") or t.get("highway") == "toll_gantry": return "gate"
    if t.get("amenity") == "parking": return "parking"
    if t.get("highway") == "trailhead": return "trailhead"
    if t.get("amenity") == "toilets": return "toilets"
    if t.get("natural") in ("beach", "peak", "cape", "bay", "rock", "tree", "arch", "cliff"): return t["natural"]
    if t.get("tourism") in ("attraction", "information", "museum", "picnic_site"): return t["tourism"]
    if t.get("historic"): return "historic"
    if t.get("leisure") in ("golf_course", "nature_reserve", "park", "slipway"): return t["leisure"]
    return None

def simplify(pts, tol=0.00002):
    """Douglas-Peucker in degrees (~2 m): invisible at map scale, halves the file."""
    if len(pts) < 3: return pts
    (y1, x1), (y2, x2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1; L = (dx * dx + dy * dy) ** 0.5 or 1e-12
    i, dmax = 0, 0.0
    for j in range(1, len(pts) - 1):
        d = abs(dy * pts[j][1] - dx * pts[j][0] + x2 * y1 - y2 * x1) / L
        if d > dmax: i, dmax = j, d
    if dmax <= tol: return [pts[0], pts[-1]]
    return simplify(pts[: i + 1], tol)[:-1] + simplify(pts[i:], tol)

def rings(parts):
    """Join a multipolygon's outer member ways into closed rings."""
    parts = [list(p) for p in parts if len(p) > 1]
    out = []
    while parts:
        ring = parts.pop(0)
        grown = True
        while grown and ring[0] != ring[-1]:
            grown = False
            for i, q in enumerate(parts):
                if q[0] == ring[-1]: ring += q[1:]
                elif q[-1] == ring[-1]: ring += q[::-1][1:]
                elif q[-1] == ring[0]: ring = q[:-1] + ring
                elif q[0] == ring[0]: ring = q[::-1][:-1] + ring
                else: continue
                parts.pop(i); grown = True; break
        out.append(ring)
    return out

def fetch(slug, bb):
    s, w, n, e = bb
    b = f"{s:.5f},{w:.5f},{n:.5f},{e:.5f}"
    # Buildings only for small areas (under ~3 km tall); they are most of the bytes.
    bld = f'way["building"]({b});' if (n - s) < 0.027 else ""
    q = f"""[out:json][timeout:120];(
      way["highway"]({b}); way["natural"~"coastline|water|beach|sand|wood|scrub"]({b}); relation["natural"~"water|beach"]({b});
      way["waterway"~"river|stream"]({b}); way["leisure"~"park|golf_course|nature_reserve|garden"]({b});
      relation["leisure"~"nature_reserve|park"]({b}); relation["boundary"="protected_area"]({b});
      way["landuse"~"forest|meadow|grass"]({b}); way["amenity"="parking"]({b}); {bld}
      nwr["name"]["tourism"]({b}); nwr["name"]["natural"]({b}); nwr["name"]["historic"]({b});
      nwr["name"]["leisure"~"golf_course|nature_reserve|park|slipway"]({b});
      node["barrier"~"gate|toll_booth|entrance"]({b}); node["highway"="trailhead"]({b});
      node["amenity"~"toilets|parking"]({b}); way["amenity"="parking"]["name"]({b});
    );out geom;"""
    for attempt in range(4):
        try:
            req = urllib.request.Request(API, data=urllib.parse.urlencode({"data": q}).encode(), headers=UA)
            raw = json.load(urllib.request.urlopen(req, timeout=180)); break
        except Exception as ex:
            print(f"↷ {slug}: {ex} (retry {attempt + 1})", flush=True); time.sleep(15 * (attempt + 1))
    else:
        print(f"✗ {slug}: Overpass failed", flush=True); return
    feats, points = [], []
    for el in raw["elements"]:
        t = el.get("tags", {})
        pk = point_kind(t)
        if pk and t.get("name") or (pk in ("gate", "toilets", "parking", "trailhead") and el["type"] == "node"):
            if el["type"] == "node": lat, lon = el["lat"], el["lon"]
            elif "center" in el: lat, lon = el["center"]["lat"], el["center"]["lon"]
            else:
                g = el.get("geometry") or [p for m in el.get("members", []) for p in m.get("geometry", [])]
                if not g: continue
                lat = sum(p["lat"] for p in g) / len(g); lon = sum(p["lon"] for p in g) / len(g)
            points.append({"k": pk, "n": t.get("name", ""), "osm": f"{el['type']}/{el['id']}", "ll": [round(lat, 5), round(lon, 5)]})
        k = base_kind(t)
        if not k or el["type"] == "node": continue
        if "geometry" in el:
            geoms = [[[round(p["lat"], 5), round(p["lon"], 5)] for p in el["geometry"]]]
        else:
            geoms = rings([[[round(p["lat"], 5), round(p["lon"], 5)] for p in m["geometry"]] for m in el.get("members", []) if "geometry" in m and m.get("role") in ("outer", "")])
        for g in geoms:
            pts = simplify(g)
            if len(pts) < 2: continue
            f = {"k": k, "g": pts}
            if t.get("name") and (k.startswith("road") or k in ("green", "beach", "water")): f["n"] = t["name"]
            feats.append(f)
    json.dump({"key": slug, "bbox": bb, "credit": "© OpenStreetMap contributors, ODbL",
               "fetched": time.strftime("%Y-%m-%d"), "points": points, "features": feats},
              open(f"{OUT}/{slug}.json", "w"), separators=(",", ":"))
    print(f"✓ {slug}: {len(feats)} features, {len(points)} named points, {os.path.getsize(f'{OUT}/{slug}.json')//1024} KB", flush=True)

os.makedirs(OUT, exist_ok=True)
guides = json.load(open("data/guides.json"))["guides"]
want = sys.argv[1:] or [g for g in guides if not os.path.exists(f"{OUT}/{g}.json")]
for slug in want:
    fetch(slug, guides[slug]["bbox"]); time.sleep(5)
