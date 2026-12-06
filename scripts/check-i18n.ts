/**
 * `pnpm check:i18n` — languages (docs/features/languages.md):
 * every Eighth-Schedule language is offered, every language file is complete and in the right
 * script, links stay in the visitor's language, the proxy decision is correct, fonts exist for
 * every script, nothing bypasses the locale-aware Link, and the language cookie is declared.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { LOCALES, LOCALE_CODES, LOCALE_COOKIE, isLocale, localeInfo, type Locale, type Script } from "../lib/i18n/locales.ts";
import { localizeHref, stripLocale, switchLocalePath, localeOfPath } from "../lib/i18n/paths.ts";
import { localeDecision } from "../lib/i18n/routing.ts";
import { en } from "../lib/i18n/messages/en.ts";
import { loadMessages, translatedLocales } from "../lib/i18n/messages/index.ts";
import { format } from "../lib/i18n/format.ts";
import { cookieCategories } from "../lib/consent/cookie-registry.ts";
import { compareMessages } from "./i18n-compare.ts";

/** The 22 languages of the Eighth Schedule of the Constitution of India. */
const EIGHTH_SCHEDULE = ["as", "bn", "brx", "doi", "gu", "hi", "kn", "ks", "kok", "mai", "ml", "mni", "mr", "ne", "or", "pa", "sa", "sat", "sd", "ta", "te", "ur"];

test("English plus all 22 Eighth-Schedule languages, unique URL-safe codes, English first", () => {
  assert.equal(LOCALE_CODES[0], "en");
  assert.deepEqual([...LOCALE_CODES].filter((c) => c !== "en").sort(), [...EIGHTH_SCHEDULE].sort());
  assert.equal(new Set(LOCALE_CODES).size, LOCALE_CODES.length);
  for (const c of LOCALE_CODES) assert.match(c, /^[a-z]{2,3}$/);
  assert.deepEqual(LOCALES.filter((l) => l.dir === "rtl").map((l) => l.code).sort(), ["ks", "sd", "ur"]);
});

test("search indexing fails closed: only reviewed languages are indexed (Hindi is the stated exception)", () => {
  for (const l of LOCALES) {
    if (l.index && !l.reviewed) assert.equal(l.code, "hi", `${l.code}: unreviewed machine translation must not be indexed`);
  }
});

test("every language file is complete: same keys, array lengths and placeholders as English", async () => {
  assert.deepEqual([...translatedLocales].sort(), LOCALE_CODES.filter((c) => c !== "en").sort());
  for (const code of translatedLocales) {
    const mod = await import(`../lib/i18n/messages/${code}.ts`);
    const errors = compareMessages(en, mod.default);
    assert.deepEqual(errors, [], `${code}:\n${errors.join("\n")}`);
  }
});

const SCRIPT_RANGES: Record<Exclude<Script, "latn">, RegExp> = {
  deva: /[ऀ-ॿ]/,
  beng: /[ঀ-৿]/,
  gujr: /[઀-૿]/,
  guru: /[਀-੿]/,
  orya: /[଀-୿]/,
  taml: /[஀-௿]/,
  telu: /[ఀ-౿]/,
  knda: /[ಀ-೿]/,
  mlym: /[ഀ-ൿ]/,
  mtei: /[ꯀ-꯿]/,
  olck: /[᱐-᱿]/,
  "arab-nastaliq": /[؀-ۿ]/,
  "arab-naskh": /[؀-ۿ]/,
};

test("each language is written in its own script (native name, menu and hero text)", async () => {
  for (const l of LOCALES) {
    if (l.script === "latn") continue;
    const re = SCRIPT_RANGES[l.script];
    const t = await loadMessages(l.code);
    for (const s of [l.native, t.sections.places.label, t.home.hero.title, t.consent.rejectAll, t.chrome.home]) {
      assert.match(s, re, `${l.code}: "${s}" is not in ${l.script}`);
    }
  }
});

test("links keep the visitor's language; files, APIs, anchors and external links are untouched", () => {
  assert.equal(localizeHref("/places", "en"), "/places");
  assert.equal(localizeHref("/places", "ta"), "/ta/places");
  assert.equal(localizeHref("/", "ta"), "/ta");
  assert.equal(localizeHref("/guides#faq", "hi"), "/hi/guides#faq");
  assert.equal(localizeHref("/hi/legal", "ta"), "/hi/legal", "an explicit language wins");
  assert.equal(localizeHref("/en/legal/privacy", "hi"), "/legal/privacy", "/en/ means English on purpose");
  assert.equal(localizeHref("/snan-dates/calendar.ics", "ta"), "/snan-dates/calendar.ics");
  assert.equal(localizeHref("/api/legal", "ta"), "/api/legal");
  assert.equal(localizeHref("#top", "ta"), "#top");
  assert.equal(localizeHref("https://example.org/x", "ta"), "https://example.org/x");
  assert.equal(localizeHref("//evil.example/x", "ta"), "//evil.example/x");
  assert.equal(localizeHref("mailto:a@b.c", "ta"), "mailto:a@b.c");
  assert.equal(localizeHref("/english-words", "ta"), "/ta/english-words", "prefix match is per segment");
  assert.equal(localeOfPath("/hindi"), null);
});

test("stripLocale / switchLocalePath give the same page in another language", () => {
  assert.equal(stripLocale("/en"), "/");
  assert.equal(stripLocale("/en/map"), "/map");
  assert.equal(stripLocale("/ta/places/triveni-sangam"), "/places/triveni-sangam");
  assert.equal(stripLocale("/places"), "/places");
  assert.equal(switchLocalePath("/ta/places", "en"), "/places");
  assert.equal(switchLocalePath("/places", "hi"), "/hi/places");
  assert.equal(switchLocalePath("/hi", "ur"), "/ur");
  assert.equal(switchLocalePath("/", "en"), "/");
});

test("proxy: English rewritten, /en redirected, remembered language only on arrival, bad cookies ignored", () => {
  assert.deepEqual(localeDecision("/", undefined), { type: "rewrite", pathname: "/en" });
  assert.deepEqual(localeDecision("/map", undefined), { type: "rewrite", pathname: "/en/map" });
  assert.deepEqual(localeDecision("/ta/map", "hi"), { type: "next" });
  assert.deepEqual(localeDecision("/en/map", undefined), { type: "redirect", pathname: "/map", status: 308 });
  assert.deepEqual(localeDecision("/en", undefined), { type: "redirect", pathname: "/", status: 308 });
  // Arrival with a remembered language → same page in that language.
  assert.deepEqual(localeDecision("/map", "ta"), { type: "redirect", pathname: "/ta/map", status: 307 });
  assert.deepEqual(localeDecision("/", "ur"), { type: "redirect", pathname: "/ur", status: 307 });
  // A click inside the site ("Read in English") is never overridden.
  assert.deepEqual(localeDecision("/legal/privacy", "hi", true), { type: "rewrite", pathname: "/en/legal/privacy" });
  // Remembered English, or a tampered cookie: no redirect, no open redirect.
  assert.deepEqual(localeDecision("/map", "en"), { type: "rewrite", pathname: "/en/map" });
  for (const bad of ["xx", "//evil.example", "../", "ta/../../x", ""]) {
    assert.deepEqual(localeDecision("/map", bad), { type: "rewrite", pathname: "/en/map" }, `cookie ${bad}`);
  }
});

test("every non-Latin script has a font pair, and only Latin is preloaded", () => {
  const src = readFileSync(new URL("../lib/i18n/fonts.ts", import.meta.url), "utf8");
  const scripts = new Set(LOCALES.map((l) => l.script).filter((s) => s !== "latn"));
  for (const s of scripts) assert.match(src, new RegExp(`(^|\\s)"?${s}"?: \\[`, "m"), `no font pair for ${s}`);
  const scriptFonts = src.match(/variable: "--font-script-(sans|serif)"[^)]*\)/g) ?? [];
  assert.ok(scriptFonts.length >= scripts.size * 2);
  for (const f of scriptFonts) assert.match(f, /preload: false/, `script fonts must not preload: ${f}`);
});

function files(dir: string, ext: RegExp): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return files(p, ext);
    return ext.test(name) ? [p] : [];
  });
}

test("internal links go through the locale-aware Link (no direct next/link)", () => {
  for (const f of [...files("app", /\.tsx$/), ...files("components", /\.tsx$/)]) {
    if (f.replace(/\\/g, "/").endsWith("components/i18n/link.tsx")) continue;
    assert.doesNotMatch(readFileSync(f, "utf8"), /from "next\/link"/, `${f}: import Link from "@/components/i18n/link"`);
  }
});

test("pages live under app/[lang] and no old /hi copies remain", () => {
  const pages = files("app", /^page\.tsx$/).map((p) => p.replace(/\\/g, "/"));
  for (const p of pages) assert.ok(p.startsWith("app/[lang]/"), `${p}: pages belong under app/[lang]`);
  assert.ok(!pages.some((p) => p.startsWith("app/hi/")));
});

test("the language cookie is declared as strictly necessary (Cookie Policy)", () => {
  const necessary = cookieCategories.find((c) => c.id === "necessary")!;
  assert.ok(necessary.items.some((i) => i.name === LOCALE_COOKIE));
  assert.ok(isLocale("hi") && !isLocale("xx") && !isLocale(undefined));
});

test("format() fills placeholders and leaves unknown ones", () => {
  assert.equal(format("Snan Parva {year}", { year: 2027 }), "Snan Parva 2027");
  assert.equal(format("{a} {b}", { a: "x" }), "x {b}");
  const ta: Locale = "ta";
  assert.equal(localeInfo(ta).dir, "ltr");
});
