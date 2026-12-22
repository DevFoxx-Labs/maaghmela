/**
 * Texts for the official updates page and banner, English + Hindi (WP-07, N-6).
 * Hindi needs a human review (G-37), like the other Hindi safety texts.
 */
import type { UpdateKind, UpdateSeverity } from "./model.ts";

export type UpdatesLang = "en" | "hi";

export type UpdatesText = {
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  lead: string;
  groundFirst: string;
  now: string;
  upcoming: string;
  ended: string;
  emptyTitle: string;
  emptyText: string;
  noneUpcoming: string;
  severity: Record<UpdateSeverity, string>;
  kind: Record<UpdateKind, string>;
  where: string;
  when: string;
  until: string;
  starts: string;
  endedAt: string;
  issued: string;
  source: string;
  wholeMela: string;
  hasEnded: string;
  bannerLabel: string;
  bannerMore: string;
  bannerAll: string;
  whereElse: { heading: string; items: string[] };
  feed: string;
  checked: string;
};

const EN: UpdatesText = {
  metaTitle: "Official Updates: Closures, Diversions and Alerts",
  description:
    "Road and bridge closures, traffic diversions, alerts and helpline changes for the Magh Mela, Prayagraj, re-published from official sources with how long they apply.",
  eyebrow: "Help & safety",
  title: "Official updates",
  lead:
    "Closures, diversions, alerts and helpline changes announced by the Mela administration, the police and the railways. Each one shows **who announced it** and **how long it applies**. We are an independent guide: we only re-publish official announcements and never make our own crowd estimates.",
  groundFirst:
    "On the ground, the police and the Mela loudspeaker announcements come first. If they say something different from this page, follow them.",
  now: "In force now",
  upcoming: "Coming up",
  ended: "Ended recently",
  emptyTitle: "No official update is in force right now",
  emptyText:
    "When the Mela administration, the police or the railways announce a closure, a diversion or an alert, it appears here with its source and how long it applies.",
  noneUpcoming: "Nothing announced for later yet.",
  severity: { urgent: "Urgent", important: "Important", info: "Information" },
  kind: {
    closure: "Closure",
    diversion: "Diversion",
    alert: "Alert",
    helpline: "Helpline change",
    transport: "Trains and buses",
    weather: "Weather",
    general: "Notice",
  },
  where: "Where",
  when: "When",
  until: "Until",
  starts: "Starts",
  endedAt: "Ended",
  issued: "Issued",
  source: "Source",
  wholeMela: "Whole Mela area",
  hasEnded: "This update has ended. Check the latest updates.",
  bannerLabel: "Official alert",
  bannerMore: "Details",
  bannerAll: "All official updates",
  whereElse: {
    heading: "Other ways to hear official news",
    items: [
      "**Mela loudspeaker announcements** and the police and volunteers at every crossing.",
      "**Help desks and police posts** in each sector.",
      "**Trains:** call **139** (Rail Madad) for running status and special trains.",
      "**Emergency:** call **112**. See [Help and emergency numbers](/help).",
    ],
  },
  feed: "Follow this page in a feed reader (Atom)",
  checked: "Times are India time (IST).",
};

const HI: UpdatesText = {
  metaTitle: "आधिकारिक सूचनाएँ: रास्ते बंद, डायवर्ज़न और चेतावनी",
  description:
    "माघ मेला, प्रयागराज के लिए सड़क और पुल बंद होने, ट्रैफ़िक डायवर्ज़न, चेतावनी और हेल्पलाइन बदलाव, आधिकारिक स्रोत से, कब तक लागू हैं इसके साथ।",
  eyebrow: "मदद और सुरक्षा",
  title: "आधिकारिक सूचनाएँ",
  lead:
    "मेला प्रशासन, पुलिस और रेलवे की घोषित सूचनाएँ: रास्ते बंद, डायवर्ज़न, चेतावनी और हेल्पलाइन में बदलाव। हर सूचना के साथ लिखा है कि **किसने घोषित की** और **कब तक लागू है**। हम एक स्वतंत्र गाइड हैं: हम केवल आधिकारिक घोषणाएँ दोबारा प्रकाशित करते हैं, भीड़ का अपना कोई अनुमान नहीं देते।",
  groundFirst:
    "मौके पर पुलिस और मेले के लाउडस्पीकर की घोषणाएँ सबसे पहले मानें। अगर वे इस पेज से अलग कुछ कहें, तो उन्हीं का पालन करें।",
  now: "अभी लागू",
  upcoming: "आगे लागू होंगी",
  ended: "हाल में समाप्त",
  emptyTitle: "अभी कोई आधिकारिक सूचना लागू नहीं है",
  emptyText:
    "जब मेला प्रशासन, पुलिस या रेलवे कोई रास्ता बंद, डायवर्ज़न या चेतावनी घोषित करेंगे, वह यहाँ स्रोत और लागू रहने के समय के साथ दिखेगी।",
  noneUpcoming: "आगे के लिए अभी कुछ घोषित नहीं हुआ है।",
  severity: { urgent: "अति आवश्यक", important: "महत्वपूर्ण", info: "जानकारी" },
  kind: {
    closure: "बंद",
    diversion: "डायवर्ज़न",
    alert: "चेतावनी",
    helpline: "हेल्पलाइन बदलाव",
    transport: "ट्रेन और बस",
    weather: "मौसम",
    general: "सूचना",
  },
  where: "कहाँ",
  when: "कब",
  until: "कब तक",
  starts: "शुरू",
  endedAt: "समाप्त",
  issued: "जारी",
  source: "स्रोत",
  wholeMela: "पूरा मेला क्षेत्र",
  hasEnded: "यह सूचना समाप्त हो चुकी है। नई सूचनाएँ देखें।",
  bannerLabel: "आधिकारिक चेतावनी",
  bannerMore: "पूरी जानकारी",
  bannerAll: "सभी आधिकारिक सूचनाएँ",
  whereElse: {
    heading: "आधिकारिक जानकारी के दूसरे रास्ते",
    items: [
      "**मेले के लाउडस्पीकर की घोषणाएँ** और हर चौराहे पर पुलिस व स्वयंसेवक।",
      "हर सेक्टर में **सहायता केंद्र और पुलिस चौकी**।",
      "**ट्रेन:** चलने की स्थिति और स्पेशल ट्रेन के लिए **139** (रेल मदद) पर कॉल करें।",
      "**आपात स्थिति:** **112** पर कॉल करें। देखें [मदद और आपातकालीन नंबर](/help)।",
    ],
  },
  feed: "इस पेज को फ़ीड रीडर में फ़ॉलो करें (Atom)",
  checked: "समय भारतीय समय (IST) में है।",
};

export function updatesText(lang: string): UpdatesText {
  return lang === "hi" ? HI : EN;
}

/** "28 Jan, 6:30 am" in India time, whatever the server's or phone's time zone. */
export function formatIst(ms: number, lang: UpdatesLang): string {
  return new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(ms));
}
