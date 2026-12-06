/**
 * Help & SOS page. National helpline numbers are public government numbers.
 * Mela-specific numbers (control room, lost-and-found centres) are FACTS from the official
 * Mela notice: they stay null until the owner supplies them, and the page says so.
 */
import { melaEdition } from "./edition.ts";
import type { Guide } from "./types.ts";
import { sections } from "./sections.ts";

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

export type MelaHelpline = { label: string; description: string; number: string | null };

/**
 * Numbers set up by the Mela administration for this edition. Fill from the official notice;
 * null renders as "to be added from the official notice".
 */
export const melaHelplines: MelaHelpline[] = [
  { label: "Mela police control room", description: "Police help inside the Mela area.", number: null },
  { label: "Lost and found (Khoya-Paya) centre", description: "Report or find a lost person.", number: null },
  { label: "Mela central hospital", description: "Medical help inside the Mela area.", number: null },
];

export function telHref(number: string): string {
  return `tel:${number.replace(/[^\d+]/g, "")}`;
}

export const helpGuide: Guide = {
  path: "/help",
  trail: [],
  eyebrow: sections.safety.label,
  title: "Help and emergency numbers",
  metaTitle: `Magh Mela ${melaEdition.year} Help: Emergency Numbers, Lost & Found`,
  description:
    "Emergency numbers for the Magh Mela, Prayagraj, what to do if someone in your group is lost, how to share your location, and safe bathing and medical tips.",
  lead: "In any emergency, call **112**. It connects to police, fire and ambulance. If someone in your group is lost, go to the nearest police post or lost-and-found centre and ask for an announcement. Below are the helplines to save, a button to share your location, and what to do in common situations.",
  updated: "2026-12-06",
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
          text: "Put a card with the person's name, your stay's address and two family phone numbers in every child's and elder's pocket. Agree on one meeting point everyone can find.",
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
    { label: sections.etiquette.label, href: sections.etiquette.href, description: "Crowd safety and what to carry" },
    { label: sections.snan.label, href: sections.snan.href, description: "When the biggest crowds come" },
    { label: sections.reach.label, href: sections.reach.href, description: "Trains, flights and snan-day traffic" },
  ],
};
