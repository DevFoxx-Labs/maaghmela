/**
 * Offline mode (implementation plan WP-01). One source for what the service worker
 * (public/sw.js) saves on the phone. The worker reads this through /offline-manifest.json;
 * the page registrar (components/offline/offline-manager.tsx) reads it directly.
 *
 * Only public pages and files go into the offline copy, never personal data and never /api/*.
 */
import { MAP_TILES, MAP_WORKER_URL } from "../map/config.ts";
import { MAP_TILE_INDEX } from "../map/tile-index.ts";
import { LOCALE_CODES } from "../i18n/locales.ts";
import { getSnanDays } from "../content/snan.ts";

/** Bump when the cache layout or the message protocol changes: old caches are deleted. */
export const OFFLINE_SCHEMA = 1;

import { OFFLINE_PATH } from "./paths.ts";
export { OFFLINE_PATH, SW_PATH, OFFLINE_MANIFEST_PATH } from "./paths.ts";

/**
 * The essential pack (solution-plan §4.3): saved on the first visit, in the visitor's
 * language, so these work in airplane mode. Paths without the language prefix.
 */
export function essentialPaths(): string[] {
  return [
    "/",
    "/help",
    "/help/lost",
    "/family-card",
    // Official updates: ended items are hidden on the phone (components/updates/until-guard.tsx).
    "/updates",
    "/snan-dates",
    ...getSnanDays().map((d) => `/snan-dates/${d.slug}`),
    "/map",
    "/guides/facilities",
    "/guides/guidelines",
    "/guides/getting-there",
    "/guides/stay",
    "/discover/kalpvas",
    OFFLINE_PATH,
  ];
}

/** Hours before the worker re-downloads the essential pages (they also refresh on every visit). */
export const ESSENTIALS_REFRESH_HOURS = 12;

/** Limits that keep the offline copy from growing without bound on a cheap phone. */
export const CACHE_LIMITS = { pages: 120, static: 600, images: 80 } as const;

/** Wait this long for the network on a page load before showing the saved copy (Mela networks are slow). */
export const PAGE_NETWORK_TIMEOUT_MS = 4000;

/** Same-origin files every offline page needs besides the page's own CSS/JS. */
export const OFFLINE_EXTRAS = ["/manifest.webmanifest", "/brand/icons/icon-192.png", MAP_WORKER_URL];

export type OfflineManifest = {
  schema: number;
  locales: readonly string[];
  offlinePath: string;
  limits: typeof CACHE_LIMITS;
  refreshHours: number;
  pageTimeoutMs: number;
  extras: string[];
  mapWorker: string;
  tiles: { build: string; prefix: string; files: string[]; bytes: number };
};

export function offlineManifest(): OfflineManifest {
  const prefix = MAP_TILES.url.split("{z}")[0];
  return {
    schema: OFFLINE_SCHEMA,
    locales: LOCALE_CODES.filter((c) => c !== "en"),
    offlinePath: OFFLINE_PATH,
    limits: CACHE_LIMITS,
    refreshHours: ESSENTIALS_REFRESH_HOURS,
    pageTimeoutMs: PAGE_NETWORK_TIMEOUT_MS,
    extras: OFFLINE_EXTRAS,
    mapWorker: MAP_WORKER_URL,
    tiles: {
      build: MAP_TILES.build,
      prefix,
      files: MAP_TILE_INDEX.tiles.split(",").map((t) => `${prefix}${t}.pbf`),
      bytes: MAP_TILE_INDEX.bytes,
    },
  };
}

/** "11.2 MB" — shown before the map download. */
export function formatMegabytes(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
