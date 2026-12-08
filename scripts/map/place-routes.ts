/**
 * Builds the road/foot routes drawn on place pages ("How to get there" map) and writes them to
 * lib/map/place-routes.ts. Run by an editor, never by visitors or at build time:
 *
 *   node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/map/place-routes.ts
 *
 * Routing: FOSSGIS OSRM servers (routing.openstreetmap.de), OpenStreetMap data (ODbL). Only the
 * fixed start/end points below are sent — no visitor data. The written step-by-step directions
 * on each page are edited by hand from the road names this script prints.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";

type LngLat = [number, number];
type Profile = "car" | "foot";

/** Fixed start points (from lib/map/points.ts and lib/content/places.ts, OSM positions). */
const ORIGINS = {
  "prayagraj-junction": { label: "Prayagraj Junction railway station", at: [81.83037, 25.44546] as LngLat },
  "civil-lines-bus-station": { label: "Civil Lines bus station", at: [81.83873, 25.44843] as LngLat },
  "prayagraj-airport": { label: "Prayagraj Airport (Bamrauli)", at: [81.73421, 25.4369] as LngLat },
  "naini-junction": { label: "Naini Junction railway station", at: [81.86001, 25.39363] as LngLat },
  "prayagraj-sangam-station": { label: "Prayagraj Sangam railway station (PYGS)", at: [81.88056, 25.44443] as LngLat },
  "bade-hanuman": { label: "Bade Hanuman Mandir, by the Sangam", at: [81.87916, 25.43358] as LngLat },
} as const;
type OriginId = keyof typeof ORIGINS;

/** Destinations: a reachable point at the place (temple gate / the road end before the sands). */
const DESTINATIONS: Record<string, { at: LngLat; routes: [OriginId, Profile][] }> = {
  "nagvasuki-mandir": {
    at: [81.88347, 25.45672], // OSM node 11694433676 "Nagvasuki temple"
    routes: [
      ["prayagraj-junction", "car"],
      ["civil-lines-bus-station", "car"],
      ["prayagraj-airport", "car"],
      ["prayagraj-sangam-station", "foot"],
      ["bade-hanuman", "foot"],
    ],
  },
  "alopi-devi-mandir": {
    at: [81.87087, 25.44415], // estimate: published listing near Alopibagh chauraha (see places.ts)
    routes: [
      ["prayagraj-junction", "car"],
      ["civil-lines-bus-station", "car"],
      ["prayagraj-airport", "car"],
      ["prayagraj-sangam-station", "foot"],
      ["bade-hanuman", "foot"],
    ],
  },
  "triveni-sangam": {
    // Vehicles stop on the city side; the last stretch to the water is on foot.
    at: [81.87916, 25.43358],
    routes: [
      ["prayagraj-junction", "car"],
      ["civil-lines-bus-station", "car"],
      ["prayagraj-airport", "car"],
      ["naini-junction", "car"],
      ["prayagraj-sangam-station", "foot"],
    ],
  },
};

const SERVER: Record<Profile, string> = {
  car: "https://routing.openstreetmap.de/routed-car/route/v1/driving",
  foot: "https://routing.openstreetmap.de/routed-foot/route/v1/foot",
};

/** Douglas–Peucker in degrees (fine at this scale): keeps the line small without visible change. */
function simplify(points: LngLat[], tolerance: number): LngLat[] {
  if (points.length < 3) return points;
  const [a, b] = [points[0], points[points.length - 1]];
  let maxD = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1e-12;
    const d = Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / len;
    if (d > maxD) [maxD, index] = [d, i];
  }
  if (maxD <= tolerance) return [a, b];
  return [...simplify(points.slice(0, index + 1), tolerance).slice(0, -1), ...simplify(points.slice(index), tolerance)];
}

const round5 = (n: number) => Math.round(n * 1e5) / 1e5;

type OsrmStep = { distance: number; name: string; maneuver: { type: string; modifier?: string } };

async function route(from: LngLat, to: LngLat, profile: Profile) {
  const url = `${SERVER[profile]}/${from.join(",")};${to.join(",")}?overview=full&geometries=geojson&steps=true`;
  const res = await fetch(url, { headers: { "User-Agent": "maghmela-route-builder/1.0" } });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  const json = (await res.json()) as {
    code: string;
    routes: { distance: number; duration: number; geometry: { coordinates: LngLat[] }; legs: { steps: OsrmStep[] }[] }[];
  };
  if (json.code !== "Ok" || !json.routes[0]) throw new Error(`no route: ${json.code}`);
  const r = json.routes[0];
  const roads = r.legs
    .flatMap((l) => l.steps)
    .filter((s) => s.name && s.distance > 60)
    .map((s) => s.name)
    .filter((n, i, all) => n !== all[i - 1]);
  return {
    km: Math.round(r.distance / 100) / 10,
    line: simplify(r.geometry.coordinates, 0.00004).map(([x, y]) => [round5(x), round5(y)] as LngLat),
    roads,
  };
}

const out: Record<string, unknown[]> = {};
for (const [slug, dest] of Object.entries(DESTINATIONS)) {
  out[slug] = [];
  for (const [originId, profile] of dest.routes) {
    const origin = ORIGINS[originId];
    const r = await route(origin.at, dest.at, profile);
    console.log(`${slug} ← ${originId} (${profile}): ${r.km} km, ${r.line.length} pts\n   via ${r.roads.join(" → ")}`);
    out[slug].push({ id: originId, from: origin.label, origin: origin.at, profile, ...r });
    await new Promise((ok) => setTimeout(ok, 1100)); // be polite to the free server
  }
}

const today = new Date().toISOString().slice(0, 10);
const file = `/**
 * GENERATED by scripts/map/place-routes.ts on ${today} — do not edit by hand; re-run the script.
 * Routes from OpenStreetMap data (ODbL) via the FOSSGIS OSRM servers (routing.openstreetmap.de).
 * \`km\` is the routed distance; \`roads\` is the editor's reference for the written directions.
 * Mela diversions and one-way rules on snan days are NOT reflected: pages say so.
 */
export type PlaceRoute = {
  id: string;
  from: string;
  origin: [number, number];
  profile: "car" | "foot";
  km: number;
  line: [number, number][];
  roads: string[];
};

export const ROUTES_BUILT_ON = "${today}";

export const PLACE_ROUTES: Record<string, PlaceRoute[]> = ${JSON.stringify(out)};
`;
writeFileSync(join(import.meta.dirname, "../../lib/map/place-routes.ts"), file);
console.log("wrote lib/map/place-routes.ts");
