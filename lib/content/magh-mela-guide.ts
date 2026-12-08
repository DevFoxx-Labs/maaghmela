/**
 * "Magh Mela in Prayagraj: the complete guide" (/discover/magh-mela-prayagraj). Long-form answer
 * page for the Search Console queries "magh mela in prayagraj", "magh mela kab hai",
 * "magh mela kya hai". Research dossier 2026-12-08; sources below.
 *
 * Dates are NEVER typed here: they come from edition.ts (start/end from the official source,
 * snan days provisional until the Mela notice). Crowd and layout figures are quoted as official
 * claims with their year. Helpline numbers live in help.ts; this page links to /help.
 */
import { bathingDatesOfficial, melaEdition } from "./edition.ts";
import { getSnanDays } from "./snan.ts";
import { sections } from "./sections.ts";
import type { Guide } from "./types.ts";

const year = melaEdition.year;

export const MAGH_MELA_GUIDE_PATH = "/discover/magh-mela-prayagraj";

const longDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

const official = bathingDatesOfficial();
const span =
  melaEdition.startDate && melaEdition.endDate
    ? `from **${longDate(melaEdition.startDate)}** to **${longDate(melaEdition.endDate)}**`
    : "in January–February (dates to be announced)";

const snanRows = getSnanDays().map((d) => [
  `[${d.name}](${d.path}) (${d.nameHi})`,
  d.date ? `${longDate(d.date)}${official ? "" : " (provisional)"}` : "To be announced",
  d.summary,
]);

export const maghMelaGuide: Guide = {
  path: MAGH_MELA_GUIDE_PATH,
  trail: [{ label: sections.discover.label, href: sections.discover.href }],
  eyebrow: "Complete guide",
  title: `Magh Mela in Prayagraj ${year}: the complete guide`,
  metaTitle: `Magh Mela Prayagraj ${year}: Dates, Snan, Kalpvas, How to Reach`,
  description: `Magh Mela ${year} in Prayagraj: what it is, dates and snan days, Kalpvas rules, the tent city, how to reach the Sangam, where to stay, weather, safety and FAQs.`,
  lead: `The **Magh Mela** (माघ मेला) is the great religious fair held every year at the **Triveni Sangam in Prayagraj**, Uttar Pradesh, during the Hindu month of **Magh**. In ${year} it runs ${span}. Pilgrims come to bathe where the Ganga and the Yamuna meet, **Kalpvasis** live by the river for a month under a vow, saints hold their camps, and a city of tents rises on the riverbed. This guide explains what the Mela is, when the bathing days are, how Kalpvas works, how the tent city is laid out, and how to reach, stay and stay safe.`,
  updated: "2026-12-08",
  factCheck: {
    checkedOn: null,
    sources: [
      ...(melaEdition.sourceUrl && melaEdition.sourceNotice ? [{ label: melaEdition.sourceNotice, href: melaEdition.sourceUrl }] : []),
      { label: "Prayagraj district administration", href: "https://prayagraj.nic.in" },
      { label: "Amar Ujala: Magh Mela 2027 begins with Ganga Pujan (4 Dec 2026)", href: "https://www.amarujala.com/uttar-pradesh/allahabad/magh-mela-2027-commences-with-ganga-pujan-the-fair-will-be-set-up-across-eight-sectors-2026-12-04" },
      { label: "All India Radio: Magh Mela 2026 concludes", href: "https://www.newsonair.gov.in/prayagraj-over-4-million-devotees-take-holy-dip-as-magh-mela-concludes-on-maha-shivratri" },
      { label: "Ramcharitmanas, Bal Kand (IIT Kanpur)", href: "https://www.ramcharitmanas.iitk.ac.in/ramcharitmanas?page=0,43" },
    ],
  },
  sections: [
    {
      id: "at-a-glance",
      heading: `Magh Mela ${year} at a glance`,
      blocks: [
        {
          type: "table",
          caption: `Magh Mela ${year}: key facts`,
          head: ["", "Details"],
          rows: [
            ["**What**", "Annual Hindu religious fair: holy bathing, Kalpvas, saints' camps, katha and daan"],
            ["**Where**", "On the sands around the [Triveni Sangam](/places/triveni-sangam), Prayagraj, Uttar Pradesh"],
            ["**When**", `${span.replace(/\*\*/g, "")}`],
            ["**Main bathing days**", `Six: Makar Sankranti, Paush Purnima, Mauni Amavasya, Basant Panchami, Maghi Purnima, Maha Shivratri${official ? "" : " (dates provisional until the Mela notice)"}`],
            ["**Biggest day**", "Mauni Amavasya, the new-moon day of silence"],
            ["**Planned size**", `Newspapers reporting the administration's planning (December 2026) give about 900 hectares in eight sectors with nine pontoon bridges; final figures come from the Mela administration`],
            ["**Entry**", "Free. Bathing is free; you pay for boats, stays, food and what you buy"],
            ["**Nearest station**", "Prayagraj Sangam station; Prayagraj Junction is about 6.5 km by road"],
          ],
        },
      ],
    },
    {
      id: "what-is-magh-mela",
      heading: "What is the Magh Mela?",
      blocks: [
        {
          type: "p",
          text: "Magh is the eleventh month of the Hindu calendar, falling in January and February. Hindu tradition holds that bathing in a sacred river during this month brings great merit, and that the most sacred of all places to bathe is **Prayag**, where the Ganga and the Yamuna meet. Every year, for about six weeks around the month of Magh, families, ascetics and pilgrims from all over India gather here. That gathering is the Magh Mela.",
        },
        {
          type: "p",
          text: "It is not one event but many things happening at once: the **snan**, the holy dip on the great bathing days; **Kalpvas**, a month-long vow of simple living by the river; the camps of **akharas, saints and religious institutions** with their discourses, bhajans and free kitchens; the **Prayagwal** priests receiving the families whose ancestors they have served for generations; and a fair of stalls, food, books, puja goods and crafts along the Mela roads.",
        },
        {
          type: "p",
          text: "Unlike the Kumbh, which comes only every six or twelve years, the Magh Mela is held **every year**. For many families it is the real heart of the tradition: the same tent, the same priest and the same month by the river, year after year.",
        },
      ],
    },
    {
      id: "history",
      heading: "History and scripture",
      blocks: [
        {
          type: "p",
          text: "The bathing fair at Prayag in Magh is far older than the Kumbh. Historians treat the riverside Magh festival as one of the oldest continuous pilgrimage traditions in India, mentioned in early Puranas, while the twelve-yearly Kumbh at Prayag, in the form we know it, is documented only from the 19th century.",
        },
        {
          type: "ul",
          items: [
            "**Mahabharata:** the chapters on pilgrimage praise bathing at Prayag in the month of Magh.",
            "**Matsya Purana:** the *Prayag Mahatmya* (chapters 103–112) describes the merit of bathing at the confluence in Magh, told by the sage Markandeya to Yudhishthira.",
            "**Padma Purana:** speaks of the fruit of bathing at Prayag in Magh while the sun is in Capricorn (Makar).",
            "**Ramcharitmanas:** in the Bal Kand, Tulsidas describes how, when the sun enters Makar in Magh, everyone comes to Tirthraj Prayag, gods and humans alike bathe at the Triveni, stay through the month and return home, every year.",
            "**Xuanzang (7th century):** the Chinese pilgrim described King Harsha's great almsgiving on the sands at Prayag. Scholars disagree whether this was an early form of the Mela.",
            "**Mughal records:** an inscription on the Ashoka pillar in the fort, from about Akbar's time, mentions the Magh Mela at Prayag Tirth Raj.",
          ],
        },
        {
          type: "p",
          text: "Read the long story in our [Chronicles](/stories) and the [Sacred Geography of Prayag](/interests/sacred-geography).",
        },
      ],
    },
    {
      id: "dates",
      heading: `Magh Mela ${year} dates and snan days`,
      blocks: [
        {
          type: "p",
          text: `The Mela runs ${span}. The six great bathing days (snan parva) follow the Hindu lunar calendar, so they move every year.`,
        },
        ...(official
          ? []
          : [
              {
                type: "callout" as const,
                tone: "info" as const,
                title: "Snan dates are provisional",
                text: "The bathing dates below are worked out from the Hindu panchang. They will be checked against the Mela administration's official notice when it is published. Confirm locally before you travel for a particular day.",
              },
            ]),
        {
          type: "table",
          caption: `Magh Mela ${year} snan days`,
          head: ["Snan day", "Date", "Why it matters"],
          rows: snanRows,
        },
        {
          type: "p",
          text: "Each day has its own page with its meaning, customs and practical tips; see the [Snan Parva Calendar](/snan-dates) and the full [Mela calendar](/calendar).",
        },
      ],
    },
    {
      id: "kalpvas",
      heading: "Kalpvas: a month by the river",
      blocks: [
        {
          type: "p",
          text: "**Kalpvas** is the vow at the centre of the Magh Mela. A Kalpvasi, very often a householder couple in later life, leaves home and lives in a simple tent on the sands for the month of Magh, usually from **Paush Purnima to Maghi Purnima**. Many keep the vow for twelve years in a row.",
        },
        {
          type: "checklist",
          items: [
            "Bathe in the Ganga, traditionally three times a day",
            "Eat once a day, simple sattvik food, often cooked by themselves",
            "Sleep on the ground or on straw, not on a bed",
            "Spend the day in prayer, scripture, katha and satsang",
            "Give in charity and serve saints and the poor",
            "Avoid anger, lies, gossip and comforts",
          ],
        },
        {
          type: "p",
          text: "Kalpvasis usually stay in the camps of their family's Prayagwal priest. At the end of the month they bathe on Maghi Purnima, hear the Satyanarayan katha, offer dakshina and feed saints before going home. Officials expected some 15–25 lakh Kalpvasis at the 2026 Mela. Everything about the vow, day by day: [The Kalpvas Vow](/discover/kalpvas).",
        },
      ],
    },
    {
      id: "mela-city",
      heading: "The tent city: sectors, bridges and camps",
      blocks: [
        {
          type: "p",
          text: "Every year after the monsoon floods drain away, the Mela administration levels the exposed riverbed and builds a temporary city on it: roads of steel plates, pontoon bridges across the Ganga, electricity, water pipelines, toilets, hospitals, police stations and fire posts. The area is divided into numbered **sectors**, each with its own office, police post and services. Land is allotted to akharas, religious institutions, Prayagwal priests and Kalpvasis.",
        },
        {
          type: "ul",
          items: [
            "**2026 edition (official figures):** about 800 hectares in seven sectors, 3 January to 15 February 2026. The district reported more than 22 crore bathers over the season.",
            `**${year} edition (planning, as reported in December 2026):** about 900 hectares in eight sectors with nine pontoon bridges. Earlier planning reports spoke of a new sector opposite the [Nagvasuki temple](/places/nagvasuki-mandir), more parking and more CCTV cameras. Final figures come from the Mela administration.`,
            "Positions of hospitals, toilets, lost-and-found centres and police posts change every year with the layout. Ask at the nearest police post or sector office.",
          ],
        },
        {
          type: "p",
          text: "How the city works, sector by sector: [Mela City](/discover/mela-city). Essentials on the ground: [On-Ground Essentials](/guides/facilities). The orders of ascetics and their camps: [Akharas](/discover/akharas).",
        },
      ],
    },
    {
      id: "what-to-do",
      heading: "What to do at the Magh Mela",
      blocks: [
        {
          type: "ol",
          items: [
            "**Take the holy dip** at the [Triveni Sangam](/places/triveni-sangam), on a snan day or any day of the Mela.",
            "**Take a boat** to the meeting point of the rivers and watch the gulls that winter on the water.",
            "**Visit the temples** near the confluence: [Bade Hanuman](/places/bade-hanuman-mandir), the [Akshayvat](/places/akshayvat-patalpuri), [Alopi Devi](/places/alopi-devi-mandir), [Nagvasuki](/places/nagvasuki-mandir) and [Shankar Viman Mandapam](/places/shankar-viman-mandapam).",
            "**Sit in a katha or satsang** in the camps of saints and institutions; most are open to all.",
            "**Eat at a bhandara**, the free community kitchens run by camps and devotees.",
            "**Watch the evening aarti** and float a leaf-cup lamp (deep daan) on the river.",
            "**Meet your Prayagwal** if your family has one: they keep records of your ancestors' visits.",
            "**Walk the Mela roads** for books, rudraksha, puja items, woollens and local food.",
          ],
        },
        {
          type: "p",
          text: "Twelve rituals explained, with how to take part respectfully: [Living Rituals](/experiences).",
        },
      ],
    },
    {
      id: "reach",
      heading: "How to reach the Magh Mela",
      blocks: [
        {
          type: "table",
          caption: "Getting to Prayagraj",
          head: ["By", "How"],
          rows: [
            ["**Train**", "Prayagraj Junction (main station), Prayagraj Sangam (Daraganj, closest to the Sangam), Prayag Junction, Rambagh, Naini, Phaphamau, Chheoki, Subedarganj and Jhusi. Extra Mela trains run on snan days"],
            ["**Air**", "Prayagraj Airport at Bamrauli, about 12–13 km from the city. Varanasi airport is about 150 km away and Lucknow about 200 km"],
            ["**Road**", "Prayagraj is on the Delhi–Kolkata highway. By road the district gives Varanasi about 112 km, Lucknow about 183 km and Delhi about 582 km"],
            ["**In the city**", "Autos, e-rickshaws and taxis to the Sangam. On snan days vehicles stop at parking areas outside the Mela and shuttle buses or walking take you in"],
          ],
        },
        {
          type: "p",
          text: "Maps and step-by-step routes to the Sangam from each station: [Triveni Sangam](/places/triveni-sangam#location). Full travel guide with snan-day diversions: [Journey to Prayagraj](/guides/getting-there).",
        },
      ],
    },
    {
      id: "stay",
      heading: "Where to stay",
      blocks: [
        {
          type: "ul",
          items: [
            "**Kalpvasi and Prayagwal camps** inside the Mela: simple tents, usually through your family's priest or an institution.",
            "**Tent colonies:** UP Tourism (UPSTDC) ran a Sangam Tent Colony on the Arail side for the 2026 Mela; private camps also operate. Book only through official or well-known operators and check what is included.",
            "**Dharamshalas, ashrams and hotels** in the city, especially Civil Lines, the station area and Daraganj. Book early for snan days.",
          ],
        },
        {
          type: "p",
          text: "Options and what to check before paying: [Camps & Stays](/guides/stay).",
        },
      ],
    },
    {
      id: "weather",
      heading: "Weather and what to pack",
      blocks: [
        {
          type: "p",
          text: "January in Prayagraj is cold: averages run from about 9–10 °C at night to the low 20s °C by day, and dense morning fog is common, which can delay trains and flights. Nights on the open sands feel colder than in the city. February warms up steadily.",
        },
        {
          type: "checklist",
          items: [
            "Warm layers, a shawl or blanket, a woollen cap and socks",
            "A towel and a change of clothes for the dip",
            "Slip-on footwear and a cloth bag for wet clothes",
            "ID card, a little cash in small notes, a charged power bank",
            "Your medicines and a small first-aid kit",
            "A note with your phone number for children and older people",
          ],
        },
        {
          type: "p",
          text: "The full list and the customs to respect: [Mela Etiquette & Packing](/guides/guidelines).",
        },
      ],
    },
    {
      id: "safety",
      heading: "Safety and help",
      blocks: [
        {
          type: "callout",
          tone: "warning",
          title: "On the big snan days",
          text: "Mauni Amavasya draws the largest crowds of the season. Go with a plan: a fixed meeting point, phone numbers written down, children's hands held. Don't stop on bridges or ramps, follow police directions and leave the ghat as soon as you have bathed.",
        },
        {
          type: "ul",
          items: [
            "Bathe only inside the barricaded areas; the water police and divers watch these.",
            "Lost someone? Go to the nearest lost-and-found (khoya-paya) centre or police post. In an emergency call **112**.",
            "Beware of touts selling \"VIP darshan\", unofficial tent bookings or boat rides away from the ghats.",
            "Save your camp on the [Mela Atlas](/map) so you can find your way back.",
          ],
        },
        {
          type: "p",
          text: "Emergency numbers, lost-and-found and sharing your location: [Safety Desk](/help).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: `When is Magh Mela ${year}?`,
      a: `In ${year} the Magh Mela runs ${span.replace(/\*\*/g, "")}. The snan days are listed on this page${official ? "" : " (provisional until the Mela administration's notice)"}.`,
    },
    {
      q: "Where is the Magh Mela held?",
      a: "On the sands around the Triveni Sangam in Prayagraj, Uttar Pradesh, where the Ganga and the Yamuna meet, on both banks of the Ganga.",
    },
    {
      q: "What is the difference between the Magh Mela and the Kumbh Mela?",
      a: "They are the same gathering at the same place. The Magh Mela is held every year; every six years it becomes the Kumbh and every twelve years the Maha Kumbh, which are far larger and bring all the akharas in procession.",
    },
    {
      q: "Which is the biggest bathing day of the Magh Mela?",
      a: "Mauni Amavasya, the new-moon day of Magh. It draws the largest crowd of the season.",
    },
    {
      q: "What is Kalpvas?",
      a: "A month-long vow kept by living in a tent at the Sangam during Magh, usually from Paush Purnima to Maghi Purnima: bathing in the Ganga, eating once a day, sleeping on the ground, and spending the days in prayer and charity.",
    },
    {
      q: "How many days does the Magh Mela last?",
      a: "About six to seven weeks, from Makar Sankranti or Paush Purnima to Maha Shivratri. The exact length changes every year with the lunar calendar.",
    },
    {
      q: "Can I visit for just one day?",
      a: "Yes. Many pilgrims come for a single snan day or a weekend. Entry and bathing are free; you only need to plan travel and, if you stay overnight, a place to sleep.",
    },
    {
      q: "Which railway station is nearest to the Magh Mela?",
      a: "Prayagraj Sangam station in Daraganj is the closest to the Sangam. Prayagraj Junction, where most long-distance trains stop, is about 6.5 km by road.",
    },
    {
      q: "How do I book a tent at the Magh Mela?",
      a: "Through your family's Prayagwal priest or an institution's camp, or through UP Tourism and established private camps. Avoid paying unknown agents; see Camps & Stays for what to check.",
    },
    {
      q: "What is the weather like during the Magh Mela?",
      a: "Cold and often foggy in January, with nights near 9–10 °C and days in the low 20s °C; milder in February. Carry warm layers.",
    },
    {
      q: "Who are the Prayagwals?",
      a: "The hereditary pilgrim priests of Prayag (also called pandas or teerth purohits). They host pilgrims, perform their rituals and keep family registers going back generations. Each camp flies its own flag so families can find it.",
    },
    {
      q: "Is there an entry fee for the Magh Mela?",
      a: "No. Entry to the Mela area and bathing at the Sangam are free.",
    },
  ],
  related: [
    { label: "Triveni Sangam", href: "/places/triveni-sangam", description: "The confluence: map, routes, boats and the snan." },
    { label: sections.snan.label, href: sections.snan.href, description: "The six great bathing days and what each means." },
    { label: sections.kalpvas.label, href: sections.kalpvas.href, description: "A month of austerity and prayer by the Sangam." },
    { label: "Mela City", href: "/discover/mela-city", description: "How the tent city on the riverbed works." },
    { label: sections.reach.label, href: sections.reach.href, description: "Rail, air and road, and the snan-day diversions." },
    { label: sections.map.label, href: sections.map.href, description: "Every place on one map, and save your camp." },
  ],
};
