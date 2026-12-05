/**
 * Visitor-guide content checks — run with `pnpm check:content` (Node 24, no extra packages).
 * Guards: Mela dates only with a recorded official source; no dead internal links; slots
 * wired; SEO lengths; safe JSON-LD; valid .ics; countdown and location helpers.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { melaEdition, SNAN_SLUGS } from "../lib/content/edition.ts";
import { getSnanDays, sortSnanDays } from "../lib/content/snan.ts";
import { snanDayGuide } from "../lib/content/snan-day-guide.ts";
import { guideIndex, guides, publicPaths } from "../lib/content/guides.ts";
import { melaHelplines, nationalHelplines, telHref } from "../lib/content/help.ts";
import type { Block, Guide } from "../lib/content/types.ts";
import { parseInline, isSafeHref } from "../lib/legal/inline.ts";
import { notices } from "../lib/legal/index.ts";
import { buildIcs, escapeIcsText, googleCalendarUrl, nextDay } from "../lib/calendar.ts";
import { daysBetween, istDate, nextEvent } from "../lib/countdown.ts";
import { serializeJsonLd } from "../lib/seo.ts";
import { locationMessage } from "../lib/location-message.ts";

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** Slots each page provides (keep in sync with the page files). */
const SLOTS: Record<string, string[]> = {
  "/snan-dates": ["snan-table"],
  "/help": ["helplines", "share-location"],
};
const SNAN_DAY_SLOTS = ["snan-date"];

const allGuides: Guide[] = [...guides, ...getSnanDays().map(snanDayGuide)];
const legalPaths = ["/legal", "/hi/legal", ...notices.flatMap((n) => [`/legal/${n.slug}`, `/hi/legal/${n.slug}`])];
const knownPaths = new Set([...publicPaths(), ...legalPaths]);

function blockTexts(b: Block): string[] {
  switch (b.type) {
    case "p":
    case "callout":
      return [b.text, ...("title" in b && b.title ? [b.title] : [])];
    case "ul":
    case "ol":
    case "checklist":
      return b.items;
    case "table":
      return [b.caption, ...b.head, ...b.rows.flat()];
    case "slot":
      return [];
  }
}

function guideTexts(g: Guide): string[] {
  return [g.lead, ...g.sections.flatMap((s) => s.blocks.flatMap(blockTexts)), ...g.faqs.flatMap((f) => [f.q, f.a])];
}

// ── Facts ────────────────────────────────────────────────────────────────────

test("Mela dates are ISO or null, and any date needs the official notice recorded", () => {
  const dates = [melaEdition.startDate, melaEdition.endDate, ...Object.values(melaEdition.bathingDates)];
  for (const d of dates) if (d !== null) assert.match(d, ISO);
  assert.deepEqual(Object.keys(melaEdition.bathingDates).sort(), [...SNAN_SLUGS].sort());
  if (dates.some((d) => d !== null)) {
    assert.ok(melaEdition.sourceNotice, "sourceNotice is required once any date is filled in");
    assert.match(melaEdition.sourceUrl ?? "", /^https:\/\//, "sourceUrl (https) is required once any date is filled in");
    assert.match(melaEdition.checkedOn ?? "", ISO, "checkedOn is required once any date is filled in");
  }
  if (melaEdition.startDate && melaEdition.endDate) {
    for (const d of Object.values(melaEdition.bathingDates)) {
      if (d) assert.ok(d >= melaEdition.startDate && d <= melaEdition.endDate, `${d} lies outside the Mela dates`);
    }
  }
});

test("Mela-specific helplines stay empty until supplied; numbers are digits only", () => {
  for (const h of [...nationalHelplines, ...melaHelplines]) {
    if (h.number !== null) assert.match(h.number, /^\+?\d{3,13}$/, h.label);
  }
  assert.equal(telHref("+91 81234-56789"), "tel:+918123456789");
  assert.equal(nationalHelplines.filter((h) => h.primary).length, 1, "exactly one primary helpline");
});

test("no page claims a fact check without a date and sources", () => {
  for (const g of allGuides) {
    if (g.factCheck.checkedOn) assert.match(g.factCheck.checkedOn, ISO, g.path);
    for (const s of g.factCheck.sources) assert.match(s.href, /^https:\/\//, `${g.path}: ${s.label}`);
  }
});

// ── Links, slots, SEO ────────────────────────────────────────────────────────

test("every internal link in guide content points to a page that exists", () => {
  for (const g of allGuides) {
    const hrefs = [
      ...guideTexts(g).flatMap((t) => parseInline(t).flatMap((tok) => (tok.type === "link" ? [tok.href] : []))),
      ...g.related.map((r) => r.href),
      ...g.trail.map((t) => t.href),
    ];
    for (const href of hrefs) {
      assert.ok(isSafeHref(href), `${g.path}: unsafe href ${href}`);
      if (href.startsWith("/")) {
        const path = href.split("#")[0];
        assert.ok(knownPaths.has(path), `${g.path}: dead link ${href}`);
      }
    }
  }
  for (const card of guideIndex.filter((c) => c.available)) assert.ok(knownPaths.has(card.href), card.href);
  for (const card of guideIndex.filter((c) => !c.available)) assert.ok(!knownPaths.has(card.href), `${card.href} exists now: mark it available`);
});

test("every slot a page uses is provided by that page", () => {
  for (const g of allGuides) {
    const used = g.sections.flatMap((s) => s.blocks.flatMap((b) => (b.type === "slot" ? [b.name] : [])));
    const provided = g.path.startsWith("/snan-dates/") ? SNAN_DAY_SLOTS : (SLOTS[g.path] ?? []);
    for (const name of used) assert.ok(provided.includes(name), `${g.path}: slot "${name}" not provided`);
  }
});

test("titles, descriptions and ids fit search and anchor rules", () => {
  const paths = new Set<string>();
  for (const g of allGuides) {
    assert.ok(!paths.has(g.path), `duplicate path ${g.path}`);
    paths.add(g.path);
    assert.ok(g.metaTitle.length <= 70, `${g.path}: metaTitle ${g.metaTitle.length} chars`);
    assert.ok(g.description.length >= 70 && g.description.length <= 200, `${g.path}: description ${g.description.length} chars`);
    assert.match(g.updated, ISO);
    const ids = g.sections.map((s) => s.id);
    assert.equal(new Set(ids).size, ids.length, `${g.path}: duplicate section id`);
    for (const id of ids) assert.match(id, /^[a-z0-9-]+$/, `${g.path}: id ${id}`);
    assert.ok(!ids.includes("faq"), `${g.path}: "faq" id is reserved`);
  }
});

test("snan days sort by date when known and keep list order otherwise", () => {
  const sorted = sortSnanDays([
    { n: "a", date: null },
    { n: "b", date: "2027-02-06" },
    { n: "c", date: null },
    { n: "d", date: "2027-01-15" },
  ]);
  assert.deepEqual(sorted.map((s) => s.n), ["d", "b", "a", "c"]);
  assert.equal(getSnanDays().length, 6);
});

// ── Helpers ──────────────────────────────────────────────────────────────────

test("JSON-LD can't break out of its script tag", () => {
  const ls = String.fromCharCode(0x2028);
  const input = { a: "</script><script>alert(1)</script>", b: "x & y", c: `line${ls}break` };
  const out = serializeJsonLd(input);
  assert.ok(!out.includes("<") && !out.includes(">") && !out.includes("&") && !out.includes(ls));
  assert.deepEqual(JSON.parse(out), input);
});

test(".ics is RFC 5545 shaped: CRLF, escaped text, folded lines, exclusive end date", () => {
  assert.equal(nextDay("2027-01-31"), "2027-02-01");
  assert.equal(nextDay("2026-12-31"), "2027-01-01");
  assert.equal(nextDay("2028-02-28"), "2028-02-29");
  assert.equal(escapeIcsText("a,b;c\\d\ne"), "a\\,b\\;c\\\\d\\ne");
  const ics = buildIcs(
    [
      {
        uid: "x@test",
        title: "Mauni Amavasya: Magh Mela snan",
        description: "A long description, with commas; and semicolons, that goes on well past seventy-five octets ॐ",
        location: "Triveni Sangam, Prayagraj",
        date: "2027-02-06",
        url: "https://example.org/snan-dates/mauni-amavasya",
      },
    ],
    { calendarName: "Test", stamp: "2026-12-06" },
  );
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n") && ics.endsWith("END:VCALENDAR\r\n"));
  assert.ok(!/[^\r]\n/.test(ics), "only CRLF line breaks");
  assert.ok(ics.includes("DTSTART;VALUE=DATE:20270206\r\nDTEND;VALUE=DATE:20270207"));
  assert.ok(ics.includes("DTSTAMP:20261206T000000Z"));
  for (const line of ics.split("\r\n")) assert.ok(new TextEncoder().encode(line).length <= 75, `long line: ${line}`);
  assert.throws(() => nextDay("2027-13-40"));
  const g = new URL(googleCalendarUrl({ uid: "u", title: "T", description: "D", location: "L", date: "2027-01-15", url: "https://e.org" }));
  assert.equal(g.hostname, "calendar.google.com");
  assert.equal(g.searchParams.get("dates"), "20270115/20270116");
});

test("countdown uses the date in India, not UTC", () => {
  assert.equal(istDate(Date.parse("2027-01-14T18:29:00Z")), "2027-01-14");
  assert.equal(istDate(Date.parse("2027-01-14T18:30:00Z")), "2027-01-15");
  assert.equal(daysBetween("2027-01-01", "2027-02-06"), 36);
  const events = [
    { name: "a", date: "2027-01-15" },
    { name: "b", date: "2027-02-06" },
  ];
  assert.equal(nextEvent(events, "2027-01-15")?.daysLeft, 0);
  assert.equal(nextEvent(events, "2027-01-16")?.name, "b");
  assert.equal(nextEvent(events, "2027-03-01"), null);
});

test("location message is built from validated coordinates only", () => {
  assert.equal(
    locationMessage(25.4245, 81.8857, 12.4),
    "I am here at the Magh Mela (accurate to about 12 m): https://www.google.com/maps?q=25.42450,81.88570",
  );
  assert.throws(() => locationMessage(Number.NaN, 0));
  assert.throws(() => locationMessage(91, 0));
});
