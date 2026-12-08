/**
 * Hindi text for the Help page components (helpline list, who-to-call cards). Keyed by the
 * helpline NUMBER and the card ID, so numbers are never retyped here (they stay in ../help.ts).
 * `pnpm check:safety` fails if a number or card has no Hindi text. Machine-assisted, awaiting review (G-37).
 */
export const helplineTextHi: Record<string, { label: string; description: string }> = {
  "112": { label: "आपातकाल", description: "पुलिस, दमकल और एम्बुलेंस: हर आपात स्थिति के लिए एक नंबर।" },
  "108": { label: "एम्बुलेंस", description: "आपातकालीन चिकित्सा सहायता।" },
  "102": { label: "माँ और शिशु के लिए एम्बुलेंस", description: "गर्भवती महिलाएँ और शिशु।" },
  "101": { label: "दमकल", description: "आग लगने पर।" },
  "1090": { label: "वूमेन पावर लाइन (उत्तर प्रदेश)", description: "महिलाओं के साथ छेड़छाड़ या धमकी।" },
  "181": { label: "महिला हेल्पलाइन", description: "संकट में महिलाओं के लिए सहायता।" },
  "1098": { label: "चाइल्डलाइन", description: "कोई बच्चा जो खो गया हो, घायल हो या ख़तरे में हो।" },
  "14567": { label: "एल्डरलाइन", description: "वरिष्ठ नागरिकों के लिए सहायता।" },
  "139": { label: "रेल मदद", description: "रेलवे पूछताछ, सहायता और शिकायत।" },
  "1930": { label: "साइबर धोखाधड़ी हेल्पलाइन", description: "ऑनलाइन या नकली बुकिंग से धोखा होने पर।" },
};

/** Same order as `melaHelplines` in ../help.ts. */
export const melaHelplineTextHi: { label: string; description: string }[] = [
  { label: "मेला पुलिस नियंत्रण कक्ष", description: "मेला क्षेत्र में पुलिस सहायता।" },
  { label: "खोया-पाया केंद्र", description: "खोए व्यक्ति की सूचना दें या उन्हें ढूँढें।" },
  { label: "मेला केंद्रीय अस्पताल", description: "मेला क्षेत्र में चिकित्सा सहायता।" },
];

export const reportChannelTextHi: Record<string, { situation: string; advice: string; links: Record<string, string> }> = {
  danger: {
    situation: "कोई घायल है, ख़तरे में है, या आग लगी है",
    advice: "112 पर फ़ोन करें। यह पुलिस, दमकल और एम्बुलेंस से जोड़ता है। एम्बुलेंस के लिए 108 पर भी फ़ोन कर सकते हैं।",
    links: {},
  },
  lost: {
    situation: "आपके साथ का कोई खो गया है",
    advice:
      "पहले मिलने की तय जगह पर जाएँ। फिर नज़दीकी खोया-पाया केंद्र या पुलिस चौकी जाकर घोषणा करवाएँ। बच्चा हो तो 1098 पर भी फ़ोन करें। मेले के अपने खोया-पाया नंबर आधिकारिक सूचना से यहाँ जोड़े जाएँगे।",
    links: { "/help/lost": "क्रम से क्या करें" },
  },
  woman: {
    situation: "किसी महिला के साथ छेड़छाड़ हो या वह असुरक्षित महसूस करे",
    advice: "1090 (उत्तर प्रदेश वूमेन पावर लाइन) या 181 पर फ़ोन करें। अभी ख़तरा हो तो 112 पर।",
    links: {},
  },
  camp: {
    situation: "टेंट, बिजली, पानी, शौचालय या कूड़े की समस्या",
    advice:
      "इन्हें मेला प्रशासन अपनी शिकायत सेवा मेला सेवा के ज़रिए ठीक करता है। उसका लिंक और नंबर आधिकारिक सूचना से यहाँ जोड़ा जाएगा। तब तक अपने कैंप संचालक या नज़दीकी मेला सहायता केंद्र या पुलिस चौकी को बताएँ।",
    links: {},
  },
  fraud: {
    situation: "नकली बुकिंग, पैसे की माँग या फ़ोन कॉल से धोखा",
    advice:
      "तुरंत 1930 पर फ़ोन करें: जितनी जल्दी फ़ोन करेंगे, पैसा रुकने की उतनी संभावना है। फिर ऑनलाइन शिकायत करें। किसी को भी OTP न बताएँ, चाहे वह ख़ुद को पुलिस बताए या कहे कि आपका परिजन उसे मिला है।",
    links: { "https://cybercrime.gov.in": "cybercrime.gov.in पर शिकायत करें" },
  },
  phone: {
    situation: "फ़ोन या कागज़ात खो गए या चोरी हो गए",
    advice:
      "नज़दीकी पुलिस चौकी को बताएँ। अपने मोबाइल ऑपरेटर से सिम बंद करवाएँ, फिर भारत सरकार की सेवा संचार साथी पर फ़ोन ब्लॉक करें ताकि कोई और उसे इस्तेमाल न कर सके।",
    links: { "https://sancharsaathi.gov.in": "खोया फ़ोन ब्लॉक करें (संचार साथी)" },
  },
  train: {
    situation: "ट्रेन में या स्टेशन पर समस्या",
    advice: "भारतीय रेल पर सहायता, सुरक्षा और शिकायत के लिए 139 पर फ़ोन करें या रेल मदद इस्तेमाल करें।",
    links: { "https://railmadad.indianrailways.gov.in": "रेल मदद खोलें" },
  },
  blood: {
    situation: "तुरंत ख़ून चाहिए",
    advice:
      "पहले इलाज करने वाले अस्पताल के ब्लड बैंक से पूछें। भारत सरकार के ब्लड बैंक पोर्टल ई-रक्तकोष पर दिखता है कि आपके पास किन ब्लड बैंकों में ख़ून उपलब्ध है।",
    links: { "https://eraktkosh.mohfw.gov.in": "ई-रक्तकोष पर ख़ून ढूँढें" },
  },
  suspicious: {
    situation: "संदिग्ध वस्तु या गतिविधि",
    advice: "उसे न छुएँ। लोगों को दूर हटाएँ, फिर 112 पर फ़ोन करें या नज़दीकी पुलिस चौकी को बताएँ।",
    links: {},
  },
};

/** Fixed words in the Help components. */
export const helpUiText = {
  en: {
    call: "Call",
    callNumber: "Call {number}",
    lostTitle: "Someone is lost?",
    lostBody: "What to do, step by step, and family cards",
    melaHelplines: "Mela helplines",
    toBeAdded: "To be added from the official Mela notice",
    newTab: "(opens in a new tab)",
  },
  hi: {
    call: "फ़ोन करें",
    callNumber: "{number} पर फ़ोन करें",
    lostTitle: "कोई खो गया?",
    lostBody: "क्रम से क्या करें, और परिवार कार्ड",
    melaHelplines: "मेला हेल्पलाइन",
    toBeAdded: "आधिकारिक मेला सूचना से जोड़ा जाएगा",
    newTab: "(नए टैब में खुलता है)",
  },
} as const;
export type HelpUiLang = keyof typeof helpUiText;
