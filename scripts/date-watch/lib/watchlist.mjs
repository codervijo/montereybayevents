/**
 * Who the date watch checks, and at which organiser URL. Pure: the caller
 * passes the site datasets in, so tests need no TypeScript loader.
 *
 *   a  2026 rows shown to recur (a `recurrence` line, or carried into the
 *      2027 calendar) with no 2027 `nextEdition` yet        → src/data/events-2026.ts
 *   b  2027 rows with no `start` (date not announced)       → src/data/events-2027.ts
 *   c  Car Week 2026 schedule events, one per title         → src/data/events.ts
 */
export const GROUPS = {
  a: "2026 recurring, no 2027 edition",
  b: "2027 rows, date not announced",
  c: "Car Week 2026 schedule",
};

export function buildWatchList({ regionalEvents = [], carried2027 = [], regionalEvents2027 = [], schedule = [] }) {
  const carried = new Set(carried2027.map((e) => e.slug));
  const out = [];
  for (const e of regionalEvents) {
    if (!(e.recurrence || carried.has(e.slug))) continue;
    if (e.nextEdition?.start?.startsWith("2027")) continue;
    out.push({ group: "a", file: "src/data/events-2026.ts", key: { slug: e.slug }, name: e.name, url: e.officialWebsite ?? null, city: e.city ?? null, hiatus: Boolean(e.hiatus) });
  }
  for (const e of regionalEvents2027) {
    if (e.start) continue;
    out.push({ group: "b", file: "src/data/events-2027.ts", key: { slug: e.slug }, name: e.name, url: e.officialWebsite ?? null, city: e.city ?? null, hiatus: Boolean(e.hiatus) });
  }
  const titles = new Set();
  for (const day of schedule) {
    for (const ev of day.events ?? []) {
      if (titles.has(ev.title)) continue;
      titles.add(ev.title);
      out.push({ group: "c", file: "src/data/events.ts", key: { title: ev.title }, name: ev.title, url: ev.url ?? null, city: null, hiatus: false });
    }
  }
  return out;
}

/** The 2027 dates already on the site, so a date the watch finds that is
 *  already published is reported, not queued again. */
export function known2027({ regionalEvents = [], listings2027 = [] }) {
  const out = [];
  for (const e of listings2027) if (e.start?.startsWith("2027")) out.push({ name: e.name, start: e.start, end: e.end ?? e.start, ref: e.slug });
  for (const e of regionalEvents) if (e.nextEdition?.start?.startsWith("2027")) out.push({ name: e.name, start: e.nextEdition.start, end: e.nextEdition.end ?? e.nextEdition.start, ref: e.slug });
  return out;
}

export const targetLabel = (t) => t.key.slug ?? t.key.title;
