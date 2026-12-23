/**
 * Shops directory UI text in English and Hindi (the two languages the shop pages ship in first;
 * other site languages show English with the usual "not yet translated" note — gap G-35).
 */
import type { VerificationLevel } from "./types.ts";

export type ShopLang = "en" | "hi";

export const shopLang = (locale: string): ShopLang => (locale === "hi" ? "hi" : "en");

const en = {
  section: "Mela Bazaar",
  title: "Shops and stalls at the Magh Mela",
  lead: "Find puja samagri, prasad, food, blankets, malas, books and services in the Mela area. Listings are free for shop owners and checked by our team before they appear.",
  metaTitle: "Magh Mela shops and stalls directory",
  metaDescription: "Find shops and stalls at the Magh Mela, Prayagraj: puja samagri, prasad, food, blankets, malas, books and services, with sector and landmark.",
  searchLabel: "Search shops",
  searchPlaceholder: "Shop name or what you need, e.g. rudraksh",
  search: "Search",
  all: "All",
  results: (n: number) => (n === 1 ? "1 shop" : `${n} shops`),
  none: "No shops match yet. Try another word or category.",
  empty: "No shops are listed yet. Shop owners are joining now; please check again soon.",
  off: "The shops directory opens soon. Shop owners can join from the day it opens.",
  unavailable: "The shops directory is not available right now. Please try again in a few minutes.",
  prev: "Previous",
  next: "Next",
  page: (p: number, of: number) => `Page ${p} of ${of}`,
  where: "Where",
  sells: "What they sell",
  hours: "Open",
  languages: "Languages spoken",
  showNumber: "Show phone number",
  call: "Call",
  whatsapp: "WhatsApp",
  onMap: "Show on the Mela map",
  report: "Report this shop",
  noPhone: "This shop has not shared a phone number. Ask for it at the stall.",
  levels: {
    listed: "Details from the shop owner",
    field_visited: "Visited by our team",
    allotment_matched: "Matches the Mela allotment list",
  } satisfies Record<VerificationLevel, string>,
  levelHelp: "Our team checked this listing before it appeared. The badge says what we checked; it is not a guarantee of goods or prices.",
  noAdvance: "Never pay an advance to a shop you have not seen. We never take payments for shops.",
  updated: "Last updated",
  forShopOwners: "Have a shop or stall at the Mela?",
  joinCta: "List your shop free",
  joinSoon: "Opens soon",
  joinLead: "Sign in with your mobile number. Our team checks your listing, then visitors can find you.",
} as const;

type Labels = { [K in keyof typeof en]: (typeof en)[K] extends (...a: infer A) => string ? (...a: A) => string : (typeof en)[K] extends string ? string : Record<VerificationLevel, string> };

const hi: Labels = {
  section: "मेला बाज़ार",
  title: "माघ मेले की दुकानें और स्टॉल",
  lead: "मेला क्षेत्र में पूजा सामग्री, प्रसाद, भोजन, कंबल, माला, किताबें और सेवाएँ ढूँढें। दुकानदारों के लिए लिस्टिंग मुफ़्त है और दिखने से पहले हमारी टीम उसे जाँचती है।",
  metaTitle: "माघ मेला दुकानें और स्टॉल",
  metaDescription: "माघ मेला, प्रयागराज की दुकानें और स्टॉल ढूँढें: पूजा सामग्री, प्रसाद, भोजन, कंबल, माला, किताबें और सेवाएँ, सेक्टर और पहचान की जगह के साथ।",
  searchLabel: "दुकानें खोजें",
  searchPlaceholder: "दुकान का नाम या आपको क्या चाहिए, जैसे रुद्राक्ष",
  search: "खोजें",
  all: "सभी",
  results: (n: number) => `${n} दुकानें`,
  none: "अभी कोई दुकान मेल नहीं खाती। कोई दूसरा शब्द या श्रेणी आज़माएँ।",
  empty: "अभी कोई दुकान सूची में नहीं है। दुकानदार जुड़ रहे हैं; कृपया जल्द फिर देखें।",
  off: "दुकान निर्देशिका जल्द खुलेगी। खुलने के दिन से दुकानदार जुड़ सकेंगे।",
  unavailable: "दुकान निर्देशिका अभी उपलब्ध नहीं है। कृपया कुछ मिनट बाद फिर कोशिश करें।",
  prev: "पिछला",
  next: "अगला",
  page: (p: number, of: number) => `पेज ${p} / ${of}`,
  where: "कहाँ",
  sells: "क्या मिलता है",
  hours: "खुलने का समय",
  languages: "बोली जाने वाली भाषाएँ",
  showNumber: "फ़ोन नंबर दिखाएँ",
  call: "कॉल करें",
  whatsapp: "WhatsApp",
  onMap: "मेला मानचित्र पर देखें",
  report: "इस दुकान की शिकायत करें",
  noPhone: "इस दुकान ने फ़ोन नंबर साझा नहीं किया है। स्टॉल पर पूछें।",
  levels: {
    listed: "दुकानदार की दी हुई जानकारी",
    field_visited: "हमारी टीम ने देखा",
    allotment_matched: "मेला आवंटन सूची से मेल खाता है",
  },
  levelHelp: "दिखने से पहले हमारी टीम ने यह लिस्टिंग जाँची। बैज बताता है कि हमने क्या जाँचा; यह सामान या क़ीमत की गारंटी नहीं है।",
  noAdvance: "जिस दुकान को आपने देखा नहीं, उसे कभी एडवांस न दें। हम दुकानों के लिए कभी भुगतान नहीं लेते।",
  updated: "अंतिम अपडेट",
  forShopOwners: "क्या मेले में आपकी दुकान या स्टॉल है?",
  joinCta: "अपनी दुकान मुफ़्त जोड़ें",
  joinSoon: "जल्द शुरू होगा",
  joinLead: "अपने मोबाइल नंबर से साइन इन करें। हमारी टीम आपकी लिस्टिंग जाँचती है, फिर श्रद्धालु आपको ढूँढ सकते हैं।",
};

export const shopLabels: Record<ShopLang, Labels> = { en: en as unknown as Labels, hi };

export const LANGUAGE_NAMES: Record<string, { en: string; hi: string }> = {
  hi: { en: "Hindi", hi: "हिन्दी" },
  en: { en: "English", hi: "अंग्रेज़ी" },
  bho: { en: "Bhojpuri", hi: "भोजपुरी" },
  awa: { en: "Awadhi", hi: "अवधी" },
  bn: { en: "Bengali", hi: "बांग्ला" },
  mr: { en: "Marathi", hi: "मराठी" },
  gu: { en: "Gujarati", hi: "गुजराती" },
  pa: { en: "Punjabi", hi: "पंजाबी" },
  ta: { en: "Tamil", hi: "तमिल" },
  te: { en: "Telugu", hi: "तेलुगु" },
  kn: { en: "Kannada", hi: "कन्नड़" },
  ml: { en: "Malayalam", hi: "मलयालम" },
  or: { en: "Odia", hi: "ओड़िया" },
  ne: { en: "Nepali", hi: "नेपाली" },
};
