/**
 * Kalpvas guide. Describes widely known tradition in general terms; practices vary by
 * family, sect and region, and the text says so. No prices, providers or dates here.
 */
import { melaEdition } from "./edition.ts";
import { officialSources } from "./snan.ts";
import type { Guide } from "./types.ts";
import { sections } from "./sections.ts";

const year = melaEdition.year;

export const kalpvasGuide: Guide = {
  path: "/discover/kalpvas",
  // Breadcrumb parent is Guides until /discover exists (G-08): never link to a missing page.
  trail: [{ label: sections.handbook.label, href: sections.handbook.href }],
  eyebrow: "Living traditions",
  title: "Kalpvas: a month by the Sangam",
  metaTitle: `Kalpvas (Kalpavas) at Magh Mela ${year}: Meaning, Rules, Daily Life`,
  description:
    "What Kalpvas is, who keeps it, the traditional rules and a Kalpvasi's day at the Magh Mela, Prayagraj, plus what to bring and how to stay healthy.",
  lead: "Kalpvas (also written Kalpavas) is a month-long vow of simple, devoted living on the banks of the Sangam during the Magh Mela. It traditionally runs from **Paush Purnima to Maghi Purnima**. Kalpvasis live in simple tents, bathe in the Ganga, eat sparingly, and spend their days in prayer, scripture and service.",
  updated: "2026-12-06",
  factCheck: { checkedOn: null, sources: officialSources },
  sections: [
    {
      id: "what-is-kalpvas",
      heading: "What is Kalpvas?",
      blocks: [
        {
          type: "p",
          text: "The word joins **kalpa** (a vast age, or a sacred resolve) and **vas** (dwelling). A Kalpvasi resolves to dwell at the holy confluence for the month of Magh and to live by a set of disciplines for that time. The practice is described in the Puranas and has been kept by families for generations.",
        },
        {
          type: "p",
          text: "Most Kalpvasis are householders, often older couples, rather than sadhus. Many families keep Kalpvas for several years in a row, and a long-standing tradition holds that it should be kept for twelve years.",
        },
      ],
    },
    {
      id: "when",
      heading: "When does Kalpvas start and end?",
      blocks: [
        {
          type: "p",
          text: "Kalpvas traditionally begins on **Paush Purnima** (the full moon of Paush) and ends on **Maghi Purnima** (the full moon of Magh), roughly one lunar month. Some families follow a different start, for example from Makar Sankranti, according to their own tradition.",
        },
        {
          type: "p",
          text: "See the [snan dates page](/snan-dates) for the dates of these days once the official notice confirms them. Mauni Amavasya and Basant Panchami fall inside the Kalpvas month.",
        },
      ],
    },
    {
      id: "rules",
      heading: "The traditional disciplines",
      blocks: [
        {
          type: "p",
          text: "Families keep these in different ways. These are the most commonly described:",
        },
        {
          type: "ul",
          items: [
            "**Daily bathing in the Ganga**, traditionally more than once a day, with the first bath before sunrise.",
            "**One simple meal a day**, sattvik and often cooked by the Kalpvasi; no onion, garlic or meat.",
            "**Simple living:** sleeping on the ground or on straw with simple bedding, in a modest tent.",
            "**Staying within the Mela area** for the whole month.",
            "**Prayer and learning:** puja, japa, reading scripture, and listening to katha and pravachan (discourses) by saints.",
            "**Daan and service:** giving food, clothes and help to others.",
            "**Speaking truthfully and gently**, avoiding anger, gossip and indulgence.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Kalpvas is a personal vow, not an exam. Elders and people with health conditions often adapt the rules with the guidance of their purohit and doctor. That is common and accepted.",
        },
      ],
    },
    {
      id: "a-kalpvasis-day",
      heading: "A Kalpvasi's day",
      blocks: [
        {
          type: "ol",
          items: [
            "**Before dawn:** wake, walk to the river and take the first bath, then offer water to the sun.",
            "**Morning:** puja at the tent: many Kalpvasis keep a tulsi plant and the barley (jau) sown on the first day, and tend them through the month.",
            "**Late morning:** the day's single meal, cooked simply.",
            "**Afternoon:** katha, pravachan and satsang in the camps of saints and religious institutions.",
            "**Evening:** aarti at the river, bhajans, and an early night.",
          ],
        },
      ],
    },
    {
      id: "how-to-arrange",
      heading: "How families arrange Kalpvas",
      blocks: [
        {
          type: "p",
          text: "Traditionally, Kalpvasi families stay with their **teerth purohit** (the pilgrimage priests of Prayagraj, often called Prayagwal), who keep records of the families they serve, sometimes over generations. Others stay in the camps of religious institutions and akharas, or in tent accommodation arranged in the Mela area.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Booking a tent or package?",
          text: "Pay only after you have checked who you are paying. Fake booking websites and social-media pages appear every Mela. Never pay to a personal account on the strength of a WhatsApp message alone. If you are cheated, call **1930** or report at [cybercrime.gov.in](https://cybercrime.gov.in).",
        },
      ],
    },
    {
      id: "what-to-bring",
      heading: "What to bring for a month",
      blocks: [
        {
          type: "checklist",
          items: [
            "Warm bedding: thick blankets or a quilt, and something to keep the damp ground away from you",
            "Warm clothes in layers, woollen cap, socks and a shawl; nights in January are cold",
            "Two or three sets of clothes for bathing, and towels",
            "Your regular medicines for the whole month, plus copies of prescriptions",
            "Puja items, a lota, and a small tulsi plant if you keep one",
            "Simple cooking utensils if you will cook your own meal",
            "A torch, spare batteries and a power bank",
            "ID proof and a written list of family phone numbers",
          ],
        },
      ],
    },
    {
      id: "health",
      heading: "Staying healthy, especially for elders",
      blocks: [
        {
          type: "ul",
          items: [
            "See a doctor before the month starts, especially for heart, blood-pressure, diabetes or breathing conditions.",
            "Cold and repeated bathing is hard on the body. Dry off and warm up immediately after every dip.",
            "Drink enough water even when it is cold.",
            "Know where the nearest medical camp is in your sector, and keep the [emergency numbers](/help) on paper as well as on your phone.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is it Kalpvas or Kalpavas?",
      a: "Both spellings are used for the same practice: कल्पवास. You will also see Kalpvaas and Kalpwas.",
    },
    {
      q: "Who can keep Kalpvas?",
      a: "Anyone who wishes to keep the vow. Most Kalpvasis are householders, often older couples, but there is no single rule.",
    },
    {
      q: "How long is Kalpvas?",
      a: "About one lunar month, traditionally from Paush Purnima to Maghi Purnima.",
    },
    {
      q: "Can I do Kalpvas for less than a month?",
      a: "Some people stay for shorter periods for health or family reasons. Ask your purohit how your family's tradition treats this.",
    },
    {
      q: "Do Kalpvasis eat only once a day?",
      a: "That is the common tradition: one simple sattvik meal a day. Elders and people with health conditions often adapt it with their doctor's advice.",
    },
  ],
  related: [
    { label: sections.snan.label, href: sections.snan.href, description: "The main bathing days, including the start and end of Kalpvas" },
    { label: "The Akharas", href: "/discover/akharas", description: "The orders of ascetics whose camps Kalpvasis visit for katha and satsang" },
    { label: sections.etiquette.label, href: sections.etiquette.href, description: "Practical advice for the Mela" },
    { label: sections.safety.label, href: sections.safety.href, description: "Emergency numbers and lost-and-found steps" },
  ],
};
