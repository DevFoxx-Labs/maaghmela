/** Dos, don'ts and packing list. General safety advice; no facts that need an official source. */
import { melaEdition } from "./edition.ts";
import type { Guide } from "./types.ts";
import { sections } from "./sections.ts";

const year = melaEdition.year;

export const guidelinesGuide: Guide = {
  path: "/guides/guidelines",
  trail: [{ label: sections.handbook.label, href: sections.handbook.href }],
  eyebrow: sections.handbook.label,
  title: "Mela etiquette, safety and what to pack",
  metaTitle: `Magh Mela ${year} Dos and Don'ts and Packing List`,
  description:
    "What to carry to the Magh Mela, how to bathe safely at the Sangam, crowd safety, respect for sadhus and camps, and how to avoid booking fraud.",
  lead: "Carry little, dress warm, fix a meeting point, bathe only inside the marked area, and follow the police and volunteers. The lists below cover what to pack, how to stay safe in the crowd and at the river, and how to show respect in the camps.",
  updated: "2026-12-22",
  factCheck: {
    checkedOn: null,
    sources: [
      { label: "National Emergency Number 112", href: "https://112.gov.in" },
      { label: "National Cyber Crime Reporting Portal", href: "https://cybercrime.gov.in" },
    ],
  },
  sections: [
    {
      id: "packing-list",
      heading: "Packing list",
      blocks: [
        {
          type: "checklist",
          items: [
            "ID proof (and a photocopy kept separately)",
            "Warm layers, woollen cap, socks and a shawl; nights and mornings are cold",
            "A towel and a full change of clothes for after the dip",
            "Slippers that are easy to take off and put on",
            "A waterproof pouch for your phone and money",
            "A charged power bank and a small torch",
            "Your regular medicines, plus basic first aid",
            "Some cash in small notes; mobile networks and UPI can be slow in crowds",
            "A reusable water bottle and cloth bag",
            "A paper card in every pocket with your name, your stay's address and two family phone numbers",
          ],
        },
      ],
    },
    {
      id: "dos",
      heading: "Do",
      blocks: [
        {
          type: "ul",
          items: [
            "**Fix a meeting point** with your group before you enter any crowd, and tell children and elders what it is.",
            "**Hold hands** with children and elders in crowds.",
            "**Follow the police, volunteers and signs**, including one-way routes and closed bridges.",
            "**Bathe only inside the barricaded bathing area**, close to the bank, holding the ropes or chains where they are provided.",
            "**Use the toilets and bins** provided; keep the river and the sand clean.",
            "**Ask before you photograph** sadhus, Kalpvasis and their camps.",
            "**Dress modestly** and take off your footwear where asked.",
            "**Save the [emergency numbers](/help)** on your phone and on paper.",
          ],
        },
      ],
    },
    {
      id: "donts",
      heading: "Don't",
      blocks: [
        {
          type: "ul",
          items: [
            "**Don't push, run or stop** in a crowd, on a bridge or in a narrow lane.",
            "**Don't go into deep water** or beyond the barricades, even if you can swim. The current is strong and the water is cold.",
            "**Don't use soap or shampoo** in the river, or leave plastic, flowers in plastic bags, or clothes behind.",
            "**Don't carry valuables** or large amounts of cash.",
            "**Don't pay in advance** to an unknown website, social-media page or a personal account for a tent, package or 'VIP snan'. Check who you are paying.",
            "**Don't share OTPs or bank details** with anyone who calls about a booking or a lost person.",
            "**Don't climb** on barricades, poles, towers or boats.",
          ],
        },
      ],
    },
    {
      id: "cold-wave",
      heading: "In a cold wave",
      blocks: [
        {
          type: "callout",
          tone: "warning",
          title: "Cold waves and dense fog are common in January",
          text: "Cold-wave and fog alerts issued by officials are on [Official updates](/updates). On those days, keep the dip short and get warm at once.",
        },
        {
          type: "ul",
          items: [
            "Dress in layers and cover your head, ears and feet; keep a dry set of clothes in a plastic bag for after the dip.",
            "**Watch elders and children** for shivering, confusion, slurred speech or very cold, pale skin. Get them warm and call **108** or **112** if they don't recover.",
            "Never light a coal or wood fire inside a closed tent: the smoke can kill while you sleep.",
            "Drink warm water and eat regularly: you lose heat faster when hungry.",
          ],
        },
      ],
    },
    {
      id: "crowd-safety",
      heading: "If the crowd starts to push",
      blocks: [
        {
          type: "ol",
          items: [
            "Stay calm and stay on your feet. Don't bend down to pick anything up.",
            "Keep your arms in front of your chest, like a boxer, to protect your breathing space.",
            "Move **diagonally** with the crowd towards its edge, not against it.",
            "If you fall, get up at once. If you can't, curl on your side and protect your head.",
            "Once you are out, go to the nearest police post or help desk and ask for your group to be announced.",
          ],
        },
      ],
    },
    {
      id: "fraud",
      heading: "Avoiding booking fraud",
      blocks: [
        {
          type: "p",
          text: "Every Mela, fake websites and social-media pages sell tents, packages and 'special darshan' that don't exist. Before you pay:",
        },
        {
          type: "ul",
          items: [
            "Check the company's name, address and phone number, and call them.",
            "Prefer bookings that give a written confirmation and an invoice.",
            "Be careful with prices that seem far too low, and with pressure to pay 'right now'.",
            "If you have been cheated, call **1930** (cyber fraud helpline) at once, and report at [cybercrime.gov.in](https://cybercrime.gov.in).",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What should I wear to the Magh Mela?",
      a: "Warm layers: January and February mornings and nights in Prayagraj are cold and often foggy. Bring a full change of clothes for after the dip and easy slippers.",
    },
    {
      q: "Is it safe to bathe at the Sangam?",
      a: "Yes, if you bathe inside the barricaded area close to the bank and follow the lifeguards and police. Don't go into deep water, even if you can swim.",
    },
    {
      q: "Can I take photographs of sadhus?",
      a: "Ask first. Many sadhus and Kalpvasis are happy to be photographed, but some are not, and their camps are their homes for the month.",
    },
  ],
  related: [
    { label: sections.safety.label, href: sections.safety.href, description: "Emergency numbers and what to do if someone is lost" },
    { label: sections.snan.label, href: sections.snan.href, description: "When the biggest crowds come" },
    { label: sections.reach.label, href: sections.reach.href, description: "Trains, flights and snan-day traffic" },
  ],
};
