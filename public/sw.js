/*
 * Magh Mela offline service worker (implementation plan WP-01, docs/features/offline-mode.md).
 * Hand-written, no library. Saves PUBLIC pages and files on the phone so the essential pages
 * and the Mela map work with no signal. Never caches /api/*, never caches personal data,
 * never touches other websites. Config comes from /offline-manifest.json (lib/offline/config.ts).
 *
 * Strategies:
 *   page   (navigations)        network first (timeout), then the saved copy, then /offline
 *   rsc    (Next data requests) network only; offline → 503, which makes Next load the full page
 *   static (/_next/static, /map-assets, /brand, fonts)  cache first (fingerprinted files)
 *   image  (/_next/image, images)                        cache first, limited
 *   tile   (/map-tiles/<build>/…)                        cache first; offline + missing → empty tile
 *   other same-origin GET                                network first, saved copy as fallback
 *   bypass non-GET, other origins, /api/*, /sw.js        not handled
 */
"use strict";

const SCHEMA = 1; // keep equal to OFFLINE_SCHEMA in lib/offline/config.ts (checked by pnpm check:offline)
const CACHE = {
  pages: `mm-pages-v${SCHEMA}`,
  static: `mm-static-v${SCHEMA}`,
  images: `mm-images-v${SCHEMA}`,
  meta: `mm-meta-v${SCHEMA}`,
};
const TILE_CACHE_PREFIX = "mm-tiles-";
const MANIFEST_URL = "/offline-manifest.json";
const SAVED_AT = "x-mm-saved-at";
const MAX_MESSAGE_URLS = 200;

/** Which strategy handles a request. Pure: tested by scripts/check-offline.ts. */
function strategyFor(req, origin) {
  if (req.method !== "GET") return "bypass";
  let url;
  try {
    url = new URL(req.url);
  } catch {
    return "bypass";
  }
  if (url.origin !== origin) return "bypass";
  const p = url.pathname;
  if (p === "/sw.js" || p.startsWith("/api/")) return "bypass";
  if (req.headers.get("rsc") === "1" || url.searchParams.has("_rsc")) return "rsc";
  if (req.mode === "navigate") return "page";
  if (p.startsWith("/map-tiles/")) return "tile";
  if (p.startsWith("/_next/static/") || p.startsWith("/map-assets/") || p.startsWith("/brand/") || /\.(woff2?|ttf)$/.test(p)) return "static";
  if (p.startsWith("/_next/image") || req.destination === "image") return "image";
  return "other";
}

/** Cache key for a page: path only (no query, no hash), so /search?q=x and /search share one copy. */
function pageKey(href, origin) {
  const u = new URL(href, origin);
  return u.origin + u.pathname;
}

/** Same-origin path from a client message, or null (no other sites, no API, no odd schemes). */
function safePath(value, origin) {
  if (typeof value !== "string" || value.length > 500 || !value.startsWith("/") || value.startsWith("//")) return null;
  let u;
  try {
    u = new URL(value, origin);
  } catch {
    return null;
  }
  if (u.origin !== origin || u.pathname.startsWith("/api/")) return null;
  return u.pathname + u.search;
}

/** /_next/static/… URLs inside an HTML or CSS text (scripts, styles, fonts, preloads). */
function assetUrls(text) {
  const found = new Set();
  for (const m of text.matchAll(/\/_next\/static\/[^"'\s)\\<>]+/g)) found.add(m[0].replace(/&amp;/g, "&"));
  return [...found];
}

/** First path segment when it is a language code ("hi" for /hi/help), else "". */
function localeOf(pathname, locales) {
  const seg = pathname.split("/")[1] || "";
  return locales.includes(seg) ? seg : "";
}

// Exposed for the unit tests only (scripts/check-offline.ts loads this file in a sandbox).
self.__mmOffline = { strategyFor, pageKey, safePath, assetUrls, localeOf, CACHE };

// ── Manifest ─────────────────────────────────────────────────────────────────

let manifestPromise = null;
function manifest() {
  if (!manifestPromise) {
    manifestPromise = (async () => {
      const cache = await caches.open(CACHE.meta);
      try {
        const res = await fetch(MANIFEST_URL, { cache: "no-cache" });
        if (res.ok) {
          await cache.put(MANIFEST_URL, res.clone());
          return await res.json();
        }
      } catch {
        /* offline: use the saved copy */
      }
      const saved = await cache.match(MANIFEST_URL);
      if (saved) return saved.json();
      throw new Error("offline manifest unavailable");
    })().catch((e) => {
      manifestPromise = null;
      throw e;
    });
  }
  return manifestPromise;
}

const tileCacheName = (m) => `${TILE_CACHE_PREFIX}${m.tiles.build}`;

// ── Helpers ──────────────────────────────────────────────────────────────────

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]); // oldest first
}

/** A copy of the response with the time we saved it, for "saved on …" in the offline banner. */
async function stamped(res) {
  const headers = new Headers(res.headers);
  headers.set(SAVED_AT, new Date().toISOString());
  return new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers });
}

function cacheable(res) {
  return res && res.ok && res.status === 200 && res.type === "basic";
}

async function savePage(key, res) {
  if (!cacheable(res) || !(res.headers.get("content-type") || "").includes("text/html")) return;
  const cache = await caches.open(CACHE.pages);
  await cache.put(key, await stamped(res));
  const m = await manifest().catch(() => null);
  await trim(CACHE.pages, m ? m.limits.pages : 120);
}

async function saveAsset(cacheName, url) {
  const cache = await caches.open(cacheName);
  if (await cache.match(url)) return;
  const res = await fetch(url);
  if (cacheable(res)) await cache.put(url, res);
}

/** Fetch with a time limit; the slow request keeps running and still saves the page. */
function withTimeout(promise, ms) {
  return new Promise((resolve) => {
    const t = setTimeout(() => resolve(null), ms);
    promise.then(
      (r) => {
        clearTimeout(t);
        resolve(r);
      },
      () => {
        clearTimeout(t);
        resolve(null);
      },
    );
  });
}

// ── Strategies ───────────────────────────────────────────────────────────────

/** Client id → when the page it shows was saved (only when it came from the offline copy). */
const servedFromCache = new Map();

async function handlePage(event) {
  const origin = self.location.origin;
  const key = pageKey(event.request.url, origin);
  const network = fetch(event.request).then(async (res) => {
    try {
      await savePage(key, res.clone());
    } catch {
      /* quota or opaque: still show the page */
    }
    return res;
  });
  event.waitUntil(network.catch(() => null));
  const m = await manifest().catch(() => null);
  const fast = await withTimeout(network, m ? m.pageTimeoutMs : 4000);
  if (fast) return fast;

  const cache = await caches.open(CACHE.pages);
  const saved = await cache.match(key);
  if (saved) {
    if (event.resultingClientId) servedFromCache.set(event.resultingClientId, saved.headers.get(SAVED_AT));
    return saved;
  }
  // Nothing saved yet: wait for the network after all, then the offline page.
  const late = await network.catch(() => null);
  if (late) return late;
  const path = new URL(key).pathname;
  let prefix = m ? localeOf(path, m.locales) : "";
  if (m && !prefix) {
    // An English URL (e.g. the installed app's start page) for a visitor who reads another language.
    const remembered = await (await caches.open(CACHE.meta)).match(LOCALE_KEY);
    const lang = remembered ? await remembered.text() : "";
    if (m.locales.includes(lang)) {
      prefix = lang;
      const translated = await cache.match(`${origin}/${lang}${path === "/" ? "" : path}`);
      if (translated) {
        if (event.resultingClientId) servedFromCache.set(event.resultingClientId, translated.headers.get(SAVED_AT));
        return translated;
      }
    }
  }
  const offline =
    (m && (await cache.match(`${origin}${prefix ? `/${prefix}` : ""}${m.offlinePath}`))) ||
    (m && (await cache.match(`${origin}${m.offlinePath}`)));
  if (offline) return offline;
  return new Response(
    "<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width'><title>Offline</title>" +
      "<p style='font:18px system-ui;padding:1rem'>You are offline. In an emergency call <a href='tel:112'>112</a>.</p>",
    { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}

async function handleRsc(event) {
  try {
    return await fetch(event.request);
  } catch {
    // Not a Next data response → Next falls back to a full page load, which handlePage answers.
    return new Response("offline", { status: 503, headers: { "Content-Type": "text/plain" } });
  }
}

async function cacheFirst(event, cacheName, max) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(event.request);
  if (hit) return hit;
  const res = await fetch(event.request);
  if (cacheable(res)) {
    event.waitUntil(
      cache.put(event.request, res.clone()).then(() => (max ? trim(cacheName, max) : undefined)).catch(() => {}),
    );
  }
  return res;
}

async function handleTile(event) {
  const m = await manifest().catch(() => null);
  const name = m ? tileCacheName(m) : `${TILE_CACHE_PREFIX}unknown`;
  try {
    return await cacheFirst(event, name, 0);
  } catch {
    // Offline and never saved: an empty tile (maplibre draws nothing) instead of an error.
    return new Response(null, { status: 204 });
  }
}

async function handleOther(event) {
  try {
    const res = await fetch(event.request);
    if (cacheable(res)) {
      const copy = res.clone();
      event.waitUntil(caches.open(CACHE.static).then((c) => c.put(event.request, copy)).catch(() => {}));
    }
    return res;
  } catch (e) {
    const hit = await caches.match(event.request);
    if (hit) return hit;
    throw e;
  }
}

self.addEventListener("fetch", (event) => {
  const kind = strategyFor(event.request, self.location.origin);
  if (kind === "bypass") return;
  if (kind === "page") event.respondWith(handlePage(event));
  else if (kind === "rsc") event.respondWith(handleRsc(event));
  else if (kind === "static") event.respondWith(cacheFirst(event, CACHE.static, 0));
  else if (kind === "image") event.respondWith(manifest().then((m) => m.limits.images, () => 80).then((max) => cacheFirst(event, CACHE.images, max)));
  else if (kind === "tile") event.respondWith(handleTile(event));
  else event.respondWith(handleOther(event));
});

// ── Install / activate ───────────────────────────────────────────────────────

self.addEventListener("install", (event) => {
  event.waitUntil(
    manifest()
      .then((m) => Promise.allSettled([...m.extras, m.offlinePath].map((u) => (u === m.offlinePath ? precachePage(u) : saveAsset(CACHE.static, u)))))
      .catch(() => {})
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const m = await manifest().catch(() => null);
      const keep = new Set(Object.values(CACHE));
      for (const name of await caches.keys()) {
        if (!name.startsWith("mm-")) continue;
        if (name.startsWith(TILE_CACHE_PREFIX)) {
          if (m && name !== tileCacheName(m)) await caches.delete(name); // an older map build
        } else if (!keep.has(name)) await caches.delete(name); // an older cache layout
      }
      await self.clients.claim();
    })(),
  );
});

// ── Saving pages on request ──────────────────────────────────────────────────

async function precachePage(path) {
  const origin = self.location.origin;
  const res = await fetch(path, { credentials: "same-origin" });
  if (!cacheable(res)) return false;
  const html = await res.clone().text();
  await savePage(pageKey(path, origin), res);
  const assets = assetUrls(html);
  await Promise.allSettled(assets.map((u) => saveAsset(CACHE.static, u)));
  // Fonts and images referenced from the page's CSS files.
  const css = assets.filter((u) => u.endsWith(".css"));
  for (const href of css) {
    const hit = await caches.match(href);
    if (hit) await Promise.allSettled(assetUrls(await hit.text()).map((u) => saveAsset(CACHE.static, u)));
  }
  return true;
}

const ESSENTIALS_STAMP = "/__mm/essentials-saved";
const LOCALE_KEY = "/__mm/locale";

async function essentialsFresh(hours) {
  const hit = await (await caches.open(CACHE.meta)).match(ESSENTIALS_STAMP);
  if (!hit) return false;
  const at = Date.parse(await hit.text());
  return Number.isFinite(at) && Date.now() - at < hours * 3600 * 1000;
}

async function handlePrecache(data, port) {
  const origin = self.location.origin;
  const pages = (Array.isArray(data.pages) ? data.pages : []).slice(0, MAX_MESSAGE_URLS).map((p) => safePath(p, origin)).filter(Boolean);
  const assets = (Array.isArray(data.assets) ? data.assets : []).slice(0, MAX_MESSAGE_URLS).map((p) => safePath(p, origin)).filter((p) => p && p.startsWith("/_next/static/"));
  const m = await manifest();
  if (typeof data.locale === "string" && (data.locale === "en" || m.locales.includes(data.locale))) {
    await (await caches.open(CACHE.meta)).put(LOCALE_KEY, new Response(data.locale));
  }
  await Promise.allSettled(assets.map((u) => saveAsset(CACHE.static, u)));
  let saved = 0;
  let failed = 0;
  if (!(await essentialsFresh(m.refreshHours)) || data.force === true) {
    for (const p of pages) {
      const ok = await precachePage(p).catch(() => false);
      if (ok) saved++;
      else failed++;
    }
    if (failed === 0) await (await caches.open(CACHE.meta)).put(ESSENTIALS_STAMP, new Response(new Date().toISOString()));
  }
  await trim(CACHE.static, m.limits.static);
  port?.postMessage({ type: "precache-done", saved, failed });
}

// ── Map tiles on request ─────────────────────────────────────────────────────

async function tilesStatus(m) {
  const cache = await caches.open(tileCacheName(m));
  const keys = await cache.keys();
  const wanted = new Set(m.tiles.files);
  const saved = keys.filter((k) => wanted.has(new URL(k.url).pathname)).length;
  return { saved, total: m.tiles.files.length, bytes: m.tiles.bytes };
}

let downloading = false;
async function downloadTiles(m, port) {
  if (downloading) return port?.postMessage({ type: "tiles-busy" });
  downloading = true;
  try {
    const cache = await caches.open(tileCacheName(m));
    const have = new Set((await cache.keys()).map((k) => new URL(k.url).pathname));
    const todo = m.tiles.files.filter((f) => !have.has(f));
    let done = m.tiles.files.length - todo.length;
    let failed = 0;
    const total = m.tiles.files.length;
    let next = 0;
    async function worker() {
      while (next < todo.length) {
        const url = todo[next++];
        try {
          const res = await fetch(url);
          if (cacheable(res)) await cache.put(url, res);
          else failed++;
        } catch {
          failed++;
        }
        done++;
        if (done % 20 === 0 || done === total) port?.postMessage({ type: "tiles-progress", done, total });
      }
    }
    await Promise.all(Array.from({ length: 6 }, worker));
    const status = await tilesStatus(m);
    port?.postMessage({ type: "tiles-done", ...status, failed });
  } catch (e) {
    port?.postMessage({ type: "tiles-error", message: String(e && e.message ? e.message : e) });
  } finally {
    downloading = false;
  }
}

// ── Messages from our pages ──────────────────────────────────────────────────

self.addEventListener("message", (event) => {
  // Only our own pages can message this worker; check anyway.
  if (event.origin && event.origin !== self.location.origin) return;
  const data = event.data && typeof event.data === "object" ? event.data : {};
  const port = event.ports && event.ports[0];
  const reply = (msg) => port && port.postMessage(msg);
  const work = (async () => {
    try {
      if (data.type === "precache") return await handlePrecache(data, port);
      if (data.type === "status") {
        const id = event.source && event.source.id;
        const savedAt = id && servedFromCache.has(id) ? servedFromCache.get(id) : null;
        return reply({ type: "status", fromCache: Boolean(id && servedFromCache.has(id)), savedAt });
      }
      const m = await manifest();
      if (data.type === "tiles-status") return reply({ type: "tiles-status", ...(await tilesStatus(m)) });
      if (data.type === "tiles-download") {
        // The worker for the map and the map page itself, so the saved map opens offline.
        await saveAsset(CACHE.static, m.mapWorker).catch(() => {});
        return await downloadTiles(m, port);
      }
      if (data.type === "tiles-remove") {
        await caches.delete(tileCacheName(m));
        return reply({ type: "tiles-status", ...(await tilesStatus(m)) });
      }
    } catch (e) {
      reply({ type: "error", message: String(e && e.message ? e.message : e) });
    }
  })();
  event.waitUntil(work);
});
