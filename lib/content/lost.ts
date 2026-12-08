/**
 * "Someone is lost" flow (implementation plan WP-02; problems I01–I07, E09, K01, N12).
 * English + Hindi. We route people to the OFFICIAL lost-and-found system (police, Khoya-Paya
 * centres, 1098, 112); we never collect missing-person reports or photos ourselves
 * (solution-plan §6: children's data, trafficking and fake-finder fraud risk).
 * Numbers come from lib/content/help.ts only, so each is typed once.
 */
import { melaEdition } from "./edition.ts";
import { melaHelplines, nationalHelplines } from "./help.ts";
import type { Sourced } from "./sourced.ts";

export const LOST_PATH = "/help/lost";
export const FAMILY_CARD_PATH = "/family-card";
export const LOST_UPDATED = "2026-12-08";
export const LOST_LOCALES = ["en", "hi"] as const;
export type LostLocale = (typeof LOST_LOCALES)[number];

/** Text with **bold** and [label](/path) only (lib/legal/inline.ts syntax). */
export type LostStep = { title: string; text: string; calls?: string[] };

export type LostText = {
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  lead: string;
  jumpSomeone: string;
  jumpMe: string;
  someone: { heading: string; steps: LostStep[] };
  tellThem: { heading: string; items: string[] };
  fraud: { title: string; text: string };
  me: { heading: string; intro: string; steps: LostStep[]; shareHeading: string };
  before: { heading: string; items: string[] };
  khoyaPaya: string;
  khoyaPayaPending: string;
  callLabel: string;
};

/** The official Khoya-Paya number once published (null until then; see help.ts). */
export const khoyaPaya: { number: string | null } & Sourced = melaHelplines[1];

const n = (num: string) => {
  if (!nationalHelplines.some((h) => h.number === num)) throw new Error(`${num} is not a known helpline`);
  return num;
};

const en: LostText = {
  metaTitle: `Lost at Magh Mela ${melaEdition.year}? What to Do, Step by Step`,
  description:
    "Someone in your group is lost at the Magh Mela, or you are lost yourself? Simple steps: meeting point, lost-and-found (Khoya-Paya) centre, 112 and 1098, announcements.",
  eyebrow: "Safety Desk",
  title: "Someone is lost? What to do, step by step",
  lead: "The Mela has **lost-and-found (Khoya-Paya) centres** and a public announcement system to bring families back together. Stay calm and follow these steps. In danger, call **112** at once.",
  jumpSomeone: "Someone in my group is lost",
  jumpMe: "I am lost",
  someone: {
    heading: "Someone in my group is lost",
    steps: [
      {
        title: "Go to your meeting point",
        text: "Go to the place your group agreed on and wait there for a while. The other person may be on the way. If you can, leave one person there while others look for help.",
      },
      {
        title: "Go to the nearest lost-and-found centre or police post",
        text: "Any police officer or Mela volunteer can take you to the nearest **lost-and-found (Khoya-Paya) centre**. They make announcements across the Mela and keep a list of people who have been found.",
      },
      {
        title: "Call for help",
        text: "For a **child**, call **1098** (Childline). For an **elderly person**, call **14567** (Elderline). In any danger, call **112**.",
        calls: [n("1098"), n("14567"), n("112")],
      },
      {
        title: "Ask for an announcement",
        text: "Give the centre the details listed below. Show a photo on your phone if you have one.",
      },
      {
        title: "Stay reachable",
        text: "Keep your phone charged and switched on, and stay at the centre or meeting point if you can. When the person is found, tell the centre so they stop the search.",
      },
    ],
  },
  tellThem: {
    heading: "What to tell the centre",
    items: [
      "Name and age",
      "Clothes and their colours, and anything they carry",
      "Language they speak",
      "Where and when you last saw them",
      "Your name, phone number and where you are staying",
    ],
  },
  fraud: {
    title: "Real help is free",
    text: "Never pay anyone, and never share an OTP, with someone who calls to say they have found your family member. The police and the lost-and-found centres never ask for money. If someone does, call **1930**.",
  },
  me: {
    heading: "I am lost",
    intro: "Show this screen to a police officer or a volunteer.",
    steps: [
      { title: "Stay where you are", text: "Don't keep walking. It is easier for your family to find you if you stay in one place." },
      {
        title: "Go to a police officer, volunteer or lost-and-found centre",
        text: "Tell them your name and where you are staying. Show them your **family card** if you have one.",
      },
      { title: "Call your family", text: "Call the number on your family card. If you have no number, call **112**.", calls: [n("112")] },
    ],
    shareHeading: "Send your location to your family",
  },
  before: {
    heading: "Before you go into the crowd",
    items: [
      "Make a **[family card](/family-card)** for every child and elder and put it in their pocket.",
      "Agree on one meeting point everyone can find: a sign, temple or sector gate.",
      "Take a photo of each person in today's clothes.",
      "Save the **[Mela map](/map)** on your phone, and open this page once so it works without signal.",
    ],
  },
  khoyaPaya: "Mela lost-and-found (Khoya-Paya)",
  khoyaPayaPending: "Its number will be added here from the official Mela notice.",
  callLabel: "Call",
};

const hi: LostText = {
  metaTitle: `माघ मेला ${melaEdition.year} में कोई खो गया? क्या करें, क्रम से`,
  description:
    "माघ मेले में आपके साथ का कोई खो गया है, या आप खुद रास्ता भटक गए हैं? आसान कदम: मिलने की जगह, खोया-पाया केंद्र, 112 और 1098, घोषणा।",
  eyebrow: "सुरक्षा केंद्र",
  title: "कोई खो गया? क्या करें, क्रम से",
  lead: "बिछड़े परिवारों को मिलाने के लिए मेले में **खोया-पाया केंद्र** और सार्वजनिक घोषणा की व्यवस्था होती है। घबराएँ नहीं, ये कदम उठाएँ। ख़तरा हो तो तुरंत **112** पर फ़ोन करें।",
  jumpSomeone: "मेरे साथ का कोई खो गया है",
  jumpMe: "मैं खो गया/गई हूँ",
  someone: {
    heading: "मेरे साथ का कोई खो गया है",
    steps: [
      {
        title: "मिलने की तय जगह पर जाएँ",
        text: "जिस जगह पर आपके समूह ने मिलना तय किया था, वहाँ जाकर कुछ देर रुकें। हो सकता है वह व्यक्ति वहीं आ रहा हो। हो सके तो एक व्यक्ति वहीं रुके और बाकी मदद लेने जाएँ।",
      },
      {
        title: "नज़दीकी खोया-पाया केंद्र या पुलिस चौकी जाएँ",
        text: "कोई भी पुलिसकर्मी या मेला स्वयंसेवक आपको नज़दीकी **खोया-पाया केंद्र** तक ले जा सकता है। वे पूरे मेले में घोषणा करते हैं और मिले हुए लोगों की सूची रखते हैं।",
      },
      {
        title: "मदद के लिए फ़ोन करें",
        text: "**बच्चे** के लिए **1098** (चाइल्डलाइन) पर फ़ोन करें। **बुज़ुर्ग** के लिए **14567** (एल्डरलाइन)। किसी भी ख़तरे में **112** पर।",
        calls: [n("1098"), n("14567"), n("112")],
      },
      {
        title: "घोषणा करवाएँ",
        text: "केंद्र को नीचे लिखी जानकारी दें। फ़ोन में फ़ोटो हो तो दिखाएँ।",
      },
      {
        title: "फ़ोन पर उपलब्ध रहें",
        text: "फ़ोन चार्ज और चालू रखें, और हो सके तो केंद्र या मिलने की जगह पर ही रहें। व्यक्ति मिल जाए तो केंद्र को बताएँ ताकि वे खोज रोक दें।",
      },
    ],
  },
  tellThem: {
    heading: "केंद्र को क्या बताएँ",
    items: [
      "नाम और उम्र",
      "कपड़े और उनके रंग, और साथ में क्या है",
      "वह कौन-सी भाषा बोलते हैं",
      "आपने उन्हें आख़िरी बार कहाँ और कब देखा",
      "आपका नाम, फ़ोन नंबर और आप कहाँ ठहरे हैं",
    ],
  },
  fraud: {
    title: "असली मदद मुफ़्त होती है",
    text: "जो फ़ोन करके कहे कि उसे आपके परिवार का सदस्य मिला है, उसे कभी पैसे न दें और OTP न बताएँ। पुलिस और खोया-पाया केंद्र कभी पैसे नहीं माँगते। कोई माँगे तो **1930** पर फ़ोन करें।",
  },
  me: {
    heading: "मैं खो गया/गई हूँ",
    intro: "यह स्क्रीन किसी पुलिसकर्मी या स्वयंसेवक को दिखाएँ।",
    steps: [
      { title: "जहाँ हैं वहीं रुकें", text: "चलते न रहें। एक जगह रुके रहने पर परिवार के लिए आपको ढूँढना आसान होता है।" },
      {
        title: "किसी पुलिसकर्मी, स्वयंसेवक या खोया-पाया केंद्र पर जाएँ",
        text: "उन्हें अपना नाम और ठहरने की जगह बताएँ। **परिवार कार्ड** हो तो दिखाएँ।",
      },
      { title: "परिवार को फ़ोन करें", text: "परिवार कार्ड पर लिखे नंबर पर फ़ोन करें। कोई नंबर न हो तो **112** पर।", calls: [n("112")] },
    ],
    shareHeading: "परिवार को अपनी जगह भेजें",
  },
  before: {
    heading: "भीड़ में जाने से पहले",
    items: [
      "हर बच्चे और बुज़ुर्ग के लिए **[परिवार कार्ड](/family-card)** बनाकर उनकी जेब में रखें।",
      "मिलने की एक जगह तय करें जिसे सब पहचानते हों: कोई बोर्ड, मंदिर या सेक्टर गेट।",
      "हर व्यक्ति की आज के कपड़ों में एक फ़ोटो ले लें।",
      "**[मेले का नक्शा](/map)** फ़ोन में सहेज लें, और यह पेज एक बार खोल लें ताकि बिना नेटवर्क के भी चले।",
    ],
  },
  khoyaPaya: "मेला खोया-पाया केंद्र",
  khoyaPayaPending: "इसका नंबर आधिकारिक मेला सूचना से यहाँ जोड़ा जाएगा।",
  callLabel: "फ़ोन करें",
};

export function lostText(locale: string): LostText {
  return locale === "hi" ? hi : en;
}

export const lostTexts = { en, hi } as const;
