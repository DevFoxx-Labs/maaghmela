/**
 * The akharas: the 13 monastic orders recognised by the Akhil Bharatiya Akhara Parishad.
 * One record per akhara feeds its page (`akhara-guide.ts`), the overview table and the sitemap.
 *
 * ACCURACY RULES (read before editing):
 * - Founding years are the akharas' own traditions and differ between sources. Always say
 *   "tradition holds" / "sources differ"; never state one year as settled fact.
 * - No current office-bearers by name: posts change and are sometimes disputed. Historical
 *   figures (Adi Shankaracharya, Swami Balanand, Sri Chand…) are fine.
 * - No Mela dates here: those come from `edition.ts` only.
 * - `factCheck.checkedOn` stays null until an editor has checked the text against the sources.
 */
import type { Faq, FactCheck, Section, Source } from "./types.ts";
import { shaivaAkharas } from "./akharas-shaiva.ts";
import { vaishnavaAkharas } from "./akharas-vaishnava.ts";
import { udasinAkharas } from "./akharas-udasin.ts";

export type AkharaTradition = "shaiva" | "vaishnava" | "udasin";

export const akharaTraditions: Record<AkharaTradition, { label: string; short: string; summary: string }> = {
  shaiva: {
    label: "Shaiva Sanyasi akharas",
    short: "Shaiva",
    summary: "Seven orders of Dashnami sanyasis in the tradition of Adi Shankaracharya, devoted to Shiva.",
  },
  vaishnava: {
    label: "Vaishnava Bairagi akharas",
    short: "Vaishnava",
    summary: "Three Ramanandi 'Anis' of Bairagi sadhus, devoted to Rama and Hanuman.",
  },
  udasin: {
    label: "Udasin and Nirmal akharas",
    short: "Udasin & Nirmal",
    summary: "Three orders linked to Sri Chand and to the Sikh Gurus' teaching tradition.",
  },
};

export type Akhara = {
  slug: string;
  /** Short name used in headings and cards, e.g. "Juna Akhara". */
  name: string;
  nameHi: string;
  /** Formal name as the akhara writes it. */
  fullName: string;
  tradition: AkharaTradition;
  /** One line for cards and the meta description (keep under ~150 characters). */
  summary: string;
  /** First paragraph of the page: a direct answer to "what is X Akhara?". */
  lead: string;
  /** "At a glance" rows. Use "Sources differ" rather than guess. */
  glance: {
    deity: string;
    seat: string;
    founded: string;
    /** Who it bathes with at the Kumbh Amrit Snan. */
    snanGroup: string;
    alsoKnownAs?: string;
  };
  sections: Section[];
  faqs: Faq[];
  /** Extra sources specific to this akhara (the general ones are always listed). */
  sources: Source[];
};

/** Sources every akhara page shows. Wikipedia and news reports are secondary; an editor should add primary ones. */
export const akharaGeneralSources: Source[] = [
  { label: "Akhil Bharatiya Akhara Parishad (Wikipedia)", href: "https://en.wikipedia.org/wiki/Akhil_Bharatiya_Akhara_Parishad" },
  { label: "Akhara (Wikipedia)", href: "https://en.wikipedia.org/wiki/Akhara" },
];

export const akharas: Akhara[] = [...shaivaAkharas, ...vaishnavaAkharas, ...udasinAkharas];

export const AKHARAS_PATH = "/discover/akharas";

export const akharaPath = (slug: string) => `${AKHARAS_PATH}/${slug}`;

export const getAkhara = (slug: string) => akharas.find((a) => a.slug === slug);

export function akharaFactCheck(a: Akhara): FactCheck {
  return { checkedOn: null, sources: [...akharaGeneralSources, ...a.sources] };
}
