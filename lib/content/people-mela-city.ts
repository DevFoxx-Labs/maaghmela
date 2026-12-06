/**
 * People pages: the workers and services who build, clean and guard the tent city.
 * Accuracy and privacy rules: see `people.ts`. Roles only: no officials by name.
 * Emergency numbers are NOT typed here; link to /help, which reads them from the helpline data.
 */
import type { PersonEntry } from "./people.ts";

export const melaCityPeople: PersonEntry[] = [
  // ── Sanitation workers ────────────────────────────────────────────────────
  {
    slug: "sanitation-workers",
    kind: "role",
    group: "mela-city",
    name: "Sanitation Workers",
    nameHi: "सफ़ाई कर्मी",
    summary: "The thousands of workers who keep a city of tents, toilets and bathing ghats clean through the winter, day and night.",
    lead: "**Sanitation workers** (सफ़ाई कर्मी) are among the largest workforces of the Magh Mela and among the least seen. For the 2026 Mela the administration reported **more than 3,500 sanitation workers** for some **25,000 toilets** across seven sectors. They clean the toilets, sweep the roads and ghats, collect the waste and clear the river banks after each great bathing day, in shifts that run through the cold nights.",
    glance: {
      alsoKnownAs: "Safai karmi, Swachhata karmi",
      tradition: "Employed by the Mela administration and its contractors; many come from other districts for the season",
      whereAtMela: "Everywhere: toilet blocks, roads, ghats and the riverbank; most live in workers' camps in the Mela area",
      whenPresent: "From before the Mela opens until after it is cleared",
      recognise: "Uniforms or reflective jackets, brooms, handcarts and waste trolleys",
    },
    sections: [
      {
        id: "the-work",
        heading: "The work",
        blocks: [
          {
            type: "ul",
            items: [
              "**Toilets**: cleaning and checking the toilet blocks across the sectors, many times a day.",
              "**Roads and camps**: sweeping, and collecting waste from the bins along the roads.",
              "**Ghats and riverbank**: clearing flowers, clothes, plastic and other waste left after bathing, above all after the big snan days.",
              "**After the Mela**: clearing the sands once the tents come down.",
            ],
          },
          {
            type: "p",
            text: "The numbers rise with the size of the Mela: around 15,000 sanitation workers were reported for the 2025 Maha Kumbh. Many workers come from districts across Uttar Pradesh for the season and live with their families in camps inside the Mela area.",
          },
        ],
      },
      {
        id: "how-to-help",
        heading: "How visitors can help",
        blocks: [
          {
            type: "checklist",
            items: [
              "Use the toilets, never the open ground or the riverbank.",
              "Put waste in the bins, and carry a bag for your own.",
              "Don't throw polythene, plastic bottles or packaging into the river.",
              "Leave flowers and puja offerings at the collection points, not in plastic bags in the water.",
              "Report a blocked or broken toilet at the nearest help point instead of walking away.",
              "Say thank you. It is cold, hard work.",
            ],
          },
        ],
      },
    ],
    etiquette: [
      "**Treat workers with respect**, and don't photograph them at work without asking.",
      "**Don't leave waste for someone else** to clear from the ghats.",
    ],
    faqs: [
      {
        q: "How many sanitation workers work at the Magh Mela?",
        a: "For the 2026 Magh Mela the administration reported more than 3,500 sanitation workers for over 25,000 toilets. The figure changes each year with the size of the Mela.",
      },
      {
        q: "Where do I report a dirty or broken toilet?",
        a: "At the nearest help or information point, or to a sanitation supervisor. The Safety Desk page lists the Mela's help numbers once they are published.",
      },
    ],
    sources: [
      { label: "Magh Mela 2026 preparations: toilets and sanitation workers (The Tribune)", href: "https://www.tribuneindia.com/news/uttar-pradesh/magh-mela-2026-to-host-12-15-crore-pilgrims-says-up-cm-preparation-in-full-swing" },
      { label: "Magh Purnima 2026: 800 hectares, seven sectors, 3,500 workers (Devdiscourse)", href: "https://www.devdiscourse.com/article/law-order/3789578-magh-purnima-around-210-crore-devotees-take-holy-dip-in-ganga-at-prayagraj" },
      { label: "Maha Kumbh 2025: sanitation (All India Radio News)", href: "https://www.newsonair.gov.in/mahakumbh-sanitation-and-hygiene-top-priority-of-govt" },
    ],
    related: [
      { label: "Mela Etiquette & Packing", href: "/guides/guidelines", description: "Keeping the river and the camps clean" },
      { label: "Police and Rescue", href: "/people/police-and-rescue", description: "The people who keep the Mela safe" },
      { label: "Mela Atlas", href: "/map", description: "Find toilets, water and help points" },
    ],
  },

  // ── Police and rescue ─────────────────────────────────────────────────────
  {
    slug: "police-and-rescue",
    kind: "role",
    group: "mela-city",
    name: "Police, Water Police and Rescue",
    nameHi: "पुलिस, जल पुलिस और बचाव दल",
    summary: "The police, water police, divers, disaster-response teams and firefighters who keep crowds and the river safe.",
    lead: "The Magh Mela has its own **police district**: police stations and outposts inside the Mela area, a **water police** (जल पुलिस) with boats and divers on the rivers, teams of the **NDRF** and **SDRF** (national and state disaster response forces), fire stations, watchtowers and **lost-and-found centres** (खोया-पाया केंद्र). For the 2026 Mela the police reported **more than 10,000 personnel** on duty. In an emergency, call **112**.",
    glance: {
      alsoKnownAs: "Mela Police, Jal Police, NDRF, SDRF, Fire Service",
      tradition: "Uttar Pradesh Police and central and state disaster-response forces, under the Mela administration",
      whereAtMela: "Police stations and outposts in every sector, watchtowers along the ghats, boats and divers on the water, lost-and-found centres at main points",
      whenPresent: "Through the Mela, with extra deployment on the main bathing days",
      recognise: "Police uniforms, boats marked Jal Police, orange-clad NDRF and SDRF teams, red fire tenders",
    },
    sections: [
      {
        id: "who-does-what",
        heading: "Who does what",
        blocks: [
          {
            type: "table",
            caption: "Safety services at the Magh Mela",
            head: ["Service", "What they do", "Where you find them"],
            rows: [
              ["**Mela Police**", "Crowd control, traffic diversions, law and order, complaints", "Police stations and outposts in every sector; on the roads and bridges"],
              ["**Water Police (Jal Police)**", "Patrol the river, watch the bathing areas, rescue from the water", "Boats and posts along the ghats"],
              ["**Divers and boatmen on duty**", "Stand by at every bathing ghat to pull people out of the water", "At the ghats, especially on snan days"],
              ["**NDRF / SDRF**", "Disaster response, water rescue, emergency medical first response", "Deployed across the Mela area on the main days"],
              ["**Fire Service**", "Fires in tents and camps, which are a real risk in winter", "Fire stations and tenders in the sectors"],
              ["**Lost-and-found centres**", "Help people who have lost their group, and make announcements", "Main crossings and sectors; announcements on loudspeakers"],
            ],
          },
          {
            type: "p",
            text: "For the 2026 Mela the plan reported 17 police stations, 42 outposts, 20 watchtowers, seven fire stations and a water-police network with its own control room. The numbers change every year.",
          },
        ],
      },
      {
        id: "on-snan-days",
        heading: "On the main bathing days",
        blocks: [
          {
            type: "ul",
            items: [
              "**One-way routes and diversions**: the police turn roads and pontoon bridges one-way. Follow them even if your route becomes longer.",
              "**Holding areas**: crowds are sometimes held back and released in batches. Wait calmly; pushing is the main danger in a crowd.",
              "**Bathing areas**: bathe only inside the marked area, where the water police and divers are watching.",
              "**Vehicles**: most vehicles are stopped well outside the Mela area.",
            ],
          },
          {
            type: "p",
            text: "Read the [Safety Desk](/help) for emergency numbers, lost-and-found and how to share your location, and [Mela Etiquette & Packing](/guides/guidelines) for crowd and river safety.",
          },
        ],
      },
    ],
    etiquette: [
      "**Follow police and loudspeaker instructions** at once, especially on bridges and at the ghats.",
      "**Don't film or argue with officers directing a crowd.** Step aside and ask at the outpost.",
      "**If you are lost or have lost someone, go to a police post or lost-and-found centre.** Don't wander looking alone.",
    ],
    faqs: [
      {
        q: "What number do I call in an emergency at the Mela?",
        a: "Call 112, India's emergency number. The Safety Desk page lists the other national helplines and the Mela's own numbers once they are published.",
      },
      {
        q: "What is the water police?",
        a: "A police unit with boats and divers that patrols the rivers and watches the bathing areas to prevent drowning.",
      },
      {
        q: "What do I do if someone in my group goes missing?",
        a: "Go to the nearest police post or lost-and-found centre at once and give a description. Agree a meeting point with your group before every snan day.",
      },
    ],
    sources: [
      { label: "Magh Mela 2026: security plan (The Tribune)", href: "https://www.tribuneindia.com/news/uttar-pradesh/magh-mela-2026-to-host-12-15-crore-pilgrims-says-up-cm-preparation-in-full-swing" },
      { label: "Magh Purnima 2026: police and NDRF/SDRF deployment (Devdiscourse)", href: "https://www.devdiscourse.com/article/law-order/3789578-magh-purnima-around-210-crore-devotees-take-holy-dip-in-ganga-at-prayagraj" },
      { label: "National Disaster Response Force (Wikipedia)", href: "https://en.wikipedia.org/wiki/National_Disaster_Response_Force" },
    ],
    related: [
      { label: "Safety Desk", href: "/help", description: "Emergency numbers, lost-and-found, share your location" },
      { label: "Mela Etiquette & Packing", href: "/guides/guidelines", description: "Crowd and river safety" },
      { label: "Boatmen of the Sangam", href: "/people/boatmen", description: "Taking a boat safely to the Sangam" },
    ],
  },
  // ── Mela administration ───────────────────────────────────────────────────
  {
    slug: "mela-administration",
    kind: "role",
    group: "mela-city",
    name: "The Mela Administration",
    nameHi: "मेला प्रशासन",
    summary: "The officials and departments who plan the tent city every year: land, sectors, bridges, water, power, health and safety.",
    lead: "Every year a temporary city is planned, built, run and taken down on the sands of the Sangam, and the **Mela administration** (मेला प्रशासन) is responsible for it. Under the Uttar Pradesh government, the **divisional commissioner** and **district administration** of Prayagraj oversee the Mela, with a **Mela Adhikari** (Mela officer) in day-to-day charge and a **Superintendent of Police (Magh Mela)** for security. For 2026 they planned a Mela of about **800 hectares in seven sectors**.",
    glance: {
      alsoKnownAs: "Mela Pradhikaran (Mela Authority), Mela Adhikari's office",
      tradition: "The Uttar Pradesh government: divisional and district administration, police, and departments such as PWD, irrigation, health, power and sanitation",
      whereAtMela: "The Mela administration's offices and control rooms in the Mela area; a sector office in each sector",
      whenPresent: "Planning starts months before the Mela; offices run through it and until the area is cleared",
      recognise: "Sector offices with signboards, officials' vehicles, and the information and help points across the sectors",
    },
    sections: [
      {
        id: "what-they-do",
        heading: "What the administration does",
        blocks: [
          {
            type: "ul",
            items: [
              "**Land**: marks out the sectors once the river recedes and allots plots, first to the [akharas](/discover/akharas), then to the [Dandi Bada](/people/dandi-sanyasis), [Acharya Bada](/people/acharya-bada), [Khak Chowk](/people/khak-chowk) and [Prayagwals](/people/prayagwals), then to other institutions.",
              "**Roads and bridges**: steel-plate roads on the sand and **pontoon bridges** across the Ganga (see [Tent and Bridge Builders](/people/tent-and-bridge-builders)).",
              "**Water, power and sanitation**: water lines and taps, electricity and street lights, toilets and waste collection (see [Sanitation Workers](/people/sanitation-workers)).",
              "**River**: barricades and marked bathing areas at the ghats, and the flow of water at the Sangam, with the irrigation department.",
              "**Health**: hospitals, health centres and ambulances (see [Doctors and Volunteers](/people/doctors-and-volunteers)).",
              "**Security and crowds**: with the police, the routes, diversions and holding areas on snan days (see [Police and Rescue](/people/police-and-rescue)).",
              "**Rules and fares**: boat fares, stall allotments, and the dates of the main bathing days, which it publishes.",
            ],
          },
        ],
      },
      {
        id: "in-numbers",
        heading: "The 2026 Mela in numbers (as planned)",
        blocks: [
          {
            type: "table",
            caption: "Magh Mela 2026 plan, as reported before the Mela",
            head: ["Item", "Planned"],
            rows: [
              ["Area", "About 800 hectares"],
              ["Sectors", "7"],
              ["Pontoon bridges", "7"],
              ["Parking areas", "42"],
              ["Toilets", "About 25,000"],
              ["Hospitals", "Two 20-bed hospitals, plus health centres and ambulances"],
            ],
          },
          {
            type: "p",
            text: "These are the figures announced in the weeks before the 2026 Mela. Numbers change each year; for the coming Mela, follow the administration's own announcements.",
          },
        ],
      },
      {
        id: "talking-to-them",
        heading: "When you need the administration",
        blocks: [
          {
            type: "p",
            text: "For help on the ground, go to the nearest **sector office**, information point or police post. For emergencies, call **112**. The [Safety Desk](/help) lists the Mela's own help numbers once they are published. We are an independent guide, not the Mela administration.",
          },
        ],
      },
    ],
    etiquette: [
      "**Follow the administration's announcements** for bathing days, routes and boat rules; they change from year to year.",
      "**Report problems at the sector office** rather than on social media alone.",
    ],
    faqs: [
      {
        q: "Who organises the Magh Mela?",
        a: "The Uttar Pradesh government, through the divisional and district administration of Prayagraj, with a Mela Adhikari (Mela officer) in day-to-day charge and the police responsible for security.",
      },
      {
        q: "How big is the Magh Mela?",
        a: "For 2026 the administration planned about 800 hectares in seven sectors, with seven pontoon bridges. The size changes each year with the river and the expected crowds.",
      },
    ],
    sources: [
      { label: "Magh Mela 2026 preparations (Indian Masterminds)", href: "https://indianmasterminds.com/news/magh-mela-2026-preparations-yogi-adityanath-prayagraj-162497/" },
      { label: "Magh Mela 2026 to host 12–15 crore pilgrims (The Tribune)", href: "https://www.tribuneindia.com/news/uttar-pradesh/magh-mela-2026-to-host-12-15-crore-pilgrims-says-up-cm-preparation-in-full-swing" },
      { label: "Magh Mela land allotment (Amrit Vichar)", href: "https://www.amritvichar.com/article/562937/land-allotment-work-continues-for-magh-mela-in-prayagraj" },
    ],
    related: [
      { label: "Police and Rescue", href: "/people/police-and-rescue", description: "Security, river safety and lost-and-found" },
      { label: "Tent and Bridge Builders", href: "/people/tent-and-bridge-builders", description: "Who build the city on the sand" },
      { label: "Safety Desk", href: "/help", description: "Emergency numbers and help" },
    ],
  },

  // ── Builders ──────────────────────────────────────────────────────────────
  {
    slug: "tent-and-bridge-builders",
    kind: "role",
    group: "mela-city",
    name: "Tent and Bridge Builders",
    nameHi: "टेंट और पुल बनाने वाले",
    summary: "The workers who raise a city of tents, steel-plate roads and pontoon bridges on the riverbed in a few weeks, and take it down again.",
    lead: "When the monsoon floods recede in autumn, the sands of the Sangam are empty. Within weeks, thousands of **workers** turn them into a city: they level the sand, lay **steel-plate roads**, float **pontoon bridges** across the Ganga, run water and power lines, and raise tens of thousands of **tents**, pandals and camp gates. After the last snan day they take it all down again before the river rises.",
    glance: {
      tradition: "Public Works Department and other government crews, tent contractors, electricians, carpenters and labourers, many from other districts",
      whereAtMela: "Everywhere; most visible before the Mela opens and after it ends",
      whenPresent: "From late autumn, when the river recedes, until the area is cleared after the Mela",
      recognise: "Crews laying steel plates, bamboo and cloth for tents, and floats being joined into bridges",
    },
    sections: [
      {
        id: "pontoon-bridges",
        heading: "Pontoon bridges",
        blocks: [
          {
            type: "p",
            text: "A **pontoon bridge** (पीपा पुल, *pipa pul*) floats on rows of hollow steel drums, called pipas, joined by beams and topped with a deck. They link the Mela's sectors on both banks of the Ganga. The pipas are stored between Melas and floated into place each winter. For 2026 the administration planned **seven** pontoon bridges, and the Public Works Department about **160 km** of steel-plate roads.",
          },
          {
            type: "callout",
            tone: "warning",
            text: "On snan days most pontoon bridges are made one-way and some are closed. Follow the police: a crowd stopping on a floating bridge is dangerous.",
          },
        ],
      },
      {
        id: "tents-and-camps",
        heading: "Tents and camps",
        blocks: [
          {
            type: "p",
            text: "Camps range from a Kalpvasi family's small tent with a straw floor to the vast pandals of the saints and the gated camps of institutions, with their decorated entrances. Tents are built from bamboo poles, cloth and canvas by tent contractors and their crews. In recent years a **tent city** of visitor cottages has also been set up, at Arail and elsewhere.",
          },
          {
            type: "p",
            text: "Fire is the great risk in a city of cloth in winter: cooking fires, heaters and electric wiring all cause fires. Follow the camp's fire rules, and never leave a heater or a lamp burning in an empty tent.",
          },
        ],
      },
    ],
    etiquette: [
      "**Keep out of work areas** and away from bridges under construction.",
      "**Don't climb on bridge railings or floats.**",
      "**Never tamper with wiring or water lines** in the camps; report faults at the sector office.",
    ],
    faqs: [
      {
        q: "How many pontoon bridges are there at the Magh Mela?",
        a: "It varies by year. For 2026 the administration planned seven. On snan days most are one-way and some may be closed.",
      },
      {
        q: "What is a pipa pul?",
        a: "A pontoon bridge that floats on hollow steel drums (pipas). They are floated into place across the Ganga each year for the Mela.",
      },
    ],
    sources: [
      { label: "Magh Mela 2026: seven pontoon bridges, 160 km of steel-plate roads (Indian Masterminds)", href: "https://indianmasterminds.com/news/magh-mela-2026-preparations-yogi-adityanath-prayagraj-162497/" },
      { label: "Pontoon bridge (Wikipedia)", href: "https://en.wikipedia.org/wiki/Pontoon_bridge" },
    ],
    related: [
      { label: "The Mela Administration", href: "/people/mela-administration", description: "Who plans the city" },
      { label: "Mela Atlas", href: "/map", description: "Bridges and sectors on the map" },
      { label: "Mela Etiquette & Packing", href: "/guides/guidelines", description: "Crowd and fire safety" },
    ],
  },

  // ── Doctors and volunteers ────────────────────────────────────────────────
  {
    slug: "doctors-and-volunteers",
    kind: "role",
    group: "mela-city",
    name: "Doctors and Volunteers",
    nameHi: "डॉक्टर और स्वयंसेवक",
    summary: "The doctors, nurses, ambulance crews, volunteers and bhandara organisers who care for pilgrims through the cold weeks of the Mela.",
    lead: "Behind the crowds is a network of care: **government hospitals and health centres** in the Mela area, **ambulances**, Ayurvedic and homeopathic clinics, the medical camps of religious and social organisations, and thousands of **volunteers** who guide pilgrims, help the lost and serve free meals at **bhandaras**. For 2026 the administration planned **two 20-bed hospitals, 12 health centres and 50 ambulances**.",
    glance: {
      alsoKnownAs: "Mela Hospital, Swasthya Kendra, sevak, swayamsevak",
      tradition: "Government health services; organisations' medical camps; volunteers from colleges, religious and social groups",
      whereAtMela: "Hospitals and health centres in the sectors; first-aid posts near the ghats; bhandaras in the camps",
      whenPresent: "Through the Mela, with extra teams on snan days",
      recognise: "Red or green medical-cross signs on tents, ambulances, volunteers in jackets or caps with their group's name",
    },
    sections: [
      {
        id: "health-care",
        heading: "Health care at the Mela",
        blocks: [
          {
            type: "ul",
            items: [
              "**Government hospitals and health centres**: treatment is free. For 2026 the plan was two 20-bed hospitals, 12 health centres, five Ayurvedic and five homeopathic hospitals.",
              "**Ambulances**: call **112** or **108** in an emergency.",
              "**Organisations' medical camps**: many religious and social groups run free clinics in their camps.",
              "**Common problems**: cold and chest infections, high blood pressure, falls, and stomach upsets. Elderly [Kalpvasis](/people/kalpvasis) are most at risk.",
            ],
          },
        ],
      },
      {
        id: "volunteers-and-bhandaras",
        heading: "Volunteers and bhandaras",
        blocks: [
          {
            type: "p",
            text: "Volunteers (*sevaks*) from colleges, religious organisations and social groups help with directions, crowds, lost people and first aid. **Bhandaras**, free communal meals, are run by camps and organisations as seva, and by families as an offering. They are open to all.",
          },
          {
            type: "callout",
            tone: "info",
            title: "Want to volunteer?",
            text: "Volunteer through an established organisation or the administration's own programme, not with strangers. Never take charge of a lost child yourself: take the child to the nearest police post or lost-and-found centre.",
          },
        ],
      },
    ],
    etiquette: [
      "**Make way for ambulances** and stretchers, especially on bridges.",
      "**At a bhandara, eat what you take**, and sit where the servers direct you.",
      "**Thank volunteers**; most give their time unpaid.",
    ],
    faqs: [
      {
        q: "Is medical treatment free at the Magh Mela?",
        a: "Yes, at the government hospitals and health centres in the Mela area. Many organisations also run free medical camps.",
      },
      {
        q: "What number do I call for an ambulance?",
        a: "112 (all emergencies) or 108 (ambulance). The Safety Desk lists the Mela's own numbers once published.",
      },
    ],
    sources: [{ label: "Magh Mela 2026: hospitals, health centres and ambulances (Indian Masterminds)", href: "https://indianmasterminds.com/news/magh-mela-2026-preparations-yogi-adityanath-prayagraj-162497/" }],
    related: [
      { label: "Safety Desk", href: "/help", description: "Emergency numbers and lost-and-found" },
      { label: "Kalpvasis", href: "/people/kalpvasis", description: "Caring for elderly pilgrims" },
      { label: "Police and Rescue", href: "/people/police-and-rescue", description: "Safety on the river and in crowds" },
    ],
  },
];
