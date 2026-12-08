/**
 * Mela facilities for this edition (implementation plan WP-05 / WP-08 / WP-12; problems D01,
 * D05–D07, D09, G01, H01–H03, F05–F06, K04–K06, E04–E06, B06, I04–I05; gap G-22).
 *
 * EMPTY until the Mela administration publishes the 2027 layout. Never copy facilities from
 * other websites (AGENTS.md). Every item needs:
 *   - status "official" + source (the notice/map) when loaded from the layout (WP-08), or
 *   - status "field-verified" + source + checkedOn after our field team saw it (WP-12);
 *   - validUntil = the Mela end date (they are taken down after the Mela).
 * `pnpm check:facilities` enforces this and keeps every point inside the Mela map area.
 */
import type { Sourced } from "../content/sourced.ts";
import type { FacilityKind } from "./kinds.ts";

export type Facility = {
  /** Stable, URL-safe id, e.g. "s4-lost-found-1". */
  id: string;
  kind: FacilityKind;
  name: string;
  nameHi: string;
  /** Mela sector number or name as the administration writes it, e.g. "4". */
  sector: string | null;
  lat: number;
  lng: number;
  /** Where the position comes from: the official map, or our field team's GPS. */
  coordsSource: "official-map" | "field-gps";
  /** Plain-text opening hours as published, e.g. "24 hours". */
  hours: string | null;
  /** Official phone number only (digits, optional +). */
  phone: string | null;
  access: { wheelchair: boolean; women: boolean; baby: boolean };
  /** Short note, e.g. "Next to the Sector 4 gate". */
  note: string | null;
} & Sourced;

/** The official 2027 layout, once published: link and the day we loaded it. */
export const facilityLayout: { published: boolean; source: { label: string; href: string } | null; loadedOn: string | null } = {
  published: false,
  source: null,
  loadedOn: null,
};

export const facilities: Facility[] = [];
