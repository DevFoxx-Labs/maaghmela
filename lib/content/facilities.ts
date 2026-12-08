/**
 * On-Ground Essentials: what services exist in the Mela area and how to find them.
 * Locations change every year (G-22), so this page explains what to look for and how to ask,
 * never fixed positions. Emergency numbers are national ones already on /help; Mela numbers
 * come from the helpline data, never typed here.
 */
import { melaEdition } from "./edition.ts";
import { officialSources } from "./snan.ts";
import { sections } from "./sections.ts";
import type { Guide } from "./types.ts";

const year = melaEdition.year;

export const facilitiesGuide: Guide = {
  path: sections.essentials.href,
  trail: [{ label: sections.handbook.label, href: sections.handbook.href }],
  eyebrow: "On the ground",
  title: "On-Ground Essentials: water, toilets, medical help and more",
  metaTitle: `Magh Mela ${year} Facilities: Medical, Water, Toilets, Help`,
  description:
    "Facilities at the Magh Mela, Prayagraj: medical camps and hospitals, drinking water, toilets, lost-and-found, police, food, cloakrooms, ATMs and phone charging.",
  lead: "The Mela area has free **government hospitals and health centres**, **drinking-water taps**, **toilet blocks** in every sector, **police posts and lost-and-found centres**, and help points. Their exact positions change every year with the layout of the sectors, so learn **what to look for** and ask at the nearest police post or sector office. In an emergency, call **112**.",
  updated: "2026-12-07",
  factCheck: {
    checkedOn: null,
    sources: [
      ...officialSources,
      { label: "Magh Mela 2026: hospitals, health centres and ambulances (Indian Masterminds)", href: "https://indianmasterminds.com/news/magh-mela-2026-preparations-yogi-adityanath-prayagraj-162497/" },
      { label: "Magh Mela 2026: toilets and sanitation workers (The Tribune)", href: "https://www.tribuneindia.com/news/uttar-pradesh/magh-mela-2026-to-host-12-15-crore-pilgrims-says-up-cm-preparation-in-full-swing" },
    ],
  },
  sections: [
    {
      // WP-05: the official facility list for this edition, with "near me" (empty state until the layout).
      id: "find-nearest",
      heading: "Find the nearest",
      blocks: [{ type: "slot", name: "facility-finder" }],
    },
    {
      id: "at-a-glance",
      heading: "What you will find, and how to spot it",
      blocks: [
        {
          type: "table",
          caption: "Facilities in the Mela area and how to recognise them",
          head: ["Facility", "How to recognise it", "Cost"],
          rows: [
            ["**Hospitals and health centres**", "Tents and buildings with a red or green cross; ambulances parked outside", "Free at government facilities"],
            ["**First-aid posts**", "Small medical tents near the ghats and main crossings", "Free"],
            ["**Drinking water**", "Rows of steel taps along the roads and near camps", "Free"],
            ["**Toilets**", "Toilet blocks in every sector, signposted for men and women", "Free"],
            ["**Police posts and stations**", "Police signboards and uniformed staff; watchtowers by the ghats", "Free"],
            ["**Lost-and-found centres** (खोया-पाया केंद्र)", "Signboards and loudspeaker announcements at main points", "Free"],
            ["**Sector offices and help points**", "Signboards with the sector number; information desks", "Free"],
          ],
        },
      ],
    },
    {
      id: "medical",
      heading: "Medical help",
      blocks: [
        {
          type: "p",
          text: `Treatment is free at the Mela's government hospitals and health centres. For 2026 the plan was **two 20-bed hospitals, 12 health centres and 50 ambulances**, plus Ayurvedic and homeopathic hospitals. Many religious and social organisations also run free clinics in their camps. Figures for ${year} will be announced by the administration.`,
        },
        {
          type: "ul",
          items: [
            "**Emergency:** call **112**, or **108** for an ambulance. Ambulances may not reach every lane on a snan day; carry the patient to the nearest road or police post if it is safe.",
            "**Common problems:** cold and chest infections, high blood pressure, falls on wet ghats, and stomach upsets. Elderly pilgrims and Kalpvasis are most at risk.",
            "**Bring your own medicines** for the whole stay, with copies of prescriptions. Pharmacies in the Mela can run short on the big days.",
          ],
        },
        {
          type: "p",
          text: "See the [Safety Desk](/help) for all emergency numbers and what to do, and [Doctors and Volunteers](/people/doctors-and-volunteers) for who runs the Mela's health care.",
        },
      ],
    },
    {
      id: "water-and-toilets",
      heading: "Drinking water and toilets",
      blocks: [
        {
          type: "ul",
          items: [
            "**Water:** taps of treated water run along the main roads and in the camps. Fill a steel bottle there rather than buying plastic.",
            "**Don't drink river water**, even if others do. Take Ganga jal home in a clean container for puja, not for drinking.",
            "**Toilets:** use the toilet blocks, never the open ground or the riverbank. For 2026 the plan was about 25,000 toilets.",
            "**Report a dirty or broken toilet** at the nearest help point or to a sanitation supervisor.",
          ],
        },
      ],
    },
    {
      id: "lost-and-found",
      heading: "Lost-and-found and police",
      blocks: [
        {
          type: "p",
          text: "Every year thousands of people lose their group in the crowds, especially on the main snan days. **Lost-and-found centres** (खोया-पाया केंद्र) at main points make loudspeaker announcements and reunite families. Police stations and outposts are in every sector, and the water police watch the bathing areas.",
        },
        {
          type: "ol",
          items: [
            "Before every snan day, **agree a meeting point** that is easy to find, such as a named police post or bridge.",
            "Write the names and phone numbers of your group on a card for children and elders to carry.",
            "If someone is lost, **go to the nearest police post or lost-and-found centre at once**. Don't search alone.",
          ],
        },
        {
          type: "p",
          text: "Full steps for a lost person are on the [Safety Desk](/help#lost-person).",
        },
      ],
    },
    {
      id: "food",
      heading: "Food and bhandaras",
      blocks: [
        {
          type: "p",
          text: "Food stalls line the main roads and markets, selling tea, puri-sabzi, kachori, jalebi, chaat and simple meals. Many camps and organisations run **bhandaras**, free communal meals open to all, served as seva. Food in the Mela is vegetarian, and most is sattvik.",
        },
        {
          type: "ul",
          items: [
            "Eat freshly cooked, hot food; avoid cut fruit and food that has stood for hours.",
            "At a bhandara, sit where the servers ask, and eat what you take.",
          ],
        },
      ],
    },
    {
      id: "money-phones-luggage",
      heading: "Money, phones and luggage",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cash:** carry small notes. UPI is widely accepted, but networks can be slow on the main days. Some banks set up mobile ATMs in the Mela area; don't count on them.",
            "**Phone network:** expect weak data on snan days. Save key numbers and your camp's location offline, and carry a power bank.",
            "**Charging:** some camps and help points offer charging; carry a power bank and spare cable.",
            "**Luggage:** travel light. Cloakrooms at railway stations are the safest place to leave bags on a day visit.",
          ],
        },
      ],
    },
    {
      id: "accessibility",
      heading: "Elderly visitors and people with disabilities",
      blocks: [
        {
          type: "ul",
          items: [
            "Distances are long and the ground is sand and steel plate. Visit on a quieter day if you can, not on a main snan day.",
            "Ask at the sector office or a police post about the nearest bathing point with easier access.",
            "Bring a folding stool, a walking stick and warm clothes; rest often, and bathe close to the bank.",
            "Wheelchairs are hard to push on sand. Plan routes along the steel-plate roads.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is medical treatment free at the Magh Mela?",
      a: "Yes, at the government hospitals and health centres in the Mela area. Many organisations also run free medical camps.",
    },
    {
      q: "Is there drinking water at the Mela?",
      a: "Yes. Taps of treated drinking water run along the main roads and in the camps. Carry a refillable steel bottle.",
    },
    {
      q: "Where is the lost-and-found centre?",
      a: "There are several, at main points across the Mela; their positions change each year. Ask any police officer or volunteer, and listen for the loudspeaker announcements.",
    },
    {
      q: "Is there mobile network at the Mela?",
      a: "Yes, but data is often very slow on the main snan days. Save your camp's location and important numbers offline before you set out.",
    },
  ],
  related: [
    { label: sections.safety.label, href: sections.safety.href, description: "Emergency numbers, lost-and-found and sharing your location" },
    { label: sections.map.label, href: sections.map.href, description: "Sangam, ghats, temples and stations on the map" },
    { label: sections.etiquette.label, href: sections.etiquette.href, description: "Packing list and crowd and river safety" },
    { label: "The Mela City", href: "/discover/mela-city", description: "Sectors, bridges and how the tent city works" },
  ],
};
