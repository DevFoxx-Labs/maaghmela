/**
 * People pages in more than one language. The English records in `people-*.ts` hold the facts;
 * `hi/people-*.ts` hold the Hindi words for the same slugs. This module joins them, so a page
 * never mixes a Hindi text with a different fact.
 */
import { people, type Certainty, type PeopleGroup, type PeopleLocale, type PersonEntry, type PersonText } from "./people.ts";
import { sacredOrderPeopleHi } from "./hi/people-orders.ts";
import { sangamPeopleHi } from "./hi/people-sangam.ts";
import { melaCityPeopleHi, pilgrimPeopleHi } from "./hi/people-mela-city.ts";
import { historyPeopleHi } from "./hi/people-history.ts";

/** Hindi words for every People page, by slug. */
export const peopleHi: Record<string, PersonText> = {
  ...sacredOrderPeopleHi,
  ...sangamPeopleHi,
  ...melaCityPeopleHi,
  ...pilgrimPeopleHi,
  ...historyPeopleHi,
};

export const peopleGroupsHi: Record<PeopleGroup, { label: string; summary: string }> = {
  "sacred-orders": {
    label: "संत, साधु और व्रतधारी",
    summary: "कल्पवासी और संतों के वे बड़े शिविर जो माघ मेले को उसका रूप देते हैं।",
  },
  "keepers-of-sangam": {
    label: "संगम के पारंपरिक समुदाय",
    summary: "प्रयागराज के वंशानुगत समुदाय, जिनके परिवार पीढ़ियों से तीर्थयात्रियों की सेवा करते आए हैं।",
  },
  "mela-city": {
    label: "मेला नगरी चलाने वाले",
    summary: "वे कर्मी और सेवाएँ जो कुछ हफ़्तों के लिए बसने वाले नगर को बनाते, साफ़ रखते और उसकी रक्षा करते हैं।",
  },
  pilgrims: {
    label: "तीर्थयात्री और आगंतुक",
    summary: "स्नान करने आने वाले करोड़ों लोग, और देखने आने वाले पर्यटक, फ़ोटोग्राफ़र और शोधकर्ता।",
  },
  history: {
    label: "इतिहास के पन्नों से",
    summary: "ऋषि, राजा, कवि, यात्री और नेता जिन्होंने प्रयाग के मेले को आकार दिया या उसका वर्णन किया, सबसे पुराने पहले।",
  },
};

export const certaintyLabelsHi: Record<Certainty, { label: string; note: string }> = {
  history: {
    label: "प्रलेखित इतिहास",
    note: "यह पृष्ठ ऐतिहासिक ब्योरों पर आधारित है। जहाँ स्रोत किसी वर्ष या ब्योरे पर असहमत हैं, हम बता देते हैं।",
  },
  scripture: {
    label: "शास्त्र और परंपरा",
    note: "यह व्यक्ति ऐतिहासिक ब्योरों से नहीं, धर्मग्रंथों और परंपरा से जाने जाते हैं। हम बताते हैं कि ग्रंथ क्या कहते हैं, ऐतिहासिक तथ्य नहीं।",
  },
  tradition: {
    label: "परंपरा",
    note: "यह विवरण परंपरा से आता है। इतिहासकारों ने इसकी पुष्टि नहीं की है।",
  },
};

/** The entry with its words in `locale`. Facts (slug, kind, certainty, sources…) stay English. */
export function localizedPerson(p: PersonEntry, locale: PeopleLocale): PersonEntry {
  if (locale === "en") return p;
  const t = peopleHi[p.slug];
  if (!t) throw new Error(`No Hindi text for people/${p.slug}`);
  return {
    ...p,
    name: t.name,
    summary: t.summary,
    lead: t.lead,
    glance: p.glance && t.glance ? t.glance : p.glance,
    history: p.history && t.history ? { ...p.history, ...t.history } : p.history,
    sections: t.sections,
    etiquette: t.etiquette,
    faqs: t.faqs,
    related: t.related,
  };
}

/** All entries in `locale`, in the English order. */
export const localizedPeople = (locale: PeopleLocale) => people.map((p) => localizedPerson(p, locale));

export const groupsFor = (locale: PeopleLocale) => (locale === "hi" ? peopleGroupsHi : null);
