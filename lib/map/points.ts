/**
 * Everything pinned on the Mela map: our place pages plus the main transport hubs.
 *
 * Positions come from OpenStreetMap (build in lib/map/config.ts) where OSM has the place
 * (`source: "osm"`), otherwise from our own estimate (`"estimate"`). Neither has been checked
 * on the ground by a person yet (gap G-20), so the map says "approximate" and directions
 * always search Google Maps by NAME, never by these coordinates.
 *
 * Mela-only facilities (toilets, medical camps, police posts, lost & found centres, parking,
 * bridges) come ONLY from lib/facilities/data.ts, which is filled from the official layout
 * (WP-05/WP-08, gap G-22). They show as four group filters, and only once there are any.
 */
import { placeKinds, placePath, places, type PlaceKind } from "../content/places.ts";
import { facilities as facilityData, type Facility } from "../facilities/data.ts";
import { FACILITY_GROUP_ORDER, facilityGroups, facilityKinds, type FacilityMapCategory } from "../facilities/kinds.ts";

export type MapCategory = PlaceKind | "rail" | "bus" | "air" | FacilityMapCategory;

export const mapCategories: Record<MapCategory, { label: string; labelHi: string; plural: string }> = {
  sangam: { label: placeKinds.sangam.label, labelHi: "संगम", plural: "Sangam" },
  ghat: { label: placeKinds.ghat.label, labelHi: "घाट", plural: "Ghats" },
  temple: { label: placeKinds.temple.label, labelHi: "मंदिर", plural: "Temples" },
  rail: { label: "Railway station", labelHi: "रेलवे स्टेशन", plural: "Railway stations" },
  bus: { label: "Bus station", labelHi: "बस अड्डा", plural: "Bus stations" },
  air: { label: "Airport", labelHi: "हवाई अड्डा", plural: "Airport" },
  "f-help": { label: facilityGroups.help.label, labelHi: facilityGroups.help.labelHi, plural: "Help & lost and found" },
  "f-health": { label: facilityGroups.health.label, labelHi: facilityGroups.health.labelHi, plural: "Medical" },
  "f-basics": { label: facilityGroups.basics.label, labelHi: facilityGroups.basics.labelHi, plural: "Water & toilets" },
  "f-getting-around": { label: facilityGroups["getting-around"].label, labelHi: facilityGroups["getting-around"].labelHi, plural: "Parking & bridges" },
};

export const MAP_CATEGORY_ORDER: MapCategory[] = [
  "sangam",
  "ghat",
  "temple",
  ...FACILITY_GROUP_ORDER.map((g) => facilityGroups[g].map),
  "rail",
  "bus",
  "air",
];

export const isFacilityCategory = (c: MapCategory): c is FacilityMapCategory => c.startsWith("f-");

export type MapPoint = {
  id: string;
  name: string;
  nameHi: string;
  category: MapCategory;
  summary: string;
  lat: number;
  lng: number;
  /** "official" = the Mela administration's layout; "field" = checked on the ground by our team. */
  source: "osm" | "estimate" | "official" | "field";
  /** Our page about it. */
  href: string;
  /** Text for the Google Maps directions search. */
  mapsQuery: string;
};

const transport: MapPoint[] = [
  {
    id: "prayagraj-junction",
    name: "Prayagraj Junction (PRYJ)",
    nameHi: "प्रयागराज जंक्शन",
    category: "rail",
    summary: "The main railway station, in the city centre. Most long-distance trains stop here.",
    lat: 25.44546,
    lng: 81.83037,
    source: "osm",
    href: "/guides/getting-there",
    mapsQuery: "Prayagraj Junction railway station",
  },
  {
    id: "naini-junction",
    name: "Naini Junction (NYN)",
    nameHi: "नैनी जंक्शन",
    category: "rail",
    summary: "South of the Yamuna, on the Mumbai and Jabalpur side.",
    lat: 25.39363,
    lng: 81.86001,
    source: "osm",
    href: "/guides/getting-there",
    mapsQuery: "Naini Junction railway station, Prayagraj",
  },
  {
    id: "subedarganj",
    name: "Subedarganj (SFG)",
    nameHi: "सूबेदारगंज",
    category: "rail",
    summary: "West of the city, on the Kanpur side.",
    lat: 25.43941,
    lng: 81.79031,
    source: "osm",
    href: "/guides/getting-there",
    mapsQuery: "Subedarganj railway station, Prayagraj",
  },
  {
    id: "civil-lines-bus-station",
    name: "Civil Lines Bus Station",
    nameHi: "सिविल लाइंस बस अड्डा",
    category: "bus",
    summary: "One of the city's main UPSRTC bus stations.",
    lat: 25.44843,
    lng: 81.83873,
    source: "osm",
    href: "/guides/getting-there",
    mapsQuery: "Civil Lines Bus Station, Prayagraj",
  },
  {
    id: "zero-road-bus-stand",
    name: "Zero Road Bus Stand",
    nameHi: "ज़ीरो रोड बस अड्डा",
    category: "bus",
    summary: "Bus station near the old city.",
    lat: 25.43875,
    lng: 81.83914,
    source: "osm",
    href: "/guides/getting-there",
    mapsQuery: "Zero Road Bus Stand, Prayagraj",
  },
  {
    id: "prayagraj-airport",
    name: "Prayagraj Airport (IXD)",
    nameHi: "प्रयागराज हवाई अड्डा",
    category: "air",
    summary: "At Bamrauli, west of the city.",
    lat: 25.4369,
    lng: 81.73421,
    source: "osm",
    href: "/guides/getting-there",
    mapsQuery: "Prayagraj Airport Bamrauli",
  },
];

/** A facility as a map pin: grouped filter, Essentials page link, directions by name. */
export function facilityPoint(f: Facility): MapPoint {
  const kind = facilityKinds[f.kind];
  return {
    id: f.id,
    name: f.name,
    nameHi: f.nameHi,
    category: facilityGroups[kind.group].map,
    summary: [kind.label, f.sector ? `Sector ${f.sector}` : "", f.note ?? ""].filter(Boolean).join(" · "),
    lat: f.lat,
    lng: f.lng,
    source: f.status === "field-verified" ? "field" : "official",
    href: "/guides/facilities",
    mapsQuery: `${f.name}, Magh Mela, Prayagraj`,
  };
}

export function mapPoints(list: Facility[] = facilityData): MapPoint[] {
  const placePoints: MapPoint[] = places.map((p) => ({
    id: p.slug,
    name: p.name,
    nameHi: p.nameHi,
    category: p.kind,
    summary: p.summary,
    lat: p.coords.lat,
    lng: p.coords.lng,
    source: p.coordsSource,
    href: placePath(p.slug),
    mapsQuery: p.mapsQuery,
  }));
  return [...placePoints, ...list.map(facilityPoint), ...transport];
}

/** River labels drawn on the map (orientation only). */
export const riverLabels = [
  { id: "ganga", name: "Ganga", nameHi: "गंगा", lat: 25.448, lng: 81.905 },
  { id: "yamuna", name: "Yamuna", nameHi: "यमुना", lat: 25.417, lng: 81.858 },
] as const;
