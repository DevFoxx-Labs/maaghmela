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
import type { Guide } from "./types.ts";

export const guides: Guide[] = [snanDatesGuide, kalpvasGuide, gettingThereGuide, guidelinesGuide, helpGuide];

/** Cards on the /guides index, in display order. `available: false` renders as "coming soon", never a dead link. */
export const guideIndex: { title: string; body: string; href: string; available: boolean }[] = [
  { title: "Snan dates", body: "The six main bathing days and how to plan them", href: "/snan-dates", available: true },
  { title: "How to reach", body: "Trains, flights, roads and snan-day traffic", href: "/guides/getting-there", available: true },
  { title: "Dos, don'ts and packing list", body: "Crowd safety, bathing safety and what to carry", href: "/guides/guidelines", available: true },
  { title: "Kalpvas", body: "The month-long stay by the Sangam", href: "/discover/kalpvas", available: true },
  { title: "Help & SOS", body: "Emergency numbers and lost-and-found steps", href: "/help", available: true },
  { title: "Places to visit", body: "The Sangam, ghats and temples, and what's near you", href: "/places", available: true },
  { title: "Stay & accommodation", body: "Tents, camps and nearby stays", href: "/guides/stay", available: false },
  { title: "Facilities & services", body: "Toilets, medical camps, water and help desks", href: "/guides/facilities", available: false },
];

export type PublicPage = {
  path: string;
  /** When the page text last changed (ISO). Omitted when unknown — the sitemap never invents a lastmod. */
  updated?: string;
};

const latest = (dates: string[]) => dates.reduce<string | undefined>((a, d) => (!a || d > a ? d : a), undefined);

/** Every public content page with its last-edited date (sitemap source). */
export function publicPages(): PublicPage[] {
  const guidePages = guides.map((g) => ({ path: g.path, updated: g.updated }));
  const snanPages = getSnanDays().map((d) => ({ path: d.path, updated: snanDayGuide(d).updated }));
  const placePages = places.map((p) => ({ path: placePath(p.slug), updated: placeGuide(p).updated }));
  return [
    { path: "/" },
    { path: "/guides", updated: latest(guidePages.map((g) => g.updated)) },
    ...guidePages,
    ...snanPages,
    { path: "/places", updated: latest(placePages.map((p) => p.updated)) },
    ...placePages,
    { path: MAP_PAGE.path, updated: MAP_PAGE.updated },
  ];
}

/** Every public path served by a page in this app (used by the sitemap and the dead-link check). */
export function publicPaths(): string[] {
  return publicPages().map((p) => p.path);
}
