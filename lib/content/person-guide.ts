/** Builds the page for one People entry (one template for communities, roles and historical figures). */
import { melaEdition } from "./edition.ts";
import { certaintyLabels, getPerson, PEOPLE_PATH, peopleGroups, peoplePath, personFactCheck, type PeopleLocale, type PersonEntry } from "./people.ts";
import { certaintyLabelsHi, localizedPerson, peopleGroupsHi } from "./people-i18n.ts";
import { sections } from "./sections.ts";
import type { Guide, Section } from "./types.ts";
import type { Story, StoryFact } from "./story.ts";

/** Template words for each language (the page's own text comes from the content files). */
const T = {
  en: {
    otherName: "In Hindi",
    alsoKnownAs: "Also known as",
    lived: "Lived",
    connection: "Link to Prayag",
    knownFrom: "Known from",
    certainty: "How sure we are",
    tradition: "Tradition or service",
    where: "Where at the Mela",
    when: "When they are there",
    recognise: "How to recognise them",
    detail: "Detail",
    atAGlance: "At a glance",
    glanceCaption: (n: string) => `${n} at a glance`,
    meeting: "Meeting them respectfully",
    corrections: "Corrections",
    correctionsPrivacy: "Corrections and privacy",
    correctionsHistory:
      "History at Prayag is full of traditions that are hard to date, and sources often disagree. If something here is wrong, or you know a better source, write to us through the [rights and grievance page](/legal/grievance).",
    correctionsGroup:
      "This page describes a community or role, not any one person, and we don't name living office-bearers. If something here is wrong, or a picture on this site shows you and you want it removed, write to us through the [rights and grievance page](/legal/grievance) and we will look at it.",
    metaHistory: (n: string) => `${n} and Prayag: Magh Mela History`,
    metaGroup: (n: string, y: number) => `${n} at the Magh Mela ${y}: Who They Are`,
    descHistory: (s: string) => `${s} Their link to Prayag and the Mela, and how sure we are of it.`,
    descGroup: (s: string) => `${s} Their role at the Sangam, how to recognise them, and how to meet them respectfully.`,
    trail: "People",
  },
  hi: {
    otherName: "अंग्रेज़ी में",
    alsoKnownAs: "अन्य नाम",
    lived: "जीवनकाल",
    connection: "प्रयाग से संबंध",
    knownFrom: "कहाँ से जानते हैं",
    certainty: "यह कितना पक्का है",
    tradition: "परंपरा या सेवा",
    where: "मेले में कहाँ",
    when: "कब मिलते हैं",
    recognise: "कैसे पहचानें",
    detail: "विवरण",
    atAGlance: "एक नज़र में",
    glanceCaption: (n: string) => `${n}: एक नज़र में`,
    meeting: "आदर से कैसे मिलें",
    corrections: "सुधार",
    correctionsPrivacy: "सुधार और गोपनीयता",
    correctionsHistory:
      "प्रयाग का इतिहास ऐसी परंपराओं से भरा है जिनकी तिथि तय करना कठिन है, और स्रोत अक्सर असहमत होते हैं। अगर यहाँ कुछ ग़लत है, या आपके पास बेहतर स्रोत है, तो [अधिकार और शिकायत पृष्ठ](/legal/grievance) के माध्यम से हमें लिखें।",
    correctionsGroup:
      "यह पृष्ठ किसी समुदाय या भूमिका का परिचय देता है, किसी एक व्यक्ति का नहीं, और हम जीवित पदाधिकारियों के नाम नहीं लिखते। अगर यहाँ कुछ ग़लत है, या इस साइट के किसी चित्र में आप हैं और उसे हटवाना चाहते हैं, तो [अधिकार और शिकायत पृष्ठ](/legal/grievance) के माध्यम से हमें लिखें, हम उसे देखेंगे।",
    metaHistory: (n: string) => `${n} और प्रयाग: माघ मेले का इतिहास`,
    metaGroup: (n: string, y: number) => `माघ मेला ${y} में ${n}: कौन हैं, कैसे पहचानें`,
    descHistory: (s: string) => `${s} प्रयाग और मेले से उनका संबंध, और यह कितना पक्का है।`,
    descGroup: (s: string) => `${s} संगम पर उनकी भूमिका, उन्हें कैसे पहचानें, और उनसे आदर से कैसे मिलें।`,
    trail: "लोग",
  },
} as const;

/** The full text if it fits, otherwise the shorter fallback (never cut mid-word). */
const fit = (full: string, short: string, max: number) => (full.length <= max ? full : short.length <= max ? short : short.slice(0, max));

function glanceRows(p: PersonEntry, locale: PeopleLocale, englishName: string): string[][] {
  const t = T[locale];
  const otherName = locale === "hi" ? englishName : p.nameHi;
  if (p.history) {
    const h = p.history;
    const certainty = (locale === "hi" ? certaintyLabelsHi : certaintyLabels)[h.certainty].label;
    return [
      [t.otherName, otherName],
      ...(h.alsoKnownAs ? [[t.alsoKnownAs, h.alsoKnownAs]] : []),
      [t.lived, h.lived],
      [t.connection, h.connection],
      [t.knownFrom, h.knownFrom],
      [t.certainty, certainty],
    ];
  }
  const g = p.glance!;
  return [
    [t.otherName, otherName],
    ...(g.alsoKnownAs ? [[t.alsoKnownAs, g.alsoKnownAs]] : []),
    [t.tradition, g.tradition],
    [t.where, g.whereAtMela],
    [t.when, g.whenPresent],
    [t.recognise, g.recognise],
  ];
}

export function personGuide(entry: PersonEntry, locale: PeopleLocale = "en"): Guide {
  const t = T[locale];
  const english = getPerson(entry.slug) ?? entry;
  const p = localizedPerson(english, locale);
  const historical = Boolean(p.history);
  const certaintyNotes = locale === "hi" ? certaintyLabelsHi : certaintyLabels;
  const atAGlance: Section = {
    id: "at-a-glance",
    heading: t.atAGlance,
    blocks: [
      { type: "table", caption: t.glanceCaption(p.name), head: [t.detail, p.name], rows: glanceRows(p, locale, english.name) },
      ...(p.history && p.history.certainty !== "history"
        ? [{ type: "callout" as const, tone: "info" as const, text: certaintyNotes[p.history.certainty].note }]
        : []),
    ],
  };
  const meeting: Section[] = p.etiquette.length
    ? [{ id: "meeting-them", heading: t.meeting, blocks: [{ type: "ul", items: p.etiquette }] }]
    : [];
  const corrections: Section = {
    id: "corrections",
    heading: historical ? t.corrections : t.correctionsPrivacy,
    blocks: [{ type: "p", text: historical ? t.correctionsHistory : t.correctionsGroup }],
  };
  const groups = locale === "hi" ? peopleGroupsHi : peopleGroups;
  return {
    path: peoplePath(p.slug),
    trail: [{ label: locale === "hi" ? t.trail : sections.people.label, href: PEOPLE_PATH }],
    eyebrow: groups[p.group].label,
    title: p.name,
    metaTitle: fit(historical ? t.metaHistory(p.name) : t.metaGroup(p.name, melaEdition.year), p.name, 70),
    description: fit(historical ? t.descHistory(p.summary) : t.descGroup(p.summary), p.summary, 200),
    lead: p.lead,
    updated: "2026-12-06",
    factCheck: personFactCheck(p),
    sections: [atAGlance, ...p.sections, ...meeting, corrections],
    faqs: p.faqs,
    related: p.related,
  };
}

/** Colour family per People group (hero, monograms). */
export const PEOPLE_GROUP_TONE: Record<PersonEntry["group"], Story["tone"]> = {
  "sacred-orders": "maroon",
  "keepers-of-sangam": "forest",
  "mela-city": "forest",
  pilgrims: "sand",
  history: "maroon",
};

/** The same page as `personGuide`, arranged for the visual story layout. */
export function personStory(entry: PersonEntry, locale: PeopleLocale = "en"): Story {
  const t = T[locale];
  const english = getPerson(entry.slug) ?? entry;
  const p = localizedPerson(english, locale);
  const guide = personGuide(entry, locale);
  const certainty = locale === "hi" ? certaintyLabelsHi : certaintyLabels;
  const altName = locale === "hi" ? { text: english.name, lang: "en" } : { text: p.nameHi, lang: "hi" };
  let facts: StoryFact[];
  let badges: string[];
  let factsNote: string | undefined;
  if (p.history) {
    const h = p.history;
    badges = [h.when, certainty[h.certainty].label];
    facts = [
      ...(h.alsoKnownAs ? [{ icon: "aka" as const, label: t.alsoKnownAs, value: h.alsoKnownAs }] : []),
      { icon: "lived", label: t.lived, value: h.lived },
      { icon: "knownFrom", label: t.knownFrom, value: h.knownFrom },
      { icon: "certainty", label: t.certainty, value: certainty[h.certainty].label },
      { icon: "connection", label: t.connection, value: h.connection, feature: true },
    ];
    factsNote = h.certainty !== "history" ? certainty[h.certainty].note : undefined;
  } else {
    const g = p.glance!;
    badges = []; // the group is already the eyebrow
    facts = [
      ...(g.alsoKnownAs ? [{ icon: "aka" as const, label: t.alsoKnownAs, value: g.alsoKnownAs }] : []),
      { icon: "tradition", label: t.tradition, value: g.tradition },
      { icon: "where", label: t.where, value: g.whereAtMela },
      { icon: "when", label: t.when, value: g.whenPresent },
      { icon: "recognise", label: t.recognise, value: g.recognise, feature: true },
    ];
  }
  const historical = Boolean(p.history);
  return {
    guide,
    altName,
    badges,
    tone: PEOPLE_GROUP_TONE[p.group],
    facts,
    factsNote,
    chapters: p.sections,
    courtesies: p.etiquette.length ? { id: "meeting-them", heading: t.meeting, items: p.etiquette } : null,
    closing: {
      id: "corrections",
      heading: historical ? t.corrections : t.correctionsPrivacy,
      blocks: [{ type: "p", text: historical ? t.correctionsHistory : t.correctionsGroup }],
    },
  };
}
