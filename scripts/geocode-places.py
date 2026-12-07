"""Fill lat/lng in a places JSON ({"items": [...]}) from OpenStreetMap (1 req/s).

Run: uv run --no-project python scripts/geocode-places.py data/things-to-do/monterey.json
Only items with no lat. Tries, in order: item["geocode_query"], the address,
"<name>, <town>", then an Overpass search for an OSM object with that name near
the town. Everything bounded to the Monterey Bay / Big Sur box. Records which
query matched in item["geo_source"] so a pin can be checked later.
"""
import glob, json, os, re, sys, time, urllib.parse, urllib.request

P = sys.argv[1]
d = json.load(open(P))
# Same place already pinned on another hub (matched by official_url + name): reuse it.
KNOWN = {}
for f in glob.glob(os.path.join(os.path.dirname(P), "*.json")):
    if os.path.abspath(f) == os.path.abspath(P): continue
    for i in json.load(open(f)).get("items", []):
        if i.get("lat") is not None:
            KNOWN[i["name"].lower()] = (i["lat"], i["lng"], f"same place on {os.path.basename(f)}")

def save():
    json.dump(d, open(P, "w"), indent=2, ensure_ascii=False)
    open(P, "a").write("\n")
UA = {"User-Agent": "montereybayevents-geocoder/1.0"}
BOX = "-122.5,37.3,-121.0,35.6"

def nominatim(q):
    u = "https://nominatim.openstreetmap.org/search?" + urllib.parse.urlencode(
        {"q": q, "format": "jsonv2", "limit": 1, "countrycodes": "us", "viewbox": BOX, "bounded": 1})
    r = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=20))
    time.sleep(1.1)
    return (float(r[0]["lat"]), float(r[0]["lon"]), r[0]["display_name"]) if r else None

def overpass(name):
    n = re.sub(r"\s*\(.*?\)", "", name).strip()
    esc = re.sub(r'([\\".*+?^${}()|\[\]])', r"\\\1", n)
    q = f'[out:json][timeout:25];nwr["name"~"^{esc}$",i](35.6,-122.5,37.3,-121.0);out center 1;'
    for url in ("https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(url, data=urllib.parse.urlencode({"data": q}).encode(), headers=UA), timeout=30))
            for e in r.get("elements", []):
                c = e.get("center") or e
                if "lat" in c: return (c["lat"], c["lon"], f"OSM {e['type']}/{e['id']} {e.get('tags', {}).get('name')}")
            return None
        except Exception as ex:
            print(f"↷ overpass {url}: {ex}", flush=True)
    return None

for e in d["items"]:
    if e.get("lat") is not None:
        continue
    bare = re.sub(r"\s*\(.*?\)", "", e["name"])
    tries = [e.get("geocode_query"), e["address"], f"{bare}, {e['town']}", bare]
    hit = KNOWN.get(e["name"].lower())
    src = "reuse" if hit else ""
    for q in [t for t in tries if t] if not hit else []:
        try:
            hit = nominatim(q)
        except Exception as ex:
            print(f"↷ nominatim {q!r}: {ex}", flush=True); hit = None
        if hit: src = f"nominatim: {q}"; break
    if not hit:
        hit = overpass(e["name"])
        if hit: src = "overpass name"
    if not hit:
        print(f"✗ {e['id']}: no result", flush=True); continue
    e["lat"], e["lng"] = round(hit[0], 5), round(hit[1], 5)
    e["geo_source"] = f"{src} → {hit[2][:120]}"
    print(f"✓ {e['id']}: {e['lat']},{e['lng']} ← {e['geo_source']}", flush=True)
    save()
save()
