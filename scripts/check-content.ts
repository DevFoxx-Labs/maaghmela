/**
 * Visitor-guide content checks — run with `pnpm check:content` (Node 24, no extra packages).
 * Guards: Mela dates only with a recorded source (snan days labelled provisional until the official notice); no dead internal links; slots
 * wired; SEO lengths; safe JSON-LD; valid .ics; countdown and location helpers.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { melaEdition, SNAN_SLUGS } from "../lib/content/edition.ts";
import { getSnanDays, snanFactCheck, sortSnanDays } from "../lib/content/snan.ts";
import { snanDayGuide } from "../lib/content/snan-day-guide.ts";
import { akharaGuides, guideIndex, guides, interestGuides, peopleGuides, publicPaths, storyGuides } from "../lib/content/guides.ts";
import { stayGuide } from "../lib/content/stay.ts";
import { facilitiesGuide } from "../lib/content/facilities.ts";
import { experiencesGuide } from "../lib/content/experiences.ts";
import { melaCityGuide } from "../lib/content/mela-city.ts";
import { calendarGuide } from "../lib/content/mela-calendar.ts";
import { discoverBrief, discoverFaqs, discoverIntro } from "../lib/content/discover.ts";
import { sections } from "../lib/content/sections.ts";
import { PRINT_PATHS } from "../lib/print/content.ts";
import { buildSearchIndex } from "../lib/search.ts";
import { MAX_QUERY, normalise, queryTokens, searchEntries } from "../lib/search-match.ts";
import { PEOPLE_PATH, PEOPLE_TITLES_PATH, people, peoplePath } from "../lib/content/people.ts";
import { peopleHi } from "../lib/content/people-i18n.ts";
import { personGuide } from "../lib/content/person-guide.ts";
import { peopleHubEn } from "../lib/content/people-hub.ts";
import { peopleHubHi } from "../lib/content/hi/people-hub.ts";
import { peopleTitlesGuide } from "../lib/content/people-titles.ts";
import { peopleTitlesGuideHi } from "../lib/content/hi/people-titles.ts";
import { peopleComingSoon, peopleHubFactCheck, peopleIntro, recogniseRows, timelineEvents, whoToAskRows } from "../lib/content/people-hub.ts";
import { akharaPath, akharas } from "../lib/content/akharas.ts";
import { helpGuide, melaHelplines, melaSeva, nationalHelplines, reportChannels, telHref } from "../lib/content/help.ts";
import { freshness, isExpired, sourcedProblems, type Sourced } from "../lib/content/sourced.ts";
import type { Block, Guide } from "../lib/content/types.ts";
import { parseInline, isSafeHref } from "../lib/legal/inline.ts";
import { notices } from "../lib/legal/index.ts";
import { buildIcs, escapeIcsText, googleCalendarUrl, nextDay } from "../lib/calendar.ts";
import { daysBetween, istDate, melaCountdown, nextEvent, pathProgress, splitDuration } from "../lib/countdown.ts";
import { serializeJsonLd } from "../lib/seo.ts";
import { locationMessage } from "../lib/location-message.ts";
import { directionsUrl, placePath, places } from "../lib/content/places.ts";
import { placeGuide } from "../lib/content/place-guide.ts";
import { placeDetails } from "../lib/content/place-details/index.ts";
import { PLACE_ROUTES } from "../lib/map/place-routes.ts";
import { distanceKm, roughDistance, sortByDistance } from "../lib/geo.ts";
import { formatIndianPhone, normaliseHours, normalisePhone, supportContact, whatsappUrl } from "../lib/support.ts";
import { activeTabHref } from "../lib/nav.ts";
import { MAX_SISTER_LINKS, SISTER_SITE, sisterLinkFor, sisterLinks } from "../lib/content/sister-sites.ts";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** Slots each page provides (keep in sync with the page files). */
const SLOTS: Record<string, string[]> = {
  "/snan-dates": ["snan-table"],
  "/help": ["helplines", "report-router", "share-location"],
  "/guides/facilities": ["facility-finder"],
  "/calendar": ["snan-table"],
};
const SNAN_DAY_SLOTS = ["snan-date", "plan-ghats", "plan-traffic", "plan-return", "plan-water", "plan-access"];
const PLACE_SLOTS = ["directions", "location"];

const allGuides: Guide[] = [
  ...guides,
  ...akharaGuides,
  ...peopleGuides,
  ...interestGuides,
  ...storyGuides,
  ...getSnanDays().map(snanDayGuide),
  ...places.map(placeGuide),
];
const legalPaths = ["/legal", "/hi/legal", ...notices.flatMap((n) => [`/legal/${n.slug}`, `/hi/legal/${n.slug}`])];
// Print sheets (WP-10) are real pages, linked from Help, but noindex and not in the sitemap.
const knownPaths = new Set([...publicPaths(), ...legalPaths, ...PRINT_PATHS]);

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
    assert.ok(melaEdition.startDate <= melaEdition.endDate, "startDate is after endDate");
    for (const d of Object.values(melaEdition.bathingDates)) {
      if (d) assert.ok(d >= melaEdition.startDate && d <= melaEdition.endDate, `${d} lies outside the Mela dates`);
    }
  }
});

test("snan days: 'official' needs the official notice; provisional dates are labelled and never stamped as checked", () => {
  assert.ok(["provisional", "official"].includes(melaEdition.bathingDatesStatus));
  if (melaEdition.bathingDatesStatus === "official") {
    assert.ok(melaEdition.bathingSourceNotice, "bathingSourceNotice is required for official snan dates");
    assert.match(melaEdition.bathingSourceUrl ?? "", /^https:\/\//, "bathingSourceUrl (https) is required for official snan dates");
  } else {
    assert.equal(snanFactCheck().checkedOn, null, "provisional snan dates must not show 'checked against official sources'");
    const dated = getSnanDays().filter((d) => d.date);
    for (const d of dated) assert.match(snanDayGuide(d).lead, /provisional/i, `${d.slug} lead must say the date is provisional`);
  }
  // Snan dates must be in order of the calendar as traditionally observed.
  const order = SNAN_SLUGS.map((s) => melaEdition.bathingDates[s]).filter((d): d is string => d !== null);
  assert.deepEqual([...order].sort(), order, "snan dates are out of their traditional order");
});

test("Mela-specific helplines stay empty until supplied; numbers are digits only", () => {
  for (const h of [...nationalHelplines, ...melaHelplines]) {
    if (h.number !== null) assert.match(h.number, /^\+?\d{3,13}$/, h.label);
  }
  assert.equal(telHref("+91 81234-56789"), "tel:+918123456789");
  assert.equal(nationalHelplines.filter((h) => h.primary).length, 1, "exactly one primary helpline");
});

// ── Sourced facts (F3) ───────────────────────────────────────────────────────

/** Every Sourced fact in the content. Add new ones here (facilities, updates…) as they arrive. */
const sourcedFacts: [string, Sourced][] = [
  ...melaHelplines.map((h): [string, Sourced] => [`melaHelplines: ${h.label}`, h]),
  ["melaSeva", melaSeva],
  ...reportChannels.map((c): [string, Sourced] => [`reportChannels: ${c.id}`, c.fact]),
];

test("sourced facts follow the rules and none has expired (the daily CI run catches expiry)", () => {
  const today = istDate(Date.now());
  for (const [name, fact] of sourcedFacts) assert.deepEqual(sourcedProblems(fact, today), [], name);
});

test("sourced-fact rules really catch bad facts", () => {
  const today = "2027-01-20";
  const ok: Sourced = { status: "official", source: { label: "Notice", href: "https://example.gov.in" }, checkedOn: "2027-01-10", validUntil: "2027-03-06" };
  assert.deepEqual(sourcedProblems(ok, today), []);
  assert.equal(sourcedProblems({ ...ok, source: null }, today).length, 1, "official without source");
  assert.equal(sourcedProblems({ ...ok, source: { label: "x", href: "http://x.in" } }, today).length, 1, "http source");
  assert.equal(sourcedProblems({ ...ok, checkedOn: "10/01/2027" }, today).length, 1, "bad date");
  assert.equal(sourcedProblems({ ...ok, checkedOn: "2027-02-01" }, today).length, 1, "checked in the future");
  assert.equal(sourcedProblems({ ...ok, validUntil: "2027-01-19" }, today).length, 1, "expired");
  assert.equal(sourcedProblems({ ...ok, status: "field-verified", checkedOn: null }, today).length, 1, "field-verified unchecked");
  assert.equal(sourcedProblems({ status: "unpublished", source: null, checkedOn: "2027-01-10" }, today).length, 1, "unpublished but checked");
  assert.ok(isExpired({ ...ok, validUntil: "2027-01-19" }, today));
  assert.ok(!isExpired({ ...ok, validUntil: "2027-01-20" }, today), "valid through the last day");
  assert.equal(freshness({ status: "unpublished", source: null, checkedOn: null }).tone, "pending");
});

test("a Mela helpline with a number must come from an official source (High risk)", () => {
  for (const h of melaHelplines) {
    if (h.number === null) assert.equal(h.status, "unpublished", `${h.label}: no number means unpublished`);
    else {
      assert.ok(h.status === "official" || h.status === "field-verified", `${h.label}: a number needs an official source`);
      assert.ok(h.source, `${h.label}: source required`);
    }
  }
  if (melaSeva.number !== null) assert.match(melaSeva.number, /^\+?\d{3,13}$/, "Mela Seva number");
  if (melaSeva.number || melaSeva.appUrl) assert.equal(melaSeva.status, "official", "Mela Seva details need the official notice as source");
  if (melaSeva.appUrl) assert.match(melaSeva.appUrl, /^https:\/\//);
});

test("who-to-call cards: unique, actionable, official links only", () => {
  const ids = reportChannels.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate card id");
  const anchors = new Set(helpGuide.sections.map((s) => s.id));
  const officialHosts = new Set(
    reportChannels.flatMap((c) => (c.fact.source ? [new URL(c.fact.source.href).host] : [])).concat(melaSeva.appUrl ? [new URL(melaSeva.appUrl).host] : []),
  );
  for (const c of reportChannels) {
    assert.ok(c.situation && c.advice, c.id);
    // A card with no button must still tell people what to do (Mela Seva before it's published).
    if (c.actions.length === 0) assert.match(c.advice, /until then/i, `${c.id}: no action and no fallback advice`);
    for (const a of c.actions) {
      if (a.kind === "call") assert.match(a.number, /^\+?\d{3,13}$/, `${c.id}: ${a.number}`);
      else if (a.href.startsWith("#")) assert.ok(anchors.has(a.href.slice(1)), `${c.id}: anchor ${a.href} missing on /help`);
      else if (a.href.startsWith("/")) assert.ok(knownPaths.has(a.href), `${c.id}: ${a.href} is not a built page`);
      else {
        assert.match(a.href, /^https:\/\//, `${c.id}: ${a.href}`);
        assert.ok(officialHosts.has(new URL(a.href).host), `${c.id}: ${a.href} is not one of the official sources on the cards`);
      }
    }
  }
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
    const provided = g.path.startsWith("/snan-dates/")
      ? SNAN_DAY_SLOTS
      : g.path.startsWith("/places/")
        ? PLACE_SLOTS
        : (SLOTS[g.path] ?? []);
    for (const name of used) assert.ok(provided.includes(name), `${g.path}: slot "${name}" not provided`);
  }
});

test("long-form place guides: real place, one location slot, routes + written directions match, sources https", () => {
  for (const [slug, d] of Object.entries(placeDetails)) {
    assert.ok(places.some((p) => p.slug === slug), `${slug}: no such place`);
    const slots = d.sections.flatMap((s) => s.blocks.filter((b) => b.type === "slot" && b.name === "location"));
    assert.equal(slots.length, 1, `${slug}: needs exactly one location slot`);
    const routes = PLACE_ROUTES[slug] ?? [];
    assert.ok(routes.length > 0, `${slug}: no prebuilt routes (run scripts/map/place-routes.ts)`);
    for (const dir of d.directions) {
      assert.ok(routes.some((r) => r.id === dir.id), `${slug}: directions "${dir.id}" have no route`);
      assert.ok(dir.steps.length >= 2, `${slug}: directions "${dir.id}" too short`);
    }
    for (const r of routes) {
      assert.ok(r.km > 0 && r.km < 40 && r.line.length >= 2, `${slug}: bad route ${r.id}`);
      for (const [lng, lat] of r.line) assert.ok(lng > 81.6 && lng < 82.1 && lat > 25.3 && lat < 25.6, `${slug}: route ${r.id} leaves Prayagraj`);
    }
    for (const s of d.sources) assert.match(s.href, /^https:\/\//, `${slug}: source ${s.label}`);
    // Never state hours/fees as fact on these pages (no official source): they must say "check locally".
    const text = JSON.stringify(d.sections) + JSON.stringify(d.faqs);
    assert.doesNotMatch(text, /₹\s?\d/, `${slug}: prices need an official source`);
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

test("home countdown: opens at 00:00 IST, counts to the next snan day while live, then ends", () => {
  const edition = {
    startDate: "2027-01-15",
    endDate: "2027-03-06",
    snanDays: [
      { slug: "b", date: "2027-02-06" },
      { slug: "a", date: "2027-01-15" },
      { slug: "c", date: "2027-03-06" },
    ],
  };
  assert.deepEqual(splitDuration(90_061_000), { days: 1, hours: 1, minutes: 1, seconds: 1 });
  assert.deepEqual(splitDuration(-5), { days: 0, hours: 0, minutes: 0, seconds: 0 });

  // 1 s before midnight IST on the opening day (= 18:29:59 UTC the day before).
  const before = melaCountdown(Date.parse("2027-01-14T18:29:59Z"), edition);
  assert.equal(before.phase, "before");
  assert.deepEqual(before.phase === "before" && before.remaining, { days: 0, hours: 0, minutes: 0, seconds: 1 });
  const early = melaCountdown(Date.parse("2026-12-07T06:30:00Z"), edition);
  assert.equal(early.phase === "before" && early.remaining.days, 38);

  const opening = melaCountdown(Date.parse("2027-01-14T18:30:00Z"), edition);
  assert.equal(opening.phase, "live");
  if (opening.phase === "live") {
    assert.equal(opening.day, 1);
    assert.equal(opening.totalDays, 51);
    assert.equal(opening.today?.slug, "a", "snan days are sorted by date");
    assert.equal(opening.next?.slug, "b");
  }
  const lastDay = melaCountdown(Date.parse("2027-03-06T12:00:00Z"), edition);
  assert.ok(lastDay.phase === "live" && lastDay.today?.slug === "c" && lastDay.next === null);
  assert.equal(melaCountdown(Date.parse("2027-03-06T18:30:00Z"), edition).phase, "ended");
  assert.equal(melaCountdown(0, { ...edition, startDate: null }).phase, "unknown");

  const dates = ["2027-01-15", "2027-01-25", "2027-02-04"];
  assert.equal(pathProgress(Date.parse("2027-01-01T00:00:00Z"), dates), 0);
  assert.equal(pathProgress(Date.parse("2027-01-19T18:30:00Z"), dates), 0.25, "half way to the 2nd of 3 dates");
  assert.equal(pathProgress(Date.parse("2027-03-01T00:00:00Z"), dates), 1);
});

test("location message is built from validated coordinates only", () => {
  assert.equal(
    locationMessage(25.4245, 81.8857, 12.4),
    "I am here at the Magh Mela (accurate to about 12 m): https://www.google.com/maps?q=25.42450,81.88570",
  );
  assert.throws(() => locationMessage(Number.NaN, 0));
  assert.throws(() => locationMessage(91, 0));
});

// ── Places, near me, support contact, bottom tabs ───────────────────────────

test("places: unique slugs, coordinates inside Prayagraj, directions by name only", () => {
  const slugs = places.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const p of places) {
    assert.match(p.slug, /^[a-z0-9-]+$/);
    assert.ok(p.coords.lat > 25.35 && p.coords.lat < 25.55, `${p.slug} lat outside Prayagraj`);
    assert.ok(p.coords.lng > 81.75 && p.coords.lng < 82.0, `${p.slug} lng outside Prayagraj`);
    const url = new URL(directionsUrl(p));
    assert.equal(url.hostname, "www.google.com");
    assert.equal(url.searchParams.get("destination"), p.mapsQuery);
    assert.ok(!/\d+\.\d{3,}/.test(url.search), "directions must not use our approximate coordinates");
    assert.ok(knownPaths.has(placePath(p.slug)));
  }
});

test("near me: haversine distance, rough rounding, nearest first", () => {
  const sangam = { lat: 25.4236, lng: 81.8862 };
  const km = distanceKm(sangam, { lat: 25.4436, lng: 81.8862 }); // 0.02° north ≈ 2.22 km
  assert.ok(km > 2.2 && km < 2.25, String(km));
  assert.equal(distanceKm(sangam, sangam), 0);
  assert.equal(roughDistance(0.4), "under 1 km");
  assert.equal(roughDistance(2.22), "about 2 km");
  assert.equal(roughDistance(2.3), "about 2.5 km");
  assert.throws(() => roughDistance(Number.NaN));
  const sorted = sortByDistance(places, sangam);
  assert.equal(sorted[0].slug, "triveni-sangam");
  for (let i = 1; i < sorted.length; i++) assert.ok(sorted[i].km >= sorted[i - 1].km);
});

test("support contact fails closed and only accepts real Indian numbers", () => {
  assert.equal(supportContact({}), null);
  assert.equal(supportContact({ SUPPORT_PHONE: "12345" }), null);
  assert.equal(supportContact({ SUPPORT_PHONE: "+91 0123456789" }), null, "no leading 0 after +91");
  assert.equal(normalisePhone("+91 98765-43210"), "+919876543210");
  assert.equal(normalisePhone("javascript:alert(1)"), null);
  assert.deepEqual(supportContact({ SUPPORT_WHATSAPP: "+919876543210", SUPPORT_HOURS: "Every day, 5 am – 10 pm" }), {
    phone: null,
    whatsapp: "+919876543210",
    hours: "Every day, 5 am – 10 pm",
  });
  assert.equal(normaliseHours("<script>"), null);
  assert.equal(normaliseHours("x".repeat(81)), null);
  const wa = new URL(whatsappUrl("+919876543210"));
  assert.equal(wa.hostname, "wa.me");
  assert.equal(wa.pathname, "/919876543210");
  assert.equal(formatIndianPhone("+919876543210"), "+91 98765 43210");
});

test("bottom tabs point only to built pages and highlight the right tab", () => {
  const src = readFileSync(new URL("../components/site/bottom-tabs.tsx", import.meta.url), "utf8");
  const hrefs = [...src.matchAll(/href: "([^"]+)"/g)].map((m) => m[1]);
  assert.ok(hrefs.length >= 4 && hrefs.length <= 5, "4–5 tabs");
  assert.ok(hrefs.includes("/help"), "Help must be one tap away");
  for (const h of hrefs) assert.ok(knownPaths.has(h), `tab ${h} is not a built page`);
  assert.ok(hrefs.includes("/map"), "Map tab (owner decision 2026-12-06)");
  const tabs = hrefs.map((href) => ({ href, also: href === "/map" ? ["/places"] : undefined }));
  assert.match(src, /href: "\/map"[^}]*also: \["\/places"\]/, "Map tab also covers /places");
  assert.equal(activeTabHref(tabs, "/"), "/");
  assert.equal(activeTabHref(tabs, "/snan-dates/mauni-amavasya"), "/snan-dates");
  assert.equal(activeTabHref(tabs, "/map"), "/map");
  assert.equal(activeTabHref(tabs, "/places"), "/map");
  assert.equal(activeTabHref(tabs, "/places/triveni-sangam"), "/map");
  assert.equal(activeTabHref(tabs, "/placesx"), null);
  assert.equal(activeTabHref(tabs, "/legal/privacy"), null);
  assert.equal(activeTabHref(tabs, "/helpers"), null, "prefix must end at a path boundary");
  assert.equal(activeTabHref(tabs, null), null);
});

// ── Akharas ─────────────────────────────────────────────────────────────────

test("akharas: the Parishad's 13 (7 Shaiva, 3 Vaishnava, 3 Udasin/Nirmal), unique slugs, every page built", () => {
  assert.equal(akharas.length, 13);
  const count = (t: string) => akharas.filter((a) => a.tradition === t).length;
  assert.deepEqual([count("shaiva"), count("vaishnava"), count("udasin")], [7, 3, 3]);
  const slugs = akharas.map((a) => a.slug);
  assert.equal(new Set(slugs).size, slugs.length, "duplicate akhara slug");
  for (const a of akharas) {
    assert.match(a.slug, /^[a-z0-9-]+-akhara$/, a.slug);
    assert.ok(knownPaths.has(akharaPath(a.slug)), `${a.slug} page missing from publicPaths`);
    assert.ok(a.summary.length <= 150, `${a.slug}: summary ${a.summary.length} chars`);
    for (const v of Object.values(a.glance)) assert.ok(v && v.trim().length > 0, `${a.slug}: empty glance field`);
    assert.ok(a.sections.some((s) => s.id === "at-prayagraj"), `${a.slug}: needs an "at-prayagraj" section`);
    assert.ok(a.faqs.length >= 2, `${a.slug}: at least two FAQs`);
  }
  assert.ok(knownPaths.has("/discover/akharas"));
});

// ── Photos ──────────────────────────────────────────────────────────────────
// lib/content/photos.ts imports image files, which Node cannot load, so it is read as text.
test("photos: every live Handbook card, guide and snan day has a lead photo with alt text and a caption", () => {
  const src = readFileSync(new URL("../lib/content/photos.ts", import.meta.url), "utf8");
  const keys = new Set([...src.matchAll(/^ {2}"([^"]+)": \{$/gm)].map((m) => m[1]));
  for (const g of guideIndex.filter((g) => g.available)) assert.ok(keys.has(g.href), `no photo for Handbook card ${g.href}`);
  for (const g of guides) assert.ok(keys.has(g.path), `no photo for guide ${g.path}`);
  for (const d of getSnanDays()) assert.ok(keys.has(d.slug), `no photo for snan day ${d.slug}`);
  for (const k of keys) assert.ok(knownPaths.has(k) || getSnanDays().some((d) => d.slug === k) || places.some((p) => p.slug === k), `photo key ${k} matches no page`);
  for (const g of [...interestGuides, ...storyGuides]) assert.ok(keys.has(g.path), `no photo for ${g.path}`);
  const entries = src.split(/^ {2}"[^"]+": \{$/m).slice(1);
  assert.equal(entries.length, keys.size);
  for (const e of entries) {
    const alt = /alt: "([^"]+)"/.exec(e)?.[1] ?? "";
    assert.ok(alt.length >= 20 && alt.length <= 160, `alt text missing or too long: "${alt}"`);
    assert.match(e, /caption: (ILLUSTRATIVE|NOT_THIS_TEMPLE)/, "every AI photo is captioned as illustrative");
  }
});

// ── People ──────────────────────────────────────────────────────────────────

test("people: unique slugs, every page built, hub tables link only to real pages", () => {
  const slugs = people.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length, "duplicate people slug");
  assert.ok(!slugs.includes("titles"), "'titles' is the glossary route");
  assert.ok(knownPaths.has(PEOPLE_PATH) && knownPaths.has(PEOPLE_TITLES_PATH));
  for (const p of people) {
    assert.match(p.slug, /^[a-z0-9-]+$/, p.slug);
    assert.ok(knownPaths.has(peoplePath(p.slug)), `${p.slug} page missing from publicPaths`);
    assert.ok(p.summary.length <= 150, `${p.slug}: summary ${p.summary.length} chars`);
    const historical = p.kind === "historical";
    assert.equal(historical, p.group === "history", `${p.slug}: kind "historical" goes with group "history" only`);
    assert.equal(Boolean(p.history), historical, `${p.slug}: historical figures need \`history\`, others must not have it`);
    assert.equal(Boolean(p.glance), !historical, `${p.slug}: communities and roles need \`glance\``);
    for (const v of Object.values(p.glance ?? p.history ?? {})) assert.ok(String(v).trim().length > 0, `${p.slug}: empty glance field`);
    if (p.history) {
      assert.ok(["history", "tradition", "scripture"].includes(p.history.certainty), `${p.slug}: certainty`);
      assert.match(p.history.reference, /^https:\/\//, `${p.slug}: reference must be https`);
      assert.ok(Number.isInteger(p.history.sortYear), `${p.slug}: sortYear`);
      assert.equal(p.etiquette.length, 0, `${p.slug}: no etiquette list on a historical page`);
    } else {
      assert.ok(p.etiquette.length >= 2, `${p.slug}: at least two etiquette points`);
    }
    assert.ok(p.faqs.length >= 2, `${p.slug}: at least two FAQs`);
    assert.ok(p.sources.length >= 1, `${p.slug}: needs its own source`);
  }
  const hubTexts = [peopleIntro.lead, ...recogniseRows.flat(), ...whoToAskRows.flat()];
  for (const t of hubTexts) {
    for (const tok of parseInline(t)) {
      if (tok.type !== "link") continue;
      assert.ok(isSafeHref(tok.href), `people hub: unsafe href ${tok.href}`);
      if (tok.href.startsWith("/")) assert.ok(knownPaths.has(tok.href.split("#")[0]), `people hub: dead link ${tok.href}`);
    }
  }
  for (const s of peopleHubFactCheck.sources) assert.match(s.href, /^https:\/\//);
  for (const e of timelineEvents) {
    assert.ok(Number.isInteger(e.sortYear) && e.when.length <= 12, `timeline: ${e.when}`);
    assert.ok(!/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/.test(e.text + e.when), "timeline: years only");
  }
  for (const c of peopleComingSoon) assert.ok(!/[\[\]/]/.test(c), "coming-soon items are plain text, never links");
});

/** A day and a month ("15 January", "January 15"). A month with a year ("February 1896") is allowed. */
const MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December";
const PEOPLE_DATE = new RegExp(String.raw`\b\d{1,2}(st|nd|rd|th)? (${MONTHS})\b|\b(${MONTHS}) \d{1,2}\b`);
/** A 10-digit mobile number or a +91 prefix. */
const PHONE = /\b\d{10}\b|\+91/;

test("people: living individuals only with a consent record; no Mela dates or phone numbers typed in", () => {
  for (const p of people) {
    if (p.kind === "individual") assert.match(p.consentRecordId ?? "", /^\S{4,}$/, `${p.slug}: individual profile without consentRecordId`);
  }
  for (const g of peopleGuides) {
    for (const t of guideTexts(g)) {
      assert.ok(!PEOPLE_DATE.test(t), `${g.path}: a calendar date is typed in ("${t.slice(0, 60)}…"); dates come from edition.ts`);
      assert.ok(!/\d{4}-\d{2}-\d{2}/.test(t), `${g.path}: ISO date in text`);
      assert.ok(!PHONE.test(t), `${g.path}: phone number in text; numbers live in the helpline data`);
      assert.ok(!/₹\s?\d/.test(t), `${g.path}: fare or fee in text; they change every year`);
    }
  }
});

// ── People in Hindi ─────────────────────────────────────────────────────────

const HI_MONTHS = /(जनवरी|फ़रवरी|फरवरी|मार्च|अप्रैल|मई|जून|जुलाई|अगस्त|सितंबर|सितम्बर|अक्टूबर|नवंबर|नवम्बर|दिसंबर|दिसम्बर)/;
/** "15 जनवरी" or "जनवरी 15": a day and a month. "जनवरी 1896" (a year) is allowed. */
const HI_DATE = new RegExp(String.raw`(^|[^\d])\d{1,2} (` + HI_MONTHS.source + String.raw`)|(` + HI_MONTHS.source + String.raw`) \d{1,2}(?!\d)`);
const hiGuides = [...people.map((p) => personGuide(p, "hi")), peopleTitlesGuideHi];

test("people: the date and phone checks really catch dates and numbers", () => {
  assert.ok(HI_DATE.test("मेला 15 जनवरी से"));
  assert.ok(HI_DATE.test("जनवरी 15 को"));
  assert.ok(!HI_DATE.test("फ़रवरी 1896 में"));
  assert.ok(!HI_DATE.test("नवंबर 1583"));
  assert.ok(PEOPLE_DATE.test("from 15 January"), "English day-month");
  assert.ok(PEOPLE_DATE.test("on January 15,"), "English month-day");
  assert.ok(!PEOPLE_DATE.test("in early February 1896"), "a month with a year is allowed");
  assert.ok(PHONE.test("call 9876543210") && PHONE.test("+91 98765"), "phone numbers");
  assert.ok(!PHONE.test("in 1896 and 2026"), "years are not phone numbers");
});

test("people (hi): every page has Hindi text with the same sections, FAQs and related links as English", () => {
  for (const p of people) {
    const t = peopleHi[p.slug];
    assert.ok(t, `no Hindi text for ${p.slug}`);
    assert.deepEqual(t.sections.map((s) => s.id), p.sections.map((s) => s.id), `${p.slug}: Hindi section ids differ from English`);
    assert.equal(t.faqs.length, p.faqs.length, `${p.slug}: FAQ count differs`);
    assert.equal(t.etiquette.length, p.etiquette.length, `${p.slug}: etiquette count differs`);
    assert.deepEqual(t.related.map((r) => r.href), p.related.map((r) => r.href), `${p.slug}: related links differ`);
    assert.equal(Boolean(t.glance), Boolean(p.glance), `${p.slug}: glance mismatch`);
    assert.equal(Boolean(t.history), Boolean(p.history), `${p.slug}: history mismatch`);
    assert.match(t.lead, /[ऀ-ॿ]/, `${p.slug}: Hindi lead has no Devanagari`);
  }
  assert.equal(Object.keys(peopleHi).length, people.length, "Hindi text for a slug that has no English page");
  assert.deepEqual(peopleTitlesGuideHi.sections.map((s) => s.id), peopleTitlesGuide.sections.map((s) => s.id));
});

test("people (hi): links work, SEO lengths fit, no dates, phone numbers or fares typed in", () => {
  for (const g of hiGuides) {
    assert.ok(g.metaTitle.length <= 70, `${g.path} (hi): metaTitle ${g.metaTitle.length} chars`);
    assert.ok(g.description.length >= 70 && g.description.length <= 200, `${g.path} (hi): description ${g.description.length} chars`);
    const hrefs = [
      ...guideTexts(g).flatMap((t) => parseInline(t).flatMap((tok) => (tok.type === "link" ? [tok.href] : []))),
      ...g.related.map((r) => r.href),
      ...g.trail.map((t) => t.href),
    ];
    for (const href of hrefs) {
      assert.ok(isSafeHref(href), `${g.path} (hi): unsafe href ${href}`);
      if (href.startsWith("/")) assert.ok(knownPaths.has(href.split("#")[0]), `${g.path} (hi): dead link ${href}`);
    }
    for (const t of guideTexts(g)) {
      assert.ok(!HI_DATE.test(t), `${g.path} (hi): a calendar date is typed in ("${t.slice(0, 50)}…")`);
      assert.ok(!PHONE.test(t), `${g.path} (hi): phone number in text`);
      assert.ok(!/₹\s?\d/.test(t), `${g.path} (hi): fare or fee in text`);
    }
  }
  const hub = [peopleHubHi.intro.lead, ...peopleHubHi.recogniseRows.flat(), ...peopleHubHi.whoToAskRows.flat(), peopleHubHi.ui.fakesNote, peopleHubHi.ui.privacyNote];
  for (const t of hub) {
    for (const tok of parseInline(t)) {
      if (tok.type === "link" && tok.href.startsWith("/")) assert.ok(knownPaths.has(tok.href.split("#")[0]), `hub (hi): dead link ${tok.href}`);
    }
  }
  assert.equal(peopleHubHi.recogniseRows.length, peopleHubEn.recogniseRows.length, "hub (hi): who's-who rows differ");
  assert.equal(peopleHubHi.whoToAskRows.length, peopleHubEn.whoToAskRows.length, "hub (hi): who-to-ask rows differ");
  assert.deepEqual(peopleHubHi.timelineEvents.map((e) => e.sortYear), peopleHubEn.timelineEvents.map((e) => e.sortYear), "hub (hi): timeline years differ");
  assert.ok(peopleHubHi.intro.metaTitle.length <= 70 && peopleHubHi.intro.description.length <= 200);
});

test("people: only the supported inline syntax (no *italic*, which would show literal asterisks)", () => {
  for (const g of [...peopleGuides, ...hiGuides]) {
    for (const t of guideTexts(g)) {
      assert.ok(!t.replaceAll("**", "").includes("*"), `${g.path}: lone * in "${t.slice(0, 60)}…" (only **bold** is supported)`);
    }
  }
});

// ── Pages built 2026-12-07 (G-08): no more links to missing pages ───────────

/** Pages that exist but are deliberately not in the sitemap (noindex). */
/** Real pages kept out of the sitemap: search (noindex), and the shops directory until its flag is on (docs/plan/shops-directory.md). */
const UNLISTED_PAGES = ["/search", "/shops"];
/** Linked only behind a feature flag that is off (features.accounts); no page until accounts exist. */
const FLAGGED_LINKS = ["/sign-in"];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return sourceFiles(p);
    return /\.(tsx?|ts)$/.test(name) ? [p] : [];
  });
}

test("every internal link in components, routes and home content points to a built page", () => {
  const files = [...sourceFiles("components"), ...sourceFiles("app"), "lib/content/home.ts", "lib/content/sections.ts"];
  const LINK = /href(?:=|:\s*)["'`](\/[a-z0-9/_-]*)(?:#[\w-]*)?["'`]/g;
  const ok = new Set([...knownPaths, ...UNLISTED_PAGES, ...FLAGGED_LINKS]);
  let checked = 0;
  for (const f of files) {
    const src = readFileSync(f, "utf8");
    for (const m of src.matchAll(LINK)) {
      const path = m[1] === "/" ? "/" : m[1].replace(/\/$/, "");
      if (path.startsWith("/api/") || path.startsWith("/_next/") || /\.[a-z0-9]+$/.test(path)) continue;
      checked++;
      assert.ok(ok.has(path), `${f}: link to ${path}, which has no page`);
    }
  }
  assert.ok(checked > 30, `only ${checked} links found: is the pattern still right?`);
  for (const [key, s] of Object.entries(sections)) assert.ok(knownPaths.has(s.href), `section "${key}" (${s.href}) has no page`);
  for (const b of discoverBrief) assert.ok(knownPaths.has(b.href), `discover brief: ${b.href}`);
});

test("every Handbook card is live now (no 'coming soon' left)", () => {
  assert.deepEqual(guideIndex.filter((c) => !c.available).map((c) => c.href), []);
});

const NEW_GUIDES = [stayGuide, facilitiesGuide, experiencesGuide, melaCityGuide, ...interestGuides, ...storyGuides];

test("new pages: no calendar dates, phone numbers or fares typed in (dates come from edition.ts)", () => {
  const texts = [...NEW_GUIDES.flatMap((g) => guideTexts(g).map((t) => [g.path, t] as const)), ...[discoverIntro.lead, ...discoverFaqs.flatMap((f) => [f.q, f.a])].map((t) => ["/discover", t] as const)];
  for (const [path, t] of texts) {
    assert.ok(!PEOPLE_DATE.test(t), `${path}: a calendar date is typed in ("${t.slice(0, 60)}…")`);
    assert.ok(!/\d{4}-\d{2}-\d{2}/.test(t), `${path}: ISO date in text`);
    assert.ok(!/\b\d{10}\b|\+91/.test(t), `${path}: phone number in text`);
    assert.ok(!/₹\s?\d/.test(t), `${path}: fare or price in text`);
    assert.ok(!t.replaceAll("**", "").includes("*"), `${path}: lone * (only **bold** is supported)`);
  }
  assert.ok(discoverIntro.metaTitle.length <= 70 && discoverIntro.description.length >= 70 && discoverIntro.description.length <= 200);
});

test("calendar: dates are built from edition.ts and snan days stay labelled provisional", () => {
  const all = guideTexts(calendarGuide).join(" ");
  const long = (iso: string) =>
    new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
  for (const iso of [melaEdition.startDate, melaEdition.endDate]) if (iso) assert.ok(all.includes(long(iso)), `calendar is missing ${long(iso)} from edition.ts`);
  if (melaEdition.bathingDatesStatus === "provisional") {
    assert.match(calendarGuide.lead, /provisional/i);
    assert.equal(calendarGuide.factCheck.checkedOn, null, "provisional dates must not be stamped as checked");
  }
  assert.ok(calendarGuide.sections.some((s) => s.id === "events") && calendarGuide.sections.some((s) => s.id === "schedule"), "home links to /calendar#events and #schedule");
});

test("search: normalising, aliases, caps and every-word matching", () => {
  assert.equal(normalise("  Kalpvās, Mauni-Amavasya! "), "kalpvas mauni amavasya");
  assert.equal(normalise("माघ मेला"), "माघ मेला", "Devanagari vowel signs are kept");
  assert.deepEqual(queryTokens("Kalpavas kalpavas Allahabad"), ["kalpvas", "prayagraj"]);
  assert.ok(queryTokens("a ".repeat(500)).length <= 8);
  assert.equal(queryTokens("x".repeat(MAX_QUERY + 50))[0].length, MAX_QUERY);
  assert.deepEqual(queryTokens("<script>alert(1)</script>"), ["script", "alert", "1"]);
  const index = [
    { title: "Kalpvas guide", description: "A month by the Sangam", href: "/a", kind: "Guide" as const, terms: "" },
    { title: "Snan dates", description: "Kalpvas begins on Paush Purnima", href: "/b", kind: "Guide" as const, terms: "" },
  ];
  assert.deepEqual(searchEntries(index, "kalpavas").map((e) => e.href), ["/a", "/b"], "title hits rank first");
  assert.deepEqual(searchEntries(index, "kalpvas paush").map((e) => e.href), ["/b"], "every word must match");
  assert.deepEqual(searchEntries(index, "   "), []);
});

test("search index: built pages only, no duplicates, finds the main topics", () => {
  const index = buildSearchIndex();
  const hrefs = index.map((e) => e.href);
  assert.equal(new Set(hrefs).size, hrefs.length, "duplicate search entry");
  for (const h of hrefs) assert.ok(knownPaths.has(h), `search index lists ${h}, which has no page`);
  const top = (q: string) => searchEntries(index, q)[0]?.href;
  assert.equal(top("kalpvas"), "/discover/kalpvas");
  assert.equal(top("where to stay"), "/guides/stay");
  assert.ok(searchEntries(index, "मौनी").some((e) => e.href === "/snan-dates/mauni-amavasya"), "Hindi names find their page");
  assert.ok(JSON.stringify(index).length < 120_000, "search index too large for the page");
});

// Sister-site (AstroGaon) links — docs/features/sister-site-links.md.
test("sister-site links: few, on real guide pages, current year, disclosed", () => {
  const entries = Object.entries(sisterLinks);
  assert.ok(entries.length > 0 && entries.length <= MAX_SISTER_LINKS, `at most ${MAX_SISTER_LINKS} pages may link to the sister site`);
  for (const [page, link] of entries) {
    assert.ok(knownPaths.has(page), `sister link on ${page}, which has no page`);
    for (const p of [link.path, link.hiPath].filter(Boolean) as string[]) {
      assert.match(p, /^\/[a-z0-9/-]+$/, `${page}: sister path ${p} must be a plain path (no query, no UTM, no host)`);
      for (const y of p.match(/\b20\d\d\b/g) ?? []) assert.equal(Number(y), melaEdition.year, `${page}: ${p} is for ${y}, not the ${melaEdition.year} Mela`);
    }
    for (const lang of ["en", "hi"] as const) {
      const c = sisterLinkFor(page, lang)!;
      assert.ok(c.href.startsWith(`${SISTER_SITE.origin}/`), `${page}: link must go to ${SISTER_SITE.origin}`);
      assert.ok(c.disclosure.includes(SISTER_SITE.name) && c.eyebrow.length > 0, `${page} (${lang}): must say it is our sister site`);
      assert.ok(c.title && c.body && c.cta, `${page} (${lang}): missing text`);
      if (page.startsWith("/snan-dates") || page === "/calendar") {
        assert.ok(lang === "hi" ? c.body.includes("आधिकारिक") : /official notices/.test(c.body), `${page} (${lang}): date pages must say dates come from official notices`);
      }
    }
  }
  assert.equal(sisterLinkFor("/help", "en"), null, "pages not listed get no card");
});

test("sister-site links: only via the guide card, never sitewide, flag fails closed", () => {
  const files = [...sourceFiles("components"), ...sourceFiles("app")];
  const users = files.filter((f) => /astrogaon|sister-sites|SisterSiteCard/i.test(readFileSync(f, "utf8")));
  const allowed = ["sister-site-card.tsx", "guide-article.tsx"];
  for (const f of users) assert.ok(allowed.some((a) => f.endsWith(a)), `${f} links to the sister site; only the guide card may (no header/footer/layout links)`);
  const card = readFileSync("components/guide/sister-site-card.tsx", "utf8");
  assert.match(card, /if \(!features\.sisterLinks\) return null/, "card must be off unless the flag is on");
  assert.match(card, /rel="noopener"/, "card link must keep rel=noopener");
  const config = readFileSync("lib/site-config.ts", "utf8");
  assert.match(config, /sisterLinks: process\.env\.FEATURE_SISTER_LINKS === "true"/, "flag must be on only when exactly \"true\"");
});

test("sister-site links: every target answers 200 (live, only with CHECK_LIVE=1)", { skip: process.env.CHECK_LIVE !== "1" }, async () => {
  const urls = new Set(Object.keys(sisterLinks).flatMap((p) => [sisterLinkFor(p, "en")!.href, sisterLinkFor(p, "hi")!.href]));
  for (const u of urls) {
    const res = await fetch(u, { redirect: "manual", signal: AbortSignal.timeout(15_000) });
    assert.equal(res.status, 200, `${u} answered ${res.status}`);
  }
});

test("edition API (GET /api/v1/edition): read-only, no input, one source of truth for partner sites", () => {
  const route = readFileSync("app/api/v1/edition/route.ts", "utf8");
  assert.doesNotMatch(route, /searchParams|req\.json|request\.json|cookies\(|headers\(/, "the edition API takes no input");
  assert.doesNotMatch(route, /export (async )?function (POST|PUT|PATCH|DELETE)/, "the edition API is read-only");
  assert.match(route, /melaEdition\./, "dates come from lib/content/edition.ts");
  assert.match(route, /bathingDatesOfficial\(\)/, "snan-date status comes from the same rule the pages use");
  assert.match(route, /official \? \{ title: melaEdition\.bathingSourceNotice/, "no bathing source is published while dates are provisional");
  // The facts the API serves must already satisfy the page rules.
  assert.ok(melaEdition.sourceUrl?.startsWith("https://"), "edition source must be https");
  for (const d of getSnanDays()) assert.ok(d.nameHi && /[ऀ-ॿ]/.test(d.nameHi), `${d.slug} needs a Hindi name for partners`);
});
