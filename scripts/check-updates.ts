/**
 * Official updates checks (WP-07) — run with `pnpm check:updates` (Node 24, no extra packages).
 * Guards: every update in the editor's file is official, bilingual, dated and ends; the rules
 * really catch bad items; the time windows (live / upcoming / ended / banner) are right; the
 * Atom feed escapes everything; the banner is wired into the Help, Map and snan pages.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { officialUpdates, UPDATES_PATH } from "../lib/content/updates.ts";
import { atomFeed, isOfficialSource, LIMITS, listProblems, selectUpdates, updateProblems, type OfficialUpdate } from "../lib/updates/model.ts";
import { formatIst, updatesText } from "../lib/updates/text.ts";
import { publicPaths } from "../lib/content/guides.ts";
import { essentialPaths } from "../lib/offline/config.ts";

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

const base: OfficialUpdate = {
  id: "test-bridge-5-closed",
  kind: "closure",
  severity: "important",
  publishedAt: "2027-01-28T06:30:00+05:30",
  validUntil: "2027-01-29T06:00:00+05:30",
  areas: [{ en: "Sector 4", hi: "सेक्टर 4" }],
  en: { title: "Pontoon bridge 5 closed", body: "Use bridge 4. See [Help](/help)." },
  hi: { title: "पांटून पुल 5 बंद", body: "पुल 4 का उपयोग करें।" },
  source: { label: "Test notice", href: "https://prayagraj.nic.in/notice" },
};
const at = (iso: string) => Date.parse(iso);

// ── The editor's file ────────────────────────────────────────────────────────

test("every update in lib/content/updates.ts follows the rules", () => {
  assert.deepEqual(listProblems(officialUpdates), []);
});

test("the example update used by these tests is valid (so the mutation tests below mean something)", () => {
  assert.deepEqual(updateProblems(base), []);
});

// ── Rules really catch bad items ─────────────────────────────────────────────

test("sources must be official https government sites (or an allow-listed account)", () => {
  for (const ok of ["https://prayagraj.nic.in/x", "https://up.gov.in", "https://www.indianrailways.gov.in/a?b=1", "https://kumbh.gov.in"]) {
    assert.ok(isOfficialSource(ok), ok);
  }
  for (const bad of [
    "http://prayagraj.nic.in/x", // not https
    "https://evilgov.in/x", // only looks like gov.in
    "https://gov.in.example.com/x", // gov.in is not the end of the host
    "https://user:pw@up.gov.in/x", // credentials in the link
    "https://maghmela-news.example/x", // private website
    "javascript:alert(1)",
    "not a url",
  ]) {
    assert.equal(isOfficialSource(bad), false, bad);
  }
});

test("a bad update is caught (one rule each)", () => {
  const bad: [string, Partial<OfficialUpdate>][] = [
    ["private source", { source: { label: "Some blog", href: "https://example.com/news" } }],
    ["empty source label", { source: { label: " ", href: "https://up.gov.in" } }],
    ["no Hindi", { hi: { title: "Bridge 5 closed", body: "Use bridge 4." } }],
    ["empty English body", { en: { title: "Bridge 5 closed", body: " " } }],
    ["date without offset", { publishedAt: "2027-01-28T06:30:00" }],
    ["date only", { validUntil: "2027-01-29" }],
    ["ends before it starts", { validUntil: "2027-01-28T06:00:00+05:30" }],
    ["starts before it was published", { validFrom: "2027-01-27T06:00:00+05:30" }],
    ["urgent for days", { severity: "urgent", validUntil: "2027-02-05T06:00:00+05:30" }],
    ["in force for a year", { validUntil: "2028-01-28T06:00:00+05:30" }],
    ["unknown severity", { severity: "critical" as OfficialUpdate["severity"] }],
    ["unknown kind", { kind: "rumour" as OfficialUpdate["kind"] }],
    ["bad id", { id: "Bridge 5!" }],
    ["link to a private site in the text", { en: { title: "Bridge 5 closed", body: "See [this](https://example.com)." } }],
    ["direction override in a title", { en: { title: "Call 112\u202E211", body: "x" } }],
    ["control character in the text", { hi: { title: "पुल\u0007", body: "पुल 4" } }],
    ["area without Hindi", { areas: [{ en: "Sector 4", hi: "" }] }],
    ["title too long", { en: { title: "x".repeat(LIMITS.title + 1), body: "x" } }],
  ];
  for (const [name, change] of bad) {
    assert.ok(updateProblems({ ...base, ...change }).length > 0, `not caught: ${name}`);
  }
  assert.ok(listProblems([base, base]).some((p) => p.includes("duplicate id")), "duplicate ids");
});

// ── Time windows ─────────────────────────────────────────────────────────────

test("an update is hidden before it is published, live while in force, ended afterwards", () => {
  const early = selectUpdates([base], at("2027-01-28T06:00:00+05:30"));
  assert.deepEqual([early.live.length, early.upcoming.length, early.ended.length], [0, 0, 0], "before publishedAt: not shown at all");
  const live = selectUpdates([base], at("2027-01-28T12:00:00+05:30"));
  assert.deepEqual(live.live.map((u) => u.id), [base.id]);
  assert.equal(live.ended.length, 0);
  const after = selectUpdates([base], at("2027-01-29T06:00:00+05:30"));
  assert.equal(after.live.length, 0, "at validUntil it is no longer in force");
  assert.deepEqual(after.ended.map((u) => u.id), [base.id]);
});

test("an announced diversion that starts later is 'upcoming' until it starts", () => {
  const later = { ...base, id: "later", validFrom: "2027-01-29T00:00:00+05:30", validUntil: "2027-01-30T00:00:00+05:30" };
  const v = selectUpdates([later], at("2027-01-28T12:00:00+05:30"));
  assert.deepEqual([v.live.length, v.upcoming.length], [0, 1]);
  assert.equal(selectUpdates([later], at("2027-01-29T01:00:00+05:30")).live.length, 1);
});

test("the banner is the newest urgent update in force, and only that", () => {
  const now = at("2027-01-28T12:00:00+05:30");
  const u1 = { ...base, id: "u1", severity: "urgent" as const, publishedAt: "2027-01-28T07:00:00+05:30" };
  const u2 = { ...base, id: "u2", severity: "urgent" as const, publishedAt: "2027-01-28T09:00:00+05:30" };
  const endedUrgent = { ...base, id: "u0", severity: "urgent" as const, publishedAt: "2027-01-27T07:00:00+05:30", validUntil: "2027-01-28T08:00:00+05:30" };
  const v = selectUpdates([base, u1, u2, endedUrgent], now);
  assert.equal(v.banner?.id, "u2");
  assert.deepEqual(v.live.map((u) => u.id), ["u2", "u1", base.id], "urgent first, newest first");
  assert.equal(selectUpdates([base], now).banner, null, "no urgent → no banner");
  assert.equal(selectUpdates([endedUrgent], now).banner, null, "an ended urgent update never shows as a banner");
});

test("an update with a broken date is never shown (so a typo can't keep a banner up)", () => {
  const broken = { ...base, id: "broken", severity: "urgent" as const, validUntil: "soon" };
  const v = selectUpdates([broken], at("2027-01-28T12:00:00+05:30"));
  assert.deepEqual([v.live.length, v.upcoming.length, v.ended.length, v.banner], [0, 0, 0, null]);
});

test("the ended list is capped", () => {
  const many = Array.from({ length: LIMITS.ended + 5 }, (_, i) => ({ ...base, id: `old-${i}` }));
  assert.equal(selectUpdates(many, at("2027-02-10T00:00:00+05:30")).ended.length, LIMITS.ended);
});

// ── Feed ─────────────────────────────────────────────────────────────────────

test("the Atom feed escapes text and has no markup from the content", () => {
  const nasty = { ...base, en: { title: `Close <script>alert("x")</script> & go`, body: "**Bold** [Help](/help) <b>raw</b>" } };
  const view = selectUpdates([nasty], at("2027-01-28T12:00:00+05:30"));
  const xml = atomFeed(view, { lang: "en", siteUrl: "https://example.in", pagePath: "/updates", feedPath: "/api/v1/updates/feed", title: "T & U", author: "A" });
  assert.ok(!xml.includes("<script>") && !xml.includes("<b>"), "raw tags escaped");
  assert.ok(xml.includes("&lt;script&gt;") && xml.includes("T &amp; U"));
  assert.ok(xml.includes('<content type="text">'), "plain-text content only");
  assert.ok(xml.includes("Bold Help (/help)"), "inline syntax flattened to text");
  assert.ok(xml.includes("<id>https://example.in/updates#test-bridge-5-closed</id>"));
  assert.match(xml, /^<\?xml version="1.0" encoding="utf-8"\?>\n<feed xmlns="http:\/\/www.w3.org\/2005\/Atom"/);
  assert.equal((xml.match(/<entry>/g) ?? []).length, 1);
});

// ── Texts and times ──────────────────────────────────────────────────────────

test("English and Hindi page texts have the same fields", () => {
  const keys = (o: object): string[] =>
    Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? keys(v).map((x) => `${k}.${x}`) : [k])).sort();
  assert.deepEqual(keys(updatesText("hi")), keys(updatesText("en")));
  assert.equal(updatesText("hi").whereElse.items.length, updatesText("en").whereElse.items.length);
  assert.equal(updatesText("ta"), updatesText("en"), "other languages get English");
});

test("times are shown in India time whatever the server's time zone", () => {
  assert.match(formatIst(Date.parse("2027-01-28T01:00:00Z"), "en"), /28 Jan.*6:30/i);
});

// ── Wiring ───────────────────────────────────────────────────────────────────

test("the page is registered (sitemap, link check) and in the offline essential pack", () => {
  assert.ok(publicPaths().includes(UPDATES_PATH));
  assert.ok(essentialPaths().includes(UPDATES_PATH));
});

test("the urgent banner is on the Help, Lost, Map and snan pages", () => {
  for (const page of [
    "app/[lang]/help/page.tsx",
    "app/[lang]/help/lost/page.tsx",
    "app/[lang]/map/page.tsx",
    "app/[lang]/snan-dates/page.tsx",
    "app/[lang]/snan-dates/[slug]/page.tsx",
  ]) {
    assert.match(read(page), /<UrgentBanner\b/, `${page} has no UrgentBanner`);
  }
  const banner = read("components/updates/urgent-banner.tsx");
  assert.match(banner, /role="alert"/, "screen readers announce the banner (N-6)");
  assert.match(banner, /<UntilGuard until=\{endOf\(banner\)\}>/, "an older saved copy hides the banner once it has ended");
});

test("the list is cached for about a minute, so ended items leave without a deploy", () => {
  const cached = read("lib/updates/cached.ts");
  assert.match(cached, /"use cache";\s*\n\s*cacheLife\("minutes"\);/);
  assert.match(cached, /selectUpdates\(officialUpdates, Date\.now\(\)\)/);
});

test("the feed only accepts lang=hi; the JSON API reads no input", () => {
  assert.match(read("app/api/v1/updates/feed/route.ts"), /searchParams\.get\("lang"\) === "hi" \? "hi" : "en"/);
  assert.doesNotMatch(read("app/api/v1/updates/route.ts"), /searchParams|req\.json|request\.json/);
});
