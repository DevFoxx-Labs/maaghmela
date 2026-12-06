/**
 * Mela map configuration: where the self-hosted tiles and the map worker live.
 * Tiles: Protomaps basemap (OpenStreetMap data, ODbL), extracted by scripts/map/extract-tiles.ts
 * into public/map-tiles/<build>/ and served from our own site — no third-party tile server,
 * so no tracker and no consent needed. Paths are versioned, so they are cached immutably.
 */
import { melaEdition } from "../content/edition.ts";

export const MAP_TILES = {
  build: "20261205",
  /** Date of the OpenStreetMap data in the build (shown under the map). */
  dataDate: "2026-12-05",
  url: "/map-tiles/20261205/{z}/{x}/{y}.pbf",
} as const;

/** maplibre-gl's worker, copied to public/ by `pnpm map:worker` (version must match the package). */
export const MAPLIBRE_VERSION = "6.21.0";
export const MAP_WORKER_URL = `/map-assets/maplibre-gl-worker-${MAPLIBRE_VERSION}.mjs`;

export const MAP_ATTRIBUTION =
  '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a> · <a href="https://protomaps.com" target="_blank" rel="noopener noreferrer">Protomaps</a> · <a href="https://maplibre.org" target="_blank" rel="noopener noreferrer">MapLibre</a>';

/** SEO text and last-changed date of /map (used by the page, the sitemap and the checks). */
export const MAP_PAGE = {
  path: "/map",
  updated: "2026-12-06",
  metaTitle: `Magh Mela ${melaEdition.year} Map: Sangam, Ghats, Temples, Stations`,
  description:
    `Map of the Magh Mela ${melaEdition.year} area in Prayagraj: the Sangam, ghats, temples, railway and bus stations. Find where you are and save your camp to find your way back.`,
} as const;
