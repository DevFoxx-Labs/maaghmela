/** Straight-line distance and rounding for "Places near me". Pure functions. */

export type LatLng = { lat: number; lng: number };

const EARTH_RADIUS_KM = 6371;
const rad = (d: number) => (d * Math.PI) / 180;

/** Great-circle (haversine) distance in kilometres. */
export function distanceKm(a: LatLng, b: LatLng): number {
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Human text for an APPROXIMATE distance: under 1 km → "under 1 km"; otherwise rounded to
 * the nearest 0.5 km. Never more precise than our coordinates deserve.
 */
export function roughDistance(km: number): string {
  if (!Number.isFinite(km) || km < 0) throw new Error("Invalid distance");
  if (km < 1) return "under 1 km";
  const rounded = Math.round(km * 2) / 2;
  return `about ${rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1)} km`;
}

/** Places sorted nearest first, with their distance. */
export function sortByDistance<T extends { coords: LatLng }>(items: T[], from: LatLng): (T & { km: number })[] {
  return items.map((i) => ({ ...i, km: distanceKm(from, i.coords) })).sort((a, b) => a.km - b.km);
}

/** Initial bearing from a to b in degrees (0 = north, 90 = east), 0–360. */
export function bearingDeg(a: LatLng, b: LatLng): number {
  const y = Math.sin(rad(b.lng - a.lng)) * Math.cos(rad(b.lat));
  const x = Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) - Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(b.lng - a.lng));
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

const COMPASS = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"] as const;
const COMPASS_HI = ["उत्तर", "उत्तर-पूर्व", "पूर्व", "दक्षिण-पूर्व", "दक्षिण", "दक्षिण-पश्चिम", "पश्चिम", "उत्तर-पश्चिम"] as const;

/** Eight-point compass word for a bearing ("north-east"). */
export function compassWord(deg: number, lang: "en" | "hi" = "en"): string {
  if (!Number.isFinite(deg)) throw new Error("Invalid bearing");
  const i = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
  return (lang === "hi" ? COMPASS_HI : COMPASS)[i];
}

/** Short walking-scale distance: metres under 1 km (rounded to 50 m), else 0.1 km. */
export function walkDistance(km: number): string {
  if (!Number.isFinite(km) || km < 0) throw new Error("Invalid distance");
  if (km < 0.05) return "less than 50 m";
  if (km < 1) return `about ${Math.round((km * 1000) / 50) * 50} m`;
  return `about ${(Math.round(km * 10) / 10).toFixed(1)} km`;
}

/** True if the point is a real coordinate inside the given [west, south, east, north] box. */
export function insideBounds(p: LatLng, [w, s, e, n]: readonly [number, number, number, number]): boolean {
  return Number.isFinite(p.lat) && Number.isFinite(p.lng) && p.lng >= w && p.lng <= e && p.lat >= s && p.lat <= n;
}
