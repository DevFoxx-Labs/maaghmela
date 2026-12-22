/**
 * Printable help material (implementation plan WP-10; problems D12, D15, N07, K12, K13, I10):
 * a pocket help card (8 per A4, cut out) and a help poster (A4 or A3) for camps, stalls, ashrams
 * and help desks. English AND Hindi on the same sheet, so anyone can read it.
 *
 * Numbers come only from lib/content/help.ts (national helplines + official Mela numbers), so a
 * number is typed once. Mela numbers not yet published print as a blank line "to be filled in from
 * the official notice" — never guessed. No QR code until `qrcode` is approved (G-36): the sheets
 * print the web address in large type instead.
 */
import { melaHelplines, nationalHelplines, type Helpline } from "../content/help.ts";
import { helplineTextHi, melaHelplineTextHi } from "../content/hi/help-ui.ts";
import { siteConfig } from "../site-config.ts";

export const PRINT_CARD_PATH = "/print/help-card";
export const PRINT_POSTER_PATH = "/print/help-poster";
export const PRINT_PATHS = [PRINT_CARD_PATH, PRINT_POSTER_PATH] as const;
/** Cards per A4 sheet (2 columns × 4 rows). */
export const CARDS_PER_SHEET = 8;

export type Bi = { en: string; hi: string };
export type PrintNumber = { number: string | null; label: Bi; primary?: boolean };

/** Which national numbers go on the pocket card and the poster, in this order. */
const CARD_NUMBERS = ["112", "108", "1098", "1090", "14567", "1930"] as const;
const POSTER_NUMBERS = ["112", "108", "1098", "1090", "181", "14567", "139", "1930"] as const;

function national(number: string): PrintNumber {
  const h: Helpline | undefined = nationalHelplines.find((x) => x.number === number);
  const hi = helplineTextHi[number];
  if (!h || !hi) throw new Error(`Helpline ${number} is not in nationalHelplines / helplineTextHi`);
  return { number: h.number, label: { en: h.label, hi: hi.label }, primary: h.primary };
}

/** Mela control room and lost-and-found: the official number, or null (prints a blank to fill in). */
function mela(index: 0 | 1 | 2): PrintNumber {
  const h = melaHelplines[index];
  return { number: h.status === "official" ? h.number : null, label: { en: h.label, hi: melaHelplineTextHi[index].label } };
}

export const cardNumbers = (): PrintNumber[] => CARD_NUMBERS.map(national);
export const posterNumbers = (): PrintNumber[] => POSTER_NUMBERS.map(national);
export const melaNumbers = (): PrintNumber[] => [mela(0), mela(1)];

/** "maaghmela.example/help" — the site host + path, shown in large type (no QR yet). */
export function printedAddress(path: string, url = siteConfig.url): string {
  const u = new URL(path, url);
  return `${u.host}${u.pathname}`;
}

export const PRINT_TEXT = {
  card: {
    title: { en: "Help", hi: "मदद" } as Bi,
    blank: { en: "from the official notice", hi: "आधिकारिक सूचना से भरें" } as Bi,
    lost: {
      en: "Lost? Stay where you are. Go to a police officer or help desk.",
      hi: "खो गए? वहीं रुकें। पुलिस या सहायता केंद्र पर जाएँ।",
    } as Bi,
    free: { en: "Real help is free. Never pay or share an OTP.", hi: "असली मदद मुफ़्त है। पैसे या OTP कभी न दें।" } as Bi,
  },
  poster: {
    title: { en: "Help and emergency numbers", hi: "मदद और आपातकालीन नंबर" } as Bi,
    call112: { en: "Any emergency: call 112", hi: "कोई भी आपात स्थिति: 112 पर कॉल करें" } as Bi,
    melaHeading: { en: "Mela numbers", hi: "मेले के नंबर" } as Bi,
    blank: { en: "Write in from the official Mela notice", hi: "आधिकारिक मेला सूचना से लिखें" } as Bi,
    lostHeading: { en: "If someone is lost", hi: "अगर कोई खो जाए" } as Bi,
    lostSteps: [
      { en: "Go to your meeting point.", hi: "मिलने की तय जगह पर जाएँ।" },
      { en: "Tell the nearest police post or lost-and-found centre. Ask for an announcement.", hi: "नज़दीकी पुलिस चौकी या खोया-पाया केंद्र को बताएँ। घोषणा करवाएँ।" },
      { en: "A lost child: also call 1098 or 112.", hi: "बच्चा खोया हो: 1098 या 112 पर भी कॉल करें।" },
    ] as Bi[],
    safetyHeading: { en: "Stay safe", hi: "सुरक्षित रहें" } as Bi,
    safety: [
      { en: "Never bathe alone. Stay inside the barricades.", hi: "कभी अकेले स्नान न करें। बैरिकेड के अंदर रहें।" },
      { en: "If the crowd pushes: arms in front of your chest, move sideways to the edge.", hi: "भीड़ धक्का दे तो: बाँहें छाती के सामने, किनारे की ओर तिरछे बढ़ें।" },
      { en: "Follow the police. Real help is free: never pay or share an OTP.", hi: "पुलिस का पालन करें। असली मदद मुफ़्त है: पैसे या OTP कभी न दें।" },
    ] as Bi[],
    more: { en: "More help, in your language:", hi: "और मदद, अपनी भाषा में:" } as Bi,
    independent: {
      en: "Independent visitor guide, not an official Mela notice.",
      hi: "स्वतंत्र यात्री गाइड, आधिकारिक मेला सूचना नहीं।",
    } as Bi,
  },
  screen: {
    en: {
      cardTitle: "Pocket help card",
      cardLead:
        "Print this sheet, cut out the 8 cards and give one to everyone in your group, or put them up in your camp. English and Hindi on every card. Mela numbers that are not published yet print as a blank line: write them in from the official notice.",
      posterTitle: "Help poster",
      posterLead:
        "For camps, stalls, ashrams and help desks: emergency numbers, what to do if someone is lost, and basic safety, in English and Hindi on one sheet. Print on A4, or on A3 for a wall.",
      printA4: "Print (A4)",
      printA3: "Print (A3)",
      print: "Print",
      tips: "In the print window, turn off “Headers and footers” and keep the scale at 100%. Use thick paper if you can.",
      preview: "Preview",
    },
    hi: {
      cardTitle: "जेब में रखने का मदद कार्ड",
      cardLead:
        "यह पेज प्रिंट करें, 8 कार्ड काटें और अपने समूह में सबको एक-एक दें, या शिविर में लगाएँ। हर कार्ड पर अंग्रेज़ी और हिन्दी। जो मेला नंबर अभी प्रकाशित नहीं हुए, उनकी जगह खाली लाइन छपेगी: उन्हें आधिकारिक सूचना से भरें।",
      posterTitle: "मदद का पोस्टर",
      posterLead:
        "शिविरों, दुकानों, आश्रमों और सहायता केंद्रों के लिए: आपातकालीन नंबर, किसी के खो जाने पर क्या करें, और ज़रूरी सुरक्षा, एक ही पेज पर अंग्रेज़ी और हिन्दी में। A4 पर, या दीवार के लिए A3 पर प्रिंट करें।",
      printA4: "प्रिंट (A4)",
      printA3: "प्रिंट (A3)",
      print: "प्रिंट",
      tips: "प्रिंट विंडो में “Headers and footers” बंद करें और स्केल 100% रखें। हो सके तो मोटा काग़ज़ लें।",
      preview: "झलक",
    },
  },
} as const;

export type PrintScreenText = (typeof PRINT_TEXT.screen)["en"];
