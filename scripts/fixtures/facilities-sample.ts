/**
 * TEST FIXTURE ONLY — invented facilities for `pnpm check:facilities`. NOT real Mela data, never
 * imported by the site. Positions are spread inside the map area around the Sangam; names say
 * "Sample". Real facilities come only from the official layout (lib/facilities/data.ts).
 */
import type { Facility } from "../../lib/facilities/data.ts";
import type { FacilityKind } from "../../lib/facilities/kinds.ts";

const source = { label: "Sample layout (test fixture)", href: "https://example.gov.in/sample-layout" };

const kinds: FacilityKind[] = [
  "lost-found", "police", "help-desk", "medical", "hospital", "ambulance", "pharmacy", "water", "toilet", "changing-room",
  "cloakroom", "baby-care", "food-court", "parking", "pontoon-bridge", "sector-office", "toilet", "water", "lost-found", "medical",
];

export const sampleFacilities: Facility[] = kinds.map((kind, i) => ({
  id: `sample-${kind}-${i + 1}`,
  kind,
  name: `Sample ${kind} ${i + 1}`,
  nameHi: `नमूना ${i + 1}`,
  sector: String((i % 6) + 1),
  lat: 25.42 + (i % 5) * 0.005,
  lng: 81.87 + Math.floor(i / 5) * 0.006,
  coordsSource: "official-map",
  hours: i % 3 === 0 ? "24 hours" : null,
  phone: kind === "lost-found" ? "05322000000" : null,
  access: { wheelchair: i % 2 === 0, women: kind === "toilet" || kind === "changing-room" || i % 4 === 0, baby: kind === "baby-care" },
  note: null,
  status: "official",
  source,
  checkedOn: "2027-01-10",
  validUntil: "2027-03-06",
}));
