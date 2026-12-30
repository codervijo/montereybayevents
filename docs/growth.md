# Growth Log — montereybayevents.com

> **What this file is for:** an honest, append-only log of growth experiments
> on this site — what was tried, what was measured, what happened. The data
> source is GSC; this file narrates *why*. Future-you (or future-Claude)
> reads this when deciding what to try next, both on this site and on
> related sister sites.

## How to use this (workflow — re-read this when you forget)

**Add an entry whenever you do something growth-relevant.** That includes:
shipping new content, structural SEO changes (sitemap, schema, redirects,
internal linking), tech changes that affect crawl/indexing, marketing
pushes, backlink campaigns. *Not* every code commit — just things you'd
want to point at when GSC numbers move (or fail to).

**Each entry is a hypothesis you can be wrong about.** Commit to a
measurable KPI and an observation window before acting — otherwise "did
this work?" is just a feeling.

### Lifecycle of one entry

1. **Day of action** — append a new dated H2 with `Status: active`, the
   hypothesis, the KPI you'll watch, current baseline numbers, what you
   did, and the date to review (default: today + 28 days, matching GSC's
   reporting window).
2. **Review day** — pull current GSC numbers, compute delta vs baseline.
   Fill in **Result** and **Learning**. Set **Status** to `shipped` (worked,
   keep going), `failed` (didn't pay off, abandon), or extend the review
   another window if results are ambiguous.
3. **Never rewrite older entries.** Wrong hypotheses are the most valuable
   data — they tell you what NOT to repeat on the next site. Append, don't
   edit.

### Where to get the numbers

```bash
cd ~/work/projects/sites/portfolio && make run ARGS="gsc sync"
```

Then read the row for `montereybayevents.com`. Or pull from
https://search.google.com/search-console directly.

### Format

```
## YYYY-MM-DD — <one-line hypothesis or action>
- **Status:** active | testing | shipped | failed | abandoned
- **Hypothesis:** <what you're betting will work — only on initial / new-bet entries>
- **KPI:** <what GSC metric / query / page>
- **Baseline:** <numbers at start>
- **Action:** <what was done; 1-2 lines>
- **Result:** <numbers after window; "TBD — review YYYY-MM-DD" until then>
- **Learning:** <why it worked / didn't; what to try next; "TBD" until reviewed>
```

---

## 2026-12-30 — v9.B: three landmark guides test whether the site can rank beyond events
- **Status:** testing
- **Hypothesis:** Landmark searches are ~1.3M/mo at KD 32–47, far larger than anything the site ranks for. Guides that answer the visit questions top results get wrong or skip — Carmel Beach's wood-fire ban (top results still describe fire pits), Point Lobos parking and last entry, 17-Mile Drive's current fee and refund — with an original map and agency-sourced facts should reach the top 20 on their head searches within 14 days.
- **KPI:** v9.C bar (20 Jan 2027): at least 2 of 3 guides at position ≤20 on their head search ("point lobos", "carmel beach", "17 mile drive"); also indexed state, impressions, clicks, and image-search impressions for `/maps/*-map.png`.
- **Baseline:** 0 — new URLs. Demand (Serpstat top search per competitor page): 17 Mile Drive 90.5K, Point Lobos 74K, Carmel beaches 60.5K.
- **Action:** Built `/point-lobos/`, `/carmel-beach/`, `/17-mile-drive/` (the last noindex until browser-verified); linked from `/things-to-do/carmel/` and `/events/`.
- **Result:** TBD — v9.C read 2027-01-20.
- **Learning:** TBD.

## 2026-12-30 — GOAL: 300,000 impressions per 28 days by 31 March 2027 (deadline 30 April: 335,000 = 10x the 33,480 baseline; stretch 3,000,000 by Car Week, August 2027)
- **Status:** active
- **Hypothesis:** v8 (2027 calendar) fills the January gap; v9 landmark, park and beach guides (~1.3M searches/mo, KD 32–47), v10 Highway 1 conditions (~140K) and v11 attraction guides add page-1 presence on ~450K searches/mo, which is what 300K impressions needs. The 3M stretch needs v12 town hubs on town-name searches (~1.5M/mo, KD 50–66) and is not supported by the data as a plan.
- **KPI:** GSC 28-day impressions, web search, whole site. Absolute checkpoints: 50,000 by 31 Jan, 150,000 by 28 Feb, **300,000 by 31 Mar**, 335,000 by 30 Apr, 3,000,000 stretch by Aug 2027.
- **Baseline:** 33,480 impressions / 388 clicks, 10 Nov – 7 Dec 2026 (goal set 2026-12-08). Latest: 32,567 / 433, 2 – 29 Dec 2026; daily impressions rose from ~740 (16–18 Dec) to ~1,760 (26–28 Dec) after v8 went live 23 Dec.
- **Action:** v8.B–D live 2026-12-23 (03a9d86). Plan v9–v12 in the PRD (2026-12-30): v9.B 3 guides live 6 Jan, v9.C read 20 Jan, v9.D 15 guides 27 Jan, v10.B 7 Feb, v9.E ~30 more 14 Feb, v11.B 28 Feb, v12 March. Demand data: Treg/Serpstat, the keywords the four regional tourism sites rank for.
- **Result:** TBD — review at each checkpoint; final 2027-05-01.
- **Learning:** TBD.

## 2026-08-03 — Regional event search is dominated by destination marketing…
- **Status:** active
- **Hypothesis:** Regional event search is dominated by destination marketing organizations optimizing for inspiration, not logistics — and by government calendars published as client-rendered map apps with no indexable HTML. That leaves a wide gap on long-tail, low-competition, high-intent queries: free event lists, exact dates, start times, parking, and road closures. Keyword data confirms it: the head term "monterey car week" is defended at KD 44, but "monterey car week free events," "monterey car week 2026 dates," and "when does monterey car week start" return no difficulty score at all, meaning thin backlink profiles in the top ten. The plan is to win those queries first with genuinely better structured pages, use Car Week as the annual traffic spike that seeds an Instagram audience and newsletter list, and convert that attention into year-round coverage of the 60+ other public events across both counties. Distribution is social-first in year one — Instagram and a Spanish-language WhatsApp channel, since search authority takes months — with the newsletter as the owned asset that survives both algorithm changes and the eleven months a year when nobody is searching for Car Week.
- **KPI:** any GSC traffic — clicks, impressions, indexed-page count
- **Baseline:** 0 clicks / 0 impressions (just deployed)
- **Action:** project scaffolded via `portfolio new bootstrap`; first deploy pending. After deploy: verify in GSC as `sc-domain:montereybayevents.com` and submit the sitemap.
- **Result:** TBD — review 2026-08-31
- **Learning:** TBD

## 2026-08-03 — Own the free/logistics long tail with a dedicated page, and make Car Week a section instead of the site
- **Status:** active
- **Hypothesis:** The zero-difficulty queries named in the entry above ("monterey car week free events" and friends) need a page that answers them literally, not a filter state inside a schedule. A dedicated `/free/` page — every free-for-spectators listing grouped by day, with venue, admission label and a published time where one exists — is the closest possible match to that query, and there is no head-term competition defending it. Two structural bets ride along with it: (1) valid `Event` JSON-LD on all 50 `/event/` pages should make them eligible for event rich results, which previously could not fire at all because the required `startDate` was missing; (2) demoting Car Week from "the site" to `/monterey-car-week/` means the homepage can accumulate authority as a year-round Monterey/Santa Cruz calendar rather than a page that is stale for eleven months. The newsletter form in the footer starts collecting the owned-audience asset from day one.
- **KPI:** impressions and clicks on `/free/` for free/date/time-intent queries; event rich-result eligibility for `/event/*` in GSC's Enhancements → Events report; indexed-page count for `/`, `/monterey-car-week/`, `/free/`
- **Baseline:** 0 clicks / 0 impressions / 0 indexed pages — not yet deployed
- **Action:** Added `/free/` ("Free Monterey Car Week Events 2026", 27 day-listings across all ten days, `ItemList` schema, linked from the homepage hero, the Car Week hub and the schedule page). Fixed `Event` JSON-LD on every `/event/` page: `startDate` (+ `endDate` for multi-day runs and known finish times), `offers`, `organizer`, `PostalAddress` location. Moved the Car Week hub to `/monterey-car-week/`, the schedule to `/monterey-car-week/schedule/` with a 301 from `/schedule/`, and rebuilt the homepage as a regional index with Car Week featured. All 50 `/event/` URLs unchanged. Footer email capture added site-wide.
- **Result:** TBD — review 2026-08-31
- **Learning:** TBD — the specific thing to check is whether `/free/` outperforms the schedule page on free-intent queries. If it does, the same "one page per intent, not one filter per intent" pattern is worth repeating for parking, road closures and family-friendly events, and on sister sites.

## 2026-08-03 — Turn the site from a Car Week page into a year-round calendar, and own month-and-city intent
- **Status:** active
- **Hypothesis:** The two entries above bet on Car Week's August spike. This one
  bets on the other eleven months. Car Week gives the site one indexable cluster
  with a hard seasonal ceiling: for most of the year the homepage had nothing
  dated on it, which is a weak signal to send a crawler and a weaker one to send
  a returning reader. Regional event search splits along two axes people
  actually type — month ("santa cruz events october 2026") and city ("capitola
  beach festival 2026 dates") — and neither is served by a single big calendar
  page. So: one durable URL per month, each with its own title, ItemList and
  prev/next links, plus a page per event carrying the date, city, county and
  official link. The same "one page per intent, not one filter per intent"
  pattern the `/free/` page is testing, applied to time instead of price. The
  filters on `/events/` are the convenience version; the hubs are the crawlable
  one.
- **KPI:** indexed-page count for `/events/` and the five month hubs; impressions
  on month-intent and city-intent queries; whether traffic survives the drop-off
  after Car Week week (Aug 17 onward) instead of going to zero
- **Baseline:** 0 clicks / 0 impressions / 0 indexed pages — still not deployed
- **Action:** Imported 61 Monterey and Santa Cruz county events for August–December
  2026 from a committed CSV source of record into `src/data/events-2026.ts`.
  Added `/events/` (all 61, by month, county + month filters), `/events/<month>/`
  hubs for August through December, and 54 new `/event/` pages with `Event`
  JSON-LD. Seven CSV rows are Car Week events that already have pages; they link
  to those rather than duplicating them, so no live URL moved. The homepage's
  dateless "coverage in progress" list is now real dated listings for the current
  and next month. Three events with no announced date ship labelled
  "Date not yet announced" and emit no Event node.
- **Result:** TBD — review 2026-08-31
- **Learning:** TBD — the thing to watch is whether the month hubs pick up
  impressions that `/events/` does not. If the hubs win, city hubs are the next
  cut of the same dataset and the pattern is worth repeating on sister sites. If
  `/events/` alone absorbs it, the hubs are overhead and the next cut should be
  by category (fairs, holiday markets) instead. Also worth watching: the 58
  events with `Event` markup have no `offers`, because the source carries no
  admission data — if rich results underperform Car Week's, missing admission is
  the first suspect.

## 2026-08-12 — v1.D: audit every "free" claim against the organizer, and build /traffic/ into a real logistics page
- **Status:** active
- **Hypothesis:** The two pages with live search demand this week are `/traffic/`
  (pos 12.7, 8.1% CTR) and `/free/` (272 impressions, 4.8% CTR, pos 10.5). Both
  rank on intent the site only partly answers: `/traffic/` was four link cards and
  five generic tips, and `/free/` was a bare list with no times, no "what you'll
  see" and — it turns out — three wrong admission claims. The bet is that depth
  plus *verifiable* accuracy wins these queries, and that visibly showing our
  work (marking what we could not confirm rather than quietly asserting it) is a
  differentiator against the roundup sites that recycle each other's errors,
  including a widely-syndicated closure table that is still 2023 data.
- **KPI:** CTR and position on `/traffic/` and `/free/`; impressions on
  parking/closure/shuttle queries that `/traffic/` previously could not match;
  whether `/free/` holds position after two listings were removed from it
- **Baseline:** `/traffic/` 8.1% CTR at pos 12.7; `/free/` 272 impressions, 4.8%
  CTR at pos 10.5; http:// apex indexed separately at 188 impressions, pos 20.6
- **Action:** Audited all 20 free listings against organizer pages. Removed two
  that are not free (Exotics on Broadway, $40 GA; Ferrari Owners Club Concours
  Carmel, donation tickets from $50) and relabelled Werks Reunion (free entry,
  $40 cash parking). Corrected two wrong venues — Werks Reunion and Monterey
  British Car Event were both listed at Corral de Tierra in Salinas; they are at
  Monterey Pines Golf Course and the Carmel Valley Historical Society. Sourced 14
  organizer-published start/end times, which is the first time `startDate` has
  carried a real clock time and Pacific offset for these events. Rebuilt
  `/traffic/` from `src/data/traffic.ts` with closures by day, Highway 1/68/218/101
  routing, parking for six venues, shuttles and arrival times, every fact carrying
  `confidence: "official" | "derived" | "unpublished"` and a source link. Rebuilt
  `/free/` with per-listing times, location, what-you'll-see and a per-listing
  admission status (12 of 22 confirmed free in the organizer's own words, 3 free to
  enter but charging to park or to pass a gate, 1 public street with no ticket on
  sale anywhere, 6 whose organizer publishes no price at all). Dropped the
  invitation-only Quail Rally off `/free/` entirely — it was never a spectator
  event. Fixed the missing `location` on
  `/event/breakfast-club-rally-x-mcw/` and added a test that fails the build if any
  Event node ever loses `location` again. Added contextual `/traffic/` + `/free/`
  links to all 104 event pages and both Car Week hubs.
- **Result:** TBD — review 2026-09-09
- **Learning:** TBD — two things to watch. First, whether `/traffic/` converts its
  existing high CTR into position now that it actually answers parking and shuttle
  queries; if it does, the same "one page per logistics intent" cut is worth
  repeating for road closures specifically. Second, whether visible `[VERIFY]`
  labelling costs anything in engagement. The assumption is that it does not and
  may help, but it is an assumption — if `/free/` CTR drops while position holds,
  the badges are the first suspect.

## 2026-10-03 — v2.I: a year-round recurring-schedule page for "monterey farmers market"
- **Status:** active
- **Hypothesis:** The regional calendar runs out in December and Car Week is seasonal. A weekly farmers market is searched every week of the year ("monterey farmers market", 500/mo, plus day/hours/today variants), and the pages ranking for it are tourism roundups that still carry stale details — e.g. the Friday market at MPC 10am–2pm, when the operator now lists Del Monte Center 8am–noon. One page answering day, hours, place, parking and EBT from the operators' own sites, with a build-time "open today" line, should rank on the long tail and give the site traffic that does not decay after an event date.
- **KPI:** impressions, clicks and position for `/monterey-farmers-market/` on "monterey farmers market" and variants; indexed state of the URL
- **Baseline:** 0 — new URL, not yet crawled
- **Action:** Built `/monterey-farmers-market/` (three markets, day table, per-market sections, FAQ + FAQPage, one Event per market with `eventSchedule`); linked from `/events/` and the site footer.
- **Result:** TBD — review 2026-10-31
- **Learning:** TBD — if it ranks, the same recurring-rule pattern fits other weekly markets in the two counties (Carmel, Pacific Grove, Santa Cruz), each as a decision rather than a drive-by.

## 2026-10-03 — v2.J + v2.K: county-wide farmers-market pages for Monterey and Santa Cruz
- **Status:** active
- **Hypothesis:** The v2.I bet (a recurring schedule beats an event date for year-round traffic) is stronger with full county coverage. "monterey farmers market" (500/mo) also draws Salinas, Pacific Grove and Seaside searchers, and "santa cruz farmers market" (200/mo) is a separate county with its own operators. Competing pages are directory stubs and hotel blogs carrying stale facts (MPC Friday market, old downtown Santa Cruz location). Pages that are current, operator-sourced and honest about gaps should take the long tail of day/city/hours queries in both counties.
- **KPI:** impressions, clicks and position for `/monterey-farmers-market/` and `/santa-cruz-farmers-market/` on farmers-market queries; indexed state of both URLs; whether the Monterey page holds the city head term after its title moved to the county form
- **Baseline:** 0 for both — `/monterey-farmers-market/` went live hours earlier and has not been crawled; `/santa-cruz-farmers-market/` is new
- **Action:** Monterey page widened to 14 county markets, Peninsula first; Santa Cruz page built with 6; shared template; linked from `/events/` and from each other.
- **Result:** TBD — review 2026-10-31
- **Learning:** TBD — watch whether the Monterey page's city queries suffer from the county title. If they do, a city-only H1/title split is the remedy, not a new URL.

## 2026-10-05 — v2.L + v2.M + v2.N: original maps and a printable calendar as image-search entry points
- **Status:** active
- **Hypothesis:** Three queries are visual by intent — "laguna seca map" (KD 0, SV 150, seasonal >500), "monterey car week map" (low baseline, seasonal), "monterey events calendar" (KD 5, SV 150). The ranking assets are images: the raceway's own map is a JPG with no surrounding HTML, and there is no current Car Week venue map at all (the County's ArcGIS layer is a 2022 app). Original, accurate, crawlable images with real page text around them should win Google Images placements and the web results, and the internal links from ~120 existing pages should get them crawled quickly.
- **KPI:** GSC impressions/clicks/position for the three URLs on their target queries; GSC search-type=Image impressions for `/maps/*.png`; whether `/events/` loses impressions on "monterey events calendar" variants after the calendar page is indexed (cannibalisation check)
- **Baseline:** 0 for all three URLs (new). `/events/`, GSC 2026-09-07 → 2026-10-04 (28 days before deploy, pulled 2026-10-29): 1 impression on queries containing "calendar" ("monterey entertainment calendar", pos 40, 0 clicks); all queries 281 impressions, 4 clicks, avg pos 26.0. The cannibalisation check therefore starts from ~0, so it can only show whether `/events/` gains calendar queries, not whether it loses them. GSC hides anonymised queries, so the true number may be slightly higher.
- **Action:** Three pages + 8 primary images (WebP srcset, PNG download, ImageObject, image sitemap); links from footer, homepage, hubs, all event pages, traffic, free, camping, farmers markets.
- **Result:** TBD — review 2026-11-02
- **Learning:** TBD — if Laguna Seca image impressions arrive before web impressions, image-first is a repeatable pattern for venue queries (Concours lawn, county fairgrounds). If `/events/` drops on calendar queries, merge signals rather than keeping two pages.

## 2026-10-11 — v5.B: a page for a branded local query nobody answers, "monterey bay card show"
- **Status:** active
- **Hypothesis:** "monterey bay card show" (Ahrefs SV 70, KD N/A, Branded + Local) is searched by people who want one thing: the next date. No organiser publishes one, and the results are listing sites that either carry the finished 29 Nov 2025 show or a single unsourced 23–24 Jan 2027 entry. A page that says plainly what is and is not announced, and separates this show from the two other Monterey card shows with near-identical names, should rank on the branded term and its date/venue/admission variants.
- **KPI:** indexed state, impressions, clicks and position for `/monterey-bay-card-show/` on "monterey bay card show" and variants
- **Baseline:** 0 — new URL, not yet deployed or crawled
- **Action:** Built `/monterey-bay-card-show/` (1,384 words, WebPage + BreadcrumbList + FAQPage, no Event node while the date is unannounced); linked from `/events/`.
- **Result:** TBD — review 28 days after deploy
- **Learning:** TBD — if it ranks, hand-built pages for branded pop-up queries are worth doing ahead of the v4 pipeline, and this is its first data point.

## 2026-10-11 — v4.B: a monitored source list finds pop-up events the dataset misses
- **Status:** active
- **Hypothesis:** Short-lived local events (pop-ups, card shows, night markets) never reach the Aug–Dec CSV, and they are exactly the "this weekend" queries the site exists for. A registry of venue, city and aggregator feeds, read on a schedule and gated by human verification, should surface enough real candidates to justify `/pop-ups/` (v4.C). v4.B publishes nothing, so this entry measures supply, not search.
- **KPI:** candidates reaching NEEDS_REVIEW per run; share of reviewed candidates that reach VERIFIED; spread across the ten cities (not just Santa Cruz County)
- **Baseline:** first live run 2026-10-11 — 65 sources probed, 55 reachable, 12 read (structured feeds only; the 42 HTML-only sources need `ANTHROPIC_API_KEY`), 349 items → 16 candidates (14 NEEDS_REVIEW, 2 DISCOVERED), 0 VERIFIED. All 16 from Santa Cruz County, Watsonville and Seaside feeds.
- **Action:** `scripts/popups/` registry + probe + discovery + extraction + file-based review queue in `data/popups/`; `make popups-probe` / `popups-discover` / `popups-queue`.
- **Result:** TBD — review at v4.E's 30-day evaluation
- **Learning:** TBD — if Monterey Peninsula sources stay silent once the text extractor runs, the supply problem is coverage, not tooling.

## 2026-10-17 — v2.O: the homepage becomes the calendar, for "monterey bay events" and its variants
- **Status:** active
- **Hypothesis:** The homepage sits on page 2–4 for its own name ("monterey bay events") and the regional head terms with ~390 words of navigation and no listings a searcher can act on. A page that answers "what's on this weekend / this month" directly from the data — rebuilt daily, ~870 words, ItemList + FAQPage — should move those queries onto page 1, where the site already ranks its event pages.
- **KPI:** homepage position, impressions and clicks on "monterey bay events", "monterey events calendar", "monterey county events", "monterey events this weekend", and homepage totals; cannibalisation check — whether `/monterey-events-calendar/` or `/events/` lose impressions on "calendar" queries
- **Baseline:** GSC 2026-09-16 → 2026-10-14, homepage: 31 queries, 68 impressions, 1 click. "monterey bay events" pos 21.6 (8 impr); "monterey events calendar" 20.3 (3); "monterey county events" 19.0 (1); "monterey events this weekend" 34.0 (2 impr, 1 click). `/events/` ranks 42–60 on the same terms; `/monterey-events-calendar/` has no rows for any of them.
- **Action:** New title and H1 ("Monterey Bay Events Calendar"), data-driven weekend / 30-day / month / town / type / annual sections, FAQ, submit CTA (hello@lamill.io); Organization, WebSite, ItemList, FAQPage JSON-LD.
- **Result:** TBD — review 28 days after deploy
- **Learning:** TBD — impressions are tiny, so position is the signal to watch. If the homepage climbs while `/monterey-events-calendar/` stays absent, merge rather than keep two pages chasing "calendar". Data runs out 2026-12-31: a January review will see empty lists unless the 2027 calendar exists.

## 2026-11-01 — v2.P + v2.Q: a Pacific Grove hub, and the first event added from an organiser's own email
- **Status:** active
- **Hypothesis:** Pacific Grove searches already reach the site but land on single event pages: the Butterfly Parade page ranks 2.6–4.9 for its variants, while "pacific grove car show" impressions are split over five pages at positions 25–93 and "pacific grove events" has no page at all. One hub that gathers every Pacific Grove listing (regional, Car Week, the Monday market) should rank for the town-level queries and give the event pages an up-link. The Aria page tests whether an organiser-submitted listing, sourced completely, ranks on its branded query within its 13-day window.
- **KPI:** `/events/pacific-grove/` impressions, clicks and position on queries containing "pacific grove" that are not a single event's name; whether "pacific grove car show" consolidates onto the hub; Aria page impressions/clicks on "aria womens choir" and "where mercy dwells" before 14 Nov
- **Baseline:** GSC 2026-08-01 → 2026-10-30, queries containing "pacific grove": Butterfly Parade page 390 / 241 / 172 / 56 impressions on its four main variants (pos 2.6–4.9); "pacific grove events" 1 impression (pos 34, on the parade page); "pacific grove events today" 13 impressions, 7 clicks, pos 1 (on `/events/october/`); "pacific grove car show" 1–3 impressions each across 5 pages, pos 25–93. Hub and Aria URLs: 0 (new). No external search-volume figure: Ahrefs had no API units on 2026-11-01.
- **Action:** `/events/pacific-grove/` (CollectionPage + ItemList + BreadcrumbList + FAQPage, built from the data); `/event/aria-womens-choir-where-mercy-dwells/` (MusicEvent with organiser times and a $10 floor Offer); links from the 3 Pacific Grove event pages, the homepage town list and `/events/`.
- **Result:** TBD — review 2026-11-29
- **Learning:** TBD — if the hub picks up town-level impressions the event pages were not getting, the next city hub is justified by the same GSC test (which town has demand split over pages), not by building all of them.

