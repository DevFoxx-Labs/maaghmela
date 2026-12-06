/**
 * Copies maplibre-gl's worker into public/map-assets/ under a versioned name, so it is served
 * from our own site and cached immutably. Run after upgrading maplibre-gl: `pnpm map:worker`,
 * then update MAPLIBRE_VERSION in lib/map/config.ts (`pnpm check:map` fails until they match).
 */
import { copyFile, readFile, readdir, rm } from "node:fs/promises";
import { join } from "node:path";

const pkg = JSON.parse(await readFile(join("node_modules", "maplibre-gl", "package.json"), "utf8")) as { version: string };
const dir = join("public", "map-assets");
for (const f of await readdir(dir)) if (/^maplibre-gl-worker-.*\.mjs$/.test(f)) await rm(join(dir, f));
const target = join(dir, `maplibre-gl-worker-${pkg.version}.mjs`);
await copyFile(join("node_modules", "maplibre-gl", "dist", "maplibre-gl-worker.mjs"), target);
console.log(`Copied worker → ${target}`);
