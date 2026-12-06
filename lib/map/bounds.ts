/**
 * The area the offline-style Mela map covers: Prayagraj city, the Mela on both rivers, the
 * outlying stations (Phaphamau, Naini, Chheoki, Subedarganj) and the airport at Bamrauli.
 * Shared by the tile extraction script and the map (the map can't pan outside it).
 */
export const MAP_BOUNDS: [west: number, south: number, east: number, north: number] = [81.72, 25.34, 81.98, 25.53];
export const MAP_MIN_ZOOM = 10;
/** Deepest tiles we store; the map over-zooms them for closer views. */
export const MAP_MAX_ZOOM = 15;
/** The Sangam, where the map opens. */
export const MAP_CENTER: [lng: number, lat: number] = [81.879, 25.43];
