/**
 * Help & SOS page. National helpline numbers are public government numbers.
 * Mela-specific numbers (control room, lost-and-found centres) are FACTS from the official
 * Mela notice: they stay null until the owner supplies them, and the page says so.
 */
import { melaEdition } from "./edition.ts";
import type { Guide } from "./types.ts";
import { sections } from "./sections.ts";
import type { Sourced } from "./sourced.ts";

export type Helpline = {
  /** Digits only (plus an optional leading +): used for the tel: link. */
  number: string;
  label: string;
  description: string;
  /** Shown first and larger. */
  primary?: boolean;
};

export const nationalHelplines: Helpline[] = [
  { number: "112", label: "Emergency", description: "Police, fire and ambulance: one number for any emergency.", primary: true },
  { number: "108", label: "Ambulance", description: "Emergency medical help." },
  { number: "102", label: "Ambulance for mothers and infants", description: "Pregnant women and babies." },
  { number: "101", label: "Fire", description: "Fire brigade." },
  { number: "1090", label: "Women Power Line (Uttar Pradesh)", description: "Harassment or threats against women." },
  { number: "181", label: "Women Helpline", description: "Support for women in distress." },
  { number: "1098", label: "Childline", description: "A child who is lost, hurt or in danger." },
  { number: "14567", label: "Elderline", description: "Help for senior citizens." },
  { number: "139", label: "Rail Madad", description: "Railway enquiries, help and complaints." },
  { number: "1930", label: "Cyber fraud helpline", description: "If you were cheated online or by a fake booking." },
];

export type MelaHelpline = { label: string; description: string; number: string | null } & Sourced;

/** Mela-specific facts end with this edition (null until the official dates are known). */
const EDITION_END = melaEdition.endDate;

/**
 * Numbers set up by the Mela administration for this edition. Fill from the official notice:
 * set `number`, `status: "official"`, `source` (the notice) and `checkedOn` after a test call.
 * High risk: a wrong number is a safety incident — two-person review in the PR (plan §5.2).
 * null renders as "to be added from the official notice".
 */
const unpublished = { status: "unpublished", source: null, checkedOn: null, validUntil: EDITION_END } as const;
export const melaHelplines: MelaHelpline[] = [
  { label: "Mela police control room", description: "Police help inside the Mela area.", number: null, ...unpublished },
  { label: "Lost and found (Khoya-Paya) centre", description: "Report or find a lost person.", number: null, ...unpublished },
  { label: "Mela central hospital", description: "Medical help inside the Mela area.", number: null, ...unpublished },
];

/**
 * Mela Seva: the Mela administration's complaint service (2,279 complaints in 2026, most about
 * water, sanitation and power). Its app link and helpline come from the official notice only
 * (owner-todo 2026-12-07); until then the "camp problem" card gives the fallback advice.
 */
export const melaSeva: { appUrl: string | null; number: string | null } & Sourced = {
  appUrl: null,
  number: null,
  ...unpublished,
};

export function telHref(number: string): string {
  return `tel:${number.replace(/[^\d+]/g, "")}`;
}

// ── Who to call, where to report (problem-solution-map N-1) ──────────────────────────────
// We route each situation to the official service that can act on it. We never take
// complaints or missing-person reports ourselves (solution-plan §6).

export type ReportAction = { kind: "call"; number: string; label: string } | { kind: "link"; href: string; label: string };

export type ReportChannel = {
  id: string;
  icon: "danger" | "lost" | "woman" | "camp" | "fraud" | "phone" | "train" | "blood" | "suspicious";
  situation: string;
  /** Plain text: what to do, in order. */
  advice: string;
  actions: ReportAction[];
  /** Provenance of the main channel on the card. */
  fact: Sourced;
};

const SRC = {
  e112: { label: "112 India", href: "https://112.gov.in" },
  cyber: { label: "National Cyber Crime Reporting Portal", href: "https://cybercrime.gov.in" },
  sanchar: { label: "Sanchar Saathi (Department of Telecommunications)", href: "https://sancharsaathi.gov.in" },
  rail: { label: "Rail Madad (Indian Railways)", href: "https://railmadad.indianrailways.gov.in" },
  blood: { label: "e-RaktKosh (Ministry of Health)", href: "https://eraktkosh.mohfw.gov.in" },
  upPolice: { label: "Uttar Pradesh Police", href: "https://uppolice.gov.in" },
} as const;

/** A national number from the list above, so a number is typed in exactly one place. */
function call(number: string): ReportAction {
  const h = nationalHelplines.find((x) => x.number === number);
  if (!h) throw new Error(`Helpline ${number} is not in nationalHelplines`);
  return { kind: "call", number: h.number, label: `Call ${h.number}` };
}

const official = (source: { label: string; href: string }): Sourced => ({ status: "official", source, checkedOn: null });

function melaSevaActions(): ReportAction[] {
  const actions: ReportAction[] = [];
  if (melaSeva.number) actions.push({ kind: "call", number: melaSeva.number, label: `Call Mela Seva ${melaSeva.number}` });
  if (melaSeva.appUrl) actions.push({ kind: "link", href: melaSeva.appUrl, label: "Open Mela Seva" });
  return actions;
}

export const reportChannels: ReportChannel[] = [
  {
    id: "danger",
    icon: "danger",
    situation: "Someone is hurt, in danger, or there's a fire",
    advice: "Call 112. It connects to police, fire and ambulance. For an ambulance you can also call 108.",
    actions: [call("112"), call("108")],
    fact: official(SRC.e112),
  },
  {
    id: "lost",
    icon: "lost",
    situation: "Someone in your group is lost",
    advice:
      "Go to your meeting point first. Then go to the nearest lost-and-found (Khoya-Paya) centre or police post and ask for an announcement. For a child, also call 1098. The Mela's own Khoya-Paya numbers will be added here from the official notice.",
    actions: [{ kind: "link", href: "/help/lost", label: "What to do, step by step" }, call("1098"), call("112")],
    fact: melaHelplines[1],
  },
  {
    id: "woman",
    icon: "woman",
    situation: "A woman is harassed or feels unsafe",
    advice: "Call 1090, the Uttar Pradesh Women Power Line, or 181. If she is in danger right now, call 112.",
    actions: [call("1090"), call("181"), call("112")],
    fact: official(SRC.upPolice),
  },
  {
    id: "camp",
    icon: "camp",
    situation: "Tent, power, water, toilet or garbage problem",
    advice:
      "These are fixed by the Mela administration through Mela Seva, its complaint service. Its link and number will be added here from the official notice. Until then, tell your camp operator or the nearest Mela help desk or police post.",
    actions: melaSevaActions(),
    fact: melaSeva,
  },
  {
    id: "fraud",
    icon: "fraud",
    situation: "Cheated by a fake booking, payment request or call",
    advice:
      "Call 1930 at once: the sooner you call, the better the chance of stopping the money. Then report it online. Never share an OTP with anyone, even someone who says they are police or have found a family member.",
    actions: [call("1930"), { kind: "link", href: SRC.cyber.href, label: "Report on cybercrime.gov.in" }],
    fact: official(SRC.cyber),
  },
  {
    id: "phone",
    icon: "phone",
    situation: "Phone or documents lost or stolen",
    advice:
      "Tell the nearest police post. Ask your mobile operator to block the SIM, then block the phone on Sanchar Saathi, the Government of India service, so no one else can use it.",
    actions: [{ kind: "link", href: SRC.sanchar.href, label: "Block a lost phone (Sanchar Saathi)" }],
    fact: official(SRC.sanchar),
  },
  {
    id: "train",
    icon: "train",
    situation: "Problem on a train or at a station",
    advice: "Call 139 or use Rail Madad for help, safety and complaints on Indian Railways.",
    actions: [call("139"), { kind: "link", href: SRC.rail.href, label: "Open Rail Madad" }],
    fact: official(SRC.rail),
  },
  {
    id: "blood",
    icon: "blood",
    situation: "Blood needed urgently",
    advice:
      "Ask the treating hospital's blood bank first. e-RaktKosh, the Government of India blood bank portal, shows which blood banks near you have stock.",
    actions: [{ kind: "link", href: SRC.blood.href, label: "Find blood on e-RaktKosh" }],
    fact: official(SRC.blood),
  },
  {
    id: "suspicious",
    icon: "suspicious",
    situation: "Suspicious object or activity",
    advice: "Don't touch it. Move people away, then call 112 or tell the nearest police post.",
    actions: [call("112")],
    fact: official(SRC.e112),
  },
];

export const helpGuide: Guide = {
  path: "/help",
  trail: [],
  eyebrow: sections.safety.label,
  title: "Help and emergency numbers",
  metaTitle: `Magh Mela ${melaEdition.year} Help: Emergency Numbers, Lost & Found`,
  description:
    "Emergency numbers for the Magh Mela, Prayagraj, what to do if someone in your group is lost, how to share your location, and safe bathing and medical tips.",
  lead: "In any emergency, call **112**. It connects to police, fire and ambulance. If someone in your group is lost, go to the nearest police post or lost-and-found centre and ask for an announcement. Below are the helplines to save, a button to share your location, and what to do in common situations.",
  updated: "2026-12-07",
  factCheck: {
    checkedOn: null,
    sources: [
      { label: "National Emergency Number 112", href: "https://112.gov.in" },
      { label: "National Cyber Crime Reporting Portal", href: "https://cybercrime.gov.in" },
      { label: "Prayagraj district administration", href: "https://prayagraj.nic.in" },
    ],
  },
  sections: [
    {
      id: "emergency-numbers",
      heading: "Emergency numbers",
      blocks: [{ type: "slot", name: "helplines" }],
    },
    {
      id: "who-to-call",
      heading: "Who to call, where to report",
      blocks: [
        {
          type: "p",
          text: "Find your situation below. Each card shows the official service that can act on it. We are an independent guide: we don't take complaints or missing-person reports ourselves, so nothing gets stuck with us on the way.",
        },
        { type: "slot", name: "report-router" },
      ],
    },
    {
      id: "share-location",
      heading: "Share your location",
      blocks: [
        {
          type: "p",
          text: "Lost your group, or need someone to find you? Tap the button to send your location with any app on your phone (WhatsApp, SMS…). Your location is used only on your phone to make the message; we never receive or store it.",
        },
        { type: "slot", name: "share-location" },
      ],
    },
    {
      id: "lost-person",
      heading: "If someone in your group is lost",
      blocks: [
        {
          type: "ol",
          items: [
            "**Go to your agreed meeting point** and wait there for a while; the other person may be heading there too.",
            "**Tell the nearest police post, volunteer or lost-and-found (Khoya-Paya) centre.** Give the person's name, age, clothes and where you last saw them. They can make public announcements.",
            "**If it is a child**, also call **1098** or **112** straight away.",
            "**Keep your phone charged and switched on**, and stay reachable on the number written on their card.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Before you go into the crowd",
          text: "Put a card with the person's name, your stay's address and two family phone numbers in every child's and elder's pocket: make one on this site with the [family card](/family-card). Agree on one meeting point everyone can find.",
        },
        {
          type: "p",
          text: "**Full steps, for the family and for the person who is lost:** [Someone is lost? What to do](/help/lost).",
        },
      ],
    },
    {
      id: "print",
      heading: "Print and carry",
      blocks: [
        {
          type: "p",
          text: "Phones run out of battery and signal in the crowd. Print a **[pocket help card](/print/help-card)** for everyone in your group (8 per sheet, English and Hindi), or a **[help poster](/print/help-poster)** for your camp, stall or ashram (A4 or A3).",
        },
      ],
    },
    {
      id: "medical",
      heading: "Medical help",
      blocks: [
        {
          type: "ul",
          items: [
            "For an emergency call **108** or **112**. The Mela administration usually runs a central hospital and first-aid posts across the sectors.",
            "Cold water and cold mornings are hard on the heart. Elders and people with heart, blood-pressure or breathing conditions should dry off and warm up immediately after bathing.",
            "Carry your regular medicines and a copy of your prescriptions.",
          ],
        },
      ],
    },
    {
      id: "safe-bathing",
      heading: "Safe bathing",
      blocks: [
        {
          type: "ul",
          items: [
            "Bathe only inside the barricaded bathing area, close to the bank.",
            "Hold the ropes or chains where provided, and keep children's hands held.",
            "Don't go into deep water, even if you can swim: the current is strong and the water is cold.",
            "Follow the lifeguards and boat police.",
          ],
        },
      ],
    },
    {
      id: "fraud",
      heading: "Cheated or threatened?",
      blocks: [
        {
          type: "p",
          text: "If someone cheated you with a fake booking or a payment request, call **1930** at once and report at [cybercrime.gov.in](https://cybercrime.gov.in). Never share an OTP with anyone who calls you, even if they say they are police or are holding a lost family member.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is the emergency number at Magh Mela?",
      a: "Call 112 for any emergency: it connects to police, fire and ambulance. For an ambulance you can also call 108.",
    },
    {
      q: "What should I do if a family member is lost at the Mela?",
      a: "Go to your agreed meeting point, then tell the nearest police post or lost-and-found (Khoya-Paya) centre, which can make announcements. For a lost child, also call 1098 or 112.",
    },
    {
      q: "Does this website see my location when I use Share my location?",
      a: "No. Your phone asks your permission, then puts your location into a message that you send yourself. Nothing is sent to us or stored by us.",
    },
  ],
  related: [
    { label: "Official updates", href: "/updates", description: "Closures, diversions and alerts from official sources" },
    { label: sections.etiquette.label, href: sections.etiquette.href, description: "Crowd safety and what to carry" },
    { label: sections.snan.label, href: sections.snan.href, description: "When the biggest crowds come" },
    { label: sections.reach.label, href: sections.reach.href, description: "Trains, flights and snan-day traffic" },
  ],
};
