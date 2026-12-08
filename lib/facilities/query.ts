/**
 * Filtering, "near me" sorting and validation for Mela facilities. Pure functions, shared by the
 * Essentials page finder, the Mela Atlas and the tests.
 */
import { distanceKm, insideBounds, type LatLng } from "../geo.ts";
import { MAP_BOUNDS } from "../map/bounds.ts";
import { isExpired, sourcedProblems } from "../content/sourced.ts";
import { FACILITY_KINDS, facilityKinds, type FacilityGroup, type FacilityKind } from "./kinds.ts";
import type { Facility } from "./data.ts";

export type AccessNeed = "wheelchair" | "women" | "baby";

export type FacilityFilter = { groups?: FacilityGroup[]; kinds?: FacilityKind[]; needs?: AccessNeed[] };

/** Live facilities only: expired ones (after the Mela) are hidden automatically. */
export function liveFacilities(list: Facility[], today: string): Facility[] {
  return list.filter((f) => !isExpired(f, today));
}

export function filterFacilities(list: Facility[], filter: FacilityFilter): Facility[] {
  return list.filter((f) => {
    if (filter.kinds?.length && !filter.kinds.includes(f.kind)) return false;
    if (filter.groups?.length && !filter.groups.includes(facilityKinds[f.kind].group)) return false;
    for (const need of filter.needs ?? []) if (!f.access[need]) return false;
    return true;
  });
}

/** Nearest first, with the distance. Ties keep their list order. */
export function nearest(list: Facility[], from: LatLng, limit = Infinity): (Facility & { km: number })[] {
  return list
    .map((f, i) => ({ ...f, km: distanceKm(from, f), i }))
    .sort((a, b) => a.km - b.km || a.i - b.i)
    .slice(0, limit)
    .map((f) => {
      const { i, ...rest } = f;
      void i;
      return rest;
    });
}

export function countByGroup(list: Facility[]): Record<FacilityGroup, number> {
  const out: Record<FacilityGroup, number> = { help: 0, health: 0, basics: 0, "getting-around": 0 };
  for (const f of list) out[facilityKinds[f.kind].group]++;
  return out;
}

/** Rule violations for one facility (empty = fine). Used by `pnpm check:facilities`. */
export function facilityProblems(f: Facility, today: string): string[] {
  const p: string[] = [];
  if (!/^[a-z0-9-]{3,60}$/.test(f.id)) p.push("id must be 3–60 lowercase letters, digits or -");
  if (!(FACILITY_KINDS as readonly string[]).includes(f.kind)) p.push(`unknown kind "${f.kind}"`);
  if (!f.name.trim() || !f.nameHi.trim()) p.push("name and nameHi are required");
  if (!insideBounds({ lat: f.lat, lng: f.lng }, MAP_BOUNDS)) p.push("position is outside the Mela map area");
  if (f.phone !== null && !/^\+?\d{3,13}$/.test(f.phone)) p.push("phone must be digits only");
  if (f.status !== "official" && f.status !== "field-verified") p.push("a facility must be official or field-verified");
  if (!f.validUntil) p.push("validUntil (the Mela end date) is required");
  for (const s of [f.name, f.nameHi, f.note ?? "", f.hours ?? "", f.sector ?? ""]) {
    if (/[<>]|https?:/i.test(s)) p.push(`plain text only: "${s.slice(0, 30)}"`);
  }
  p.push(...sourcedProblems(f, today));
  return p;
}
