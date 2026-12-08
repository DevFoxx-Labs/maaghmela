/**
 * Offline-mode checks (WP-01) — `pnpm check:offline` (Node 24, no extra packages).
 * Loads public/sw.js in a sandbox and tests its routing rules; checks the map tile index,
 * the essential pack, headers, the storage registry and that client code stays small.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";
import { CACHE_LIMITS, OFFLINE_SCHEMA, essentialPaths, offlineManifest } from "../lib/offline/config.ts";
import { OFFLINE_PATH, SW_PATH } from "../lib/offline/paths.ts";
import { MAP_TILES } from "../lib/map/config.ts";
import { MAP_TILE_INDEX } from "../lib/map/tile-index.ts";
import { listTiles } from "./map/tile-files.ts";
import { publicPaths } from "../lib/content/guides.ts";
import { cookieCategories, OFFLINE_CACHE_NAMES } from "../lib/consent/cookie-registry.ts";
import { cspDirectives } from "../lib/security/headers.ts";

const ORIGIN = "https://maghmela.example";
const swSource = readFileSync("public/sw.js", "utf8");

type Sw = {
  strategyFor(req: unknown, origin: string): string;
  pageKey(href: string, origin: string): string;
  safePath(value: unknown, origin: string): string | null;
  assetUrls(text: string): string[];
  localeOf(path: string, locales: string[]): string;
  CACHE: Record<string, string>;
};

function loadSw(): Sw {
  const self: Record<string, unknown> = { addEventListener: () => {}, location: { origin: ORIGIN } };
  vm.runInNewContext(swSource, { self, URL, Headers, Response, console, caches: {}, fetch: () => Promise.reject(new Error("no network")) });
  return self.__mmOffline as Sw;
}
const sw = loadSw();

function req(path: string, opts: { method?: string; mode?: string; destination?: string; headers?: Record<string, string> } = {}) {
  const h = new Map(Object.entries(opts.headers ?? {}));
  return {
    url: path.startsWith("http") ? path : ORIGIN + path,
    method: opts.method ?? "GET",
    mode: opts.mode ?? "no-cors",
    destination: opts.destination ?? "",
    headers: { get: (k: string) => h.get(k.toLowerCase()) ?? null },
  };
}

test("service worker routes each request to the right strategy", () => {
  const s = (r: ReturnType<typeof req>) => sw.strategyFor(r, ORIGIN);
  assert.equal(s(req("/help", { mode: "navigate" })), "page");
  assert.equal(s(req("/hi/help", { mode: "navigate" })), "page");
  assert.equal(s(req("/help?_rsc=abc")), "rsc");
  assert.equal(s(req("/help", { headers: { rsc: "1" } })), "rsc");
  assert.equal(s(req("/_next/static/chunks/a.js")), "static");
  assert.equal(s(req("/_next/static/media/f.woff2")), "static");
  assert.equal(s(req(`/map-tiles/${MAP_TILES.build}/12/1/2.pbf`)), "tile");
  assert.equal(s(req("/map-assets/maplibre-gl-worker-6.21.0.mjs")), "static");
  assert.equal(s(req("/_next/image?url=%2Fx.jpg&w=640&q=75")), "image");
  assert.equal(s(req("/photos/x.webp", { destination: "image" })), "image");
  assert.equal(s(req("/manifest.webmanifest")), "other");
});

test("service worker never touches the API, other sites, writes or itself", () => {
  const s = (r: ReturnType<typeof req>) => sw.strategyFor(r, ORIGIN);
  assert.equal(s(req("/api/legal")), "bypass");
  assert.equal(s(req("/api/v1/shops", { mode: "navigate" })), "bypass");
  assert.equal(s(req("/help", { method: "POST", mode: "navigate" })), "bypass");
  assert.equal(s(req("https://evil.example/help", { mode: "navigate" })), "bypass");
  assert.equal(s(req("https://www.google.com/maps?q=1,2", { mode: "navigate" })), "bypass");
  assert.equal(s(req(SW_PATH)), "bypass");
  assert.equal(s({ ...req("/x"), url: "not a url" }), "bypass");
});

test("messages from pages can only name same-origin, non-API paths", () => {
  assert.equal(sw.safePath("/hi/help", ORIGIN), "/hi/help");
  assert.equal(sw.safePath("/search?q=a", ORIGIN), "/search?q=a");
  for (const bad of ["https://evil.example/x", "//evil.example/x", "javascript:alert(1)", "/api/v1/x", "help", "", 42, null, "/" + "a".repeat(600)]) {
    assert.equal(sw.safePath(bad, ORIGIN), null, String(bad).slice(0, 40));
  }
});

test("page cache keys drop query and hash; asset scan finds Next files only", () => {
  assert.equal(sw.pageKey("/help?x=1#y", ORIGIN), `${ORIGIN}/help`);
  const html = `<link rel="stylesheet" href="/_next/static/css/a.css"><script src="/_next/static/chunks/b.js?dpl=1&amp;x=2"></script><img src="https://cdn.example/_next/static/no.js">`;
  const found = sw.assetUrls(html);
  assert.ok(found.includes("/_next/static/css/a.css"));
  assert.ok(found.includes("/_next/static/chunks/b.js?dpl=1&x=2"));
  assert.ok(found.every((u) => u.startsWith("/_next/static/")));
  assert.equal(sw.localeOf("/hi/help", ["hi", "ta"]), "hi");
  assert.equal(sw.localeOf("/help", ["hi", "ta"]), "");
});

test("service worker and config agree (cache layout version, names in the Cookie Policy)", () => {
  assert.match(swSource, new RegExp(`const SCHEMA = ${OFFLINE_SCHEMA};`), "SCHEMA in public/sw.js must equal OFFLINE_SCHEMA");
  for (const name of Object.values(sw.CACHE)) assert.ok(OFFLINE_CACHE_NAMES.includes(name), `${name} missing from the cookie registry`);
  assert.ok(OFFLINE_CACHE_NAMES.includes("mm-tiles-"));
  const necessary = cookieCategories.find((c) => c.required)!;
  const item = necessary.items.find((i) => i.kind === "cacheStorage");
  assert.ok(item, "the offline cache must be listed as strictly necessary storage");
  assert.match(item.purpose.en, /no personal data/i);
});

test("the map tile index matches public/map-tiles and the manifest", () => {
  const { tiles, bytes } = listTiles(MAP_TILES.build);
  assert.equal(MAP_TILE_INDEX.build, MAP_TILES.build, "tile index is for another build: run node scripts/map/tile-index.ts");
  assert.equal(MAP_TILE_INDEX.count, tiles.length, "tile index is stale: run node scripts/map/tile-index.ts");
  assert.equal(MAP_TILE_INDEX.bytes, bytes, "tile index sizes are stale");
  assert.equal(MAP_TILE_INDEX.tiles, tiles.join(","));
  const m = offlineManifest();
  assert.equal(m.tiles.files.length, tiles.length);
  assert.ok(m.tiles.files.every((f) => f.startsWith(`/map-tiles/${MAP_TILES.build}/`) && f.endsWith(".pbf")));
  assert.ok(m.tiles.bytes < 25 * 1024 * 1024, "map download over the 25 MB target (solution-plan §4.3)");
  assert.deepEqual(m.limits, CACHE_LIMITS);
});

test("the essential pack lists real pages, including the offline page and Help", () => {
  const known = new Set([...publicPaths(), OFFLINE_PATH]);
  const paths = essentialPaths();
  assert.ok(paths.includes("/help") && paths.includes(OFFLINE_PATH) && paths.includes("/map"));
  for (const p of paths) assert.ok(known.has(p), `${p} is in the essential pack but has no page`);
  assert.equal(new Set(paths).size, paths.length);
  assert.ok(paths.length <= 20, "keep the essential pack small (≈3 MB target)");
});

test("sw.js is never cached, and CSP lets it run", () => {
  const config = readFileSync("next.config.ts", "utf8");
  assert.match(config, /source: "\/sw\.js"[\s\S]{0,200}no-cache, no-store, must-revalidate/);
  const csp = cspDirectives({ dev: false });
  assert.ok(csp["worker-src"].includes("'self'"));
  assert.ok(csp["connect-src"].includes("'self'"));
});

function walk(dir: string, out: string[] = []): string[] {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(n)) out.push(p);
  }
  return out;
}

test("client components never import the tile list (JS budget)", () => {
  for (const f of walk("components")) {
    const src = readFileSync(f, "utf8");
    if (!/^["']use client["']/m.test(src)) continue;
    assert.ok(!/lib\/offline\/config|lib\/map\/tile-index/.test(src), `${f}: client code must import lib/offline/paths only`);
  }
  const layout = readFileSync("app/[lang]/layout.tsx", "utf8");
  assert.match(layout, /<OfflineManager/, "the layout must register the offline worker");
});

test("the offline page stays out of search and the offline texts exist", async () => {
  const src = readFileSync("app/[lang]/offline/page.tsx", "utf8");
  assert.match(src, /robots:\s*\{\s*index:\s*false/);
  const { en } = await import("../lib/i18n/messages/en.ts");
  for (const k of ["banner", "bannerSaved", "pageTitle", "pageBody", "mapSave"] as const) assert.ok(en.offline[k], k);
  assert.match(en.offline.mapBody, /\{size\}/);
});
