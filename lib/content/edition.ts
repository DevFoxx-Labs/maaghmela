/**
 * The Mela edition: dates and main bathing (snan) days.
 *
 * THESE ARE FACTS.
 * - `startDate` / `endDate` come only from an official government source, recorded in
 *   `sourceNotice` + `sourceUrl` + `checkedOn`.
 * - `bathingDates` follow the Hindu panchang. Until the Mela administration publishes its
 *   notice they are `provisional` (owner decision, 2026-12-06): the site labels them
 *   "provisional", sends no snan-day Event schema to search engines, and does not stamp
 *   them as checked against an official source. When the official notice is out, compare
 *   the dates, then set `bathingDatesStatus: "official"` and point `bathingSource*` at it.
 * `pnpm check:content` checks the format and these rules.
 */

export const SNAN_SLUGS = [
  "makar-sankranti",
  "paush-purnima",
  "mauni-amavasya",
  "basant-panchami",
  "maghi-purnima",
  "maha-shivratri",
] as const;

export type SnanSlug = (typeof SNAN_SLUGS)[number];

export type BathingDatesStatus = "provisional" | "official";

export type MelaEdition = {
  year: number;
  startDate: string | null; // ISO yyyy-mm-dd
  endDate: string | null;
  /** Title of the official source the start/end dates were taken from. */
  sourceNotice: string | null;
  /** https:// link to that source, shown under "Sources" on the snan pages. */
  sourceUrl: string | null;
  /** Date the start/end dates were checked against that source (ISO). */
  checkedOn: string | null;
  /** ISO date of each main snan day, or null until known. */
  bathingDates: Record<SnanSlug, string | null>;
  /** "provisional" = panchang calculation, not yet in an official notice. */
  bathingDatesStatus: BathingDatesStatus;
  /** Official notice for the snan days. Required once `bathingDatesStatus` is "official". */
  bathingSourceNotice: string | null;
  bathingSourceUrl: string | null;
};

export const melaEdition: MelaEdition = {
  year: 2027,
  startDate: "2027-01-15",
  endDate: "2027-03-06",
  sourceNotice: "Incredible India (Ministry of Tourism, Government of India): Magh Mela 2027",
  sourceUrl: "https://www.incredibleindia.gov.in/en/festivals-and-events/uttar-pradesh/magh-mela-2027",
  checkedOn: "2026-12-06",
  bathingDates: {
    "makar-sankranti": "2027-01-15",
    "paush-purnima": "2027-01-22",
    "mauni-amavasya": "2027-02-06",
    "basant-panchami": "2027-02-11",
    "maghi-purnima": "2027-02-20",
    "maha-shivratri": "2027-03-06",
  },
  bathingDatesStatus: "provisional",
  bathingSourceNotice: null,
  bathingSourceUrl: null,
};

/** True once the snan days are confirmed by the official Mela notice. */
export const bathingDatesOfficial = (): boolean =>
  melaEdition.bathingDatesStatus === "official" && Boolean(melaEdition.bathingSourceUrl);
