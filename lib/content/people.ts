/**
 * The People section (`/people`): the communities and roles you meet at the Magh Mela.
 * One record per page; `person-guide.ts` turns a record into its page. Plan: docs/plan/people-section.md.
 *
 * ACCURACY AND PRIVACY RULES (read before editing):
 * - Pages describe COMMUNITIES and ROLES, not living individuals. No current office-bearers,
 *   Shankaracharyas, mahants, officials or purohits by name: posts change and some are disputed.
 *   Historical figures are fine (with "tradition holds" where dates are legend).
 * - A page about one living person (`kind: "individual"`) needs that person's written consent:
 *   `consentRecordId` is required, and `pnpm check:content` fails without it (DESIGN.md §9.6).
 * - No Mela dates in this text (they come from `edition.ts`), no fares or headcounts without a
 *   dated source, never name a private Mela website as a source.
 * - Scams are described as patterns, never by naming a person.
 * - `factCheck.checkedOn` stays null until an editor has checked the text against the sources.
 */
import type { Faq, FactCheck, RelatedLink, Section, Source } from "./types.ts";
import { sacredOrderPeople } from "./people-orders.ts";
import { sangamPeople } from "./people-sangam.ts";
import { melaCityPeople } from "./people-mela-city.ts";
import { historyPeople } from "./people-history.ts";
import { pilgrimPeople } from "./people-pilgrims.ts";

export const PEOPLE_PATH = "/people";
export const PEOPLE_TITLES_PATH = "/people/titles";
export const peoplePath = (slug: string) => `${PEOPLE_PATH}/${slug}`;

export type PeopleGroup = "sacred-orders" | "keepers-of-sangam" | "mela-city" | "pilgrims" | "history";

export const peopleGroups: Record<PeopleGroup, { label: string; summary: string }> = {
  "sacred-orders": {
    label: "Saints, ascetics and vow-keepers",
    summary: "The Kalpvasis and the great camps of saints that give the Magh Mela its character.",
  },
  "keepers-of-sangam": {
    label: "Keepers of the Sangam",
    summary: "Hereditary Prayagraj communities whose families have served pilgrims for generations.",
  },
  "mela-city": {
    label: "The people who run the tent city",
    summary: "The workers and services that build, clean and guard a city that lasts a few weeks.",
  },
  pilgrims: {
    label: "Pilgrims and visitors",
    summary: "The millions who come to bathe, and the travellers, photographers and researchers who come to see.",
  },
  history: {
    label: "Through history",
    summary: "Sages, kings, poets, travellers and leaders who shaped or described the Mela at Prayag, oldest first.",
  },
};

export const PEOPLE_GROUP_ORDER: PeopleGroup[] = ["sacred-orders", "keepers-of-sangam", "mela-city", "pilgrims", "history"];

/** How sure we are about a historical figure's link to Prayag. Shown on the page. */
export type Certainty = "history" | "tradition" | "scripture";

export const certaintyLabels: Record<Certainty, { label: string; note: string }> = {
  history: {
    label: "Documented history",
    note: "This page is based on historical records. Where sources disagree on a year or a detail, we say so.",
  },
  scripture: {
    label: "Scripture and tradition",
    note: "This figure is known from sacred texts and tradition rather than from historical records. We describe what the texts say, not historical fact.",
  },
  tradition: {
    label: "Tradition",
    note: "This account comes from tradition. Historians have not confirmed it.",
  },
};

export type PersonEntry = {
  slug: string;
  /**
   * "community" and "role" describe groups. "historical" is a figure of the past (group "history").
   * "individual" is one living person and needs consent.
   */
  kind: "community" | "role" | "historical" | "individual";
  group: PeopleGroup;
  /** Name used in headings and cards, e.g. "Kalpvasis". */
  name: string;
  nameHi: string;
  /** One line for cards and the meta description (keep under ~150 characters). */
  summary: string;
  /** First paragraph: a direct answer to "who are the X?". */
  lead: string;
  /** "At a glance" rows for a community or role. Write "Sources differ" rather than guess. */
  glance?: {
    alsoKnownAs?: string;
    tradition: string;
    whereAtMela: string;
    whenPresent: string;
    recognise: string;
  };
  /** "At a glance" rows for a historical figure (kind "historical"), instead of `glance`. */
  history?: {
    alsoKnownAs?: string;
    /** When they lived, e.g. "c. 1532–1623" or "Vedic age (tradition)". */
    lived: string;
    /** One line: their link to Prayag and the Mela. */
    connection: string;
    /** Where we know it from (texts, records). */
    knownFrom: string;
    certainty: Certainty;
    /** Sort key for the timeline (year CE; negative for BCE or legendary). */
    sortYear: number;
    /** Short date label for the hub timeline, e.g. "643 CE". */
    when: string;
    /** The figure's own reference page (Wikipedia or similar), never a page about something else; used as `sameAs`. */
    reference: string;
  };
  sections: Section[];
  /** Courtesies for meeting them: shown under "Meeting them respectfully". Empty for historical figures. */
  etiquette: string[];
  faqs: Faq[];
  /** Sources specific to this page (the general ones are always listed). */
  sources: Source[];
  related: RelatedLink[];
  /** Required when `kind === "individual"`: ID of the signed consent/release record. */
  consentRecordId?: string;
};

/** Sources every People page lists. Secondary sources; an editor should add primary ones (G-29). */
export const peopleGeneralSources: Source[] = [
  { label: "Magh Mela (Wikipedia)", href: "https://en.wikipedia.org/wiki/Magh_Mela" },
  { label: "Prayag Kumbh Mela (Wikipedia)", href: "https://en.wikipedia.org/wiki/Prayag_Kumbh_Mela" },
];

/**
 * The words of one People page in another language (Hindi today). Facts that are not words
 * (slug, kind, group, certainty, sort year, reference, sources, consent) come from the English
 * record. Section ids must match the English ones (anchors and the check compare them).
 */
export type PersonText = {
  name: string;
  summary: string;
  lead: string;
  glance?: { alsoKnownAs?: string; tradition: string; whereAtMela: string; whenPresent: string; recognise: string };
  history?: { alsoKnownAs?: string; lived: string; connection: string; knownFrom: string; when: string };
  sections: Section[];
  etiquette: string[];
  faqs: Faq[];
  related: RelatedLink[];
};

/** Languages the People pages are written in. */
export const PEOPLE_LOCALES = ["en", "hi"] as const;
export type PeopleLocale = (typeof PEOPLE_LOCALES)[number];

export const people: PersonEntry[] = [...sacredOrderPeople, ...sangamPeople, ...melaCityPeople, ...pilgrimPeople, ...historyPeople];

/** Historical figures, oldest first (hub timeline). */
export const historicalPeople = () =>
  people.filter((p) => p.history).sort((a, b) => a.history!.sortYear - b.history!.sortYear);

export const getPerson = (slug: string) => people.find((p) => p.slug === slug);

export function personFactCheck(p: PersonEntry): FactCheck {
  return { checkedOn: null, sources: [...peopleGeneralSources, ...p.sources] };
}
