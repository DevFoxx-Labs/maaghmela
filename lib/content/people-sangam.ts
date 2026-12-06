/**
 * People pages: hereditary Prayagraj communities who serve pilgrims at the Sangam.
 * Accuracy and privacy rules: see `people.ts`. No fares or fees in this text: they change every
 * year and come only from the Mela administration's published charts.
 */
import type { PersonEntry } from "./people.ts";

export const sangamPeople: PersonEntry[] = [
  // ── Prayagwals ────────────────────────────────────────────────────────────
  {
    slug: "prayagwals",
    kind: "community",
    group: "keepers-of-sangam",
    name: "Prayagwals (Teerth Purohits)",
    nameHi: "प्रयागवाल (तीर्थ पुरोहित)",
    summary: "The hereditary pilgrimage priests of Prayag, who keep family registers going back generations and host Kalpvasi families.",
    lead: "The **Prayagwals** (प्रयागवाल) are the hereditary **teerth purohits** (pilgrimage priests) of Prayagraj, also called **pandas**. For generations each Prayagwal family has served the same pilgrim families, its **yajmans**: performing their rites at the Sangam, hosting them during Kalpvas and recording every visit in handwritten registers called **vahi** or **pothi**. Their tall **flags**, each with its own symbol, are among the first things a pilgrim sees on the sands.",
    glance: {
      alsoKnownAs: "Panda, Pragwal, Teerth Purohit, Prayagwal Sabha (their association)",
      tradition: "Brahmin priestly families of Prayag",
      whereAtMela: "Their own camps along the Sangam and across the Mela, each under its family flag; many also have takhats (platforms) at the ghats",
      whenPresent: "Year-round at the ghats; through the Mela in their camps",
      recognise: "A tall bamboo pole with the family's flag or symbol, a wooden takhat (platform) by the river, and boxes of cloth-bound registers",
    },
    sections: [
      {
        id: "the-registers",
        heading: "The registers: vahi and pothi",
        blocks: [
          {
            type: "p",
            text: "A Prayagwal's most precious possession is his **vahi** (बही): long cloth-bound registers in which he records each yajman family that visits: names, gotra, lineage, home village and district, the date and the rites performed. Families sign or leave a thumbprint. The entries are arranged by district and village, so a purohit can find a family's page quickly, and visitors are often moved to see their grandparents' names and signatures.",
          },
          {
            type: "p",
            text: "Some registers are said to go back centuries. They are a priceless record of social history, and similar genealogy registers kept by pandas at Haridwar have been used by families and courts to trace ancestry. Each register belongs to the purohit family and is not public.",
          },
        ],
      },
      {
        id: "the-flags",
        heading: "The flags",
        blocks: [
          {
            type: "p",
            text: "So that pilgrims can find their own purohit in the crowd, each Prayagwal family flies a **nishan** (flag or emblem) on a tall bamboo pole: a symbol handed down through the generations. Prayagwals describe emblems such as a crooked neem tree or a katar (dagger). Families who know their purohit's symbol head straight for it; those who don't can ask any Prayagwal, who will direct them by home district.",
          },
        ],
      },
      {
        id: "what-they-do",
        heading: "What a Prayagwal does",
        blocks: [
          {
            type: "ul",
            items: [
              "**Sangam rites**: sankalp (the formal resolve) before the bath, puja and daan.",
              "**Rites for ancestors**: pind daan and shraddh, for which Prayag is one of the most important places in India.",
              "**Life-cycle rites at the river**: mundan (first haircut), and veni daan, in which married couples offer a lock of the wife's hair at the Sangam.",
              "**Hosting Kalpvasis**: the Prayagwal arranges the family's plot and tent in his camp, guides their vow and records it. The Mela administration allots land to the Prayagwals for this.",
              "**Recording**: every visit and rite goes into the vahi.",
            ],
          },
        ],
      },
      {
        id: "history",
        heading: "History",
        blocks: [
          {
            type: "p",
            text: "Pilgrimage priests have served at Prayag for as long as there are records of pilgrimage there. Some historians believe it was the Prayagwals who adopted the six- and twelve-year cycles of the Ardh Kumbh and Kumbh at Prayag, alongside the yearly Magh Mela. The official website of the 2013 Kumbh Mela recorded a tradition that the Maratha king **Shivaji**, escaping from Agra in 1666, sheltered at a teerth purohit's house in Daraganj.",
          },
          {
            type: "p",
            text: "The Prayagwals are organised in the **Prayagwal Sabha**, which speaks for them in dealings with the Mela administration. In 2021, when the Magh Mela was scaled down, land was given only to saints and to members of the Prayagwal Sabha.",
          },
        ],
      },
      {
        id: "finding-yours",
        heading: "Finding your family's purohit",
        blocks: [
          {
            type: "ol",
            items: [
              "**Ask the elders at home** for the purohit's name, the family's flag or symbol, and which ghat he sits at.",
              "**At the Sangam, look for the flag.** If you don't know it, ask any Prayagwal: registers are divided by district and region, and they will send you to the family that keeps yours.",
              "**Give your district, village and family name**; the purohit looks up your page in the vahi.",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Agree the dakshina first, and beware of touts",
            text: "There is no fixed fee for rites. Ask what is expected before you begin, and pay only for what you asked for. On busy days, touts may approach you near the ghats claiming to be \"your family's panda\". A genuine purohit can show your family's entries in his register. If someone pressures you, walk away and ask at a police or information point. See [Mela Etiquette & Packing](/guides/guidelines).",
          },
        ],
      },
    ],
    etiquette: [
      "**Sit on the takhat only when invited**, and take off your shoes.",
      "**Don't photograph the registers** without permission; they hold other families' details.",
      "**Agree the rites and dakshina before you start**, and settle up before you leave.",
    ],
    faqs: [
      {
        q: "Are Prayagwals the same as pandas?",
        a: "Yes. Prayagwal, teerth purohit and panda are names for the same hereditary pilgrimage priests of Prayagraj.",
      },
      {
        q: "Can I see my ancestors' names in a Prayagwal's register?",
        a: "If your family has a hereditary purohit at Prayag, he may hold entries going back generations. Give him your district, village and family name.",
      },
      {
        q: "Do I need a purohit to bathe at the Sangam?",
        a: "No. Anyone may bathe without a priest. Families usually go to their purohit for sankalp, pind daan, mundan and other rites.",
      },
    ],
    sources: [
      { label: "Prayagraj pandas and their flags (Organiser)", href: "https://organiser.org/2024/12/20/270082/bharat/prayagraj-pandas-performing-rituals-for-salvation-at-the-heart-of-maha-kumbh-2025/" },
      { label: "Hindu genealogy registers at Haridwar (Wikipedia)", href: "https://en.wikipedia.org/wiki/Hindu_genealogy_registers_at_Haridwar" },
      { label: "Magh Mela land allotment (Amrit Vichar)", href: "https://www.amritvichar.com/article/562937/land-allotment-work-continues-for-magh-mela-in-prayagraj" },
    ],
    related: [
      { label: "Kalpvasis", href: "/people/kalpvasis", description: "The vow-keepers who stay in their purohit's camp" },
      { label: "Triveni Sangam", href: "/places/triveni-sangam", description: "Where the rites are performed" },
      { label: "The Kalpvas Vow", href: "/discover/kalpvas", description: "How families arrange Kalpvas" },
    ],
  },

  // ── Boatmen ───────────────────────────────────────────────────────────────
  {
    slug: "boatmen",
    kind: "community",
    group: "keepers-of-sangam",
    name: "Boatmen of the Sangam",
    nameHi: "संगम के नाविक (निषाद)",
    summary: "The Nishad boat families who row pilgrims to the meeting of the rivers, as their community has done for generations.",
    lead: "The **boatmen of the Sangam** (नाविक, मल्लाह) are mostly from the **Nishad** community, whose families have rowed pilgrims on the Ganga and Yamuna at Prayag for generations. The exact point where the rivers meet lies out in the stream, so for many pilgrims a boat is the way to bathe at the Sangam itself. Every boat that carries pilgrims during the Mela must be licensed by the administration.",
    glance: {
      alsoKnownAs: "Mallah, Kewat, Nishad",
      tradition: "A hereditary boating and fishing community; Nishadraj Guh of the Ramayana is their revered ancestor figure",
      whereAtMela: "Boat ghats such as the Qila (Fort) ghat, Saraswati Ghat, Arail and other points the administration names each year",
      whenPresent: "Year-round; the Mela season is their busiest time",
      recognise: "Wooden rowing boats with a number painted on, life jackets on board, and the fare chart at the ghat",
    },
    sections: [
      {
        id: "nishadraj",
        heading: "Nishadraj and the ferry across the Ganga",
        blocks: [
          {
            type: "p",
            text: "In the Ramayana, **Nishadraj Guh**, king of the Nishads at **Shringverpur** on the Ganga upstream of Prayag, welcomed Rama, Sita and Lakshmana on their way into exile and had them ferried across the river. In Tulsidas's Ramcharitmanas, the boatman **Kewat** insists on washing Rama's feet before letting him into his boat. These stories are a source of deep pride for the boat families of Prayagraj, and Shringverpur is a place of pilgrimage in its own right.",
          },
        ],
      },
      {
        id: "work-and-life",
        heading: "Work and livelihood",
        blocks: [
          {
            type: "p",
            text: "For most boat families, the few weeks of the Magh Mela, and above all the Kumbh, bring a large share of the year's income. Boats are built and repaired locally, and a family's boat is often treated as sacred. In the off season many fish, ferry goods or work as divers and labourers.",
          },
          {
            type: "p",
            text: "Fares are set by the **Mela administration** after talks with the boatmen's associations, and published at the ghats. Boats are checked for safety before licensing, and boatmen are required to carry life jackets. Boatmen have also spoken publicly about unequal access to work on the busiest days, when a few large operators can dominate the ghats.",
          },
        ],
      },
      {
        id: "taking-a-boat",
        heading: "Taking a boat to the Sangam",
        blocks: [
          {
            type: "ol",
            items: [
              "**Go to an official boat ghat** and look for the fare chart.",
              "**Agree the fare, the route and the time before you board**: per person or for the whole boat, and how long you will stay at the Sangam.",
              "**Wear the life jacket**, sit down and stay seated. Don't let the boat be overloaded.",
              "**At the Sangam**, bathe from the platforms or shallow water where others bathe, and hold on. The current can be strong.",
              "**Pay when you are back on shore.**",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Boats may stop on the main bathing days",
            text: "On the biggest snan days the administration may restrict or stop boats for safety. Follow the announcements, and check the [Safety Desk](/help) for river emergencies.",
          },
          {
            type: "p",
            text: "In winter, flocks of migratory gulls follow the boats. Many people feed them, but packaged salty snacks are bad for the birds.",
          },
        ],
      },
    ],
    etiquette: [
      "**Settle the fare first** and stick to it. If you feel overcharged, ask the ghat's police or administration post.",
      "**Don't stand up or crowd one side** of the boat for photos.",
      "**Don't throw plastic, polythene or packaging into the river.**",
    ],
    faqs: [
      {
        q: "How much does a boat to the Sangam cost?",
        a: "Fares are set by the Mela administration each year and shown on charts at the boat ghats. Check the chart, and agree the fare before you board.",
      },
      {
        q: "Are life jackets compulsory?",
        a: "The administration requires licensed boats to carry life jackets for passengers. Wear one, even if others don't.",
      },
      {
        q: "Who are the Nishads?",
        a: "A boating and fishing community of the Ganga plain. They revere Nishadraj Guh of the Ramayana, who helped Rama cross the Ganga near Prayag.",
      },
    ],
    sources: [
      { label: "Boat fares and safety checks (Deccan Herald)", href: "https://www.deccanherald.com/india/uttar-pradesh/maha-kumbh-mela-administration-hikes-boat-fare-by-50-3325598" },
      { label: "Boatmen at the Kumbh (The Wire)", href: "https://m.thewire.in/article/rights/kumbh-prayagraj-boatmen-without-work-mafia" },
      { label: "Shringverpur (Wikipedia)", href: "https://en.wikipedia.org/wiki/Shringverpur" },
      { label: "Nishada (Wikipedia)", href: "https://en.wikipedia.org/wiki/Nishada" },
    ],
    related: [
      { label: "Triveni Sangam", href: "/places/triveni-sangam", description: "Where the boats take you" },
      { label: "Saraswati Ghat", href: "/places/saraswati-ghat", description: "A main boat ghat by the Fort" },
      { label: "Safety Desk", href: "/help", description: "Emergency numbers and river safety" },
    ],
  },
];
