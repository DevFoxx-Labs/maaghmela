/**
 * DPDP legal & consent checks — run with `pnpm check:legal` (Node 24, no extra packages).
 * Guards: notices complete and in sync (EN/HI), placeholders known, links safe,
 * optional consent off by default, malformed/outdated consent re-asks, and no optional
 * cookie category may be enabled before the server consent ledger exists.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { notices, resolveNotice, fill, LANGS } from "../lib/legal/index.ts";
import { parseInline, isSafeHref } from "../lib/legal/inline.ts";
import { legalVars } from "../lib/legal/config.ts";
import {
  activeOptionalCategories,
  cookieCategories,
  COOKIE_POLICY_VERSION,
  CONSENT_LEDGER_READY,
  type CookieCategory,
} from "../lib/consent/cookie-registry.ts";
import {
  allChoices,
  defaultChoices,
  isGranted,
  makeConsent,
  needsDecision,
  parseConsent,
  serializeConsent,
  withdrawnCategories,
} from "../lib/consent/consent.ts";
import type { Block } from "../lib/legal/types.ts";

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const vars = legalVars();
const knownKeys = new Set([...Object.keys(vars), "legalBase"]);

function blockTexts(b: Block): string[] {
  if (b.type === "p") return [b.text];
  if (b.type === "ul") return b.items;
  if (b.type === "table") return [...b.head, ...b.rows.flat()];
  if (b.type === "cookiePreferences") return [b.label];
  return [];
}

test("every notice has a version, date, status and both languages", () => {
  const slugs = notices.map((n) => n.slug);
  assert.deepEqual([...new Set(slugs)].sort(), ["cookies", "grievance", "privacy", "terms", "vendor-terms"]);
  for (const n of notices) {
    assert.match(n.version, ISO, `${n.slug} version`);
    assert.match(n.lastUpdated, ISO, `${n.slug} lastUpdated`);
    assert.ok(["draft", "final"].includes(n.status));
    for (const lang of LANGS) {
      assert.ok(n[lang].title && n[lang].summary, `${n.slug}/${lang} title+summary`);
      assert.ok(n[lang].sections.length > 0, `${n.slug}/${lang} sections`);
    }
  }
});

test("English and Hindi have the same sections and block structure", () => {
  for (const n of notices) {
    const shape = (lang: "en" | "hi") =>
      n[lang].sections.map((s) => `${s.id}:${s.blocks.map((b) => b.type).join(",")}`);
    assert.deepEqual(shape("hi"), shape("en"), `${n.slug} EN/HI structure differs`);
  }
});

test("Privacy Notice covers every topic DPDP s.5 / Rules 2025 require", () => {
  const privacy = notices.find((n) => n.slug === "privacy")!;
  const ids = privacy.en.sections.map((s) => s.id);
  for (const required of [
    "who-we-are", "data-we-process", "sharing", "transfers", "your-rights", "withdraw-consent",
    "children", "security-breach", "grievance-officer", "data-protection-board", "changes",
  ]) {
    assert.ok(ids.includes(required), `privacy notice missing section: ${required}`);
  }
});

test("every {{placeholder}} used in the notices is a known config key", () => {
  for (const n of notices) {
    for (const lang of LANGS) {
      const texts = [n[lang].summary, ...n[lang].sections.flatMap((s) => s.blocks.flatMap(blockTexts))];
      for (const t of texts) {
        for (const m of t.matchAll(/\{\{(\w+)\}\}/g)) {
          assert.ok(knownKeys.has(m[1]), `${n.slug}/${lang}: unknown placeholder {{${m[1]}}}`);
        }
      }
    }
  }
});

test("resolved notices have no unfilled placeholders and only safe links", () => {
  for (const n of notices) {
    for (const lang of LANGS) {
      const json = JSON.stringify(resolveNotice(n, lang, vars));
      assert.ok(!json.includes("{{"), `${n.slug}/${lang} has unfilled placeholder`);
      assert.ok(!/javascript:/i.test(json), `${n.slug}/${lang} contains javascript:`);
      const r = resolveNotice(n, lang, vars);
      const texts = r.sections.flatMap((s) =>
        s.blocks.flatMap((b) => ("text" in b ? [b.text] : "items" in b ? b.items : "rows" in b ? b.rows.flat() : [])),
      );
      for (const t of texts) {
        for (const tok of parseInline(t)) {
          if (tok.type === "link") assert.ok(isSafeHref(tok.href), `${n.slug}/${lang} unsafe href ${tok.href}`);
        }
      }
    }
  }
});

test("inline links are allow-listed", () => {
  assert.equal(parseInline("[x](javascript:alert(1))")[0].type, "text");
  assert.equal(parseInline("[x](//evil.example)")[0].type, "text");
  assert.equal(parseInline("[x](http://insecure.example)")[0].type, "text");
  assert.equal(parseInline("[x](/legal/privacy)")[0].type, "link");
  assert.equal(parseInline("[x](mailto:dpo@example.com)")[0].type, "link");
  assert.equal(parseInline("[x](https://example.com)")[0].type, "link");
  // A link whose address is still a placeholder becomes plain text.
  const out = fill("Email [{{e}}](mailto:{{e}}).", { e: "[Grievance Officer email — to be confirmed]" });
  assert.equal(out, "Email [Grievance Officer email — to be confirmed].");
  assert.ok(parseInline(out).every((t) => t.type !== "link"));
});

test("Cookie Policy lists every registry item and follows the registry version", () => {
  const cookies = notices.find((n) => n.slug === "cookies")!;
  assert.equal(cookies.version, COOKIE_POLICY_VERSION);
  const json = JSON.stringify(resolveNotice(cookies, "en", vars));
  for (const cat of cookieCategories) for (const item of cat.items) {
    assert.ok(json.includes(item.name), `cookie ${item.name} missing from Cookie Policy table`);
  }
});

test("optional consent is off by default; silence is not consent", () => {
  const fake: CookieCategory[] = [
    { id: "analytics", required: false, label: { en: "A", hi: "A" }, description: { en: "", hi: "" },
      items: [{ name: "_x", provider: "p", kind: "cookie", purpose: { en: "", hi: "" }, lifetime: { en: "", hi: "" } }] },
  ];
  assert.deepEqual(defaultChoices(fake), { analytics: false });
  assert.equal(needsDecision(null, fake), true, "no decision → ask");
  assert.equal(needsDecision(null, []), false, "no optional categories → no banner");
  assert.equal(isGranted(null, "analytics"), false);
  assert.equal(isGranted(null, "necessary"), true);

  const granted = makeConsent(allChoices(true, fake));
  assert.equal(needsDecision(granted, fake), false);
  assert.equal(isGranted(granted, "analytics"), true);

  const old = { ...granted, v: "1999-01-01" };
  assert.equal(needsDecision(old, fake), true, "policy version changed → ask again");
  assert.equal(isGranted(old, "analytics"), false, "old consent is not valid for the new policy");

  const media: CookieCategory = { ...fake[0], id: "media" };
  assert.equal(needsDecision(granted, [...fake, media]), true, "new category → ask again");
});

test("consent cookie parsing is strict and round-trips", () => {
  for (const bad of [null, "", "not-json", "%7B%7D", encodeURIComponent('{"v":1,"t":"x","c":{}}'), encodeURIComponent('{"v":"a","t":"b","c":[]}')]) {
    assert.equal(parseConsent(bad), null, `should reject ${bad}`);
  }
  const s = makeConsent({ analytics: true, media: false }, new Date("2026-12-06T10:00:00Z"));
  assert.deepEqual(parseConsent(serializeConsent(s)), s);
  const tampered = parseConsent(encodeURIComponent(JSON.stringify({ v: "x", t: "y", c: { analytics: "yes", evil: true } })));
  assert.deepEqual(tampered?.c, {}, "non-boolean values and unknown keys are dropped");
});

test("withdrawal is detected so storage is cleared", () => {
  const before = makeConsent({ analytics: true, media: true });
  assert.deepEqual(withdrawnCategories(before, { analytics: false, media: true }), ["analytics"]);
  assert.deepEqual(withdrawnCategories(null, { analytics: false }), []);
});

test("no optional cookie category is enabled before the consent ledger exists (G-14)", () => {
  assert.ok(
    activeOptionalCategories.length === 0 || CONSENT_LEDGER_READY,
    "An optional cookie category has items, but POST /api/consent + the append-only ledger is not built. Build it first.",
  );
});
