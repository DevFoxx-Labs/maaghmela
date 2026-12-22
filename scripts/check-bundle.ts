/**
 * JS budget gate (implementation plan F4, gap G-24) — `pnpm check:bundle`, run AFTER `pnpm build`.
 *
 * Measures the JavaScript each key page needs before it is usable: every /_next/static/*.js the
 * prerendered HTML loads (scripts and preloads), gzip -9, summed. Left out on purpose:
 * - `<script noModule>` (Next's legacy polyfill, ~38 KB): modern browsers never download it;
 * - chunks fetched after load (prefetches of linked pages, lazy components).
 * This matches what headless Chrome downloads before the load event (checked 2026-12-22).
 *
 * Budget: 170 KB gzip per page (web-performance rule). Of that, ~140 KB is the Next.js/React
 * runtime we can't remove, so our own client code has ~30 KB of room on every page.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const BUDGET_KB = 170;
/**
 * Named exceptions, each with a gap number and a ceiling. Keep this list short and visible:
 * the owner decides whether to accept or fix each one (docs/owner-todo.md).
 * - /map: its own map explorer UI (list, filters, My camp) is ~21 KB on top of the shared ~153 KB.
 *   maplibre itself (~300 KB) already loads only after the page is shown. G-24.
 */
const EXCEPTIONS_KB: Record<string, { limit: number; gap: string }> = {
  "en/map": { limit: 180, gap: "G-24" },
};
/** Key pages (prerendered HTML under .next/server/app). The P0 pages first. */
const PAGES = [
  "en",
  "en/places",
  "en/help",
  "en/help/lost",
  "en/family-card",
  "en/snan-dates",
  "en/snan-dates/mauni-amavasya",
  "en/guides/facilities",
  "en/updates",
  "en/map",
  "hi/help",
  "hi/snan-dates",
];

const APP = ".next/server/app";
const STATIC = ".next/static";

/** /_next/static/... JS the page loads up front, without the nomodule polyfill. */
export function initialScripts(html: string): string[] {
  const noModule = new Set(
    [...html.matchAll(/<script\b[^>]*\bnoModule\b[^>]*>/gi)].flatMap((m) => [...m[0].matchAll(/\/_next\/static\/[^"'\s\\<>]+?\.js/g)].map((x) => x[0])),
  );
  const all = new Set([...html.matchAll(/\/_next\/static\/[^"'\s\\<>]+?\.js/g)].map((m) => m[0]));
  return [...all].filter((u) => !noModule.has(u));
}

const gzCache = new Map<string, number>();
function gzipBytes(url: string): number {
  if (!gzCache.has(url)) {
    const file = STATIC + url.replace(/^\/_next\/static/, "");
    assert.ok(existsSync(file), `${url} is referenced by a page but missing from the build`);
    gzCache.set(url, gzipSync(readFileSync(file), { level: 9 }).length);
  }
  return gzCache.get(url)!;
}

const built = existsSync(`${APP}/en.html`);

test("initialScripts leaves out the nomodule polyfill and de-duplicates", () => {
  const html = `<link rel="preload" as="script" href="/_next/static/chunks/a.js"/><script src="/_next/static/chunks/a.js" async=""></script><script src="/_next/static/chunks/poly.js" noModule=""></script><script src="/_next/static/chunks/b.js"></script>`;
  assert.deepEqual(initialScripts(html).sort(), ["/_next/static/chunks/a.js", "/_next/static/chunks/b.js"]);
});

test(`first-load JS is at most ${BUDGET_KB} KB gzip on every key page`, { skip: built ? false : "no build: run `pnpm build` first" }, () => {
  const rows: string[] = [];
  const over: string[] = [];
  for (const page of PAGES) {
    const file = `${APP}/${page}.html`;
    assert.ok(existsSync(file), `${page} was not prerendered (${file})`);
    const scripts = initialScripts(readFileSync(file, "utf8"));
    assert.ok(scripts.length > 3, `${page}: only ${scripts.length} scripts found: is the pattern still right?`);
    const kb = scripts.reduce((s, u) => s + gzipBytes(u), 0) / 1024;
    const limit = EXCEPTIONS_KB[page]?.limit ?? BUDGET_KB;
    const note = EXCEPTIONS_KB[page] ? ` (exception ${limit} KB, ${EXCEPTIONS_KB[page].gap})` : "";
    rows.push(`${page.padEnd(30)} ${String(scripts.length).padStart(3)} files ${kb.toFixed(1).padStart(6)} KB${note}`);
    if (kb > limit) over.push(`${page}: ${kb.toFixed(1)} KB > ${limit} KB`);
  }
  console.log(`\nFirst-load JS (gzip, budget ${BUDGET_KB} KB):\n${rows.join("\n")}`);
  assert.deepEqual(over, [], `over the JS budget: see docs/known-gaps.md G-24`);
});

test("exceptions stay few, near the budget, and only for pages this check measures", () => {
  assert.ok(Object.keys(EXCEPTIONS_KB).length <= 2, "more than two exceptions: fix pages instead of adding exceptions");
  for (const [page, e] of Object.entries(EXCEPTIONS_KB)) {
    assert.ok(PAGES.includes(page), `${page} is not a measured page`);
    assert.ok(e.limit <= BUDGET_KB + 10, `${page}: exception more than 10 KB over the budget`);
    assert.match(e.gap, /^G-\d+$/, `${page}: exception needs a gap number`);
  }
});
