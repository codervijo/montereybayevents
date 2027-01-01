/**
 * 2027 date watch (v8.E) — `make date-watch`.
 *
 *   node --experimental-strip-types scripts/date-watch/watch.mjs [--dry-run] [--only <slug|title>]
 *
 * Checks each watched event's organiser page for a newly posted 2027 date and
 * queues what it finds in data/popups/candidates/ as `kind: "date-update"`,
 * status NEEDS_REVIEW. It edits no site data and publishes nothing: the
 * operator reviews the quote and updates src/data/ by hand.
 *
 * Access rules are the pop-ups pipeline's (scripts/popups/lib/http.mjs): one
 * identifying User-Agent, robots.txt honoured, a 401/403 recorded as blocked
 * and never worked around. Each unique URL is fetched once, sequentially.
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { fetchText } from "../popups/lib/http.mjs";
import { htmlToText } from "../popups/lib/extract-llm.mjs";
import { findDuplicate } from "../popups/lib/dedupe.mjs";
import { analysePage } from "./lib/dates.mjs";
import { buildWatchList, known2027, targetLabel, GROUPS } from "./lib/watchlist.mjs";
import { buildDateCandidate, mergeDateCandidate, driftForMissingDate } from "./lib/candidate.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..");
const CAND = join(ROOT, "data", "popups", "candidates");
const OUT = join(ROOT, "data", "date-watch");

const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");
const ONLY = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;

const log = (s) => process.stdout.write(`${s}\n`);
const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));
const writeJson = (p, v) => { if (!DRY) writeFileSync(p, JSON.stringify(v, null, 2) + "\n"); };
const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
const now = new Date().toISOString();

const MARK = { found: "✓", no_2027_date: "↷", mentions_2027_no_date: "↷", blocked: "↷", no_url: "↷", transient: "↷", error: "✗" };

async function main() {
  const d26 = await import("../../src/data/events-2026.ts");
  const d27 = await import("../../src/data/events-2027.ts");
  const car = await import("../../src/data/events.ts");
  let watch = buildWatchList({ regionalEvents: d26.regionalEvents, carried2027: d27.carried2027, regionalEvents2027: d27.regionalEvents2027, schedule: car.schedule });
  const onSite = known2027({ regionalEvents: d26.regionalEvents, listings2027: d27.listings2027 });

  log(`date watch ${today}${DRY ? "  (dry run: nothing written)" : ""}`);
  for (const [g, label] of Object.entries(GROUPS)) log(`  ${g}  ${String(watch.filter((t) => t.group === g).length).padStart(3)}  ${label}`);
  if (ONLY) watch = watch.filter((t) => targetLabel(t) === ONLY);
  log(`  =  ${String(watch.length).padStart(3)}  targets, ${new Set(watch.map((t) => t.url).filter(Boolean)).size} unique URLs\n`);

  const queue = new Map();
  if (existsSync(CAND)) for (const f of readdirSync(CAND).filter((x) => x.endsWith(".json"))) {
    const c = readJson(join(CAND, f));
    queue.set(c.id, { file: f, candidate: c, dirty: false });
  }

  const pages = new Map();
  const run = { startedAt: now, today, dryRun: DRY, groups: Object.fromEntries(Object.keys(GROUPS).map((g) => [g, watch.filter((t) => t.group === g).length])), targets: [],
    totals: { found: 0, no_2027_date: 0, mentions_2027_no_date: 0, blocked: 0, error: 0, no_url: 0 },
    candidates: { created: 0, refreshed: 0, drift: 0, alreadyOnSite: 0 } };

  for (const t of watch) {
    const row = { group: t.group, file: t.file, ...t.key, name: t.name, url: t.url, outcome: null, http: null, error: null, dates: [], unnamedDates: [], mentions: [], candidates: [] };
    run.targets.push(row);
    const label = `${t.group} ${targetLabel(t).slice(0, 44).padEnd(44)}`;
    if (!t.url) { row.outcome = "no_url"; run.totals.no_url++; log(`${MARK.no_url} ${label} no organiser URL in ${t.file}`); continue; }

    if (!pages.has(t.url)) pages.set(t.url, await fetchText(t.url, { timeoutMs: 15000, retries: 1, accept: "text/html,application/xhtml+xml" }));
    const res = pages.get(t.url);
    row.http = res.status || null;
    if (!res.ok) {
      const blocked = res.outcome === "blocked" || res.outcome === "disallowed";
      row.outcome = blocked ? "blocked" : "error";
      row.error = `${res.outcome}${res.error ? `: ${res.error}` : res.status ? ` (HTTP ${res.status})` : ""}`;
      run.totals[row.outcome]++;
      log(`${blocked || res.outcome === "transient" ? "↷" : "✗"} ${label} ${row.error}`);
      continue;
    }

    let a;
    try { a = analysePage({ html: res.text, text: htmlToText(res.text, 400000), targetName: t.name }); }
    catch (e) { row.outcome = "error"; row.error = String(e?.message ?? e); run.totals.error++; log(`✗ ${label} ${row.error}`); continue; }
    row.outcome = a.outcome; row.mentions = a.mentions; row.unnamedDates = a.unnamedDates;
    run.totals[a.outcome]++;
    if (a.outcome !== "found") { log(`${MARK[a.outcome]} ${label} ${a.outcome}${a.unnamedDates.length ? ` (${a.unnamedDates.length} other 2027 date(s) on the page, not naming the event)` : ""}${a.mentions[0] ? ` — "${a.mentions[0].slice(0, 60)}…"` : ""}`); continue; }

    const pageUrl = res.finalUrl || t.url;
    const starts = a.dates.map((d) => d.start);
    for (const d of a.dates) {
      const dateRow = { start: d.start, end: d.end, quote: d.quote, namesTarget: d.namesTarget, weekdayMismatch: d.weekdayMismatch, candidate: null, note: null };
      row.dates.push(dateRow);
      if (findDuplicate({ name: t.name, start: d.start, end: d.end ?? d.start }, onSite)) { dateRow.note = "already on the site"; run.candidates.alreadyOnSite++; continue; }
      if ((d.end ?? d.start) < today) { dateRow.note = "already over"; continue; }
      const fresh = buildDateCandidate(t, d, pageUrl, now);
      const own = queue.get(fresh.id);
      if (own) { own.candidate = mergeDateCandidate(own.candidate, fresh, now); own.dirty = true; run.candidates.refreshed++; if (own.candidate.sourceDrift?.at === now) run.candidates.drift++; }
      else { queue.set(fresh.id, { file: `${fresh.slug}-${fresh.id}.json`, candidate: fresh, dirty: true }); run.candidates.created++; }
      dateRow.candidate = fresh.id; row.candidates.push(fresh.id);
    }
    // A reviewed candidate for this target whose date the page no longer states.
    for (const q of queue.values()) {
      const c = q.candidate;
      if (c.kind !== "date-update" || c.target?.file !== t.file || (c.target.slug ?? c.target.title) !== targetLabel(t)) continue;
      const next = driftForMissingDate(c, starts, pageUrl, now);
      if (next !== c) { q.candidate = next; q.dirty = true; run.candidates.drift++; }
    }
    const shown = row.dates.map((d) => `${d.start}${d.end ? `→${d.end}` : ""}${d.weekdayMismatch.length ? " ⚠weekday" : ""}${d.note ? ` (${d.note})` : ""}`).join(", ");
    log(`✓ ${label} found ${shown}`);
  }

  if (!DRY) {
    mkdirSync(CAND, { recursive: true });
    mkdirSync(OUT, { recursive: true });
  }
  for (const q of queue.values()) if (q.dirty) writeJson(join(CAND, q.file), q.candidate);
  run.finishedAt = new Date().toISOString();
  // A partial run (--only) does not overwrite the full run's record.
  if (!ONLY) writeJson(join(OUT, "last-run.json"), run);

  const t = run.totals, c = run.candidates;
  log(`\n${watch.length} targets: ${t.found} found, ${t.mentions_2027_no_date} mention 2027 with no date, ${t.no_2027_date} no 2027 date, ${t.blocked} blocked, ${t.error} error, ${t.no_url} no URL`);
  log(`  queue: ${c.created} new date-update candidates, ${c.refreshed} refreshed, ${c.drift} drift, ${c.alreadyOnSite} already on the site${DRY ? "  (dry run: nothing written)" : ""}`);
  const broken = run.targets.filter((r) => r.outcome === "error" && !/^transient/.test(r.error ?? ""));
  if (broken.length) { log(`  ✗ ${broken.length} URL(s) need a look (moved, unreachable or unreadable): ${broken.map((r) => r.slug ?? r.title).join(", ")}`); process.exitCode = 1; }
}

await main();
