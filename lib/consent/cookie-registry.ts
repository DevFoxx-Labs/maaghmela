/**
 * Every cookie / storage key the website sets or lets a third party set.
 * ONE list: the Cookie Policy table and the cookie banner both read it.
 *
 * Adding a tracker, embed or SDK = add its items here (category, purpose, lifetime),
 * bump COOKIE_POLICY_VERSION (visitors are asked again) and update the Privacy Notice
 * processors list in the same change. The banner appears automatically as soon as any
 * optional category has items. scripts/check-legal.ts fails while an optional category
 * has items but the server consent ledger is not ready (gap G-14).
 */
import type { Lang } from "../legal/types.ts";
import { LOCALE_COOKIE } from "../i18n/locales.ts";
import { THEME_KEY } from "../theme/color-scheme.ts";

export type StorageItem = {
  name: string;
  provider: string;
  kind: "cookie" | "localStorage" | "sessionStorage" | "cacheStorage";
  purpose: Record<Lang, string>;
  lifetime: Record<Lang, string>;
};

export type CookieCategory = {
  id: "necessary" | "analytics" | "media";
  required: boolean;
  label: Record<Lang, string>;
  description: Record<Lang, string>;
  items: StorageItem[];
};

/** Bump when items or categories change, so stored choices are asked again. */
export const COOKIE_POLICY_VERSION = "2026-12-08";

export const CONSENT_COOKIE = "mm_consent";

/** localStorage key for the "My camp" spot on the Mela map (device only, user-requested). */
export const MAP_CAMP_KEY = "mm_map_camp";

/** localStorage key for family cards (WP-03): only if the visitor ticks "Remember on this phone". */
export const FAMILY_CARDS_KEY = "mm_family_cards";

/** Cache Storage used by the offline service worker (public/sw.js, WP-01). Public pages and map only. */
export const OFFLINE_CACHE_NAMES = "mm-pages-v1, mm-static-v1, mm-images-v1, mm-meta-v1, mm-tiles-<map build>";

/** Flip to true only when POST /api/consent writes to the append-only ledger (G-14). */
export const CONSENT_LEDGER_READY = false;

export const cookieCategories: CookieCategory[] = [
  {
    id: "necessary",
    required: true,
    label: { en: "Strictly necessary", hi: "अनिवार्य" },
    description: {
      en: "Needed for the website to work and to remember your cookie choices. These cannot be switched off.",
      hi: "वेबसाइट चलाने और आपकी कुकी पसंद याद रखने के लिए ज़रूरी। इन्हें बंद नहीं किया जा सकता।",
    },
    items: [
      {
        name: CONSENT_COOKIE,
        provider: "This website",
        kind: "cookie",
        purpose: {
          en: "Remembers your cookie choices (which optional categories you allowed) and the policy version you saw. Set only after you make a choice.",
          hi: "आपकी कुकी पसंद (कौन-सी वैकल्पिक श्रेणियाँ आपने अनुमति दीं) और आपने कौन-सा नीति संस्करण देखा, यह याद रखती है। आपके चुनाव करने के बाद ही लगती है।",
        },
        lifetime: { en: "12 months", hi: "12 महीने" },
      },
      {
        name: LOCALE_COOKIE,
        provider: "This website",
        kind: "cookie",
        purpose: {
          en: "Remembers the language you picked in the language menu, so the website opens in that language when you come back. Set only when you pick a language.",
          hi: "भाषा मेन्यू में आपकी चुनी हुई भाषा याद रखती है, ताकि अगली बार वेबसाइट उसी भाषा में खुले। केवल तब लगती है जब आप कोई भाषा चुनते हैं।",
        },
        lifetime: { en: "12 months", hi: "12 महीने" },
      },
      {
        name: MAP_CAMP_KEY,
        provider: "This website",
        kind: "localStorage",
        purpose: {
          en: "Remembers the spot you saved as \"My camp\" in the Mela Atlas (our map page), so you can find your way back. Set only when you tap \"Save as my camp\". It stays on your device and is never sent to us.",
          hi: "मेला मानचित्र पर आपके द्वारा \"मेरा कैंप\" के रूप में सहेजी गई जगह याद रखती है, ताकि आप वापस रास्ता ढूँढ सकें। केवल तब लगती है जब आप \"मेरे कैंप के रूप में सहेजें\" दबाते हैं। यह आपके डिवाइस पर रहती है और हमें कभी नहीं भेजी जाती।",
        },
        lifetime: {
          en: "Until you tap \"Remove my camp\" or clear your browser data",
          hi: "जब तक आप \"मेरा कैंप हटाएँ\" न दबाएँ या ब्राउज़र डेटा न मिटाएँ",
        },
      },
      {
        name: OFFLINE_CACHE_NAMES,
        provider: "This website",
        kind: "cacheStorage",
        purpose: {
          en: "Offline copy: public pages of this guide (Help, snan dates, guides, the map page) and, only if you tap \"Save map for offline\", the Mela map. It lets these pages open when your phone has no signal. It holds no personal data and nothing in it is sent to us.",
          hi: "ऑफ़लाइन कॉपी: इस गाइड के सार्वजनिक पेज (मदद, स्नान तिथियाँ, गाइड, नक्शे का पेज) और, केवल तब जब आप \"नक्शा ऑफ़लाइन के लिए सहेजें\" दबाएँ, मेले का नक्शा। इससे ये पेज बिना नेटवर्क के भी खुलते हैं। इसमें कोई व्यक्तिगत जानकारी नहीं होती और इसमें से कुछ भी हमें नहीं भेजा जाता।",
        },
        lifetime: {
          en: "Pages are refreshed when you visit and old versions are removed automatically. The saved map stays until you tap \"Remove saved map\" or clear your browser data.",
          hi: "आपके आने पर पेज ताज़ा होते हैं और पुराने संस्करण अपने आप हटते हैं। सहेजा नक्शा तब तक रहता है जब तक आप \"सहेजा नक्शा हटाएँ\" न दबाएँ या ब्राउज़र डेटा न मिटाएँ।",
        },
      },
      {
        name: FAMILY_CARDS_KEY,
        provider: "This website",
        kind: "localStorage",
        purpose: {
          en: "Keeps the family cards you made (names, family phone numbers, where you stay, meeting point, languages and any medical note you typed), so you can print them again. Set only if you tick \"Remember on this phone\". It stays on your device and is never sent to us.",
          hi: "आपके बनाए परिवार कार्ड (नाम, परिवार के फ़ोन नंबर, ठहरने की जगह, मिलने की जगह, भाषाएँ और कोई चिकित्सा नोट जो आपने लिखा) रखती है, ताकि आप उन्हें फिर से छाप सकें। केवल तब लगती है जब आप \"इस फ़ोन पर याद रखें\" चुनें। यह आपके डिवाइस पर रहती है और हमें कभी नहीं भेजी जाती।",
        },
        lifetime: {
          en: "Until you untick \"Remember on this phone\", tap \"Delete all\" or clear your browser data",
          hi: "जब तक आप \"इस फ़ोन पर याद रखें\" का निशान न हटाएँ, \"सब हटाएँ\" न दबाएँ या ब्राउज़र डेटा न मिटाएँ",
        },
      },
      {
        name: THEME_KEY,
        provider: "This website",
        kind: "localStorage",
        purpose: {
          en: "Remembers whether you chose the light or dark look with the sun/moon button, when it differs from your device setting. Set only when you tap that button. It stays on your device and is never sent to us.",
          hi: "सूरज/चाँद बटन से आपने हल्का या गहरा रूप चुना, यह याद रखती है, जब वह आपके डिवाइस की सेटिंग से अलग हो। केवल तब लगती है जब आप वह बटन दबाते हैं। यह आपके डिवाइस पर रहती है और हमें कभी नहीं भेजी जाती।",
        },
        lifetime: {
          en: "Until you switch back to your device's setting or clear your browser data",
          hi: "जब तक आप फिर से डिवाइस की सेटिंग वाला रूप न चुनें या ब्राउज़र डेटा न मिटाएँ",
        },
      },
      {
        name: "mm_session",
        provider: "This website",
        kind: "cookie",
        purpose: {
          en: "Keeps a shop owner or our staff signed in to the shops directory. Set only when you sign in with a one-time code; visitors who don't sign in never get it. It holds a random code, not your number or name.",
          hi: "दुकानदार या हमारे स्टाफ़ को दुकान निर्देशिका में साइन-इन रखती है। केवल तब लगती है जब आप एक बार के कोड से साइन इन करते हैं; साइन-इन न करने वाले श्रद्धालुओं को यह कभी नहीं लगती। इसमें एक रैंडम कोड होता है, आपका नंबर या नाम नहीं।",
        },
        lifetime: {
          en: "30 days for shop owners, 12 hours for staff, or until you sign out",
          hi: "दुकानदारों के लिए 30 दिन, स्टाफ़ के लिए 12 घंटे, या जब तक आप साइन आउट न करें",
        },
      },
    ],
  },
  {
    id: "analytics",
    required: false,
    label: { en: "Analytics", hi: "एनालिटिक्स" },
    description: {
      en: "Help us understand how the guide is used so we can improve it.",
      hi: "यह समझने में मदद करती हैं कि गाइड का उपयोग कैसे होता है, ताकि हम इसे बेहतर बना सकें।",
    },
    items: [],
  },
  {
    id: "media",
    required: false,
    label: { en: "Embedded media and maps", hi: "एम्बेडेड मीडिया और मानचित्र" },
    description: {
      en: "Videos and maps served by other companies, which may set their own cookies.",
      hi: "दूसरी कंपनियों द्वारा दिखाए जाने वाले वीडियो और मानचित्र, जो अपनी कुकी लगा सकते हैं।",
    },
    items: [],
  },
];

/** Optional categories that are actually in use (have at least one item). */
export const activeOptionalCategories = cookieCategories.filter(
  (c) => !c.required && c.items.length > 0,
);
