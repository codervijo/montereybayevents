/**
 * A found 2027 date as a review-queue candidate (data/popups/candidates/),
 * in the pop-ups candidate shape plus `kind: "date-update"`. It proposes a
 * change to one row of site data; it changes nothing itself. The operator
 * reviews it and edits the data file by hand.
 */
import { candidateId, slugify } from "../../popups/lib/candidate.mjs";

export const SOURCE_ID = "date-watch";

/** Stable across reruns: the same target and start date is the same file. */
export const dateCandidateId = (target, start) =>
  candidateId(SOURCE_ID, `${target.file}|${target.key.slug ?? `title:${target.key.title}`}|${start}`);

export function buildDateCandidate(target, found, pageUrl, now) {
  const id = dateCandidateId(target, found.start);
  const viaJsonLd = found.quote.startsWith("JSON-LD");
  const flags = [];
  for (const w of found.weekdayMismatch ?? []) flags.push(`page says ${w.stated} but ${w.date} is a ${w.actual}`);
  return {
    schema: 1,
    kind: "date-update",
    id,
    slug: slugify(`${target.name} 2027 date`),
    status: "NEEDS_REVIEW",
    target: { file: target.file, ...target.key },
    name: target.name,
    proposedStart: found.start,
    proposedEnd: found.end ?? null,
    quote: found.quote,
    flags,
    weekdayMismatch: found.weekdayMismatch ?? [],
    categories: [],
    matchedTerms: [],
    familyTerms: [],
    description: null,
    sourceDescription: null,
    venue: null,
    // The place is the target row's, not the page's: a date update does not
    // move the event. Recorded so the reviewer can mark it VERIFIED.
    city: target.city ?? null,
    start: { date: found.start, time: null },
    end: found.end ? { date: found.end, time: null } : null,
    whenNotes: [],
    admission: null,
    organizer: null,
    officialUrl: pageUrl,
    sourceUrls: [{ sourceId: SOURCE_ID, url: pageUrl }],
    image: null,
    recurrence: { kind: "recurring", occurrences: null, basis: `watched: ${target.group === "c" ? "Car Week 2026 schedule" : "recurring event"} with no 2027 date on the site` },
    cancelledAtSource: false,
    provenance: {
      start: viaJsonLd ? "jsonld:startDate" : "page text (quote states day, month and year)",
      ...(found.end ? { end: viaJsonLd ? "jsonld:endDate" : "page text (quote states day, month and year)" } : {}),
      ...(target.city ? { city: `site data: ${target.file} (the target row)` } : {}),
    },
    confidence: { score: null, basis: "date-update: the reviewer checks the quote against the organiser page" },
    discoveredAt: now,
    lastSeenAt: now,
    lastVerifiedAt: null,
    duplicateOf: null,
    evidence: [{ kind: "organizer", url: pageUrl, addedAt: now, by: SOURCE_ID }],
    reviewNotes: "",
    statusHistory: [{ status: "NEEDS_REVIEW", at: now, by: SOURCE_ID, note: "2027 date stated on the organiser page" }],
  };
}

const OPEN = ["DISCOVERED", "NEEDS_REVIEW"];
const REFRESH = ["proposedEnd", "end", "quote", "flags", "weekdayMismatch", "officialUrl", "provenance"];

/**
 * Same as the pop-ups pipeline's mergeCandidate: an unreviewed candidate is
 * refreshed from the page; once a human has acted, a change at the source is
 * written to `sourceDrift` and not applied.
 */
export function mergeDateCandidate(existing, fresh, now) {
  const sourceUrls = [...existing.sourceUrls];
  for (const s of fresh.sourceUrls) if (!sourceUrls.some((x) => x.sourceId === s.sourceId && x.url === s.url)) sourceUrls.push(s);
  const next = { ...existing, sourceUrls, lastSeenAt: now };
  if (OPEN.includes(existing.status)) {
    for (const f of REFRESH) next[f] = fresh[f];
    return next;
  }
  const changed = ["proposedEnd"].filter((f) => JSON.stringify(existing[f] ?? null) !== JSON.stringify(fresh[f] ?? null));
  if (changed.length) next.sourceDrift = { at: now, fields: Object.fromEntries(changed.map((f) => [f, fresh[f] ?? null])), quote: fresh.quote };
  return next;
}

/** A reviewed candidate whose date the page no longer states, while it now
 *  states another: drift on the reviewed one (the new date is queued on its own). */
export function driftForMissingDate(existing, foundStarts, pageUrl, now) {
  if (OPEN.includes(existing.status) || !foundStarts.length || foundStarts.includes(existing.proposedStart)) return existing;
  return { ...existing, sourceDrift: { at: now, fields: { proposedStart: foundStarts }, note: `${pageUrl} no longer states ${existing.proposedStart}` } };
}
