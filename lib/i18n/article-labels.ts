/**
 * Labels around a guide article (breadcrumb, table of contents, FAQ, fact-check note…), for
 * the languages whose CONTENT exists (English, and Hindi for the People section). Menus and
 * footer text live in `messages/*`; these are only needed where the article body is translated,
 * so they are kept apart instead of adding keys all 23 message files would need.
 */
import type { Locale } from "./locales.ts";

export type ArticleLabels = {
  home: string;
  breadcrumb: string;
  onThisPage: string;
  faq: string;
  related: string;
  updated: string;
  /** Intl locale for dates. */
  dateLocale: string;
  checkedLead: string;
  checkedTail: string;
  uncheckedLead: string;
  uncheckedTail: string;
  sources: string;
  officialSources: string;
  /** Appended to a table's accessible name. */
  scrollTable: string;
  /** Captions from lib/content/photos.ts, translated by exact text. */
  captions: Record<string, string>;
};

const en: ArticleLabels = {
  home: "Home",
  breadcrumb: "Breadcrumb",
  onThisPage: "On this page",
  faq: "Questions people ask",
  related: "Keep planning",
  updated: "Updated",
  dateLocale: "en-IN",
  checkedLead: "Checked",
  checkedTail: "against official sources.",
  uncheckedLead: "We are still checking these details",
  uncheckedTail: "against official sources. Please confirm dates, numbers and routes locally before you travel.",
  sources: "Sources: ",
  officialSources: "Official sources: ",
  scrollTable: "(scroll sideways to see the whole table)",
  captions: {},
};

const hi: ArticleLabels = {
  home: "होम",
  breadcrumb: "आप यहाँ हैं",
  onThisPage: "इस पृष्ठ पर",
  faq: "लोग अक्सर पूछते हैं",
  related: "आगे पढ़ें",
  updated: "अद्यतन",
  dateLocale: "hi-IN",
  checkedLead: "जाँचा गया",
  checkedTail: "आधिकारिक स्रोतों से।",
  uncheckedLead: "हम अभी इन जानकारियों की जाँच कर रहे हैं",
  uncheckedTail: "आधिकारिक स्रोतों से। यात्रा से पहले तिथियाँ, संख्याएँ और रास्ते स्थानीय स्तर पर पुष्टि कर लें।",
  sources: "स्रोत: ",
  officialSources: "स्रोत: ",
  scrollTable: "(पूरी तालिका देखने के लिए बगल में स्क्रॉल करें)",
  captions: {
    "Illustrative image.": "प्रतीकात्मक चित्र।",
    "Illustrative image, not a photograph of this temple.": "प्रतीकात्मक चित्र, इस मंदिर का फ़ोटो नहीं।",
  },
};

/** Labels for a page whose content is shown in `locale` (English unless the content is Hindi). */
export function articleLabels(locale: Locale): ArticleLabels {
  return locale === "hi" ? hi : en;
}
