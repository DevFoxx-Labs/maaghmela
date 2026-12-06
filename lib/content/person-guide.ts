/** Builds the page for one People entry (one template for every community and role). */
import { melaEdition } from "./edition.ts";
import { PEOPLE_PATH, peopleGroups, peoplePath, personFactCheck, type PersonEntry } from "./people.ts";
import { sections } from "./sections.ts";
import type { Guide } from "./types.ts";

export function personGuide(p: PersonEntry): Guide {
  const g = p.glance;
  const rows: string[][] = [
    ["In Hindi", p.nameHi],
    ...(g.alsoKnownAs ? [["Also known as", g.alsoKnownAs]] : []),
    ["Tradition or service", g.tradition],
    ["Where at the Mela", g.whereAtMela],
    ["When they are there", g.whenPresent],
    ["How to recognise them", g.recognise],
  ];
  return {
    path: peoplePath(p.slug),
    trail: [{ label: sections.people.label, href: PEOPLE_PATH }],
    eyebrow: peopleGroups[p.group].label,
    title: p.name,
    metaTitle: `${p.name} at the Magh Mela ${melaEdition.year}: Who They Are`.slice(0, 70),
    description: `${p.summary} Their role at the Sangam, how to recognise them, and how to meet them respectfully.`.slice(0, 200),
    lead: p.lead,
    updated: "2026-12-06",
    factCheck: personFactCheck(p),
    sections: [
      {
        id: "at-a-glance",
        heading: "At a glance",
        blocks: [{ type: "table", caption: `${p.name} at a glance`, head: ["Detail", p.name], rows }],
      },
      ...p.sections,
      {
        id: "meeting-them",
        heading: "Meeting them respectfully",
        blocks: [{ type: "ul", items: p.etiquette }],
      },
      {
        id: "corrections",
        heading: "Corrections and privacy",
        blocks: [
          {
            type: "p",
            text: "This page describes a community or role, not any one person, and we don't name living office-bearers. If something here is wrong, or a picture on this site shows you and you want it removed, write to us through the [rights and grievance page](/legal/grievance) and we will look at it.",
          },
        ],
      },
    ],
    faqs: p.faqs,
    related: p.related,
  };
}
