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

export const PEOPLE_PATH = "/people";
export const PEOPLE_TITLES_PATH = "/people/titles";
export const peoplePath = (slug: string) => `${PEOPLE_PATH}/${slug}`;

export type PeopleGroup = "sacred-orders" | "keepers-of-sangam" | "mela-city";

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
};

export const PEOPLE_GROUP_ORDER: PeopleGroup[] = ["sacred-orders", "keepers-of-sangam", "mela-city"];

export type PersonEntry = {
  slug: string;
  /** "community" and "role" describe groups. "individual" is one living person and needs consent. */
  kind: "community" | "role" | "individual";
  group: PeopleGroup;
  /** Name used in headings and cards, e.g. "Kalpvasis". */
  name: string;
  nameHi: string;
  /** One line for cards and the meta description (keep under ~150 characters). */
  summary: string;
  /** First paragraph: a direct answer to "who are the X?". */
  lead: string;
  /** "At a glance" rows. Write "Sources differ" rather than guess. */
  glance: {
    alsoKnownAs?: string;
    tradition: string;
    whereAtMela: string;
    whenPresent: string;
    recognise: string;
  };
  sections: Section[];
  /** Courtesies for meeting them: shown under "Meeting them respectfully". */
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

export const people: PersonEntry[] = [...sacredOrderPeople, ...sangamPeople, ...melaCityPeople];

export const getPerson = (slug: string) => people.find((p) => p.slug === slug);

export function personFactCheck(p: PersonEntry): FactCheck {
  return { checkedOn: null, sources: [...peopleGeneralSources, ...p.sources] };
}
