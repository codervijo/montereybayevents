// 2027 date watch (v8.E) — scripts/date-watch/. Pure-function tests: no network.
// The promise under test: a date is taken only where the page states a day, a
// month and 2027 together; a bare "2027" is a mention, not a date.
import { describe, it, expect } from "vitest";
import { findTextDates, jsonLd2027, analysePage, bare2027Mentions, namesTarget, weekdayMismatches } from "../../scripts/date-watch/lib/dates.mjs";
import { buildWatchList, known2027 } from "../../scripts/date-watch/lib/watchlist.mjs";
import { buildDateCandidate, mergeDateCandidate, dateCandidateId, driftForMissingDate } from "../../scripts/date-watch/lib/candidate.mjs";
import { htmlToText } from "../../scripts/popups/lib/extract-llm.mjs";

const range = (text) => findTextDates(text).map((d) => [d.start, d.end]);

describe("text dates", () => {
  it("reads a single US-style date", () => {
    expect(range("The festival returns August 12, 2027 at the fairgrounds.")).toEqual([["2027-08-12", null]]);
  });
  it("reads same-month ranges with an en dash, a hyphen and abbreviations", () => {
    expect(range("Join us August 12–14, 2027.")).toEqual([["2027-08-12", "2027-08-14"]]);
    expect(range("Save the date: Aug. 7-8, 2027")).toEqual([["2027-08-07", "2027-08-08"]]);
    expect(range("Sept. 24 - 26, 2027")).toEqual([["2027-09-24", "2027-09-26"]]);
  });
  it("reads a cross-month range", () => {
    expect(range("September 30 – October 3, 2027")).toEqual([["2027-09-30", "2027-10-03"]]);
  });
  it("reads day-first dates and ranges", () => {
    expect(range("Next edition: 12 August 2027.")).toEqual([["2027-08-12", null]]);
    expect(range("12–14 August 2027")).toEqual([["2027-08-12", "2027-08-14"]]);
  });
  it("reads weekdays that match without a flag", () => {
    const [d] = findTextDates("Saturday, October 9, 2027");
    expect(d.start).toBe("2027-10-09");
    expect(d.weekdayMismatch).toEqual([]);
  });
  it("keeps a date whose stated weekday is wrong, and flags it", () => {
    // 12 August 2027 is a Thursday.
    const [d] = findTextDates("Saturday, August 12, 2027 — gates at 9am");
    expect(d.start).toBe("2027-08-12");
    expect(d.weekdayMismatch).toEqual([{ date: "2027-08-12", stated: "saturday", actual: "thursday" }]);
  });
  it("keeps the exact quote around the phrase", () => {
    const [d] = findTextDates("Our 70th festival is September 24-26, 2027 at the Monterey County Fairgrounds.");
    expect(d.quote).toContain("September 24-26, 2027");
    expect(d.quote).toContain("Monterey County Fairgrounds");
  });
  it("takes nothing from a bare year, a month and year, or 2026 dates", () => {
    expect(findTextDates("See you in 2027!")).toEqual([]);
    expect(findTextDates("Returning August 2027")).toEqual([]);
    expect(findTextDates("August 12-14, 2026. Tickets on sale now.")).toEqual([]);
  });
  it("skips either end of a range into another year (a fiscal year, a season)", () => {
    expect(findTextDates("For events to be held from July 1, 2026-June 30, 2027.")).toEqual([]);
    expect(findTextDates("For events to be held from July 1, 2027-June 30, 2028.")).toEqual([]);
  });
  it("refuses impossible dates and backwards ranges", () => {
    expect(findTextDates("February 30, 2027")).toEqual([]);
    expect(findTextDates("August 14-12, 2027")).toEqual([]);
  });
  it("never infers from a weekday pattern", () => {
    expect(findTextDates("Held the second Saturday of August each year; 2027 dates soon.")).toEqual([]);
  });
});

describe("JSON-LD", () => {
  const page = (start, end) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Festival", name: "Castroville Artichoke Festival", startDate: start, ...(end ? { endDate: end } : {}) })}</script>`;
  it("reads a 2027 Event startDate and endDate", () => {
    const [d] = jsonLd2027(page("2027-05-29T10:00:00-07:00", "2027-05-30"));
    expect([d.start, d.end]).toEqual(["2027-05-29", "2027-05-30"]);
    expect(d.quote).toContain("2027-05-29");
  });
  it("ignores a 2026 Event", () => {
    expect(jsonLd2027(page("2026-05-30"))).toEqual([]);
  });
});

describe("analysePage", () => {
  const run = (html, targetName = "Monterey Jazz Festival") => analysePage({ html, text: htmlToText(html), targetName });
  it("finds a dated page", () => {
    const a = run("<p>The Monterey Jazz Festival returns September 24–26, 2027.</p>");
    expect(a.outcome).toBe("found");
    expect(a.dates[0]).toMatchObject({ start: "2027-09-24", end: "2027-09-26", namesTarget: true });
  });
  it("calls a bare 2027 a mention, not a date", () => {
    const a = run("<p>Dates for 2027 will be announced soon.</p>");
    expect(a.outcome).toBe("mentions_2027_no_date");
    expect(a.dates).toEqual([]);
    expect(a.mentions[0]).toContain("2027");
  });
  it("reports a 2026-only page as no 2027 date", () => {
    expect(run("<p>September 25-27, 2026 · © 2026</p>").outcome).toBe("no_2027_date");
  });
  it("ignores a copyright year", () => {
    expect(bare2027Mentions("© 2027 Monterey Jazz Festival")).toEqual([]);
  });
  it("proposes only dates whose quote names the event; reports the rest", () => {
    const html = "<p>GRIDLIFE Laguna returns May 14-16, 2027.</p><p>" + "x ".repeat(400) + "</p><p>Trans Am Laguna Seca SpeedTour: June 4-6, 2027.</p>";
    const a = run(html, "Laguna Seca SpeedTour");
    expect(a.dates.map((d) => d.start)).toEqual(["2027-06-04"]);
    expect(a.unnamedDates.map((d) => d.start)).toEqual(["2027-05-14"]);
  });
  it("does not match on generic place words", () => {
    expect(namesTarget("Monterey County Fair, Monterey", "Monterey Jazz Festival")).toBe(false);
    expect(namesTarget("events from July 1 to June 30", "Pacific Grove 4th of July Celebration")).toBe(false);
    expect(namesTarget("the 70th Monterey Jazz Festival", "Monterey Jazz Festival")).toBe(true);
  });
  it("weekday check", () => {
    expect(weekdayMismatches([{ date: "2027-01-01", stated: "Fri" }])).toEqual([]);
  });
});

describe("watch list", () => {
  const data = {
    regionalEvents: [
      { slug: "recurs", name: "Recurs", recurrence: "annual", officialWebsite: "https://a.example/" },
      { slug: "dated", name: "Dated", recurrence: "annual", nextEdition: { start: "2027-09-01", source: "x" }, officialWebsite: "https://b.example/" },
      { slug: "once", name: "Once", officialWebsite: "https://c.example/" },
      { slug: "carried", name: "Carried" },
    ],
    carried2027: [{ slug: "recurs" }, { slug: "carried" }, { slug: "dated" }],
    regionalEvents2027: [{ slug: "tba", name: "TBA", officialWebsite: "https://d.example/" }, { slug: "has", name: "Has", start: "2027-03-01" }],
    schedule: [{ events: [{ title: "Kick-Off", url: "https://e.example/" }] }, { events: [{ title: "Kick-Off", url: "https://e.example/" }, { title: "Rally" }] }],
  };
  it("picks recurring-undated 2026 rows, undated 2027 rows and unique Car Week titles", () => {
    const w = buildWatchList(data);
    expect(w.map((t) => [t.group, t.key.slug ?? t.key.title])).toEqual([["a", "recurs"], ["a", "carried"], ["b", "tba"], ["c", "Kick-Off"], ["c", "Rally"]]);
    expect(w.find((t) => t.key.slug === "carried").url).toBeNull();
  });
  it("lists the 2027 dates already on the site", () => {
    expect(known2027({ regionalEvents: data.regionalEvents, listings2027: [{ slug: "has", name: "Has", start: "2027-03-01" }] }).map((k) => k.ref)).toEqual(["has", "dated"]);
  });
});

describe("date-update candidate", () => {
  const target = { group: "a", file: "src/data/events-2026.ts", key: { slug: "monterey-jazz-festival" }, name: "Monterey Jazz Festival", city: "Monterey" };
  const found = { start: "2027-09-24", end: "2027-09-26", quote: "returns September 24-26, 2027", namesTarget: true, weekdayMismatch: [] };
  const c = buildDateCandidate(target, found, "https://montereyjazz.org/", "2027-01-01T00:00:00Z");
  it("has a stable id from target and start date", () => {
    expect(c.id).toBe(dateCandidateId(target, "2027-09-24"));
    expect(c.id).not.toBe(dateCandidateId(target, "2027-09-25"));
  });
  it("is a NEEDS_REVIEW date-update with organizer evidence", () => {
    expect(c).toMatchObject({ kind: "date-update", status: "NEEDS_REVIEW", target: { file: "src/data/events-2026.ts", slug: "monterey-jazz-festival" }, proposedStart: "2027-09-24", proposedEnd: "2027-09-26" });
    expect(c.evidence[0]).toMatchObject({ kind: "organizer", url: "https://montereyjazz.org/" });
  });
  it("refreshes an unreviewed candidate, records drift on a reviewed one", () => {
    const fresh = buildDateCandidate(target, { ...found, end: "2027-09-27" }, "https://montereyjazz.org/", "2027-01-02T00:00:00Z");
    expect(mergeDateCandidate(c, fresh, "t").proposedEnd).toBe("2027-09-27");
    const reviewed = { ...c, status: "VERIFIED" };
    const m = mergeDateCandidate(reviewed, fresh, "t");
    expect(m.proposedEnd).toBe("2027-09-26");
    expect(m.sourceDrift.fields).toEqual({ proposedEnd: "2027-09-27" });
    expect(driftForMissingDate(reviewed, ["2027-10-01"], "u", "t").sourceDrift.fields).toEqual({ proposedStart: ["2027-10-01"] });
    expect(driftForMissingDate(reviewed, ["2027-09-24"], "u", "t")).toBe(reviewed);
  });
});

describe("one proposal per edition", () => {
  it("folds single dates inside a found range into the range", () => {
    const html = "<p>Concours Village is open August 12–15, 2027. The Concours itself is Sunday, August 15, 2027.</p>";
    const a = analysePage({ html, text: htmlToText(html), targetName: "Concours Village" });
    expect(a.dates.map((d) => [d.start, d.end])).toEqual([["2027-08-12", "2027-08-15"]]);
  });
});
