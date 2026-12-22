/**
 * Registry of visitor-guide pages. One list feeds the sitemap, the /guides index and the
 * content checks (`pnpm check:content`), so a page can't be built but forgotten elsewhere.
 */
import { gettingThereGuide } from "./getting-there.ts";
import { guidelinesGuide } from "./guidelines.ts";
import { helpGuide } from "./help.ts";
import { kalpvasGuide } from "./kalpvas.ts";
import { getSnanDays, snanDatesGuide } from "./snan.ts";
import { placePath, places } from "./places.ts";
import { MAP_PAGE } from "../map/config.ts";
import { placeGuide } from "./place-guide.ts";
import { snanDayGuide } from "./snan-day-guide.ts";
import { akharasGuide } from "./akharas-guide.ts";
import { akharaGuide } from "./akhara-guide.ts";
import { akharas } from "./akharas.ts";
import { PEOPLE_LOCALES, PEOPLE_PATH, people } from "./people.ts";
import { personGuide } from "./person-guide.ts";
import { peopleTitlesGuide } from "./people-titles.ts";
import { stayGuide } from "./stay.ts";
import { facilitiesGuide } from "./facilities.ts";
import { experiencesGuide } from "./experiences.ts";
import { calendarGuide } from "./mela-calendar.ts";
import { melaCityGuide } from "./mela-city.ts";
import { maghMelaGuide } from "./magh-mela-guide.ts";
import { interestGuides } from "./interests.ts";
import { STORIES_PATH, storyGuides } from "./stories.ts";
import { DISCOVER_PATH, discoverIntro } from "./discover.ts";
import { guideLocales } from "./guide-i18n.ts";
import { FAMILY_CARD_PATH, LOST_LOCALES, LOST_PATH, LOST_UPDATED } from "./lost.ts";
import { UPDATES_LOCALES, UPDATES_PATH, UPDATES_UPDATED } from "./updates.ts";
import type { Guide } from "./types.ts";
import type { Locale } from "../i18n/locales.ts";
import { sections } from "./sections.ts";

export const guides: Guide[] = [
  snanDatesGuide,
  kalpvasGuide,
  akharasGuide,
  gettingThereGuide,
  guidelinesGuide,
  helpGuide,
  stayGuide,
  facilitiesGuide,
  calendarGuide,
  experiencesGuide,
  melaCityGuide,
  maghMelaGuide,
];

/** "Explore by interest" pages (`/interests/<slug>`) and the Chronicles (`/stories/<slug>`, story layout). */
export { interestGuides, storyGuides };

/** One page per recognised akhara (`/discover/akharas/<slug>`). */
export const akharaGuides: Guide[] = akharas.map(akharaGuide);

/** The People section: one page per community or role (`/people/<slug>`) plus the glossary. */
export const peopleGuides: Guide[] = [...people.map((p) => personGuide(p)), peopleTitlesGuide];

/** Cards on the /guides index, in display order. `available: false` renders as "coming soon", never a dead link. */
export const guideIndex: { title: string; body: string; href: string; available: boolean }[] = [
  { title: "Magh Mela: the complete guide", body: "Dates, snan days, Kalpvas, the tent city, reaching, staying and safety", href: maghMelaGuide.path, available: true },
  { title: sections.snan.label, body: "The six great bathing days, and how to keep each one", href: "/snan-dates", available: true },
  { title: sections.reach.label, body: "Rail, air and road, and the snan-day diversions", href: "/guides/getting-there", available: true },
  { title: sections.etiquette.label, body: "Customs to honour, crowd and river safety, what to carry", href: "/guides/guidelines", available: true },
  { title: sections.kalpvas.label, body: "A month of austerity and prayer by the Sangam", href: "/discover/kalpvas", available: true },
  { title: akharasGuide.title, body: "The 13 orders of ascetics: history, Naga sadhus and the Amrit Snan", href: akharasGuide.path, available: true },
  { title: sections.safety.label, body: "Emergency numbers, lost-and-found and sharing your location", href: "/help", available: true },
  { title: sections.places.label, body: "The Sangam, its ghats and temples, and those nearest you", href: "/places", available: true },
  { title: sections.stay.label, body: "Kalpvasi tents, camps and stays nearby", href: sections.stay.href, available: true },
  { title: sections.essentials.label, body: "Medical camps, drinking water, toilets and help points", href: sections.essentials.href, available: true },
  { title: "Mela Calendar", body: "The season at a glance: start and end, snan days and the Kalpvas month", href: calendarGuide.path, available: true },
  { title: sections.experiences.label, body: "Twelve things to witness and take part in, with respect", href: sections.experiences.href, available: true },
];

export type PublicPage = {
  path: string;
  /** Languages the page's content exists in (default English only). Drives hreflang in the sitemap. */
  translated?: readonly Locale[];
  /** When the page text last changed (ISO). Omitted when unknown — the sitemap never invents a lastmod. */
  updated?: string;
};

const latest = (dates: string[]) => dates.reduce<string | undefined>((a, d) => (!a || d > a ? d : a), undefined);

/** Every public content page with its last-edited date (sitemap source). */
export function publicPages(): PublicPage[] {
  const guidePages = guides.map((g) => ({ path: g.path, updated: g.updated, translated: guideLocales(g.path) }));
  const snanPages = getSnanDays().map((d) => ({ path: d.path, updated: snanDayGuide(d).updated, translated: guideLocales(d.path) }));
  const placePages = places.map((p) => ({ path: placePath(p.slug), updated: placeGuide(p).updated }));
  return [
    { path: "/" },
    { path: "/guides", updated: latest(guidePages.map((g) => g.updated)) },
    ...guidePages,
    { path: DISCOVER_PATH, updated: discoverIntro.updated },
    ...interestGuides.map((g) => ({ path: g.path, updated: g.updated })),
    { path: STORIES_PATH, updated: latest(storyGuides.map((g) => g.updated)) },
    ...storyGuides.map((g) => ({ path: g.path, updated: g.updated })),
    ...akharaGuides.map((g) => ({ path: g.path, updated: g.updated })),
    ...snanPages,
    { path: "/places", updated: latest(placePages.map((p) => p.updated)) },
    ...placePages,
    { path: MAP_PAGE.path, updated: MAP_PAGE.updated },
    { path: LOST_PATH, updated: LOST_UPDATED, translated: LOST_LOCALES },
    { path: FAMILY_CARD_PATH, updated: LOST_UPDATED, translated: LOST_LOCALES },
    { path: UPDATES_PATH, updated: UPDATES_UPDATED, translated: UPDATES_LOCALES },
    { path: PEOPLE_PATH, updated: latest(peopleGuides.map((g) => g.updated)), translated: PEOPLE_LOCALES },
    ...peopleGuides.map((g) => ({ path: g.path, updated: g.updated, translated: PEOPLE_LOCALES })),
  ];
}

/** Every public path served by a page in this app (used by the sitemap and the dead-link check). */
export function publicPaths(): string[] {
  return publicPages().map((p) => p.path);
}
