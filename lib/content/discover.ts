/**
 * The Discover hub (/discover): an overview of the Magh Mela and the entry point to its
 * worlds (Sangam, Kalpvas, Akharas, Mela City), the interest pages and the Chronicles.
 * Text only; the page adds the photos from home.ts. Dates come from edition.ts.
 */
import { melaEdition } from "./edition.ts";
import { officialSources } from "./snan.ts";
import { sections } from "./sections.ts";
import type { Faq, FactCheck } from "./types.ts";

const year = melaEdition.year;

export const DISCOVER_PATH = sections.discover.href;

export const discoverIntro = {
  eyebrow: "Explore Magh Mela",
  title: "Discover the Magh Mela",
  metaTitle: `What Is Magh Mela? Discover the Mela at Prayagraj ${year}`,
  description:
    "What the Magh Mela is and why millions come: the Triveni Sangam, Kalpvas, the akharas, the tent city, its rituals, culture and history, with guides to every part of it.",
  lead: "The **Magh Mela** is a religious gathering held every year in the Hindu month of **Magh** (January–February) at the **Triveni Sangam** in Prayagraj, where the Ganga, the Yamuna and the unseen Saraswati meet. For about six weeks a tent city rises on the riverbed, where Kalpvasis keep a month-long vow, saints hold their camps, and millions of pilgrims come to bathe on the great snan days. Every twelve years the same gathering becomes the Kumbh Mela. Everything in one place: [Magh Mela in Prayagraj, the complete guide](/discover/magh-mela-prayagraj).",
  updated: "2026-12-08",
};

export const discoverFactCheck: FactCheck = {
  checkedOn: null,
  sources: [
    ...(melaEdition.sourceUrl && melaEdition.sourceNotice ? [{ label: melaEdition.sourceNotice, href: melaEdition.sourceUrl }] : []),
    ...officialSources,
  ],
};

/** "Magh Mela in brief": short answers, each linking to its full page. */
export const discoverBrief: { heading: string; text: string; href: string; cta: string }[] = [
  {
    heading: "Where",
    text: "At the Triveni Sangam, Prayagraj, Uttar Pradesh, on the sands where the Ganga and the Yamuna meet.",
    href: "/places/triveni-sangam",
    cta: "The Triveni Sangam",
  },
  {
    heading: "When",
    text: "Every year in the month of Magh, from Makar Sankranti or Paush Purnima to Maha Shivratri, with six great bathing days.",
    href: "/calendar",
    cta: "Mela calendar",
  },
  {
    heading: "Who",
    text: "Kalpvasis, saints of every tradition, Prayagwal priests, boatmen, traders and millions of pilgrims.",
    href: sections.people.href,
    cta: sections.people.label,
  },
  {
    heading: "Why",
    text: "To bathe at Prayag, the king of tirthas, in the holiest month, to keep Kalpvas, and to hear the saints.",
    href: "/interests/spiritual-journeys",
    cta: "Spiritual Journeys",
  },
];

export const discoverFaqs: Faq[] = [
  {
    q: "What is the Magh Mela?",
    a: "A Hindu religious gathering held every year in the month of Magh at the Triveni Sangam in Prayagraj, with a month of Kalpvas, the camps of saints, and six great bathing days.",
  },
  {
    q: "What is the difference between the Magh Mela and the Kumbh Mela?",
    a: "They are the same gathering at the same place. The Magh Mela is held every year; every twelve years it takes the larger form of the Kumbh Mela (and the Ardh Kumbh at six years), when all thirteen akharas camp in full strength.",
  },
  {
    q: `When is Magh Mela ${year}?`,
    a:
      melaEdition.startDate && melaEdition.endDate
        ? `See the Mela calendar for the ${year} dates (from the official source) and the six snan days.`
        : "The dates will be added from the official notice; see the Mela calendar.",
  },
  {
    q: "Is entry to the Magh Mela free?",
    a: "Yes. Entry and bathing at the Sangam are free. You pay only for boats, stays, food and what you buy.",
  },
];
