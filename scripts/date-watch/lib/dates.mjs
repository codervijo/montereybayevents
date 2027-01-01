/**
 * 2027 date extraction for the date watch (v8.E). No model, no inference:
 * a date is taken only where the page states a day, a month and the year 2027
 * together — in a JSON-LD Event startDate, or in one explicit phrase of text.
 *
 *   never from a weekday ("the second Saturday in August")
 *   never from last year's pattern
 *   never from a bare "2027" — that is `mentions_2027_no_date`, not a date
 *
 * A stated weekday that does not match the stated date is kept (the page is
 * what it is) but flagged, because one of the two is a typo the reviewer must
 * resolve with the organiser.
 */
import { extractEvents, splitIsoDate } from "../../popups/lib/jsonld.mjs";
import { quoteStatesDate } from "../../popups/lib/extract-llm.mjs";
import { cleanText } from "../../popups/lib/candidate.mjs";
import { normaliseTitle } from "../../popups/lib/dedupe.mjs";

export const YEAR = "2027";
const QUOTE_PAD = 120;

const MONTH_KEYS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

const M = String.raw`(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sept?(?:ember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?`;
const W = String.raw`(?:(Mon|Tues?|Wed(?:nes)?|Thu(?:rs?)?|Fri|Sat(?:ur)?|Sun)(?:day)?\.?,?\s+)?`;
const D = String.raw`(\d{1,2})(?:st|nd|rd|th)?`;
const SEP = String.raw`\s*(?:-|–|—|to|through|thru|&|and)\s*`;

// "Fri, August 13 – Sun, August 15, 2027" · "Aug. 7-8, 2027" · "August 12, 2027"
const US = new RegExp(String.raw`\b${W}${M}\s+${D}(?:${SEP}${W}(?:${M}\s+)?${D})?,?\s+(2027)\b`, "gi");
// "12 August 2027" · "12–14 August 2027" · "30 September – 3 October 2027"
const INTL = new RegExp(String.raw`\b${W}${D}(?:\s+${M})?(?:${SEP}${W}${D})?\s+${M},?\s+(2027)\b`, "gi");
// "8/12/2027" (US order only)
const NUMERIC = /(?<![\d/])(\d{1,2})\/(\d{1,2})\/(2027)(?![\d/])/g;

const monthIndex = (name) => (name ? MONTH_KEYS.indexOf(name.slice(0, 3).toLowerCase()) : -1);
const pad = (n) => String(n).padStart(2, "0");

function iso(month, day) {
  if (month < 0 || !day) return null;
  const d = new Date(Date.UTC(Number(YEAR), month, day));
  if (d.getUTCMonth() !== month || d.getUTCDate() !== day) return null; // "February 30"
  return `${YEAR}-${pad(month + 1)}-${pad(day)}`;
}

const weekdayOf = (isoDate) => WEEKDAYS[new Date(`${isoDate}T12:00:00Z`).getUTCDay()];
const weekdayName = (abbr) => (abbr ? WEEKDAYS.find((w) => w.startsWith(abbr.slice(0, 3).toLowerCase())) : null);

/** Stated weekday vs the calendar. Returns the mismatches, empty if none. */
export function weekdayMismatches(pairs) {
  const out = [];
  for (const { date, stated } of pairs) {
    const s = weekdayName(stated);
    if (date && s && s !== weekdayOf(date)) out.push({ date, stated: s, actual: weekdayOf(date) });
  }
  return out;
}

/** quoteStatesDate, with "Sept" read as "Sep" — the shared helper knows only
 *  3-letter and full month names. The quote itself is stored unchanged. */
function states(quote, isoDate) {
  const s = quoteStatesDate(String(quote).replace(/\bsept\b/gi, "sep"), isoDate);
  return s.day && s.month && s.year;
}

const quoteAt = (text, start, end, padBy = QUOTE_PAD) =>
  text.slice(Math.max(0, start - padBy), Math.min(text.length, end + padBy)).replace(/\s+/g, " ").trim();

/**
 * Every explicit 2027 date phrase in plain text.
 * @returns [{ start, end, phrase, quote, context, index, weekdayMismatch }]
 */
export function findTextDates(text) {
  const t = String(text ?? "");
  const hits = [];
  const push = (m, start, end, weekdays) => {
    if (!start) return;
    if (end && end <= start) end = end === start ? null : undefined;
    if (end === undefined) return; // "August 14–12": not a range we can read
    // One end of a range into another year ("July 1, 2026–June 30, 2027",
    // "July 1, 2027–June 30, 2028") is a fiscal year or a season, not a date.
    if (/\b(?:19|20)\d\d\s*(?:-|–|—|to|through)\s*$/i.test(t.slice(Math.max(0, m.index - 12), m.index))) return;
    if (/^\s*(?:-|–|—|to|through)\s*(?:[A-Za-z]+\.?\s+)?\d/.test(t.slice(m.index + m[0].length, m.index + m[0].length + 20))) return;
    const quote = quoteAt(t, m.index, m.index + m[0].length);
    if (!states(quote, start) || (end && !states(quote, end))) return;
    hits.push({
      start, end: end ?? null, phrase: m[0].trim(), quote,
      context: quote,
      index: m.index, weekdayMismatch: weekdayMismatches(weekdays),
    });
  };
  for (const m of t.matchAll(US)) {
    const [, w1, m1, d1, w2, m2, d2] = m;
    const mo1 = monthIndex(m1), mo2 = m2 ? monthIndex(m2) : mo1;
    const s = iso(mo1, Number(d1));
    const e = d2 ? iso(mo2, Number(d2)) : null;
    if (d2 && !e) continue;
    push(m, s, e, [{ date: s, stated: w1 }, { date: e, stated: w2 }]);
  }
  for (const m of t.matchAll(INTL)) {
    const [, w1, d1, m1, w2, d2, m2] = m;
    const mo2 = monthIndex(m2), mo1 = m1 ? monthIndex(m1) : mo2;
    const s = iso(mo1, Number(d1));
    const e = d2 ? iso(mo2, Number(d2)) : null;
    if (d2 && !e) continue;
    push(m, s, e, [{ date: s, stated: w1 }, { date: e, stated: w2 }]);
  }
  for (const m of t.matchAll(NUMERIC)) push(m, iso(Number(m[1]) - 1, Number(m[2])), null, []);

  // One phrase can match two patterns ("12 August 2027" inside "Sat 12 August 2027"):
  // keep the longest phrase per start position, then one hit per date range.
  hits.sort((a, b) => a.index - b.index || b.phrase.length - a.phrase.length);
  const out = [];
  for (const h of hits) {
    if (out.some((o) => h.index >= o.index && h.index < o.index + o.phrase.length)) continue;
    out.push(h);
  }
  return out;
}

/** "2027" with no day near it, ignoring copyright lines. Quotes only, never a date. */
export function bare2027Mentions(text, max = 3) {
  const t = String(text ?? "");
  const out = [];
  for (const m of t.matchAll(/\b2027\b/g)) {
    if (/(©|&copy;|copyright)\s*$/i.test(t.slice(Math.max(0, m.index - 15), m.index))) continue;
    out.push(quoteAt(t, m.index, m.index + 4, 80));
    if (out.length >= max) break;
  }
  return out;
}

/** JSON-LD Event nodes whose startDate is in 2027. */
export function jsonLd2027(html) {
  const out = [];
  for (const node of extractEvents(String(html ?? ""))) {
    const s = splitIsoDate(node.startDate);
    if (!s?.date?.startsWith(`${YEAR}-`)) continue;
    const e = splitIsoDate(node.endDate);
    const name = cleanText(typeof node.name === "string" ? node.name : "", 200);
    const quote = `JSON-LD Event "${name ?? ""}" startDate ${node.startDate}${node.endDate ? ` endDate ${node.endDate}` : ""}`;
    if (!states(quote, s.date)) continue;
    const end = e?.date && e.date > s.date ? e.date : null;
    out.push({ start: s.date, end, phrase: String(node.startDate), quote, context: name ?? "", name, index: -1, weekdayMismatch: [] });
  }
  return out;
}

const GENERIC = new Set(["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december", "monterey", "carmel", "pebble", "beach", "santa", "cruz", "county", "festival", "event", "events", "show", "day", "days", "week", "weekend", "classic", "california", "bay", "peninsula", "by", "sea", "grove", "pacific", "salinas"]);

/** Does the quote around a date (±120 chars) name this target? Distinctive
 *  words only: "Monterey" and "August" appear beside every date on a Car Week
 *  page. A wider window picked up other events' dates and page countdowns. */
export function namesTarget(context, targetName) {
  const words = normaliseTitle(targetName).split(" ").filter((w) => w.length >= 3);
  const distinctive = words.filter((w) => !GENERIC.has(w));
  const pool = distinctive.length ? distinctive : words;
  if (!pool.length) return false;
  const ctx = ` ${normaliseTitle(context)} `;
  const hit = pool.filter((w) => ctx.includes(` ${w} `)).length;
  return hit >= Math.ceil(pool.length / 2);
}

/**
 * One page → what it says about 2027 for one target.
 * @returns { outcome, dates, unnamedDates, mentions }
 */
export function analysePage({ html, text, targetName, maxDates = 3 }) {
  const all = [...jsonLd2027(html), ...findTextDates(text)];
  // One proposal per start date, ranges first; a single date inside a range
  // already found ("Concours Village, August 12–15 … Sunday, August 15") is
  // part of that range, not a second edition.
  const ranges = all.filter((d) => d.end);
  const unique = [...ranges, ...all.filter((d) => !d.end)]
    .filter((d, i, arr) => arr.findIndex((x) => x.start === d.start) === i)
    .filter((d) => d.end || !ranges.some((r) => d.start >= r.start && d.start <= r.end))
    .map((d) => ({ ...d, namesTarget: namesTarget(`${d.context} ${d.name ?? ""}`, targetName) }));
  // Only a date whose quote names the event is proposed. A date that does not
  // (another event in a sidebar, a countdown to the Concours) is reported in
  // the run file as `unnamedDates` and never queued.
  const strip = ({ context, index, name, ...d }) => d;
  const dates = unique.filter((d) => d.namesTarget).slice(0, maxDates).map(strip);
  const unnamedDates = unique.filter((d) => !d.namesTarget).map(strip);
  if (dates.length) return { outcome: "found", dates, unnamedDates, mentions: [] };
  const mentions = bare2027Mentions(text);
  return { outcome: mentions.length ? "mentions_2027_no_date" : "no_2027_date", dates: [], unnamedDates, mentions };
}
