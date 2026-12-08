/**
 * Long-form guide for a place page (the Search Console queries: "alopi mata temple",
 * "nagvasuki mandir prayagraj location", "sangam mela prayagraj"…). When a place has one, its page
 * uses these sections instead of the short `about` / `visit` text in places.ts.
 *
 * Rules: facts only from the sources listed (official, newspaper, Wikipedia); legends are
 * written as tradition ("devotees believe", "the story told is"); opening hours, fees and
 * dates are never stated as fixed — they say "check locally" unless an official source is linked.
 */
import type { Faq, Section, Source } from "../types.ts";

/** Hand-written turn-by-turn text for one prebuilt route (lib/map/place-routes.ts, same `id`). */
export type RouteDirections = {
  id: string;
  /** About how long without Mela crowds, in words ("15–25 minutes by auto"). */
  time: string;
  steps: string[];
};

export type PlaceDetail = {
  metaTitle: string;
  description: string;
  lead: string;
  updated: string;
  /** Postal-style address as sources give it (no invented PIN or house numbers). */
  address: string;
  /** What the pin on the map is based on, in plain words. */
  pinNote: string;
  sources: Source[];
  /** Must contain one `{ type: "slot", name: "location" }` block (map + directions). */
  sections: Section[];
  faqs: Faq[];
  directions: RouteDirections[];
};
