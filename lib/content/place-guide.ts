/** Builds the guide page for one place (one template for every place). */
import { melaEdition } from "./edition.ts";
import { placeKinds, placePath, places, placesFactCheck, type Place } from "./places.ts";
import type { Guide } from "./types.ts";
import { sections } from "./sections.ts";

export function placeGuide(place: Place): Guide {
  const nearby = places.filter((p) => p.slug !== place.slug).slice(0, 3);
  return {
    path: placePath(place.slug),
    trail: [{ label: sections.places.label, href: sections.places.href }],
    eyebrow: placeKinds[place.kind].label,
    title: place.name,
    metaTitle: `${place.name}, Prayagraj: Magh Mela ${melaEdition.year} Guide`.slice(0, 70),
    description: `${place.summary} What it is, why pilgrims visit, and tips for the Magh Mela.`.slice(0, 200),
    lead: `**${place.name}** (${place.nameHi}): ${place.summary}`,
    updated: "2026-12-06",
    factCheck: placesFactCheck,
    sections: [
      { id: "about", heading: "About", blocks: place.about.map((text) => ({ type: "p" as const, text })) },
      {
        id: "visiting",
        heading: "Visiting during the Mela",
        blocks: [{ type: "ul", items: place.visit }, { type: "slot", name: "directions" }],
      },
    ],
    faqs: place.faqs,
    related: nearby.map((p) => ({ label: p.name, href: placePath(p.slug), description: p.summary })),
  };
}
