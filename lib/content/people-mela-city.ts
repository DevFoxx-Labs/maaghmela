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
];
