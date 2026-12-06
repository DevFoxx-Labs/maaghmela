/**
 * Extracts the Prayagraj area from a Protomaps OpenStreetMap basemap build into static vector
 * tiles under `public/map-tiles/<build>/{z}/{x}/{y}.pbf`, so the Mela map needs no third-party
 * tile server (no tracker, no consent, works with our own caching).
 *
 *   node scripts/map/extract-tiles.ts 20261205            # tiles + POI report
 *   node scripts/map/extract-tiles.ts 20261205 --dry-run  # sizes + POI report only
 *
 * Data © OpenStreetMap contributors, ODbL. Attribution is shown on the map.
 * After a new build: update `MAP_TILES` in lib/map/config.ts and delete the old folder.
 */
import { mkdir, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { PMTiles } from "pmtiles";
import { MAP_BOUNDS, MAP_MAX_ZOOM, MAP_MIN_ZOOM } from "../../lib/map/bounds.ts";
import { decodePoints } from "./mvt-points.ts";

const build = process.argv[2];
const dryRun = process.argv.includes("--dry-run");
if (!/^\d{8}$/.test(build ?? "")) {
  console.error("Usage: node scripts/map/extract-tiles.ts <yyyymmdd build> [--dry-run]");
  process.exit(1);
}

const archive = new PMTiles(`https://build.protomaps.com/${build}.pmtiles`);
const outDir = join("public", "map-tiles", build);

function lngToX(lng: number, z: number) {
  return Math.floor(((lng + 180) / 360) * 2 ** z);
}
function latToY(lat: number, z: number) {
  const r = (lat * Math.PI) / 180;
  return Math.floor(((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z);
}

type Job = { z: number; x: number; y: number };
const jobs: Job[] = [];
for (let z = MAP_MIN_ZOOM; z <= MAP_MAX_ZOOM; z++) {
  const [w, s, e, n] = MAP_BOUNDS;
  for (let x = lngToX(w, z); x <= lngToX(e, z); x++) {
    for (let y = latToY(n, z); y <= latToY(s, z); y++) jobs.push({ z, x, y });
  }
}

const header = await archive.getHeader();
console.log(`Build ${build}: zoom ${header.minZoom}–${header.maxZoom}, ${jobs.length} tiles to fetch`);
if (!dryRun) {
  await rm(outDir, { recursive: true, force: true });
}

let bytes = 0;
let missing = 0;
const pois = new Map<string, { kind: string; name: string; lat: number; lng: number; z: number }>();

async function run(job: Job) {
  const res = await archive.getZxy(job.z, job.x, job.y);
  if (!res) {
    missing++;
    return;
  }
  const data = new Uint8Array(res.data);
  if (data[0] === 0x1f && data[1] === 0x8b) throw new Error("tile is still gzip-compressed");
  bytes += data.byteLength;
  if (job.z === MAP_MAX_ZOOM) {
    for (const p of decodePoints(data, job, ["pois"])) {
      const key = `${p.props.kind}|${p.props.name}|${p.lat.toFixed(4)}|${p.lng.toFixed(4)}`;
      if (typeof p.props.name === "string") {
        pois.set(key, { kind: String(p.props.kind), name: p.props.name, lat: p.lat, lng: p.lng, z: job.z });
      }
    }
  }
  if (dryRun) return;
  const dir = join(outDir, String(job.z), String(job.x));
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, `${job.y}.pbf`), data);
}

const queue = [...jobs];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) await run(job);
  }),
);

console.log(`${dryRun ? "Would write" : "Wrote"} ${jobs.length - missing} tiles, ${(bytes / 1024 / 1024).toFixed(1)} MB (${missing} empty)`);

// POI report: helps an editor check place coordinates against OSM (G-20). Not written to the site.
const wanted = /sangam|hanuman|akshay|patalpuri|saraswati|mankameshwar|shankar|viman|alopi|vasuki|nag ?vasuki|junction|prayag|rambagh|naini|phaphamau|chheoki|cheoki|subedarganj|jhusi|bus|airport|bamrauli|ghat|fort|qila|kila/i;
const report = [...pois.values()]
  .filter((p) => wanted.test(p.name) || /station|aerodrome|bus/.test(p.kind))
  .sort((a, b) => a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name));
await mkdir(join("scripts", "map", "out"), { recursive: true });
await writeFile(join("scripts", "map", "out", `pois-${build}.json`), JSON.stringify(report, null, 1));
console.log(`POI report: scripts/map/out/pois-${build}.json (${report.length} entries)`);
