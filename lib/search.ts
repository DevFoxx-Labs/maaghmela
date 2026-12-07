/**
 * Site-search index (docs/features/site-search.md), built at build time from the same content
 * registry as the sitemap and sent with the static /search page. Matching happens in the
 * visitor's browser (lib/search-match.ts): the query never reaches our code on the server,
 * so there is no endpoint to abuse or rate-limit.
 */
import { akharaGuides, guides, interestGuides, peopleGuides, storyGuides } from "./content/guides.ts";
import { people, peoplePath } from "./content/people.ts";
import { getSnanDays } from "./content/snan.ts";
import { snanDayGuide } from "./content/snan-day-guide.ts";
import { places, placesIntro } from "./content/places.ts";
import { placeGuide } from "./content/place-guide.ts";
import { discoverIntro, DISCOVER_PATH } from "./content/discover.ts";
import { STORIES_PATH, storiesIntro } from "./content/stories.ts";
import { MAP_PAGE } from "./map/config.ts";
import { sections } from "./content/sections.ts";
import { toPlainText } from "./legal/inline.ts";
import type { Guide } from "./content/types.ts";

import type { SearchEntry, SearchKind } from "./search-match.ts";

const headings = (g: Guide) => g.sections.map((s) => s.heading).join(" · ");

function fromGuide(g: Guide, kind: SearchKind, extra = ""): SearchEntry {
  return { title: g.title, description: g.description, href: g.path, kind, terms: [headings(g), extra].filter(Boolean).join(" · ") };
}

/** The whole index, built from the content registry (same pages as the sitemap). */
export function buildSearchIndex(): SearchEntry[] {
  const personByPath = new Map(people.map((p) => [peoplePath(p.slug), p]));
  return [
    ...guides.map((g) => fromGuide(g, "Guide", toPlainText(g.lead).slice(0, 200))),
    ...getSnanDays().map((d) => fromGuide(snanDayGuide(d), "Snan day", d.nameHi)),
    ...places.map((p) => fromGuide(placeGuide(p), "Sacred site", p.nameHi)),
    ...akharaGuides.map((g) => fromGuide(g, "Akhara")),
    ...peopleGuides.map((g) => {
      const p = personByPath.get(g.path);
      return fromGuide(g, "People", p ? `${p.name} · ${p.nameHi}` : "");
    }),
    ...interestGuides.map((g) => fromGuide(g, "Interest")),
    ...storyGuides.map((g) => fromGuide(g, "Story")),
    { title: discoverIntro.title, description: discoverIntro.description, href: DISCOVER_PATH, kind: "Section", terms: "what is magh mela · about · overview · माघ मेला" },
    { title: placesIntro.title, description: placesIntro.description, href: "/places", kind: "Section", terms: `${sections.places.label} · temples · ghats` },
    { title: sections.people.label, description: "The saints, Kalpvasis, priests, boatmen and workers of the Magh Mela.", href: sections.people.href, kind: "Section", terms: "communities · who's who" },
    { title: sections.map.label, description: "Map of the Sangam, ghats, temples and stations, with your location.", href: MAP_PAGE.path, kind: "Section", terms: "map · atlas · location · near me" },
    { title: sections.handbook.label, description: "Practical guides for planning a visit to the Magh Mela.", href: sections.handbook.href, kind: "Section", terms: "guides · plan · visit" },
    { title: storiesIntro.title, description: storiesIntro.description, href: STORIES_PATH, kind: "Section", terms: "stories · chronicles · history" },
  ];
}

