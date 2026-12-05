/**
 * The Mela edition: dates and main bathing (snan) days.
 *
 * THESE ARE FACTS. Copy them only from the official Mela administration notice and fill in
 * `sourceNotice` + `sourceUrl` at the same time. Until then every date stays null and the
 * site shows "to be confirmed" (home calendar card, /snan-dates, each snan page).
 * Never copy dates from other private websites. `pnpm check:content` checks the format.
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

export type MelaEdition = {
  year: number;
  startDate: string | null; // ISO yyyy-mm-dd
  endDate: string | null;
  /** Title of the official notice the dates were taken from. */
  sourceNotice: string | null;
  /** https:// link to that notice, shown as the source on the snan pages. */
  sourceUrl: string | null;
  /** Date the dates were copied from the notice (ISO). Shown as "Checked on …". */
  checkedOn: string | null;
  /** ISO date of each main snan day, or null until confirmed. */
  bathingDates: Record<SnanSlug, string | null>;
};

export const melaEdition: MelaEdition = {
  year: 2027,
  startDate: null,
  endDate: null,
  sourceNotice: null,
  sourceUrl: null,
  checkedOn: null,
  bathingDates: {
    "makar-sankranti": null,
    "paush-purnima": null,
    "mauni-amavasya": null,
    "basant-panchami": null,
    "maghi-purnima": null,
    "maha-shivratri": null,
  },
};
