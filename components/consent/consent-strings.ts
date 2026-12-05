import type { Lang } from "@/lib/legal/types";

/** UI strings for the cookie banner and preferences dialog (EN + HI). */
export const consentStrings: Record<
  Lang,
  {
    bannerTitle: string;
    bannerBody: (labels: string) => string;
    rejectAll: string;
    acceptAll: string;
    customize: string;
    closeReject: string;
    prefsTitle: string;
    prefsIntro: string;
    noOptional: string;
    alwaysOn: string;
    save: string;
    close: string;
    policyLink: string;
    savedAt: (when: string) => string;
  }
> = {
  en: {
    bannerTitle: "Your cookie choices",
    bannerBody: (labels) =>
      `We'd like to use optional cookies for: ${labels}. They stay off unless you allow them. You can change your choice at any time in Cookie preferences.`,
    rejectAll: "Reject all",
    acceptAll: "Accept all",
    customize: "Customize",
    closeReject: "Close and reject optional cookies",
    prefsTitle: "Cookie preferences",
    prefsIntro: "Choose which optional cookies we may use. Strictly necessary cookies are always on because the website needs them.",
    noOptional:
      "This website doesn't use any optional cookies at the moment, so there is nothing to switch on or off. If we ever add some, we will ask you first.",
    alwaysOn: "Always on",
    save: "Save my choices",
    close: "Close",
    policyLink: "Read the Cookie Policy",
    savedAt: (when) => `Your choice was saved on ${when}.`,
  },
  hi: {
    bannerTitle: "आपकी कुकी पसंद",
    bannerBody: (labels) =>
      `हम इनके लिए वैकल्पिक कुकी का उपयोग करना चाहते हैं: ${labels}। आपकी अनुमति के बिना ये बंद रहती हैं। आप कुकी प्राथमिकताओं में कभी भी अपनी पसंद बदल सकते हैं।`,
    rejectAll: "सभी अस्वीकार करें",
    acceptAll: "सभी स्वीकार करें",
    customize: "अपने अनुसार चुनें",
    closeReject: "बंद करें और वैकल्पिक कुकी अस्वीकार करें",
    prefsTitle: "कुकी प्राथमिकताएँ",
    prefsIntro: "चुनें कि हम कौन-सी वैकल्पिक कुकी उपयोग कर सकते हैं। अनिवार्य कुकी हमेशा चालू रहती हैं क्योंकि वेबसाइट को इनकी ज़रूरत है।",
    noOptional:
      "यह वेबसाइट अभी कोई वैकल्पिक कुकी उपयोग नहीं करती, इसलिए चालू या बंद करने के लिए कुछ नहीं है। यदि हम कभी जोड़ेंगे, तो पहले आपसे पूछेंगे।",
    alwaysOn: "हमेशा चालू",
    save: "मेरी पसंद सहेजें",
    close: "बंद करें",
    policyLink: "कुकी नीति पढ़ें",
    savedAt: (when) => `आपकी पसंद ${when} को सहेजी गई।`,
  },
};
