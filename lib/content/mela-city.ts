/**
 * The Mela City: how the temporary tent city on the sands of the Sangam is planned, built,
 * run and taken down. Figures are the administration's 2026 plan as reported in the press
 * (same sources as the People › Mela City pages), always labelled as last year's plan.
 * No fares, phone numbers or calendar dates are typed here (dates come from edition.ts).
 */
import { melaEdition } from "./edition.ts";
import { officialSources } from "./snan.ts";
import { sections } from "./sections.ts";
import type { Guide } from "./types.ts";

const year = melaEdition.year;

export const MELA_CITY_PATH = "/discover/mela-city";

export const melaCityGuide: Guide = {
  path: MELA_CITY_PATH,
  trail: [{ label: sections.discover.label, href: sections.discover.href }],
  eyebrow: "The temporary city",
  title: "The Mela City: a tent city on the sands of the Sangam",
  metaTitle: `Magh Mela ${year} Tent City: Sectors, Bridges, How It Works`,
  description:
    "How the Magh Mela's temporary city is built every winter on the Sangam sands: sectors, pontoon bridges, steel roads, camps, water, power, safety and who runs it.",
  lead: "Every winter, after the monsoon floods drain from the riverbed at Prayagraj, a **temporary city** rises on the sands where the Ganga and the Yamuna meet. It has roads, bridges, police stations, hospitals, markets and tens of thousands of tents, and it lives for only a few weeks. For the 2026 Mela the administration planned about **800 hectares in seven sectors**, linked by **seven pontoon bridges**. When the last bathing day is over, the whole city is taken down again before the river rises.",
  updated: "2026-12-07",
  factCheck: {
    checkedOn: null,
    sources: [
      ...officialSources,
      { label: "Magh Mela 2026 preparations: sectors, bridges, roads (Indian Masterminds)", href: "https://indianmasterminds.com/news/magh-mela-2026-preparations-yogi-adityanath-prayagraj-162497/" },
      { label: "Magh Mela 2026 to host 12–15 crore pilgrims (The Tribune)", href: "https://www.tribuneindia.com/news/uttar-pradesh/magh-mela-2026-to-host-12-15-crore-pilgrims-says-up-cm-preparation-in-full-swing" },
    ],
  },
  sections: [
    {
      id: "a-city-that-appears-every-year",
      heading: "A city that appears every year",
      blocks: [
        {
          type: "p",
          text: "For most of the year the land at the **Sangam** is a wide, empty riverbed that floods in the monsoon. When the water drains away in autumn, the Mela administration surveys the new sandbanks, which shift from year to year, and marks out the Mela area. Within a few weeks, crews level the sand, lay roads, float bridges and raise the camps. By the first great bathing day, a city that did not exist two months earlier is home to saints, Kalpvasis, workers and officials, and receives millions of visitors on its biggest days.",
        },
        {
          type: "p",
          text: "The city is rebuilt every year for the Magh Mela, and on a far larger scale every six and twelve years for the Ardh Kumbh and Kumbh. Its layout is never quite the same twice, because the river decides where the dry land is.",
        },
      ],
    },
    {
      id: "sectors",
      heading: "Sectors: how the city is divided",
      blocks: [
        {
          type: "p",
          text: "The Mela area is divided into numbered **sectors**, each with its own sector office, police station or outpost, health post, water and power supply and sanitation staff. Sectors lie on both banks of the Ganga, and the land between the rivers is linked by pontoon bridges. In 2026 there were seven sectors; the number changes with the size of the Mela.",
        },
        {
          type: "p",
          text: "Land is allotted in a traditional order: first to the [akharas](/discover/akharas), then to the three great blocks of saints, the [Dandi Bada](/people/dandi-sanyasis), [Acharya Bada](/people/acharya-bada) and [Khak Chowk](/people/khak-chowk), and the [Prayagwals](/people/prayagwals) who host Kalpvasi families, and then to other religious and social institutions.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Finding your way",
          text: "Ask for directions by **sector number, road name and the name of the camp**, not by tent number alone. Note your camp's sector and nearest bridge when you arrive, and save it in the [Mela Atlas](/map).",
        },
      ],
    },
    {
      id: "roads-and-bridges",
      heading: "Roads and pontoon bridges",
      blocks: [
        {
          type: "p",
          text: "Cars and carts cannot run on loose sand, so the main routes are paved with **steel plates** laid end to end. For 2026 the Public Works Department planned about **160 km** of these roads. Across the Ganga, sectors are joined by **pontoon bridges** (पीपा पुल, pipa pul) that float on rows of hollow steel drums. The drums are stored between Melas and floated into place each winter. See [Tent and Bridge Builders](/people/tent-and-bridge-builders) for how they are built.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "On the main snan days most pontoon bridges become **one-way** and some are closed, and vehicles are stopped well outside the Mela area. Follow the police: a crowd that stops on a floating bridge is dangerous.",
        },
      ],
    },
    {
      id: "camps-and-tents",
      heading: "Camps, pandals and tents",
      blocks: [
        {
          type: "p",
          text: "The city is made of cloth and bamboo. It ranges from a Kalpvasi family's small tent with a straw floor to the large pandals where saints give discourses, and to the gated camps of institutions, with decorated entrances and flags that can be seen from far away. The tall flags of the Prayagwals, each with its own symbol, help families find their purohit's camp.",
        },
        {
          type: "p",
          text: "In recent years tent cottages for visitors have also been set up in parts of the Mela area, including at **Arail** across the Yamuna. See [Camps & Stays](/guides/stay) for the kinds of stay and how to book safely.",
        },
      ],
    },
    {
      id: "services",
      heading: "Water, power, health and sanitation",
      blocks: [
        {
          type: "table",
          caption: "Services in the Mela City (figures from the 2026 plan)",
          head: ["Service", "What there is", "2026 plan, as reported"],
          rows: [
            ["**Drinking water**", "Pipelines and taps along the roads and in the camps", "Laid fresh every year"],
            ["**Electricity**", "Street lights and power for camps, offices and hospitals", "Laid fresh every year"],
            ["**Toilets and sanitation**", "Toilet blocks in every sector; waste collection; cleaning of ghats", "About 25,000 toilets and more than 3,500 sanitation workers"],
            ["**Health**", "Hospitals, health centres, Ayurvedic and homeopathic clinics, ambulances", "Two 20-bed hospitals, 12 health centres, 50 ambulances"],
            ["**Police and rescue**", "Police stations and outposts, water police, fire stations, lost-and-found centres", "More than 10,000 personnel; 17 police stations, 42 outposts"],
            ["**Parking**", "Parking areas on the edges of the Mela", "42 parking areas"],
          ],
        },
        {
          type: "p",
          text: `These are the figures announced before the 2026 Mela, not a promise for ${year}. Where to find water, toilets and medical help on the ground is explained in [On-Ground Essentials](/guides/facilities).`,
        },
      ],
    },
    {
      id: "who-runs-it",
      heading: "Who runs the city",
      blocks: [
        {
          type: "p",
          text: "The Mela is organised by the **Uttar Pradesh government** through the divisional and district administration of Prayagraj, with a **Mela Adhikari** (Mela officer) in day-to-day charge and a Superintendent of Police for the Mela's security. Departments such as public works, irrigation, health, power and sanitation each build and run their part. See [The Mela Administration](/people/mela-administration).",
        },
        {
          type: "p",
          text: "We are an independent guide, not the Mela administration. For official announcements, follow the [Prayagraj district administration](https://prayagraj.nic.in) and the Mela administration's own notices.",
        },
      ],
    },
    {
      id: "a-day-and-night",
      heading: "Life in the city, day and night",
      blocks: [
        {
          type: "ol",
          items: [
            "**Before dawn:** loudspeakers, bells and conch shells wake the camps; Kalpvasis and pilgrims walk through the fog to the ghats.",
            "**Morning:** boats crowd the water at the Sangam; markets open along the main roads.",
            "**Afternoon:** katha and pravachan in the pandals; bhandaras serve free meals in many camps.",
            "**Evening:** aarti at the ghats and in the camps; lamps float on the river; the city lights up.",
            "**Night:** the camps grow quiet, but police, sanitation crews and loudspeaker announcements of lost-and-found carry on.",
          ],
        },
        {
          type: "p",
          text: "Read the full day in [A Day at the Mela](/stories/a-day-at-the-mela).",
        },
      ],
    },
    {
      id: "after-the-mela",
      heading: "After the Mela",
      blocks: [
        {
          type: "p",
          text: "After the last great bathing day the camps leave, the tents come down, the steel plates and pontoon drums are lifted and stored, and sanitation crews clear the sand. By the time the river rises again, the riverbed is empty, ready for the next year's city.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How big is the Magh Mela area?",
      a: "For 2026 the administration planned about 800 hectares in seven sectors. The size changes every year with the river and the expected crowds; the Kumbh is much larger.",
    },
    {
      q: "How many pontoon bridges are there?",
      a: "For 2026 the plan was seven. On the main snan days most are one-way and some may be closed; follow the police.",
    },
    {
      q: "Is the tent city built every year?",
      a: "Yes. The Mela City is built on the riverbed every winter after the monsoon floods recede and taken down after the Mela, before the river rises again.",
    },
    {
      q: "Can visitors stay in the Mela City?",
      a: "Yes: with a Prayagwal family as a Kalpvasi, in the camps of religious institutions, or in visitor tent cottages. See Camps & Stays for how to book safely.",
    },
  ],
  related: [
    { label: sections.map.label, href: sections.map.href, description: "Sangam, ghats, temples and stations on the map" },
    { label: sections.stay.label, href: sections.stay.href, description: "Kalpvasi tents, camps and visitor cottages" },
    { label: sections.essentials.label, href: sections.essentials.href, description: "Water, toilets, medical help and help points" },
    { label: "The Mela Administration", href: "/people/mela-administration", description: "Who plans and runs the city" },
  ],
};
