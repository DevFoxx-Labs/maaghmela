/**
 * Safety features (WP-02 lost flow, WP-03 family card) — `pnpm check:safety` (Node 24, no packages).
 * Guards: lost-flow texts match in English and Hindi and use only known helplines; SMS links;
 * the family card cleans every field, never leaves the device and is off-by-default in storage.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FAMILY_CARD_PATH, LOST_LOCALES, LOST_PATH, khoyaPaya, lostTexts, type LostText } from "../lib/content/lost.ts";
import { melaHelplines, nationalHelplines } from "../lib/content/help.ts";
import { publicPages, publicPaths } from "../lib/content/guides.ts";
import { essentialPaths } from "../lib/offline/config.ts";
import { isSafeHref, parseInline } from "../lib/legal/inline.ts";
import { locationMessage, smsHref } from "../lib/location-message.ts";
import {
  CARD_FIELDS,
  CARD_LIMITS,
  cleanField,
  cleanPhone,
  cleanText,
  clearCards,
  emptyCard,
  isPrintable,
  loadCards,
  parseCards,
  phoneProblem,
  saveCards,
  type FamilyCard,
} from "../lib/family-card/card.ts";
import { imageFileName } from "../lib/family-card/draw.ts";
import { makerTexts } from "../lib/family-card/text.ts";
import { cookieCategories, FAMILY_CARDS_KEY } from "../lib/consent/cookie-registry.ts";
import { privacyNotice } from "../lib/legal/notices/privacy.ts";

const known = new Set(publicPaths());

function lostStrings(t: LostText): string[] {
  return [
    t.lead,
    t.fraud.text,
    ...t.someone.steps.flatMap((s) => [s.title, s.text]),
    ...t.me.steps.flatMap((s) => [s.title, s.text]),
    ...t.tellThem.items,
    ...t.before.items,
  ];
}

// ── Lost flow ────────────────────────────────────────────────────────────────

test("lost flow: English and Hindi have the same steps, calls and links", () => {
  const { en, hi } = lostTexts;
  assert.equal(en.someone.steps.length, hi.someone.steps.length);
  assert.equal(en.me.steps.length, hi.me.steps.length);
  assert.equal(en.tellThem.items.length, hi.tellThem.items.length);
  assert.equal(en.before.items.length, hi.before.items.length);
  const calls = (t: LostText) => [...t.someone.steps, ...t.me.steps].map((s) => (s.calls ?? []).join(","));
  assert.deepEqual(calls(en), calls(hi), "the same numbers in the same steps");
  const links = (t: LostText) => lostStrings(t).flatMap((x) => parseInline(x).flatMap((k) => (k.type === "link" ? [k.href] : [])));
  assert.deepEqual(links(en), links(hi), "the same links in the same places");
  assert.deepEqual([...LOST_LOCALES], ["en", "hi"]);
});

test("lost flow: only known helplines, only safe links to built pages, no typed phone numbers", () => {
  const national = new Set(nationalHelplines.map((h) => h.number));
  for (const t of Object.values(lostTexts)) {
    for (const s of [...t.someone.steps, ...t.me.steps]) for (const n of s.calls ?? []) assert.ok(national.has(n), n);
    for (const text of lostStrings(t)) {
      for (const tok of parseInline(text)) {
        if (tok.type !== "link") continue;
        assert.ok(isSafeHref(tok.href), tok.href);
        if (tok.href.startsWith("/")) assert.ok(known.has(tok.href), `${tok.href} is not a built page`);
      }
      assert.ok(!/\b\d{10}\b|\+91/.test(text), `phone number typed into the text: "${text.slice(0, 50)}"`);
      // Bold numbers in the text must be real helplines (a typo here would send people to a stranger).
      for (const m of text.matchAll(/\*\*(\d{3,5})\*\*/g)) assert.ok(national.has(m[1]), `**${m[1]}** is not a known helpline`);
    }
  }
});

test("lost flow: the Khoya-Paya number comes only from the official helpline record", () => {
  assert.equal(khoyaPaya, melaHelplines[1]);
  assert.match(melaHelplines[1].label, /Khoya-Paya/);
  if (khoyaPaya.number === null) assert.equal(khoyaPaya.status, "unpublished");
});

test("lost flow and family card are real, indexed-in-two-languages pages that work offline", () => {
  for (const p of [LOST_PATH, FAMILY_CARD_PATH]) {
    assert.ok(known.has(p), `${p} missing from publicPages`);
    assert.ok(essentialPaths().includes(p), `${p} missing from the offline essential pack`);
    assert.deepEqual(publicPages().find((x) => x.path === p)?.translated, LOST_LOCALES);
  }
  for (const f of ["app/[lang]/help/lost/page.tsx", "app/[lang]/family-card/page.tsx"]) {
    const src = readFileSync(f, "utf8");
    assert.match(src, /pageMetadata\(/, f);
    assert.match(src, /ContentInLanguages available=\{LOST_LOCALES\}/, f);
  }
  const help = readFileSync("components/help/helpline-list.tsx", "utf8");
  assert.match(help, /href="\/help\/lost"/, "Help needs the 'Someone is lost?' button");
});

test("SMS link: pre-filled body, recipient chosen by the visitor, length capped", () => {
  const msg = locationMessage(25.4308, 81.8862, 12);
  const href = smsHref(msg);
  assert.ok(href.startsWith("sms:?&body="));
  assert.equal(decodeURIComponent(href.slice("sms:?&body=".length)), msg);
  assert.ok(!/[\s&?#]/.test(href.slice("sms:?&body=".length)), "body must be URL-encoded");
  assert.ok(smsHref("x".repeat(5000)).length < 700);
});

// ── Family card ──────────────────────────────────────────────────────────────

test("family card: text cleaning strips control and direction tricks, keeps Indian scripts", () => {
  assert.equal(cleanText("  Ravi\n\tKumar  ", 60), "Ravi Kumar");
  assert.equal(cleanText("98\u202E7654\u202C3210", 60), "9876543210", "bidi override removed");
  assert.equal(cleanText("a\u0000b\u007Fc", 60), "a b c");
  assert.equal(cleanText("क्\u200Dष", 60), "क्\u200Dष", "ZWJ kept");
  assert.equal(Array.from(cleanText("अ".repeat(100), 60)).length, 60, "capped by characters");
  assert.equal(cleanText(42, 60), "");
  assert.equal(cleanText({ toString: () => "x" }, 60), "");
});

test("family card: phone numbers are digits only, 6–15 of them", () => {
  for (const ok of ["9876543210", "+91 98765 43210", "0532-2408149", "112233"]) assert.ok(cleanPhone(ok), ok);
  for (const bad of ["12345", "1234567890123456", "98765abc10", "javascript:alert(1)", "+91+98765", "", "tel:112"]) {
    assert.equal(cleanPhone(bad), "", bad);
  }
  assert.equal(phoneProblem(""), null);
  assert.equal(phoneProblem("12ab"), "invalid");
});

test("family card: stored data is re-validated and capped", () => {
  assert.deepEqual(parseCards("nope"), []);
  assert.deepEqual(parseCards([null, 1, "x", {}]), []);
  const many = Array.from({ length: 20 }, (_, i) => ({ id: `a${i}`, name: `P${i}`, phone1: "9876543210" }));
  assert.equal(parseCards(many).length, CARD_LIMITS.cards);
  const dup = parseCards([{ id: "same", name: "A" }, { id: "same", name: "B" }]);
  assert.notEqual(dup[0].id, dup[1].id, "duplicate ids are replaced");
  const [c] = parseCards([{ id: "<img src=x>", name: "<b>x</b>", phone1: "123", medical: "m".repeat(999) }]);
  assert.match(c.id, /^[a-z0-9]+$/i, "unsafe id replaced");
  assert.equal(c.name, "<b>x</b>", "kept as plain text (React escapes it), never HTML");
  assert.equal(c.phone1, "", "invalid phone dropped");
  assert.equal(c.medical.length, CARD_LIMITS.medical);
  assert.ok(isPrintable({ ...emptyCard(), name: "Ravi", phone1: "9876543210" }));
  assert.ok(!isPrintable({ ...emptyCard(), name: "Ravi", phone1: "123" }));
  assert.ok(!isPrintable({ ...emptyCard(), name: "", phone1: "9876543210" }));
  assert.ok(!isPrintable({ ...emptyCard(), name: "Ravi", phone1: "9876543210", phone2: "bad" }));
  for (const f of CARD_FIELDS) assert.ok(cleanField(f, "x".repeat(500)).length <= 200, f);
});

test("family card: storage only through the opt-in helpers, and Delete really deletes", () => {
  const mem = new Map<string, string>();
  const store = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v), removeItem: (k: string) => void mem.delete(k) };
  const card: FamilyCard = { ...emptyCard(), name: "Ravi", phone1: "9876543210" };
  assert.ok(saveCards([card, emptyCard()], store));
  assert.equal(JSON.parse(mem.get(FAMILY_CARDS_KEY)!).length, 1, "empty cards are not stored");
  assert.equal(loadCards(store)[0].name, "Ravi");
  saveCards([emptyCard()], store);
  assert.ok(!mem.has(FAMILY_CARDS_KEY), "saving nothing removes the key");
  saveCards([card], store);
  clearCards(store);
  assert.ok(!mem.has(FAMILY_CARDS_KEY));
  mem.set(FAMILY_CARDS_KEY, "{broken");
  assert.deepEqual(loadCards(store), []);
  mem.set(FAMILY_CARDS_KEY, JSON.stringify([card]) + " ".repeat(60_000));
  assert.deepEqual(loadCards(store), [], "oversized stored value ignored");
  const blocked = { getItem: () => null, setItem: () => { throw new Error("quota"); }, removeItem: () => { throw new Error("blocked"); } };
  assert.equal(saveCards([card], blocked), false);
  clearCards(blocked); // must not throw
});

test("family card: nothing leaves the device (no network calls in the maker)", () => {
  for (const f of ["components/family-card/family-card-maker.tsx", "lib/family-card/card.ts", "lib/family-card/draw.ts"]) {
    const src = readFileSync(f, "utf8");
    assert.ok(!/\bfetch\(|sendBeacon|XMLHttpRequest|WebSocket|["']use server["']|navigator\.share/.test(src), `${f} must not send data anywhere`);
  }
  const maker = readFileSync("components/family-card/family-card-maker.tsx", "utf8");
  // "Remember" starts from initialFrom(): false on the server and with nothing stored; true only
  // when cards were saved before (which only happens after the visitor ticked it).
  assert.match(maker, /if \(snapshot === SERVER\) return \{ cards: \[emptyCard\("", "c0"\)\], remember: false \}/, "server form: Remember off");
  assert.match(maker, /return \{ cards: \[emptyCard\(campFromRaw\(campRaw \|\| null\)\?\.label \?\? "", "c0"\)\], remember: false \}/, "nothing stored: Remember off");
  assert.match(maker, /useState<boolean>\(initial\.remember\)/, "Remember comes only from initialFrom()");
  assert.ok(!/defaultChecked|useState<boolean>\(true\)/.test(maker), "'Remember on this phone' must be off by default");
  assert.match(maker, /if \(remember\) saveCards/, "cards are written to storage only while 'Remember' is ticked");
  assert.match(maker, /if \(!on\) clearCards\(\)/, "unticking deletes the stored cards");
});

test("family card: listed as on-device storage and explained in the Privacy Notice (EN + HI)", () => {
  const item = cookieCategories.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.id }))).find((i) => i.name === FAMILY_CARDS_KEY);
  assert.ok(item, "registry entry missing");
  assert.equal(item.kind, "localStorage");
  assert.equal(item.cat, "necessary");
  assert.match(item.purpose.en, /never sent to us/);
  const en = JSON.stringify(privacyNotice.en);
  const hi = JSON.stringify(privacyNotice.hi);
  assert.match(en, /family cards you make/i);
  assert.match(en, /never sent to us/);
  assert.match(en, /health data/);
  assert.match(hi, /परिवार कार्ड/);
});

test("family card: English and Hindi page texts match; download names are safe", () => {
  const { en, hi } = makerTexts;
  assert.deepEqual(Object.keys(en).sort(), Object.keys(hi).sort());
  assert.deepEqual(Object.keys(en.fields).sort(), Object.keys(hi.fields).sort());
  assert.equal(en.tips.length, hi.tips.length);
  for (const t of [en, hi]) {
    assert.match(t.person, /\{n\}/);
    assert.match(t.maxReached, /\{n\}/);
  }
  assert.equal(imageFileName({ ...emptyCard(), name: "Ravi Kumar" }, 0), "family-card-ravi-kumar.png");
  assert.equal(imageFileName({ ...emptyCard(), name: "रवि" }, 2), "family-card-card-3.png");
  assert.equal(imageFileName({ ...emptyCard(), name: "../../etc/passwd" }, 0), "family-card-etc-passwd.png");
});

// ── Snan-day crowd and safety plan (WP-06) ───────────────────────────────────

import { PLAN_KEYS, PLAN_TEXT, PLAN_UI, officialPlanProblems, planSlot, snanDayPlans, snanPlanSections } from "../lib/content/snan-plan.ts";
import { SNAN_SLUGS } from "../lib/content/edition.ts";
import { snanDayGuide } from "../lib/content/snan-day-guide.ts";
import { snanDayGuideHi } from "../lib/content/hi/snan.ts";
import { getSnanDays } from "../lib/content/snan.ts";
import { guidelinesGuide } from "../lib/content/guidelines.ts";
import { guidelinesGuideHi } from "../lib/content/hi/guidelines.ts";
import { sourcedProblems } from "../lib/content/sourced.ts";
import { istDate } from "../lib/countdown.ts";

test("snan plan: every day has all five sections and every official part follows the rules", () => {
  const today = istDate(Date.now());
  for (const slug of SNAN_SLUGS) {
    const plan = snanDayPlans[slug];
    assert.deepEqual(Object.keys(plan).sort(), [...PLAN_KEYS].sort(), slug);
    for (const k of PLAN_KEYS) {
      assert.deepEqual(officialPlanProblems(plan[k]), [], `${slug}.${k}`);
      assert.deepEqual(sourcedProblems(plan[k], today), [], `${slug}.${k}`);
    }
  }
});

test("snan plan rules catch bad official parts", () => {
  const item = { en: "Ghats 1–5 open", hi: "घाट 1–5 खुले" };
  const src = { label: "Notice", href: "https://prayagraj.nic.in" };
  assert.ok(officialPlanProblems({ items: [item], status: "unpublished", source: null, checkedOn: null }).length, "items without a source");
  assert.ok(officialPlanProblems({ items: [], status: "official", source: src, checkedOn: null }).length, "official without items");
  assert.ok(officialPlanProblems({ items: [item], status: "provisional", source: null, checkedOn: null }).length, "provisional");
  assert.ok(officialPlanProblems({ items: [{ en: "x", hi: "x" }], status: "official", source: src, checkedOn: null }).length, "no Hindi");
  assert.deepEqual(officialPlanProblems({ items: [item], status: "official", source: src, checkedOn: null }), []);
});

test("snan pages carry the five plan sections in English and Hindi, with their slots", () => {
  for (const day of getSnanDays()) {
    for (const g of [snanDayGuide(day), snanDayGuideHi(day)]) {
      const ids = g.sections.map((s) => s.id);
      for (const k of PLAN_KEYS) assert.ok(ids.includes(`plan-${k}`), `${g.path} ${g.title}: no plan-${k}`);
      const slots = g.sections.flatMap((s) => s.blocks.flatMap((b) => (b.type === "slot" ? [b.name] : [])));
      for (const k of PLAN_KEYS) assert.ok(slots.includes(planSlot(k)), `${g.path}: slot ${planSlot(k)}`);
    }
  }
  assert.match(readFileSync("app/[lang]/snan-dates/[slug]/page.tsx", "utf8"), /snanPlanSlots\(day\.slug, lang\)/);
});

test("snan plan text: EN and HI match, links work, and no own crowd or timing claims", () => {
  const all: string[] = [];
  for (const k of PLAN_KEYS) {
    const t = PLAN_TEXT[k];
    for (const lang of ["en", "hi"] as const) {
      assert.ok(t.heading[lang].trim() && t.intro[lang].trim(), `${k} ${lang}`);
      all.push(t.heading[lang], t.intro[lang], ...t.advice.map((a) => a[lang]));
    }
    for (const a of t.advice) assert.match(a.hi, /[ऀ-ॿ]/, `${k}: Hindi advice`);
    // Same links in both languages.
    for (const a of t.advice) {
      const links = (s: string) => parseInline(s).flatMap((x) => (x.type === "link" ? [x.href] : []));
      assert.deepEqual(links(a.hi), links(a.en), `${k}: links differ between EN and HI`);
    }
  }
  all.push(PLAN_UI.en.notYetText, PLAN_UI.hi.notYetText);
  const paths = new Set(publicPaths());
  for (const text of all) {
    for (const tok of parseInline(text)) if (tok.type === "link") assert.ok(paths.has(tok.href), `dead link ${tok.href}`);
    // solution-plan §6: no "safe time", "quiet now", crowd estimates, clock times or fares of our own.
    assert.doesNotMatch(text, /safe time|best time|less crowd|quiet(er)? now|lakh|crore|\d{1,2}(:\d{2})?\s?(am|pm)|₹|सुरक्षित समय|सबसे अच्छा समय|कम भीड़|लाख|करोड़/i, text);
  }
  // Helplines in the advice must be national ones.
  const known = new Set(nationalHelplines.map((h) => h.number));
  for (const text of all) for (const m of text.matchAll(/\*\*(\d{3,5})\*\*/g)) assert.ok(known.has(m[1]), `unknown helpline ${m[1]}`);
});

test("guidelines carry the cold-wave box in English and Hindi", () => {
  for (const g of [guidelinesGuide, guidelinesGuideHi]) {
    const s = g.sections.find((x) => x.id === "cold-wave");
    assert.ok(s, `${g.title}: no cold-wave section`);
    assert.ok(s.blocks.some((b) => b.type === "callout" && b.text.includes("(/updates)")), "cold-wave box links to official updates");
  }
  assert.deepEqual(guidelinesGuideHi.sections.map((s) => s.id), guidelinesGuide.sections.map((s) => s.id), "same sections EN/HI");
});

test("snanPlanSections builds slots named like planSlot", () => {
  assert.deepEqual(snanPlanSections("en").map((s) => s.id), PLAN_KEYS.map((k) => `plan-${k}`));
});

// ── Printable help sheets (WP-10) ─────────────────────────────────────────────

import { CARDS_PER_SHEET, PRINT_PATHS, PRINT_TEXT, cardNumbers, melaNumbers, posterNumbers, printedAddress } from "../lib/print/content.ts";
import { helpGuide } from "../lib/content/help.ts";
import { helpGuideHi } from "../lib/content/hi/help.ts";

test("print sheets: every number is a national helpline or an official Mela number, 112 first", () => {
  const national = new Set(nationalHelplines.map((h) => h.number));
  for (const list of [cardNumbers(), posterNumbers()]) {
    assert.equal(list[0].number, "112", "112 comes first");
    assert.ok(list[0].primary);
    for (const n of list) {
      assert.ok(n.number && national.has(n.number), `${n.number} is not a national helpline`);
      assert.match(n.label.hi, /[ऀ-ॿ]/, `${n.number}: Hindi label`);
    }
    assert.equal(new Set(list.map((n) => n.number)).size, list.length, "no duplicates");
  }
  // Mela numbers print only once official; until then a blank line to fill in (never guessed).
  melaNumbers().forEach((m, i) => {
    const h = melaHelplines[i];
    assert.equal(m.number, h.status === "official" ? h.number : null, m.label.en);
  });
  assert.equal(CARDS_PER_SHEET, 8);
});

test("print sheets: no phone number typed into the page files (they come from help.ts)", () => {
  for (const f of ["app/[lang]/print/help-card/page.tsx", "app/[lang]/print/help-poster/page.tsx", "components/print/print-page.tsx"]) {
    assert.doesNotMatch(readFileSync(f, "utf8"), />\s*\d{3,5}\s*</, `${f} has a typed-in number`);
  }
});

test("print sheets: English and Hindi texts match, Hindi is Devanagari", () => {
  const walk = (o: unknown, path = ""): [string, Bi][] =>
    o && typeof o === "object" && "en" in o && "hi" in o && typeof (o as Bi).en === "string"
      ? [[path, o as Bi]]
      : Array.isArray(o)
        ? o.flatMap((x, i) => walk(x, `${path}[${i}]`))
        : o && typeof o === "object"
          ? Object.entries(o).flatMap(([k, v]) => (path === "" && k === "screen" ? [] : walk(v, `${path}.${k}`)))
          : [];
  type Bi = { en: string; hi: string };
  const pairs = walk(PRINT_TEXT);
  assert.ok(pairs.length > 15);
  for (const [p, b] of pairs) {
    assert.ok(b.en.trim(), `${p}.en`);
    assert.match(b.hi, /[ऀ-ॿ]/, `${p}.hi`);
  }
  assert.deepEqual(Object.keys(PRINT_TEXT.screen.hi).sort(), Object.keys(PRINT_TEXT.screen.en).sort());
});

test("print sheets: noindex, out of the sitemap, linked from Help in both languages, print CSS shows only the sheet", () => {
  for (const p of PRINT_PATHS) {
    assert.ok(!publicPaths().includes(p), `${p} must not be in the sitemap`);
    const src = readFileSync(`app/[lang]${p}/page.tsx`, "utf8");
    assert.match(src, /robots: \{ index: false, follow: true \}/, `${p} is noindex`);
  }
  for (const g of [helpGuide, helpGuideHi]) {
    const text = JSON.stringify(g.sections.find((s) => s.id === "print"));
    for (const p of PRINT_PATHS) assert.ok(text.includes(`(${p})`), `${g.title}: no link to ${p}`);
  }
  const css = readFileSync("app/globals.css", "utf8");
  assert.match(css, /body:has\(\.mm-sheet\) > \*:not\(main\)/, "print hides header, footer and tab bar");
  assert.match(css, /\.mm-screen-only/);
  assert.equal(printedAddress("/help", "https://example.in"), "example.in/help");
});
