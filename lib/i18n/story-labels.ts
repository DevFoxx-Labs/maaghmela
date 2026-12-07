/**
 * Words around a "story" page (People and Akhara profiles, the People hub): the parts of the
 * layout that are not content. English and Hindi, like `article-labels.ts`.
 */
import type { Locale } from "./locales.ts";

export type StoryLabels = {
  atAGlance: string;
  jumpTo: string;
  readMore: string;
  showLess: string;
  goodToKnow: string;
  takeCare: string;
  sources: string;
  keepExploring: string;
  checking: string;
  checked: string;
  swipeHint: string;
  lookFor: string;
  goTo: string;
  profiles: (n: number) => string;
};

const en: StoryLabels = {
  atAGlance: "At a glance",
  jumpTo: "Jump to",
  readMore: "Read the rest",
  showLess: "Show less",
  goodToKnow: "Good to know",
  takeCare: "Take care",
  sources: "Sources and corrections",
  keepExploring: "Keep exploring",
  checking: "Details still being checked",
  checked: "Fact-checked",
  swipeHint: "Swipe for more",
  lookFor: "Look for",
  goTo: "Go to",
  profiles: (n) => `${n} profiles`,
};

const hi: StoryLabels = {
  atAGlance: "एक नज़र में",
  jumpTo: "सीधे जाएँ",
  readMore: "आगे पढ़ें",
  showLess: "कम दिखाएँ",
  goodToKnow: "जानने योग्य",
  takeCare: "ध्यान दें",
  sources: "स्रोत और सुधार",
  keepExploring: "आगे देखें",
  checking: "जानकारी की जाँच जारी है",
  checked: "तथ्य जाँचे गए",
  swipeHint: "और देखने के लिए स्वाइप करें",
  lookFor: "पहचान",
  goTo: "किसके पास जाएँ",
  profiles: (n) => `${n} परिचय`,
};

export function storyLabels(locale: Locale): StoryLabels {
  return locale === "hi" ? hi : en;
}
