/**
 * Mela map checks — run with `pnpm check:map` (Node 24, no extra packages).
 * Guards: self-hosted tiles + worker only (no third-party map server, fonts or sprites); pins
 * inside the map area and linked to real pages; directions by name; "My camp" storage
 * validated and listed in the Cookie Policy / Privacy Notice; direction helpers.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { MAP_BOUNDS, MAP_CENTER, MAP_MAX_ZOOM, MAP_MIN_ZOOM } from "../lib/map/bounds.ts";
import { MAP_ATTRIBUTION, MAP_PAGE, MAP_TILES, MAP_WORKER_URL, MAPLIBRE_VERSION } from "../lib/map/config.ts";
import { MAP_CATEGORY_ORDER, mapCategories, mapPoints, riverLabels } from "../lib/map/points.ts";
import { melaMapStyle } from "../lib/map/style.ts";
import { CAMP_LABEL_MAX, cleanCampLabel, loadCamp, parseCamp, saveCamp } from "../lib/map/camp-store.ts";
import { bearingDeg, compassWord, insideBounds, walkDistance } from "../lib/geo.ts";
import { campMessage } from "../lib/location-message.ts";
import { cookieCategories, MAP_CAMP_KEY } from "../lib/consent/cookie-registry.ts";
import { privacyNotice } from "../lib/legal/notices/privacy.ts";
import { publicPaths } from "../lib/content/guides.ts";

const known = new Set(publicPaths());
const root = new URL("../", import.meta.url);

test("tiles are self-hosted, versioned, complete and not gzip-encoded", () => {
  assert.match(MAP_TILES.build, /^\d{8}$/);
  assert.equal(MAP_TILES.url, `/map-tiles/${MAP_TILES.build}/{z}/{x}/{y}.pbf`);
  const dir = new URL(`public/map-tiles/${MAP_TILES.build}/`, root);
  assert.ok(existsSync(dir), `missing tiles: run pnpm map:tiles ${MAP_TILES.build}`);
  const zooms = readdirSync(dir).map(Number).sort((a, b) => a - b);
  assert.deepEqual(zooms, Array.from({ length: MAP_MAX_ZOOM - MAP_MIN_ZOOM + 1 }, (_, i) => MAP_MIN_ZOOM + i));
  // The Sangam tile at the deepest zoom must exist.
  const z = MAP_MAX_ZOOM;
  const [lng, lat] = MAP_CENTER;
  const x = Math.floor(((lng + 180) / 360) * 2 ** z);
  const r = (lat * Math.PI) / 180;
  const y = Math.floor(((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z);
  const tile = readFileSync(new URL(`${z}/${x}/${y}.pbf`, dir));
  assert.ok(tile.length > 100);
  assert.ok(!(tile[0] === 0x1f && tile[1] === 0x8b), "tiles must be stored uncompressed");
  // Only one tile build is kept.
  assert.deepEqual(readdirSync(new URL("public/map-tiles/", root)), [MAP_TILES.build]);
});

test("worker is self-hosted and matches the installed maplibre-gl", () => {
  const pkg = JSON.parse(readFileSync(new URL("node_modules/maplibre-gl/package.json", root), "utf8"));
  assert.equal(MAPLIBRE_VERSION, pkg.version, "run pnpm map:worker and update MAPLIBRE_VERSION");
  assert.ok(MAP_WORKER_URL.startsWith("/map-assets/"));
  assert.ok(existsSync(new URL(`public${MAP_WORKER_URL}`, root)));
});

test("style: our own tiles only, no fonts/sprites from anyone, no text layers", () => {
  const style = melaMapStyle("light", "https://example.test");
  const dark = melaMapStyle("dark", "https://example.test");
  for (const s of [style, dark]) {
    assert.equal(s.glyphs, undefined);
    assert.equal(s.sprite, undefined);
    assert.deepEqual(Object.keys(s.sources), ["osm"]);
    const src = s.sources.osm as { tiles: string[] };
    assert.deepEqual(src.tiles, [`https://example.test${MAP_TILES.url}`]);
    assert.ok(!s.layers.some((l) => l.type === "symbol"), "symbol layers would need glyphs");
  }
  assert.match(MAP_ATTRIBUTION, /OpenStreetMap contributors/);
});

test("map component talks to no third party except Google Maps links and attribution", () => {
  const files = ["components/map/mela-map-explorer.tsx", "app/[lang]/map/page.tsx", "lib/map/style.ts", "lib/map/config.ts"];
  const allowed = new Set(["www.google.com", "www.openstreetmap.org", "protomaps.com", "maplibre.org"]);
  for (const f of files) {
    const src = readFileSync(new URL(f, root), "utf8");
    for (const m of src.matchAll(/https:\/\/([a-z0-9.-]+)/gi)) assert.ok(allowed.has(m[1]), `${f} references ${m[1]}`);
  }
});

test("pins: unique, inside the map area, real pages, directions by name", () => {
  const pts = mapPoints();
  assert.equal(new Set(pts.map((p) => p.id)).size, pts.length);
  for (const p of pts) {
    assert.ok(insideBounds(p, MAP_BOUNDS), `${p.id} is outside the map area`);
    assert.ok(MAP_CATEGORY_ORDER.includes(p.category));
    assert.ok(known.has(p.href.split("#")[0]), `${p.id} links to unknown page ${p.href}`);
    assert.ok(p.mapsQuery.length > 3 && !/\d+\.\d{3,}/.test(p.mapsQuery), `${p.id}: directions must use a name`);
  }
  for (const c of MAP_CATEGORY_ORDER) assert.ok(mapCategories[c].labelHi, c);
  for (const r of riverLabels) assert.ok(insideBounds(r, MAP_BOUNDS));
  assert.ok(known.has(MAP_PAGE.path), "/map missing from publicPages (sitemap)");
  assert.ok(MAP_PAGE.metaTitle.length <= 70 && MAP_PAGE.description.length >= 70 && MAP_PAGE.description.length <= 200);
});

test("my camp: validated on read, label is plain text, round-trips through storage", () => {
  assert.equal(parseCamp(null), null);
  assert.equal(parseCamp({ lat: 28.6, lng: 77.2 }), null, "outside the map area");
  assert.equal(parseCamp({ lat: "x", lng: 81.88 }), null);
  assert.equal(parseCamp({ lat: Infinity, lng: 81.88 }), null);
  const label = cleanCampLabel(`  Sector 5\u202E\n Block B ${"x".repeat(200)}`);
  assert.ok(label.startsWith("Sector 5 Block B"));
  assert.equal(label.length, CAMP_LABEL_MAX);
  assert.ok(!/[\u0000-\u001f\u202A-\u202E]/.test(label));

  const mem = new Map<string, string>();
  const store = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v) };
  assert.equal(saveCamp({ lat: 25.43, lng: 81.88, label: "Tent 12" }, store)?.label, "Tent 12");
  assert.equal(loadCamp(store)?.lat, 25.43);
  assert.equal(saveCamp({ lat: 0, lng: 0 }, store), null);
  mem.set(MAP_CAMP_KEY, "{not json");
  assert.equal(loadCamp(store), null);
  const blocked = { getItem: () => { throw new Error("SecurityError"); } };
  assert.equal(loadCamp(blocked), null);
});

test("my camp is listed as device storage in the Cookie Policy and the Privacy Notice", () => {
  const necessary = cookieCategories.find((c) => c.id === "necessary")!;
  const item = necessary.items.find((i) => i.name === MAP_CAMP_KEY);
  assert.ok(item, "camp key missing from the cookie registry");
  assert.equal(item.kind, "localStorage");
  const en = JSON.stringify(privacyNotice.en);
  const hi = JSON.stringify(privacyNotice.hi);
  assert.match(en, /My camp/);
  assert.match(hi, /मेरा कैंप/);
});

test("direction helpers: bearing, compass words, walking distance, share text", () => {
  const a = { lat: 25.43, lng: 81.88 };
  assert.ok(Math.abs(bearingDeg(a, { lat: 25.44, lng: 81.88 })) < 0.5);
  assert.ok(Math.abs(bearingDeg(a, { lat: 25.43, lng: 81.89 }) - 90) < 0.5);
  assert.equal(compassWord(0), "north");
  assert.equal(compassWord(44), "north-east");
  assert.equal(compassWord(359), "north");
  assert.equal(compassWord(225, "hi"), "दक्षिण-पश्चिम");
  assert.equal(walkDistance(0.02), "less than 50 m");
  assert.equal(walkDistance(0.437), "about 450 m");
  assert.equal(walkDistance(1.26), "about 1.3 km");
  assert.equal(campMessage(25.43, 81.88, "Tent 12"), "Our camp at the Magh Mela (Tent 12): https://www.google.com/maps?q=25.43000,81.88000");
  assert.throws(() => campMessage(NaN, 81.88, ""));
});
