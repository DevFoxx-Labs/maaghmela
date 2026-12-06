/**
 * MapLibre style for the Mela map, drawn from the site's own tokens (light + dark).
 * Deliberately has NO text/symbol layers: labels would need glyph (font) files, and every
 * name a pilgrim needs is drawn by us as an accessible HTML marker instead.
 * Layer names follow the Protomaps basemap v4 schema.
 */
import type { StyleSpecification } from "maplibre-gl";
import { MAP_TILES } from "./config.ts";
import { MAP_MAX_ZOOM, MAP_MIN_ZOOM } from "./bounds.ts";

type Palette = {
  water: string;
  earth: string;
  sand: string;
  green: string;
  farm: string;
  hospital: string;
  urban: string;
  building: string;
  roadCasing: string;
  road: string;
  major: string;
  path: string;
  rail: string;
};

const light: Palette = {
  water: "#a9cfe0",
  earth: "#f6efe3",
  sand: "#eadbb8",
  green: "#cfe0c3",
  farm: "#ece6cf",
  hospital: "#f2d4cc",
  urban: "#efe6d8",
  building: "#e3d5c1",
  roadCasing: "#d8c8b2",
  road: "#ffffff",
  major: "#fbe3b8",
  path: "#b8a58f",
  rail: "#9a8a7a",
};

const dark: Palette = {
  water: "#1d3a4a",
  earth: "#1a1613",
  sand: "#352c20",
  green: "#1f2e22",
  farm: "#221d17",
  hospital: "#3a2420",
  urban: "#201b17",
  building: "#2c241e",
  roadCasing: "#14110f",
  road: "#4a3f36",
  major: "#6b5236",
  path: "#5a4c40",
  rail: "#6e6052",
};

const width = (base: number, z15: number) =>
  ["interpolate", ["exponential", 1.6], ["zoom"], 10, base, 15, z15, 18, z15 * 4] as unknown as number;

export function melaMapStyle(scheme: "light" | "dark", tilesOrigin: string): StyleSpecification {
  const c = scheme === "dark" ? dark : light;
  return {
    version: 8,
    sources: {
      osm: {
        type: "vector",
        // MapLibre's worker needs absolute tile URLs.
        tiles: [`${tilesOrigin.replace(/\/$/, "")}${MAP_TILES.url}`],
        minzoom: MAP_MIN_ZOOM,
        maxzoom: MAP_MAX_ZOOM,
      },
    },
    layers: [
      { id: "background", type: "background", paint: { "background-color": c.water } },
      { id: "earth", type: "fill", source: "osm", "source-layer": "earth", paint: { "fill-color": c.earth } },
      {
        id: "landuse-urban",
        type: "fill",
        source: "osm",
        "source-layer": "landuse",
        filter: ["in", ["get", "kind"], ["literal", ["residential", "commercial", "industrial", "railway", "military", "school", "college", "university"]]],
        paint: { "fill-color": c.urban },
      },
      {
        id: "landuse-farm",
        type: "fill",
        source: "osm",
        "source-layer": "landuse",
        filter: ["in", ["get", "kind"], ["literal", ["farmland", "scrub", "grassland"]]],
        paint: { "fill-color": c.farm },
      },
      {
        id: "landuse-green",
        type: "fill",
        source: "osm",
        "source-layer": "landuse",
        filter: ["in", ["get", "kind"], ["literal", ["park", "garden", "grass", "wood", "forest", "recreation_ground", "golf_course", "cemetery", "playground", "pitch"]]],
        paint: { "fill-color": c.green },
      },
      {
        // The Mela's tent city stands on these sand banks.
        id: "landuse-sand",
        type: "fill",
        source: "osm",
        "source-layer": "landuse",
        filter: ["in", ["get", "kind"], ["literal", ["sand", "beach", "wetland"]]],
        paint: { "fill-color": c.sand },
      },
      {
        id: "landuse-hospital",
        type: "fill",
        source: "osm",
        "source-layer": "landuse",
        filter: ["==", ["get", "kind"], "hospital"],
        paint: { "fill-color": c.hospital },
      },
      { id: "water", type: "fill", source: "osm", "source-layer": "water", paint: { "fill-color": c.water } },
      {
        id: "buildings",
        type: "fill",
        source: "osm",
        "source-layer": "buildings",
        minzoom: 14,
        paint: { "fill-color": c.building, "fill-opacity": 0.8 },
      },
      {
        id: "roads-path",
        type: "line",
        source: "osm",
        "source-layer": "roads",
        minzoom: 14,
        filter: ["==", ["get", "kind"], "path"],
        paint: { "line-color": c.path, "line-width": width(0.5, 1.2), "line-dasharray": [2, 1.5] },
      },
      {
        id: "roads-rail",
        type: "line",
        source: "osm",
        "source-layer": "roads",
        filter: ["==", ["get", "kind"], "rail"],
        paint: { "line-color": c.rail, "line-width": width(0.6, 1.6), "line-dasharray": [3, 2] },
      },
      {
        id: "roads-ferry",
        type: "line",
        source: "osm",
        "source-layer": "roads",
        filter: ["==", ["get", "kind"], "ferry"],
        paint: { "line-color": scheme === "dark" ? "#4d7c94" : "#5b8fa8", "line-width": 1, "line-dasharray": [2, 2] },
      },
      {
        id: "roads-casing",
        type: "line",
        source: "osm",
        "source-layer": "roads",
        filter: ["in", ["get", "kind"], ["literal", ["minor_road", "major_road", "highway"]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": c.roadCasing, "line-width": width(1.2, 7) },
      },
      {
        id: "roads-minor",
        type: "line",
        source: "osm",
        "source-layer": "roads",
        filter: ["==", ["get", "kind"], "minor_road"],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": c.road, "line-width": width(0.6, 5) },
      },
      {
        id: "roads-major",
        type: "line",
        source: "osm",
        "source-layer": "roads",
        filter: ["in", ["get", "kind"], ["literal", ["major_road", "highway"]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": c.major, "line-width": width(1, 6) },
      },
    ],
  };
}
