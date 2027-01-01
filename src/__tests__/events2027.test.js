// src/__tests__/events2027.test.js — v8.B
//
// Ties src/data/events-2027.ts to its source of record,
// data/monterey_santacruz_events_jan_jul_2027.csv, on the same terms as
// events2026.test.js: every row present, every transcribed field equal, the ISO
// dates agreeing with the CSV's own date text. Also: 2027 slugs never collide
// with a 2026 slug or a top-level page, and undated rows carry no date at all.

import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { regionalEvents2027, MONTHS_2027, eventsInMonth2027, monthHref2027 } from '../data/events-2027.ts';
import { regionalEvents } from '../data/events-2026.ts';
import { buildRegionalEventJsonLd } from '../lib/regionalEventSchema.ts';

const CSV = join(process.cwd(), 'data', 'monterey_santacruz_events_jan_jul_2027.csv');

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((f) => f.trim() !== ''));
}

const raw = parseCsv(readFileSync(CSV, 'utf8'));
const header = raw[0];
const csvRows = raw.slice(1).map((r) => Object.fromEntries(header.map((h, i) => [h, (r[i] ?? '').trim()])));
const byName = new Map(regionalEvents2027.map((e) => [e.name, e]));

const MONTH_NUM = {
  January: '01', February: '02', March: '03', April: '04', May: '05', June: '06',
  July: '07', August: '08', September: '09', October: '10', November: '11', December: '12',
};

/** Independent re-parse of the CSV date text. "From <date>" = start only. */
function expectedRange(text) {
  const t = text.trim();
  if (!t) return {};
  const iso = (mon, d, y) => `${y}-${MONTH_NUM[mon]}-${String(Number(d)).padStart(2, '0')}`;
  let m;
  if ((m = /^(?:From|Opens) (\w+) (\d{1,2}), (\d{4})$/.exec(t))) return { start: iso(m[1], m[2], m[3]) };
  if ((m = /^(\w+) (\d{1,2})\s*-\s*(\w+) (\d{1,2}), (\d{4})$/.exec(t)))
    return { start: iso(m[1], m[2], m[5]), end: iso(m[3], m[4], m[5]) };
  if ((m = /^(\w+) (\d{1,2})\s*-\s*(\d{1,2}), (\d{4})$/.exec(t)))
    return { start: iso(m[1], m[2], m[4]), end: iso(m[1], m[3], m[4]) };
  if ((m = /^(\w+) (\d{1,2}), (\d{4})$/.exec(t))) return { start: iso(m[1], m[2], m[3]) };
  throw new Error(`test cannot parse date text: "${t}"`);
}

describe('events-2027 ↔ CSV source of record', () => {
  it('carries every CSV row, and no extras', () => {
    expect(csvRows.length).toBeGreaterThan(0);
    expect(regionalEvents2027.length).toBe(csvRows.length);
    for (const row of csvRows) expect(byName.has(row.event_name), `missing: ${row.event_name}`).toBe(true);
  });

  it.each(csvRows.map((r) => [r.event_name, r]))('transcribes %s faithfully', (_n, row) => {
    const e = byName.get(row.event_name);
    expect(e.year).toBe(2027);
    expect(e.county).toBe(row.county);
    expect(e.cityText).toBe(row.city);
    expect(e.category).toBe(row.category);
    expect(e.dateText).toBe(row.date_or_date_range);
    expect(e.officialWebsite ?? '').toBe(row.official_website);
    expect(e.referenceUrls).toEqual([row.reference_site_1, row.reference_site_2, row.reference_site_3].filter(Boolean));
    expect(e.months).toEqual(row.month.split('-').map((m) => m.trim().toLowerCase()));
  });

  it.each(csvRows.map((r) => [r.event_name, r]))('derives ISO dates for %s that match its date text', (_n, row) => {
    const e = byName.get(row.event_name);
    const { start, end } = expectedRange(row.date_or_date_range);
    expect(e.start).toBe(start);
    expect(e.end).toBe(end && end !== start ? end : undefined);
    if (e.start) expect(e.start.startsWith('2027-')).toBe(true);
  });
});

describe('2027 data rules', () => {
  it('slugs are unique, lowercase-hyphenated, and collide with nothing in 2026 or a top-level page', () => {
    const slugs = regionalEvents2027.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const taken = new Set([
      ...regionalEvents.map((e) => e.slug),
      ...readdirSync(join(process.cwd(), 'src', 'pages')).map((f) => f.replace(/\.astro$/, '')),
    ]);
    for (const s of slugs) {
      expect(s).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(s).not.toMatch(/20\d\d/);
      expect(taken.has(s), `slug collides: ${s}`).toBe(false);
    }
  });

  it('never carries the CSV expected_visitor_level judgement', () => {
    for (const e of regionalEvents2027) expect(JSON.stringify(e)).not.toMatch(/"Very High"|"Moderate"|"Local"/);
    for (const r of csvRows) expect(r.expected_visitor_level).toBe('');
  });

  it('undated rows carry no date and emit no Event JSON-LD', () => {
    for (const e of regionalEvents2027.filter((e) => !e.start)) {
      expect(e.dateText, e.name).toBe('');
      expect(e.end, e.name).toBeUndefined();
      expect(buildRegionalEventJsonLd(e, 'https://x')).toBeNull();
    }
  });

  it('every row has an intro and an FAQ; undated rows also a recurrence line (v2.Z depth)', () => {
    for (const e of regionalEvents2027) {
      // An undated row sits in a month only because the organiser says when it
      // usually happens, so that wording must be on the row.
      if (!e.start) expect(e.recurrence, e.name).toBeTruthy();
      expect(e.intro, e.name).toBeTruthy();
      expect((e.faq ?? []).length, e.name).toBeGreaterThanOrEqual(3);
      expect(e.updated, e.name).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('titles and H1s differ, and no title says 2026', () => {
    for (const e of regionalEvents2027) {
      if (e.seoTitle && e.headline) expect(e.seoTitle).not.toBe(e.headline);
      expect(e.seoTitle ?? '', e.name).not.toMatch(/2026/);
    }
  });

  it('month helpers', () => {
    expect(MONTHS_2027).toHaveLength(12);
    expect(monthHref2027('january')).toBe('/events/2027/january/');
    for (const m of MONTHS_2027) for (const e of eventsInMonth2027(m.key)) expect(e.months).toContain(m.key);
  });
});

// v8.D: Aug–Dec 2026 rows carried into the 2027 calendar.
import { carried2027, listings2027, dateText2027 } from '../data/events-2027.ts';
import { allMonthGrids, monthGrids2027 } from '../lib/calendar.ts';

describe('v8.D — 2026 rows carried into 2027', () => {
  it('carries only rows shown to recur (a 2027 nextEdition or a recurrence line), plus the Car Week hub', () => {
    for (const c of carried2027) {
      const src = regionalEvents.find((e) => e.slug === c.slug);
      expect(src, c.slug).toBeTruthy();
      expect(!!(src.nextEdition?.start.startsWith('2027') || src.recurrence || c.slug === 'monterey-car-week'), c.slug).toBe(true);
    }
  });

  it('dates a carried row only from its published nextEdition, never from the 2026 dates', () => {
    for (const c of carried2027) {
      const src = regionalEvents.find((e) => e.slug === c.slug);
      if (c.start) {
        expect(c.start).toBe(src.nextEdition.start);
        expect(c.start.startsWith('2027')).toBe(true);
        expect(c.dateText).toBe(dateText2027(src.nextEdition.start, src.nextEdition.end));
      } else {
        expect(c.dateText).toBe('');
      }
    }
  });

  it('carries no 2026 edition detail: name, description or admission', () => {
    for (const c of carried2027) {
      expect(c.name, c.slug).not.toMatch(/2026|\d+(st|nd|rd|th) Annual|MJF\d/);
      expect(c.description).toBe('');
      expect(c.admission).toBeUndefined();
    }
  });

  it('links carried rows to their existing page, never a new URL', () => {
    for (const c of carried2027) expect(c.href).toMatch(/^\/(event\/[a-z0-9-]+|monterey-car-week)\/$/);
  });

  it('formats 2027 date ranges in the CSV style', () => {
    expect(dateText2027('2027-09-02', '2027-09-06')).toBe('September 2-6, 2027');
    expect(dateText2027('2027-09-30', '2027-10-03')).toBe('September 30 - October 3, 2027');
    expect(dateText2027('2027-05-22')).toBe('May 22, 2027');
  });

  it('gives each 2027 calendar grid its own anchor and hub', () => {
    const ids = allMonthGrids.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const g of monthGrids2027) {
      expect(g.id).toBe(`${g.key}-2027`);
      expect(g.href).toBe(monthHref2027(g.key));
    }
    expect(listings2027.length).toBe(regionalEvents2027.length + carried2027.length);
  });

  it('links each 2026 month page forward to its 2027 hub, and every 2027 hub exists', () => {
    const page = readFileSync(join(process.cwd(), 'src/pages/events/[month].astro'), 'utf8');
    expect(page).toContain('href={monthHref2027(monthKey)}');
    for (const k of ['august', 'september', 'october', 'november', 'december']) {
      expect(eventsInMonth2027(k).length, k).toBeGreaterThan(0);
    }
  });
});

// v8.F: month guides point only at listings in that month.
import { MONTH_GUIDE_2027 } from '../data/events-2027.ts';
describe('v8.F month guides', () => {
  it('every pick and tag names a listing in its own month', () => {
    for (const [m, g] of Object.entries(MONTH_GUIDE_2027)) {
      const slugs = new Set(eventsInMonth2027(m).map((e) => e.slug));
      for (const p of g.picks) expect(slugs.has(p.slug), `${m}: ${p.slug}`).toBe(true);
      for (const s of Object.keys(g.tags)) expect(slugs.has(s), `${m}: ${s}`).toBe(true);
    }
  });
});

// pacificOffset used to be hard-coded to 2026's DST dates.
import { pacificOffset } from '../data/events-2026.ts';
describe('pacificOffset', () => {
  it('follows the US DST rule in any year', () => {
    expect(pacificOffset('2026-08-12')).toBe('-07:00');
    expect(pacificOffset('2026-11-02')).toBe('-08:00');
    expect(pacificOffset('2027-03-13')).toBe('-08:00');
    expect(pacificOffset('2027-03-14')).toBe('-07:00');
    expect(pacificOffset('2027-04-15')).toBe('-07:00');
    expect(pacificOffset('2027-11-07')).toBe('-07:00');
    expect(pacificOffset('2027-11-08')).toBe('-08:00');
  });
});
