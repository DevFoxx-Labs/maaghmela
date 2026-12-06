/** Builds the page for one People entry (one template for communities, roles and historical figures). */
import { melaEdition } from "./edition.ts";
import { certaintyLabels, PEOPLE_PATH, peopleGroups, peoplePath, personFactCheck, type PersonEntry } from "./people.ts";
import { sections } from "./sections.ts";
import type { Guide, Section } from "./types.ts";

function glanceRows(p: PersonEntry): string[][] {
  if (p.history) {
    const h = p.history;
    return [
      ["In Hindi", p.nameHi],
      ...(h.alsoKnownAs ? [["Also known as", h.alsoKnownAs]] : []),
      ["Lived", h.lived],
      ["Link to Prayag", h.connection],
      ["Known from", h.knownFrom],
      ["How sure we are", certaintyLabels[h.certainty].label],
    ];
  }
  const g = p.glance!;
  return [
    ["In Hindi", p.nameHi],
    ...(g.alsoKnownAs ? [["Also known as", g.alsoKnownAs]] : []),
    ["Tradition or service", g.tradition],
    ["Where at the Mela", g.whereAtMela],
    ["When they are there", g.whenPresent],
    ["How to recognise them", g.recognise],
  ];
}

export function personGuide(p: PersonEntry): Guide {
  const historical = Boolean(p.history);
  const atAGlance: Section = {
    id: "at-a-glance",
    heading: "At a glance",
    blocks: [
      { type: "table", caption: `${p.name} at a glance`, head: ["Detail", p.name], rows: glanceRows(p) },
      ...(p.history && p.history.certainty !== "history"
        ? [{ type: "callout" as const, tone: "info" as const, text: certaintyLabels[p.history.certainty].note }]
        : []),
    ],
  };
  const meeting: Section[] = p.etiquette.length
    ? [{ id: "meeting-them", heading: "Meeting them respectfully", blocks: [{ type: "ul", items: p.etiquette }] }]
    : [];
  const corrections: Section = {
    id: "corrections",
    heading: historical ? "Corrections" : "Corrections and privacy",
    blocks: [
      {
        type: "p",
        text: historical
          ? "History at Prayag is full of traditions that are hard to date, and sources often disagree. If something here is wrong, or you know a better source, write to us through the [rights and grievance page](/legal/grievance)."
          : "This page describes a community or role, not any one person, and we don't name living office-bearers. If something here is wrong, or a picture on this site shows you and you want it removed, write to us through the [rights and grievance page](/legal/grievance) and we will look at it.",
      },
    ],
  };
  return {
    path: peoplePath(p.slug),
    trail: [{ label: sections.people.label, href: PEOPLE_PATH }],
    eyebrow: peopleGroups[p.group].label,
    title: p.name,
    metaTitle: historical
      ? `${p.name} and Prayag: Magh Mela History`.slice(0, 70)
      : `${p.name} at the Magh Mela ${melaEdition.year}: Who They Are`.slice(0, 70),
    description: historical
      ? `${p.summary} Their link to Prayag and the Mela, and how sure we are of it.`.slice(0, 200)
      : `${p.summary} Their role at the Sangam, how to recognise them, and how to meet them respectfully.`.slice(0, 200),
    lead: p.lead,
    updated: "2026-12-06",
    factCheck: personFactCheck(p),
    sections: [atAGlance, ...p.sections, ...meeting, corrections],
    faqs: p.faqs,
    related: p.related,
  };
}
