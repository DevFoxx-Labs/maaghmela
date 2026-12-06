/**
 * How to reach Magh Mela. Station names/codes and airports are public facts, but they are
 * still marked unchecked (factCheck.checkedOn = null) until an editor confirms them against
 * the listed official sources. No distances, fares or timings are given on purpose: they
 * change, and we do not publish numbers we have not verified.
 */
import { melaEdition } from "./edition.ts";
import type { Guide } from "./types.ts";
import { sections } from "./sections.ts";

const year = melaEdition.year;

export const gettingThereGuide: Guide = {
  path: "/guides/getting-there",
  trail: [{ label: sections.handbook.label, href: sections.handbook.href }],
  eyebrow: sections.handbook.label,
  title: "How to reach Magh Mela, Prayagraj",
  metaTitle: `How to Reach Magh Mela ${year}: Train, Flight, Road`,
  description:
    "Reach the Magh Mela at Triveni Sangam, Prayagraj by train, flight or road: which station to use, nearby airports, buses, local transport and snan-day traffic rules.",
  lead: "The Magh Mela is held on the sandbanks around the **Triveni Sangam in Prayagraj, Uttar Pradesh**. Most pilgrims arrive by **train**: Prayagraj has several stations on all sides of the river. The nearest airport is **Prayagraj Airport (IXD)**, with Varanasi and Lucknow as larger alternatives. On main snan days, vehicles are stopped well outside the Mela area, so plan to walk the last stretch.",
  updated: "2026-12-06",
  factCheck: {
    checkedOn: null,
    sources: [
      { label: "Indian Railways train enquiry (NTES)", href: "https://enquiry.indianrail.gov.in/ntes/" },
      { label: "IRCTC train booking", href: "https://www.irctc.co.in" },
      { label: "UP State Road Transport Corporation", href: "https://www.upsrtc.com" },
      { label: "Airports Authority of India", href: "https://www.aai.aero" },
      { label: "Prayagraj district administration", href: "https://prayagraj.nic.in" },
    ],
  },
  sections: [
    {
      id: "snan-day-travel",
      heading: "Travelling on a main snan day",
      blocks: [
        {
          type: "callout",
          tone: "warning",
          title: "Expect to walk",
          text: "On and around the main [snan days](/snan-dates), the police usually stop private vehicles at parking areas outside the Mela and turn some roads and pontoon bridges one-way. Follow the signs and the police diversions, even if your map app shows a shorter route.",
        },
        {
          type: "ul",
          items: [
            "Arrive the day before if you can, and stay as close as possible to where you will bathe.",
            "Wear comfortable shoes and carry a light bag. You may walk several kilometres each way.",
            "Fix a meeting point with your group before you leave the parking area or station.",
            "Check the Mela administration's traffic plan for the day, published before each main snan day.",
          ],
        },
      ],
    },
    {
      id: "by-train",
      heading: "By train",
      blocks: [
        {
          type: "p",
          text: "Prayagraj is a major railway hub with direct trains from most large cities. The Mela area lies between several stations, so the best one for you depends on which side of the river you are staying.",
        },
        {
          type: "table",
          caption: "Railway stations around the Mela",
          head: ["Station", "Code", "Where it is"],
          rows: [
            ["**Prayagraj Junction**", "PRYJ", "The main station, in the city centre near Civil Lines. Most long-distance trains stop here."],
            ["**Prayagraj Sangam**", "PYGS", "At Daraganj, on the city side of the Ganga, close to the Mela area."],
            ["**Prayagraj Rambagh**", "PRRB", "In the old city, served mainly by trains towards Varanasi."],
            ["**Prayag Junction**", "PRG", "In the north of the city, on the Lucknow line."],
            ["**Phaphamau Junction**", "PFM", "North, across the Ganga, on the Lucknow and Pratapgarh side."],
            ["**Jhusi**", "JI", "East, across the Ganga, near the Jhusi side of the Mela."],
            ["**Naini Junction**", "NYN", "South, across the Yamuna."],
            ["**Prayagraj Chheoki**", "PCOI", "South, beyond Naini, on the routes towards Mumbai and Jabalpur."],
            ["**Subedarganj**", "SFG", "West of the city, on the Kanpur side."],
          ],
        },
        {
          type: "ul",
          items: [
            "Indian Railways usually runs **Mela special trains** around the main snan days. Check [NTES](https://enquiry.indianrail.gov.in/ntes/) or [IRCTC](https://www.irctc.co.in) for the current list.",
            "On peak days, stations often open separate entry and exit routes and holding areas. Follow the railway police and signs.",
            "January fog can delay trains for hours. Leave a buffer before a snan day, and keep snacks, water and a warm layer with you.",
          ],
        },
      ],
    },
    {
      id: "by-air",
      heading: "By air",
      blocks: [
        {
          type: "table",
          caption: "Airports",
          head: ["Airport", "Code", "Notes"],
          rows: [
            ["**Prayagraj Airport** (Bamrauli)", "IXD", "The nearest airport, west of the city. Fewer flights, mostly from large Indian cities."],
            ["**Varanasi**, Lal Bahadur Shastri International", "VNS", "More flights. Continue to Prayagraj by road or train."],
            ["**Lucknow**, Chaudhary Charan Singh International", "LKO", "Many domestic and some international flights. Continue by road or train."],
          ],
        },
        {
          type: "p",
          text: "From any airport, book a taxi or cab only through the airport's official counter or a known app, and agree the drop point: on snan days cars cannot reach the river.",
        },
      ],
    },
    {
      id: "by-road",
      heading: "By road",
      blocks: [
        {
          type: "ul",
          items: [
            "Prayagraj is connected by national highways to Varanasi, Kanpur, Lucknow, Ayodhya, Rewa and beyond.",
            "**UPSRTC** buses run from across Uttar Pradesh and neighbouring states. The main bus stations in the city are **Civil Lines** and **Zero Road**. Extra and temporary bus services are often arranged for the Mela; check [UPSRTC](https://www.upsrtc.com).",
            "If you drive, use the official parking areas announced by the Mela administration and note the parking lot's name or number before you walk away.",
          ],
        },
      ],
    },
    {
      id: "local-transport",
      heading: "Getting around Prayagraj and the Mela",
      blocks: [
        {
          type: "ul",
          items: [
            "**E-rickshaws and autos** run between the stations, the city and the Mela edges. Agree the fare before you start.",
            "**On foot:** inside the Mela most movement is on foot. The sectors are linked by **pontoon bridges** across the Ganga; on peak days some are one-way.",
            "**Boats** take pilgrims to the Sangam point. Use registered boats only, agree the fare first, wear the life jacket offered, and don't board an overloaded boat.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Which railway station is nearest to the Magh Mela?",
      a: "Prayagraj Sangam (PYGS) at Daraganj is close to the Mela area on the city side. Jhusi (JI) is close on the far side of the Ganga. Prayagraj Junction (PRYJ) has the most trains. The best choice depends on where you are staying.",
    },
    {
      q: "Which is the nearest airport?",
      a: "Prayagraj Airport (IXD) at Bamrauli. Varanasi (VNS) and Lucknow (LKO) have more flights, with onward travel by road or train.",
    },
    {
      q: "Can I drive to the Sangam on a snan day?",
      a: "Usually not. On main snan days private vehicles are stopped at parking areas outside the Mela, and you walk the rest of the way. Follow the police diversions.",
    },
    {
      q: "Are there special trains for the Mela?",
      a: "Indian Railways usually runs Mela special trains around the main snan days. Check NTES or IRCTC closer to your date.",
    },
  ],
  related: [
    { label: sections.snan.label, href: sections.snan.href, description: "Plan your travel around the main bathing days" },
    { label: sections.etiquette.label, href: sections.etiquette.href, description: "What to carry and how to stay safe" },
    { label: sections.safety.label, href: sections.safety.href, description: "Emergency numbers and lost-and-found steps" },
  ],
};
