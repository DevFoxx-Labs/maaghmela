/**
 * Family card texts. The page and form are in English or Hindi; the PRINTED card always shows
 * both, so a police officer or volunteer from anywhere can read it.
 */
import { melaEdition } from "../content/edition.ts";
import type { CardField } from "./card.ts";

export type MakerText = {
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  lead: string;
  privacy: string;
  person: string;
  fields: Record<CardField, { label: string; hint?: string }>;
  phoneInvalid: string;
  needsNameAndPhone: string;
  addPerson: string;
  removePerson: string;
  maxReached: string;
  remember: string;
  rememberHint: string;
  deleteAll: string;
  deleteConfirm: string;
  deleteYes: string;
  deleteNo: string;
  deleted: string;
  print: string;
  printHint: string;
  saveImage: string;
  nothingToPrint: string;
  previewHeading: string;
  noJs: string;
  tipsHeading: string;
  tips: string[];
};

const en: MakerText = {
  metaTitle: `Family Card for Magh Mela ${melaEdition.year}: Print One for Every Child and Elder`,
  description:
    "Make a free family card on your phone for each child and elder: name, family phone, where you stay, meeting point. Print it or save it as an image. Nothing is sent to us.",
  eyebrow: "Safety Desk",
  title: "Family card",
  lead: "If someone gets separated in the crowd, this card in their pocket tells the police or a volunteer whom to call. Make one for every child and every elder, then print it or save it as an image.",
  privacy:
    "The cards are made on your phone. We never receive them. They are deleted when you close this page, unless you tick \"Remember on this phone\".",
  person: "Person {n}",
  fields: {
    name: { label: "Name" },
    phone1: { label: "Family phone number", hint: "Someone who is not with this person in the crowd, if possible." },
    phone2: { label: "Second phone number (optional)" },
    stay: { label: "Where you are staying", hint: "Camp name, sector, tent number or address." },
    meetingPoint: { label: "Meeting point (optional)", hint: "A sign, temple or sector gate everyone knows." },
    languages: { label: "Languages they speak (optional)" },
    medical: { label: "Medical note (optional)", hint: "Allergies, medicines, blood group. Only what helps in an emergency." },
  },
  phoneInvalid: "Check this number: digits only, 6 to 15 of them.",
  needsNameAndPhone: "Add a name and a family phone number to print this card.",
  addPerson: "Add another person",
  removePerson: "Remove",
  maxReached: "You can make up to {n} cards at a time.",
  remember: "Remember on this phone",
  rememberHint: "Keeps the cards in this browser only, so you can print them again. Untick to delete them.",
  deleteAll: "Delete all",
  deleteConfirm: "Delete every card from this page and this phone?",
  deleteYes: "Yes, delete",
  deleteNo: "Cancel",
  deleted: "All cards deleted.",
  print: "Print cards",
  printHint: "Four cards fit on one A4 sheet. Cut along the dotted lines.",
  saveImage: "Save as image",
  nothingToPrint: "Fill in at least one card with a name and a family phone number.",
  previewHeading: "Your cards",
  noJs: "The family card maker needs JavaScript. You can also write the same details on a piece of paper: name, family phone number, where you stay and your meeting point.",
  tipsHeading: "Tips",
  tips: [
    "Put the card in a pocket that won't be emptied, or in a plastic sleeve so it survives the river.",
    "No printer? Save it as an image and show it from your phone, or copy the details onto paper by hand.",
    "Also agree on a meeting point and take a photo of each person in today's clothes.",
  ],
};

const hi: MakerText = {
  metaTitle: `माघ मेला ${melaEdition.year} परिवार कार्ड: हर बच्चे और बुज़ुर्ग के लिए छापें`,
  description:
    "अपने फ़ोन पर हर बच्चे और बुज़ुर्ग के लिए मुफ़्त परिवार कार्ड बनाएँ: नाम, परिवार का फ़ोन, ठहरने की जगह, मिलने की जगह। छापें या चित्र के रूप में सहेजें। हमें कुछ नहीं भेजा जाता।",
  eyebrow: "सुरक्षा केंद्र",
  title: "परिवार कार्ड",
  lead: "भीड़ में कोई बिछड़ जाए तो उसकी जेब में रखा यह कार्ड पुलिस या स्वयंसेवक को बताता है कि किसे फ़ोन करना है। हर बच्चे और हर बुज़ुर्ग के लिए एक कार्ड बनाएँ, फिर छापें या चित्र के रूप में सहेजें।",
  privacy:
    "कार्ड आपके फ़ोन पर ही बनते हैं। हमें ये कभी नहीं मिलते। पेज बंद करने पर ये मिट जाते हैं, जब तक आप \"इस फ़ोन पर याद रखें\" न चुनें।",
  person: "व्यक्ति {n}",
  fields: {
    name: { label: "नाम" },
    phone1: { label: "परिवार का फ़ोन नंबर", hint: "हो सके तो ऐसे व्यक्ति का जो भीड़ में इनके साथ न हो।" },
    phone2: { label: "दूसरा फ़ोन नंबर (वैकल्पिक)" },
    stay: { label: "कहाँ ठहरे हैं", hint: "कैंप का नाम, सेक्टर, टेंट नंबर या पता।" },
    meetingPoint: { label: "मिलने की जगह (वैकल्पिक)", hint: "कोई बोर्ड, मंदिर या सेक्टर गेट जिसे सब पहचानते हों।" },
    languages: { label: "वे कौन-सी भाषाएँ बोलते हैं (वैकल्पिक)" },
    medical: { label: "चिकित्सा नोट (वैकल्पिक)", hint: "एलर्जी, दवाइयाँ, ब्लड ग्रुप। केवल वही जो आपात स्थिति में काम आए।" },
  },
  phoneInvalid: "यह नंबर जाँचें: केवल अंक, 6 से 15 तक।",
  needsNameAndPhone: "यह कार्ड छापने के लिए नाम और परिवार का फ़ोन नंबर लिखें।",
  addPerson: "एक और व्यक्ति जोड़ें",
  removePerson: "हटाएँ",
  maxReached: "आप एक बार में {n} कार्ड तक बना सकते हैं।",
  remember: "इस फ़ोन पर याद रखें",
  rememberHint: "कार्ड केवल इसी ब्राउज़र में रहते हैं, ताकि आप उन्हें फिर छाप सकें। निशान हटाने पर वे मिट जाते हैं।",
  deleteAll: "सब हटाएँ",
  deleteConfirm: "इस पेज और इस फ़ोन से सभी कार्ड हटाएँ?",
  deleteYes: "हाँ, हटाएँ",
  deleteNo: "रद्द करें",
  deleted: "सभी कार्ड हटा दिए गए।",
  print: "कार्ड छापें",
  printHint: "एक A4 पन्ने पर चार कार्ड आते हैं। बिंदु वाली रेखाओं पर काटें।",
  saveImage: "चित्र के रूप में सहेजें",
  nothingToPrint: "कम से कम एक कार्ड में नाम और परिवार का फ़ोन नंबर भरें।",
  previewHeading: "आपके कार्ड",
  noJs: "परिवार कार्ड बनाने के लिए JavaScript चाहिए। आप यही जानकारी काग़ज़ पर भी लिख सकते हैं: नाम, परिवार का फ़ोन नंबर, ठहरने की जगह और मिलने की जगह।",
  tipsHeading: "सुझाव",
  tips: [
    "कार्ड ऐसी जेब में रखें जो खाली न की जाए, या प्लास्टिक की थैली में ताकि नदी में भीगकर ख़राब न हो।",
    "प्रिंटर नहीं है? चित्र के रूप में सहेजकर फ़ोन से दिखाएँ, या जानकारी हाथ से काग़ज़ पर लिख लें।",
    "मिलने की एक जगह भी तय करें और हर व्यक्ति की आज के कपड़ों में एक फ़ोटो ले लें।",
  ],
};

export function makerText(locale: string): MakerText {
  return locale === "hi" ? hi : en;
}
export const makerTexts = { en, hi } as const;

/** Labels printed on every card, in English and Hindi together. */
export const CARD_PRINT_LABELS = {
  heading: `Magh Mela ${melaEdition.year} · Family card`,
  headingHi: "परिवार कार्ड",
  ifFound: "If found, please call · मिलें तो कृपया फ़ोन करें",
  stay: "Staying at · ठहरने की जगह",
  meetingPoint: "Meeting point · मिलने की जगह",
  languages: "Speaks · भाषा",
  medical: "Medical · चिकित्सा",
  help: "Help: 112 · Childline 1098 · Lost and found: any police post",
} as const;
