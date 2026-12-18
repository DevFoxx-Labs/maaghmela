/**
 * Links to AstroGaon, our sister site (same owner, built by the same team).
 * Feature doc: docs/features/sister-site-links.md.
 *
 * Rules (also enforced by `pnpm check:content`):
 * - One card per page at most, only on the pages listed here, never in the header/footer
 *   (no sitewide links: Google treats heavy cross-linking between one owner's sites as link spam).
 * - The card always says it is our sister site. Anchors are plain and helpful, not keyword-stuffed.
 * - AstroGaon is never cited as the source of Mela or snan dates; those come only from
 *   official notices (lib/content/edition.ts). The card says so on date pages.
 * - A year in a target path must equal the Mela edition year, so last year's pages never stay linked.
 * - Only targets that exist on AstroGaon. Services that must happen in Prayagraj (pind daan,
 *   Ganga aarti) are linked only after the owner confirms they are offered there (docs/owner-todo.md).
 */
import { melaEdition } from "./edition.ts";

export const SISTER_SITE = {
  name: "AstroGaon",
  origin: "https://www.astrogaon.com",
} as const;

type Copy = { title: string; body: string; cta: string };

export type SisterLink = {
  /** AstroGaon path for English readers. */
  path: string;
  /** AstroGaon path for Hindi readers, when AstroGaon has a Hindi version; else `path`. */
  hiPath?: string;
  en: Copy;
  hi: Copy;
};

const year = melaEdition.year;

/** "Dates on this site come only from official notices", shown on every date page. */
const datesNote = {
  en: "Mela and snan dates on this site come only from official notices, not from AstroGaon.",
  hi: "इस साइट पर मेला और स्नान की तारीखें केवल आधिकारिक सूचना से ली जाती हैं, AstroGaon से नहीं।",
} as const;

/** Keyed by our guide path (Guide.path). */
export const sisterLinks: Readonly<Record<string, SisterLink>> = {
  "/snan-dates": {
    path: "/panchang",
    hiPath: "/hi/panchang",
    en: {
      title: "Today’s tithi and Panchang",
      body: `Snan days follow the lunar calendar. AstroGaon’s daily Panchang shows the tithi, nakshatra and sunrise for any day. ${datesNote.en}`,
      cta: "Open today’s Panchang",
    },
    hi: {
      title: "आज की तिथि और पंचांग",
      body: `स्नान पर्व चंद्र पंचांग से तय होते हैं। AstroGaon का दैनिक पंचांग किसी भी दिन की तिथि, नक्षत्र और सूर्योदय दिखाता है। ${datesNote.hi}`,
      cta: "आज का पंचांग खोलें",
    },
  },
  [`/snan-dates/makar-sankranti`]: {
    path: `/festivals/makar-sankranti-${year}`,
    en: {
      title: `Makar Sankranti ${year}: the festival`,
      body: `Read about the festival itself, its puja and customs on AstroGaon. ${datesNote.en}`,
      cta: `Makar Sankranti ${year} on AstroGaon`,
    },
    hi: {
      title: `मकर संक्रांति ${year}: पर्व के बारे में`,
      body: `पर्व, उसकी पूजा और परंपराओं के बारे में AstroGaon पर पढ़ें। ${datesNote.hi}`,
      cta: `AstroGaon पर मकर संक्रांति ${year}`,
    },
  },
  "/calendar": {
    path: "/festivals",
    hiPath: "/hi/festivals",
    en: {
      title: "Festivals through the year",
      body: `For Hindu festivals beyond the Mela, see AstroGaon’s festival calendar. ${datesNote.en}`,
      cta: "Open the festival calendar",
    },
    hi: {
      title: "साल भर के त्योहार",
      body: `मेले के अलावा बाकी हिंदू त्योहारों के लिए AstroGaon का त्योहार कैलेंडर देखें। ${datesNote.hi}`,
      cta: "त्योहार कैलेंडर खोलें",
    },
  },
  "/discover/kalpvas": {
    path: "/panchang",
    hiPath: "/hi/panchang",
    en: {
      title: "Follow the tithi during Kalpvas",
      body: "Kalpvasis keep the month by the lunar calendar. AstroGaon’s daily Panchang shows each day’s tithi and nakshatra.",
      cta: "Open today’s Panchang",
    },
    hi: {
      title: "कल्पवास में रोज़ की तिथि",
      body: "कल्पवासी पूरा महीना चंद्र पंचांग के अनुसार बिताते हैं। AstroGaon का दैनिक पंचांग हर दिन की तिथि और नक्षत्र दिखाता है।",
      cta: "आज का पंचांग खोलें",
    },
  },
  "/discover/magh-mela-prayagraj": {
    path: "/panchang/calendar",
    en: {
      title: "The Magh month, day by day",
      body: `AstroGaon’s Panchang calendar shows the tithi for every day of the month. ${datesNote.en}`,
      cta: "Open the Panchang calendar",
    },
    hi: {
      title: "माघ मास, दिन-ब-दिन",
      body: `AstroGaon का पंचांग कैलेंडर महीने के हर दिन की तिथि दिखाता है। ${datesNote.hi}`,
      cta: "पंचांग कैलेंडर खोलें",
    },
  },
};

/** At most this many pages may carry a sister-site card (guarded by a test). */
export const MAX_SISTER_LINKS = 8;

/** The card for a guide page in the given content language, or null when the page has none. */
export function sisterLinkFor(guidePath: string, lang: "en" | "hi"): (Copy & { href: string; disclosure: string; eyebrow: string }) | null {
  const link = sisterLinks[guidePath];
  if (!link) return null;
  const copy = link[lang];
  const path = lang === "hi" ? (link.hiPath ?? link.path) : link.path;
  return {
    ...copy,
    href: `${SISTER_SITE.origin}${path}`,
    eyebrow: lang === "hi" ? "हमारी सहयोगी साइट" : "From our sister site",
    disclosure:
      lang === "hi"
        ? "AstroGaon हमारी ही टीम की साइट है। लिंक नए टैब में खुलता है।"
        : "AstroGaon is run by the same team as this site. The link opens in a new tab.",
  };
}
