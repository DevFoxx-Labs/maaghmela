/**
 * Mela facilities (WP-05) and guide translations (WP-04) — `pnpm check:facilities`.
 * Guards: every real facility is official/field-verified, sourced, inside the map, unexpired;
 * filters, "near me" and map pins work on a 20-item sample; the honest empty state; and every
 * guide translation has the same structure, slots and links as the English page.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { facilities, facilityLayout, type Facility } from "../lib/facilities/data.ts";
import { FACILITY_GROUP_ORDER, FACILITY_KINDS, facilityGroups, facilityKinds } from "../lib/facilities/kinds.ts";
import { countByGroup, facilityProblems, filterFacilities, liveFacilities, nearest } from "../lib/facilities/query.ts";
import { finderText } from "../lib/facilities/text.ts";
import { MAP_CATEGORY_ORDER, isFacilityCategory, mapCategories, mapPoints } from "../lib/map/points.ts";
import { istDate } from "../lib/countdown.ts";
import { sampleFacilities } from "./fixtures/facilities-sample.ts";
import { allGuideTranslations, guideLocales, localizedGuide } from "../lib/content/guide-i18n.ts";
import { guides, publicPages, publicPaths } from "../lib/content/guides.ts";
import { getSnanDays } from "../lib/content/snan.ts";
import { snanDayGuide } from "../lib/content/snan-day-guide.ts";
import { helpGuide, nationalHelplines, reportChannels, melaHelplines } from "../lib/content/help.ts";
import { helplineTextHi, melaHelplineTextHi, reportChannelTextHi } from "../lib/content/hi/help-ui.ts";
import type { Block, Guide } from "../lib/content/types.ts";
import { parseInline } from "../lib/legal/inline.ts";

const today = istDate(Date.now());

// ── Facilities ───────────────────────────────────────────────────────────────

test("real facilities: official or field-verified, sourced, inside the map, not expired", () => {
  for (const f of facilities) assert.deepEqual(facilityProblems(f, today), [], f.id);
  const ids = facilities.map((f) => f.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate facility id");
  if (facilities.length > 0) {
    assert.ok(facilityLayout.published && facilityLayout.source, "facilities need the official layout recorded in facilityLayout");
    assert.match(facilityLayout.source.href, /^https:\/\//);
  }
});

test("the rules really catch bad facilities", () => {
  const ok = sampleFacilities[0];
  assert.deepEqual(facilityProblems(ok, "2027-01-20"), []);
  const bad = (patch: Partial<Facility>) => facilityProblems({ ...ok, ...patch }, "2027-01-20").length > 0;
  assert.ok(bad({ id: "Bad Id!" }), "id");
  assert.ok(bad({ lat: 26.5 }), "outside the map");
  assert.ok(bad({ status: "provisional" }), "must be official");
  assert.ok(bad({ source: null }), "no source");
  assert.ok(bad({ validUntil: null }), "no end date");
  assert.ok(bad({ validUntil: "2027-01-19" }), "expired");
  assert.ok(bad({ phone: "05322-000000" }), "phone digits only");
  assert.ok(bad({ name: "<b>x</b>" }), "plain text");
  assert.ok(bad({ note: "see https://evil.example" }), "no links in notes");
  assert.ok(bad({ nameHi: "" }), "Hindi name required");
  assert.ok(bad({ kind: "spa" as Facility["kind"] }), "unknown kind");
});

test("sample: filters by group and access, near-me sorts nearest first, expired items hide", () => {
  const all = sampleFacilities;
  assert.equal(all.length, 20);
  const counts = countByGroup(all);
  assert.equal(Object.values(counts).reduce((a, b) => a + b, 0), 20);
  const health = filterFacilities(all, { groups: ["health"] });
  assert.ok(health.length > 0 && health.every((f) => facilityKinds[f.kind].group === "health"));
  const women = filterFacilities(all, { needs: ["women"] });
  assert.ok(women.length > 0 && women.every((f) => f.access.women));
  assert.equal(filterFacilities(all, { needs: ["women", "baby", "wheelchair"] }).every((f) => f.access.women && f.access.baby && f.access.wheelchair), true);
  const here = { lat: 25.4205, lng: 81.8705 };
  const sorted = nearest(all, here);
  for (let i = 1; i < sorted.length; i++) assert.ok(sorted[i - 1].km <= sorted[i].km);
  assert.equal(nearest(all, here, 3).length, 3);
  assert.equal(liveFacilities(all, "2027-03-07").length, 0, "hidden the day after the Mela ends");
  assert.equal(liveFacilities(all, "2027-03-06").length, 20, "still shown on the last day");
});

test("map: facility pins join the right filter, link to Essentials, directions by name", () => {
  const pts = mapPoints(sampleFacilities);
  const fac = pts.filter((p) => isFacilityCategory(p.category));
  assert.equal(fac.length, 20);
  for (const p of fac) {
    assert.ok(MAP_CATEGORY_ORDER.includes(p.category));
    assert.equal(p.href, "/guides/facilities");
    assert.ok(publicPaths().includes(p.href));
    assert.ok(!/\d+\.\d{3,}/.test(p.mapsQuery), "directions by name, never coordinates");
    assert.equal(p.source, "official");
  }
  for (const g of FACILITY_GROUP_ORDER) assert.ok(mapCategories[facilityGroups[g].map], g);
  // With no real data, the live map has no facility pins (and so no empty filter chips).
  assert.equal(mapPoints().filter((p) => isFacilityCategory(p.category)).length, facilities.length);
  const explorer = readFileSync("components/map/mela-map-explorer.tsx", "utf8");
  assert.match(explorer, /MAP_CATEGORY_ORDER\.filter\(\(c\) => points\.some/, "chips only for kinds that have pins");
});

test("every kind has EN + HI labels; finder texts match in both languages", () => {
  for (const k of FACILITY_KINDS) assert.ok(facilityKinds[k].label && facilityKinds[k].labelHi, k);
  const { en, hi } = finderText;
  assert.deepEqual(Object.keys(en).sort(), Object.keys(hi).sort());
  assert.equal(en.emptyLinks.length, hi.emptyLinks.length);
  assert.deepEqual(en.emptyLinks.map((l) => l.href), hi.emptyLinks.map((l) => l.href));
  for (const l of en.emptyLinks) assert.ok(publicPaths().includes(l.href.split("#")[0]), l.href);
  for (const t of [en, hi]) assert.match(t.kmAbout, /\{km\}/);
  assert.match(en.emptyBody, /official/i, "the empty state must say the data comes from the official layout");
});

test("the Essentials page shows the finder", () => {
  const src = readFileSync("app/[lang]/guides/facilities/page.tsx", "utf8");
  assert.match(src, /"facility-finder": <FacilityFinder facilities=\{facilities\}/);
});

// ── Guide translations (WP-04) ───────────────────────────────────────────────

function shape(b: Block): string {
  switch (b.type) {
    case "ul":
    case "ol":
    case "checklist":
      return `${b.type}:${b.items.length}`;
    case "table":
      return `table:${b.head.length}x${b.rows.length}`;
    case "callout":
      return `callout:${b.tone}`;
    case "slot":
      return `slot:${b.name}`;
    default:
      return b.type;
  }
}
function links(g: Guide): string[] {
  const texts = [g.lead, ...g.sections.flatMap((s) => s.blocks.flatMap((b) => ("text" in b ? [b.text] : "items" in b ? b.items : b.type === "table" ? b.rows.flat() : []))), ...g.faqs.flatMap((f) => [f.q, f.a])];
  return texts.flatMap((t) => parseInline(t).flatMap((k) => (k.type === "link" ? [k.href] : [])));
}
const numbers = (g: Guide) => [g.lead, ...g.sections.flatMap((s) => s.blocks.flatMap((b) => ("text" in b ? [b.text] : "items" in b ? b.items : []))), ...g.faqs.flatMap((f) => [f.q, f.a])].join(" ").match(/\b\d{3,5}\b/g)?.sort() ?? [];

test("guide translations have the same sections, blocks, slots, links, numbers and FAQs as English", () => {
  const byPath = new Map([...guides, ...getSnanDays().map(snanDayGuide)].map((g) => [g.path, g]));
  const list = allGuideTranslations();
  assert.ok(list.length >= 1, "at least Help is translated");
  for (const { path, t } of list) {
    const en = byPath.get(path);
    assert.ok(en, `${path}: no English guide`);
    const g = t.guide;
    assert.equal(g.path, en.path);
    assert.deepEqual(g.sections.map((s) => s.id), en.sections.map((s) => s.id), `${path}/${t.locale}: section ids`);
    assert.deepEqual(g.sections.map((s) => s.blocks.map(shape)), en.sections.map((s) => s.blocks.map(shape)), `${path}/${t.locale}: block shapes`);
    assert.equal(g.faqs.length, en.faqs.length, `${path}/${t.locale}: FAQ count`);
    assert.deepEqual(links(g), links(en), `${path}/${t.locale}: the same links in the same order`);
    assert.deepEqual(g.related.map((r) => r.href), en.related.map((r) => r.href));
    assert.deepEqual(numbers(g), numbers(en), `${path}/${t.locale}: helpline numbers must match English`);
    assert.ok(g.metaTitle.length <= 70 && g.description.length <= 170, `${path}/${t.locale}: SEO lengths`);
    assert.notEqual(g.title, en.title, `${path}/${t.locale}: still the English title`);
    for (const s of g.sections) assert.ok(!/^[\x20-\x7E]+$/.test(s.heading), `${path}/${t.locale}: heading "${s.heading}" is still English`);
  }
});

test("translated guides are served in that language and listed in the sitemap with hreflang", () => {
  assert.equal(localizedGuide(helpGuide, "hi").contentLocale, "hi");
  assert.equal(localizedGuide(helpGuide, "ta").contentLocale, "en", "no Tamil yet: English with a note");
  assert.deepEqual(guideLocales("/help"), ["en", "hi"]);
  assert.deepEqual(publicPages().find((p) => p.path === "/help")?.translated, ["en", "hi"]);
  const page = readFileSync("app/[lang]/help/page.tsx", "utf8");
  assert.match(page, /available=\{guideLocales\(helpGuide\.path\)\}/);
});

test("Help components have Hindi text for every helpline and card (numbers never retyped)", () => {
  for (const h of nationalHelplines) assert.ok(helplineTextHi[h.number], `no Hindi for ${h.number}`);
  assert.equal(melaHelplineTextHi.length, melaHelplines.length);
  for (const c of reportChannels) {
    const hi = reportChannelTextHi[c.id];
    assert.ok(hi, `no Hindi for card ${c.id}`);
    for (const a of c.actions) if (a.kind === "link") assert.ok(hi.links[a.href], `${c.id}: no Hindi label for ${a.href}`);
    // Every number named in the English advice appears in the Hindi advice too.
    for (const n of c.advice.match(/\b\d{3,5}\b/g) ?? []) assert.ok(hi.advice.includes(n), `${c.id}: Hindi advice lost ${n}`);
  }
  for (const t of Object.values(helplineTextHi)) assert.ok(!/\b\d{3,5}\b/.test(t.label + t.description), "no numbers typed into Hindi helpline text");
});

test("FactStamp has no server-only imports (it is used inside client components)", () => {
  // Only real import lines: the file's comments may mention guide-article on purpose.
  const imports = readFileSync("components/ui/fact-stamp.tsx", "utf8")
    .split(/\r?\n/)
    .filter((l) => /^\s*import\b/.test(l))
    .join("\n");
  assert.ok(imports.length > 0, "no imports found: is the pattern still right?");
  assert.ok(!/guide-article|lib\/i18n\/server|next\/headers|next\/root-params/.test(imports), "FactStamp must stay importable from client components");
});

test("every translated guide's page serves the translation (uses the localized helper)", () => {
  const pageFor: Record<string, string> = {
    "/help": "app/[lang]/help/page.tsx",
    "/snan-dates": "app/[lang]/snan-dates/page.tsx",
    "/guides/facilities": "app/[lang]/guides/facilities/page.tsx",
    "/guides/guidelines": "app/[lang]/guides/guidelines/page.tsx",
    "/guides/getting-there": "app/[lang]/guides/getting-there/page.tsx",
    "/discover/kalpvas": "app/[lang]/discover/kalpvas/page.tsx",
  };
  for (const { path } of allGuideTranslations()) {
    const file = path.startsWith("/snan-dates/") ? "app/[lang]/snan-dates/[slug]/page.tsx" : pageFor[path];
    assert.ok(file, `${path} is translated but no page file is listed here`);
    const src = readFileSync(file, "utf8");
    assert.match(src, /LocalizedGuidePage|localizedGuide\(/, `${file} must serve the ${path} translation`);
  }
  assert.equal(allGuideTranslations().length, 12, "Help, snan calendar, 6 snan days, Essentials, Etiquette, Journey, Kalpvas");
});

test("snan components show Hindi and keep the provisional label in both languages", async () => {
  const { snanUi } = await import("../components/snan/snan-text.ts");
  assert.deepEqual(Object.keys(snanUi.en).sort(), Object.keys(snanUi.hi).sort());
  assert.match(snanUi.hi.provisionalNote, /अस्थायी/);
  assert.match(snanUi.hi.inDays, /\{n\}/);
  assert.match(snanUi.hi.addToGoogle, /\{name\}/);
});

test("Hindi snan pages label provisional dates too (AGENTS.md: labelled on every page)", async () => {
  const { snanDayGuideHi } = await import("../lib/content/hi/snan.ts");
  const { snanDatesProvisional } = await import("../lib/content/snan.ts");
  if (!snanDatesProvisional()) return;
  for (const d of getSnanDays().filter((x) => x.date)) {
    const g = snanDayGuideHi(d);
    assert.match(g.lead, /अस्थायी/, `${d.slug}: Hindi lead must say the date is provisional`);
    assert.match(g.faqs[0].a, /अस्थायी/, `${d.slug}: Hindi date FAQ must say provisional`);
    assert.equal(g.factCheck.checkedOn, null, `${d.slug}: provisional dates are never stamped as checked`);
  }
});
