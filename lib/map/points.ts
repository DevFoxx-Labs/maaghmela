/**
 * Everything pinned on the Mela map: our place pages plus the main transport hubs.
 *
 * Positions come from OpenStreetMap (build in lib/map/config.ts) where OSM has the place
 * (`source: "osm"`), otherwise from our own estimate (`"estimate"`). Neither has been checked
 * on the ground by a person yet (gap G-20), so the map says "approximate" and directions
 * always search Google Maps by NAME, never by these coordinates.
 *
 * Mela-only facilities (sectors, pontoon bridges, toilets, medical camps, police posts,
 * lost & found centres, parking) are NOT here: they change every year and must come from the
 * official 2027 layout (gap G-22). Never add them from other private websites.
 */
import { placeKinds, placePath, places, type PlaceKind } from "../content/places.ts";

export type MapCategory = PlaceKind | "rail" | "bus" | "air";

export const mapCategories: Record<MapCategory, { label: string; labelHi: string; plural: string }> = {
  sangam: { label: placeKinds.sangam.label, labelHi: "संगम", plural: "Sangam" },
  ghat: { label: placeKinds.ghat.label, labelHi: "घाट", plural: "Ghats" },
  temple: { label: placeKinds.temple.label, labelHi: "मंदिर", plural: "Temples" },
  rail: { label: "Railway station", labelHi: "रेलवे स्टेशन", plural: "Railway stations" },
  bus: { label: "Bus station", labelHi: "बस अड्डा", plural: "Bus stations" },
  air: { label: "Airport", labelHi: "हवाई अड्डा", plural: "Airport" },
};

export const MAP_CATEGORY_ORDER: MapCategory[] = ["sangam", "ghat", "temple", "rail", "bus", "air"];

export type MapPoint = {
  id: string;
  name: string;
  nameHi: string;
  category: MapCategory;
  summary: string;
  lat: number;
  lng: number;
  source: "osm" | "estimate";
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

export function mapPoints(): MapPoint[] {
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
  return [...placePoints, ...transport];
}

/** River labels drawn on the map (orientation only). */
export const riverLabels = [
  { id: "ganga", name: "Ganga", nameHi: "गंगा", lat: 25.448, lng: 81.905 },
  { id: "yamuna", name: "Yamuna", nameHi: "यमुना", lat: 25.417, lng: 81.858 },
] as const;
