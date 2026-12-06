/**
 * The site's own names for its sections — one source for the header, footer, bottom bar,
 * mobile menu, breadcrumbs and "related" links, so the wording never drifts.
 *
 * Voice (DESIGN.md §1.1): a premium, editorial pilgrim's companion. Names are our own —
 * deliberately not the generic booking-portal labels other Mela sites use ("Mela map",
 * "Snan dates", "How to reach", "Guides", "Help"). URLs stay as they are (SEO, shared links);
 * only the names change. Page meta titles keep the plain search words people type.
 *
 * `label` is the full name; `short` fits a bottom-tab or tight nav slot (≤ 10 characters).
 */
export const sections = {
  discover: { label: "Discover", short: "Discover", href: "/discover" },
  places: { label: "Sacred Sites", short: "Sites", href: "/places" },
  people: { label: "People", short: "People", href: "/people" },
  stories: { label: "Chronicles", short: "Chronicles", href: "/stories" },
  experiences: { label: "Living Rituals", short: "Rituals", href: "/experiences" },
  kalpvas: { label: "The Kalpvas Vow", short: "Kalpvas", href: "/discover/kalpvas" },
  snan: { label: "Snan Parva Calendar", short: "Snan Parva", href: "/snan-dates" },
  map: { label: "Mela Atlas", short: "Atlas", href: "/map" },
  reach: { label: "Journey to Prayagraj", short: "Journey", href: "/guides/getting-there" },
  etiquette: { label: "Mela Etiquette & Packing", short: "Etiquette", href: "/guides/guidelines" },
  handbook: { label: "Pilgrim’s Handbook", short: "Handbook", href: "/guides" },
  safety: { label: "Safety Desk", short: "Safety", href: "/help" },
  stay: { label: "Camps & Stays", short: "Stays", href: "/guides/stay" },
  essentials: { label: "On-Ground Essentials", short: "Essentials", href: "/guides/facilities" },
} as const;

export type SectionKey = keyof typeof sections;
