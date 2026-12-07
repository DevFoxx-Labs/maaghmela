/**
 * Camps & Stays: the kinds of accommodation at and around the Magh Mela and how to book
 * safely. No prices, providers, booking links or phone numbers: they change every year and
 * we never copy them from private websites. Fraud advice matches guidelines.ts.
 */
import { melaEdition } from "./edition.ts";
import { officialSources } from "./snan.ts";
import { sections } from "./sections.ts";
import type { Guide } from "./types.ts";

const year = melaEdition.year;

export const stayGuide: Guide = {
  path: sections.stay.href,
  trail: [{ label: sections.handbook.label, href: sections.handbook.href }],
  eyebrow: "Where to stay",
  title: "Camps & Stays at the Magh Mela",
  metaTitle: `Where to Stay at Magh Mela ${year}: Tents, Camps, Hotels`,
  description:
    "Where to stay for the Magh Mela in Prayagraj: Kalpvasi tents with a purohit, institution camps, visitor tent cottages, dharamshalas and hotels, and how to book safely.",
  lead: "There are five main ways to stay for the Magh Mela: **with your family's teerth purohit (Prayagwal)** as a Kalpvasi, in the **camp of a religious institution or saint**, in a **visitor tent cottage** in the Mela area, in a **dharamshala or ashram**, or in a **hotel or guest house in Prayagraj city**. Tents by the river put you closest to the Sangam; city stays are warmer and simpler to book but mean a longer walk on snan days. Whatever you choose, **check who you are paying before you pay**.",
  updated: "2026-12-07",
  factCheck: { checkedOn: null, sources: officialSources },
  sections: [
    {
      id: "options",
      heading: "Your options at a glance",
      blocks: [
        {
          type: "table",
          caption: "Kinds of stay for the Magh Mela",
          head: ["Kind of stay", "Best for", "How it is arranged", "Keep in mind"],
          rows: [
            ["**Kalpvasi tent with a Prayagwal**", "Families keeping Kalpvas for the month", "Through your family's teerth purohit, often over generations", "Simple living: straw floor, shared facilities, cold nights"],
            ["**Institution or saint's camp**", "Devotees of a sampradaya, ashram or guru", "Through the organisation itself", "Camp rules, fixed meal and prayer times"],
            ["**Visitor tent cottage**", "Short stays close to the Sangam", "Operators in the Mela area, some set up by or with the state", "Check the operator carefully; book early for snan days"],
            ["**Dharamshala or ashram in the city**", "Pilgrims on a budget", "Directly with the dharamshala or ashram", "Basic rooms; may have curfews"],
            ["**Hotel or guest house**", "Visitors who want a warm room and their own bathroom", "Directly or through a known booking platform", "Long walk or ride to the Sangam on snan days, when roads close"],
          ],
        },
      ],
    },
    {
      id: "kalpvasi-tents",
      heading: "Kalpvasi tents with a teerth purohit",
      blocks: [
        {
          type: "p",
          text: "Traditionally, families who keep [Kalpvas](/discover/kalpvas) stay in the camp of their **teerth purohit**, a [Prayagwal](/people/prayagwals). The purohit's family arranges the tent on its allotted land, guides the family's rites at the Sangam and records the visit in its registers. Many families have stayed with the same Prayagwal family for generations.",
        },
        {
          type: "ul",
          items: [
            "If you don't know your family's purohit, elders in your village or town often do. Prayagwals keep registers by district and family name.",
            "Tents are simple: a straw or mat floor, bedding you bring yourself, shared toilets and water points in the sector.",
            "Agree clearly in advance what is arranged (tent, bedding, cooking, rites) and what it will cost.",
          ],
        },
      ],
    },
    {
      id: "institution-camps",
      heading: "Camps of religious institutions and saints",
      blocks: [
        {
          type: "p",
          text: "Hundreds of ashrams, maths, sampradayas and social organisations set up camps in the Mela. Many host their devotees for a few days or the whole month, with daily satsang, katha and bhandara. If you are linked to an ashram or guru, ask them first: it is often the most comfortable way to stay inside the Mela.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Camps are homes and places of worship for the month. Follow their timings and rules on food, dress and silence. See [Mela Etiquette & Packing](/guides/guidelines).",
        },
      ],
    },
    {
      id: "tent-cottages",
      heading: "Visitor tent cottages",
      blocks: [
        {
          type: "p",
          text: "In recent years, tent cottages for visitors have been set up in the Mela area, including at **Arail** across the Yamuna. They range from simple tents with beds to cottages with attached bathrooms and heaters. Operators, prices and locations change every year, so we do not list them.",
        },
        {
          type: "checklist",
          items: [
            "Which sector and bank of the river the tent is on, and the nearest bridge",
            "How you will reach it on a snan day, when vehicles are stopped",
            "Attached or shared toilet, hot water, heater and extra blankets",
            "Whether meals are included and when",
            "The cancellation terms, in writing",
            "A written confirmation and an invoice in the operator's registered name",
          ],
        },
      ],
    },
    {
      id: "in-the-city",
      heading: "Dharamshalas, ashrams and hotels in Prayagraj",
      blocks: [
        {
          type: "p",
          text: "Prayagraj has dharamshalas, ashrams, guest houses and hotels in all ranges, especially around **Civil Lines**, the **railway stations** and **Daraganj**, near the Ganga. A city stay gives you a warm room and an easier booking, and it suits visitors who come for one bathing day.",
        },
        {
          type: "ul",
          items: [
            "On the main snan days, **roads to the Mela close** to vehicles and you may walk several kilometres each way. Choose a stay you can walk from, or plan to leave very early.",
            "Prices and availability change sharply around the big bathing days. Book early for [Mauni Amavasya](/snan-dates/mauni-amavasya) and the other peak days.",
            "See [Journey to Prayagraj](/guides/getting-there) for the stations and how to get around.",
          ],
        },
      ],
    },
    {
      id: "booking-safely",
      heading: "Booking safely: avoid tent and package fraud",
      blocks: [
        {
          type: "p",
          text: "Every Mela, fake websites, social-media pages and WhatsApp messages sell tents and packages that don't exist. Some copy the names and photos of real operators or claim to be the government.",
        },
        {
          type: "ul",
          items: [
            "**Check the operator:** name, address, and a phone number that answers. Look for an official listing where one exists.",
            "**Never pay a personal account** on the strength of a message or a social-media post alone.",
            "**Be wary of prices far below others** and of pressure to pay \"right now\".",
            "**Get it in writing:** a confirmation, an invoice and the cancellation terms.",
            "**Watch for look-alike web addresses** with extra words or odd spellings.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Cheated?",
          text: "Call **1930** (the national cyber fraud helpline) at once and report at [cybercrime.gov.in](https://cybercrime.gov.in). The sooner you report, the better the chance of stopping the payment. See the [Safety Desk](/help).",
        },
      ],
    },
    {
      id: "winter-comfort",
      heading: "Staying warm and well in a tent",
      blocks: [
        {
          type: "ul",
          items: [
            "Nights by the river in January are cold and damp, often near freezing. Bring a thick quilt or sleeping bag and something to keep the damp ground away.",
            "**Fire is the biggest danger in a tent city.** Never leave a heater, lamp or stove burning in an empty tent or while you sleep, and follow the camp's fire rules.",
            "Keep valuables with you or in a locked bag; tents cannot be locked.",
            "Note your sector, camp name and nearest bridge on paper as well as on your phone.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can I stay inside the Magh Mela area?",
      a: "Yes: in a Kalpvasi tent with a Prayagwal family, in an institution's camp, or in a visitor tent cottage. Book early and check the operator before you pay.",
    },
    {
      q: "Where should I stay for a single snan day?",
      a: "Many day visitors stay in Prayagraj city or travel in the night before. Choose a place you can walk from, because roads to the Mela close to vehicles on the main days.",
    },
    {
      q: "How do I find my family's Prayagwal?",
      a: "Ask elders in your family or village first. Prayagwals keep registers of the families they serve, organised by district and family name, and their camps fly their own flags.",
    },
    {
      q: "Do you take bookings?",
      a: "No. We are an independent guide and take no bookings or payments. Anyone who claims to book through this site is not us.",
    },
  ],
  related: [
    { label: "The Mela City", href: "/discover/mela-city", description: "Sectors, bridges and how the tent city works" },
    { label: sections.reach.label, href: sections.reach.href, description: "Rail, air and road, and the snan-day diversions" },
    { label: sections.kalpvas.label, href: sections.kalpvas.href, description: "A month of austerity and prayer by the Sangam" },
    { label: sections.essentials.label, href: sections.essentials.href, description: "Water, toilets, medical help and help points" },
  ],
};
