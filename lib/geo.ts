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
