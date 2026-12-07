/** Builds the guide page for one akhara (one template for all 13). */
import { melaEdition } from "./edition.ts";
import { AKHARAS_PATH, akharaFactCheck, akharaPath, akharaTraditions, akharas, type Akhara } from "./akharas.ts";
import { sections } from "./sections.ts";
import type { Guide } from "./types.ts";
import type { Story } from "./story.ts";

/** Label used in breadcrumbs and links for the overview page. */
export const AKHARAS_LABEL = "The Akharas";

export function akharaGuide(a: Akhara): Guide {
  const tradition = akharaTraditions[a.tradition];
  const siblings = akharas.filter((x) => x.tradition === a.tradition && x.slug !== a.slug);
  const rows: string[][] = [
    ["Formal name", a.fullName],
    ["In Hindi", a.nameHi],
    ...(a.glance.alsoKnownAs ? [["Also known as", a.glance.alsoKnownAs]] : []),
    ["Tradition", tradition.label],
    ["Presiding deity (ishta devata)", a.glance.deity],
    ["Main seat", a.glance.seat],
    ["Founded (tradition)", a.glance.founded],
    ["At the Kumbh Amrit Snan", a.glance.snanGroup],
  ];
  return {
    path: akharaPath(a.slug),
    trail: [
      { label: sections.discover.label, href: sections.discover.href },
      { label: AKHARAS_LABEL, href: AKHARAS_PATH },
    ],
    eyebrow: tradition.label,
    title: a.name,
    metaTitle: `${a.name}: History, Deity & Traditions | Magh Mela ${melaEdition.year}`.slice(0, 70),
    description: `${a.summary} Its history, presiding deity, seat and place at the Prayagraj Mela.`.slice(0, 200),
    lead: a.lead,
    updated: "2026-12-06",
    factCheck: akharaFactCheck(a),
    sections: [
      {
        id: "at-a-glance",
        heading: "At a glance",
        blocks: [
          { type: "table", caption: `${a.name} at a glance`, head: ["Detail", a.name], rows },
          {
            type: "callout",
            tone: "info",
            text: "The founding years of the old akharas come from their own records and oral tradition, and different sources give different years. We give the main accounts rather than pick one.",
          },
        ],
      },
      ...a.sections,
      {
        id: "visiting",
        heading: "Visiting an akhara camp",
        blocks: [
          {
            type: "p",
            text: `Akhara camps welcome respectful visitors for darshan, satsang and bhandara. Ask before you photograph anyone, never touch the dhuni, the flag or the sacred weapons, and give donations only at the camp's own counter. Read [how to visit an akhara camp](${AKHARAS_PATH}#visiting) for the full etiquette.`,
          },
        ],
      },
    ],
    faqs: a.faqs,
    related: [
      { label: AKHARAS_LABEL, href: AKHARAS_PATH, description: "What an akhara is, its history, and all 13 orders" },
      ...siblings.slice(0, 3).map((s) => ({ label: s.name, href: akharaPath(s.slug), description: s.summary })),
    ],
  };
}

const TRADITION_TONE: Record<Akhara["tradition"], Story["tone"]> = {
  shaiva: "maroon",
  vaishnava: "forest",
  udasin: "sand",
};

/** The same page as `akharaGuide`, arranged for the visual story layout. */
export function akharaStory(a: Akhara): Story {
  const guide = akharaGuide(a);
  const glance = guide.sections.find((s) => s.id === "at-a-glance");
  const note = glance?.blocks.find((b) => b.type === "callout");
  const visiting = guide.sections.find((s) => s.id === "visiting")!;
  return {
    guide,
    altName: { text: a.nameHi, lang: "hi" },
    badges: [`Ishta devata: ${a.glance.deity}`], // the tradition is already the eyebrow
    tone: TRADITION_TONE[a.tradition],
    facts: [
      { icon: "formal", label: "Formal name", value: a.fullName },
      ...(a.glance.alsoKnownAs ? [{ icon: "aka" as const, label: "Also known as", value: a.glance.alsoKnownAs }] : []),
      { icon: "deity", label: "Presiding deity (ishta devata)", value: a.glance.deity },
      { icon: "seat", label: "Main seat", value: a.glance.seat },
      { icon: "founded", label: "Founded (tradition)", value: a.glance.founded },
      { icon: "snan", label: "At the Kumbh Amrit Snan", value: a.glance.snanGroup, feature: true },
    ],
    factsNote: note && note.type === "callout" ? note.text : undefined,
    chapters: a.sections,
    courtesies: null,
    closing: visiting,
  };
}
