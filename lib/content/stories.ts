/**
 * Chronicles (/stories): long reads about the Mela, rendered in the story layout
 * (components/story/story-article.tsx). Facts are the same as on the People pages they link
 * to (people-history.ts, people-orders.ts, people-sangam.ts, people-mela-city.ts) and carry
 * the same sources, so the two never disagree. No calendar dates, fares or phone numbers.
 */
import { officialSources } from "./snan.ts";
import { sections } from "./sections.ts";
import type { Story } from "./story.ts";
import type { Guide, Source } from "./types.ts";

export const STORIES_PATH = sections.stories.href;
export const storyPath = (slug: string) => `${STORIES_PATH}/${slug}`;

const trail = [{ label: sections.stories.label, href: STORIES_PATH }];

const sources = {
  maghMelaWiki: { label: "Magh Mela (Wikipedia)", href: "https://en.wikipedia.org/wiki/Magh_Mela" },
  kumbhUnesco: { label: "Kumbh Mela on the UNESCO Representative List (2017)", href: "https://ich.unesco.org/en/RL/kumbh-mela-01258" },
  xuanzang: { label: "Xuanzang (Wikipedia)", href: "https://en.wikipedia.org/wiki/Xuanzang" },
  twain: { label: "Mark Twain, Following the Equator (Project Gutenberg)", href: "https://www.gutenberg.org/ebooks/2895" },
  melaPlan2026: { label: "Magh Mela 2026 preparations (Indian Masterminds)", href: "https://indianmasterminds.com/news/magh-mela-2026-preparations-yogi-adityanath-prayagraj-162497/" },
} satisfies Record<string, Source>;

// ── People of the Mela ──────────────────────────────────────────────────────
const peopleGuide: Guide = {
  path: storyPath("people-of-the-mela"),
  trail,
  eyebrow: "Featured story",
  title: "People of the Mela",
  metaTitle: "People of the Magh Mela: Saints, Kalpvasis, Priests, Boatmen",
  description:
    "Meet the people who make the Magh Mela: Kalpvasis and saints, Prayagwal priests and boatmen, the barbers and traders of the ghats, and the workers who build the tent city.",
  lead: "A Mela is its people. Before dawn, an elderly **Kalpvasi** couple walks to the river as they have every Magh for eleven years. A **Prayagwal** opens a register in which his great-grandfather wrote the name of a pilgrim's great-grandfather. A **boatman** whose family has rowed at the Sangam for generations pushes off into the mist. This is a walk through the many lives that meet on the sands each winter.",
  updated: "2026-12-07",
  factCheck: { checkedOn: null, sources: [sources.maghMelaWiki, sources.melaPlan2026, ...officialSources] },
  sections: [
    {
      id: "kalpvasis",
      heading: "The Kalpvasis: a month of devotion",
      blocks: [
        {
          type: "p",
          text: "More than anyone, the Magh Mela belongs to the [Kalpvasis](/people/kalpvasis). Most are householders, not monks, often older couples from the villages of eastern Uttar Pradesh and Bihar. For a month they live in simple tents on straw floors, bathe in the river before sunrise, eat one simple meal and spend the afternoons listening to katha. Many keep the vow for twelve years. The akharas dominate the Kumbh; the yearly Magh Mela is the Kalpvasis' Mela.",
        },
      ],
    },
    {
      id: "priests-and-registers",
      heading: "The Prayagwals and their registers",
      blocks: [
        {
          type: "p",
          text: "The [Prayagwals](/people/prayagwals) are the hereditary pilgrimage priests of Prayag. Each family serves the same pilgrim families, generation after generation, and records every visit in handwritten registers called **vahi**. A pilgrim who gives the name of their district and family can often find their ancestors' visits written there. Their tall flags, each with its own emblem, are how families find them on the sands.",
        },
      ],
    },
    {
      id: "saints",
      heading: "The saints and their camps",
      blocks: [
        {
          type: "p",
          text: "Saints of every tradition come to the Mela: [Dandi sanyasis](/people/dandi-sanyasis) with their staffs, Vaishnava bairagis of [Khak Chowk](/people/khak-chowk), the acharyas of the [Acharya Bada](/people/acharya-bada), [Udasins](/people/udasins), [women ascetics](/people/women-ascetics), the [Shankaracharyas](/people/shankaracharyas) and the saints of the [akharas](/discover/akharas), among them a smaller number of [Naga sadhus](/people/naga-sadhus) than at the Kumbh. Their camps are homes and temples for the month, open to respectful visitors for satsang and bhandara.",
        },
      ],
    },
    {
      id: "people-of-the-river",
      heading: "The people of the river",
      blocks: [
        {
          type: "p",
          text: "The exact point where the rivers meet lies out in the stream, so for many pilgrims the journey ends in a boat. The [boatmen](/people/boatmen) of the Sangam are mostly from the **Nishad** community, who honour [Nishadraj Guh](/people/nishadraj-guh), the boatman-king who ferried Rama across the Ganga in the Ramayana. On the sands sit the [barbers of the ghats](/people/ghat-barbers), whose razors serve rites for ancestors and children's first haircuts, and the [traders](/people/sangam-traders) selling marigolds, diyas, sindoor and cans for Ganga jal.",
        },
      ],
    },
    {
      id: "builders-and-guardians",
      heading: "The builders and guardians of the city",
      blocks: [
        {
          type: "p",
          text: "None of it would stand without the [tent and bridge builders](/people/tent-and-bridge-builders) who raise a city on the riverbed in a few weeks; the [sanitation workers](/people/sanitation-workers), more than 3,500 of them for the 2026 Mela, who keep it clean through cold nights; the [police and rescue](/people/police-and-rescue) teams on the bridges and the water; and the [doctors and volunteers](/people/doctors-and-volunteers) who care for the old and the lost. They are the least seen people of the Mela, and among the most important.",
        },
      ],
    },
    {
      id: "pilgrims-and-travellers",
      heading: "Pilgrims and travellers",
      blocks: [
        {
          type: "p",
          text: "And then there are the crowds: millions of [yatris](/people/pilgrims-and-yatris) who come for a day to bathe on the great snan days, arriving by train, bus, tractor and on foot. Among them walk [travellers and photographers](/people/travellers-and-photographers) from across the world, in a line that runs back to [Xuanzang](/people/xuanzang) in the 7th century and [Mark Twain](/people/mark-twain) in 1896.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Who are the Kalpvasis?",
      a: "Pilgrims, mostly older householders, who keep a vow to live by the Sangam for the month of Magh: bathing daily, eating one simple meal and spending the day in prayer.",
    },
    {
      q: "Who are the Prayagwals?",
      a: "The hereditary pilgrimage priests (teerth purohits) of Prayagraj, who serve the same pilgrim families for generations and record their visits in handwritten registers.",
    },
  ],
  related: [
    { label: sections.people.label, href: sections.people.href, description: "All the communities and roles of the Mela" },
    { label: "A Day at the Mela", href: storyPath("a-day-at-the-mela"), description: "From the first dip to the last lamp" },
    { label: sections.kalpvas.label, href: sections.kalpvas.href, description: "A month of austerity and prayer by the Sangam" },
    { label: "The Akharas", href: "/discover/akharas", description: "The 13 orders of ascetics" },
  ],
};

// ── History of the Magh Mela ────────────────────────────────────────────────
const historyGuide: Guide = {
  path: storyPath("history-of-magh-mela"),
  trail,
  eyebrow: "Chronicle",
  title: "A history of the Magh Mela",
  metaTitle: "History of the Magh Mela: From the Ramayana to Today",
  description:
    "The history of the Magh Mela at Prayag: the Ramayana and the Puranas, Xuanzang and Harsha, Tulsidas, Akbar's fort, Mark Twain's 1896 visit, Malaviya, and the Mela today.",
  lead: "The Magh Mela is one of the oldest living gatherings in the world. Its story runs from the **ashram of Bharadwaj** in the Ramayana, through the **assemblies of King Harsha** described by the Chinese pilgrim **Xuanzang** around 643 CE, the verses of **Tulsidas**, the fort of **Akbar** and the travel writing of **Mark Twain**, to the tent city that rises on the sands every winter today. Some of it is history, some tradition; this chronicle says which is which.",
  updated: "2026-12-07",
  factCheck: { checkedOn: null, sources: [sources.maghMelaWiki, sources.xuanzang, sources.twain, sources.kumbhUnesco] },
  sections: [
    {
      id: "in-scripture",
      heading: "In scripture and tradition",
      blocks: [
        {
          type: "p",
          text: "The Puranas praise Prayag as **Tirtharaj**, the king of tirthas, and bathing there in the month of Magh above all. In the Ramayana, Rama, Sita and Lakshmana stay at the ashram of the sage [Bharadwaj](/people/bharadwaj) at Prayag on their way into exile, and in the Ramcharitmanas sages gather at his ashram every Magh. These are matters of scripture and tradition, not dated history, but they explain why the gathering has the shape it has.",
        },
      ],
    },
    {
      id: "timeline",
      heading: "A timeline",
      blocks: [
        {
          type: "ol",
          items: [
            "**About 643 CE:** the Chinese pilgrim [Xuanzang](/people/xuanzang) sees King [Harshavardhana](/people/harshavardhana) give away his treasury at a great assembly at Prayag, and notes that crowds bathe at the confluence to wash away their sins. It is the oldest eyewitness account of a gathering there.",
            "**8th century (by tradition):** [Adi Shankaracharya](/people/adi-shankaracharya) meets the scholar Kumarila Bhatta at Prayag, in his traditional biographies.",
            "**14th–15th century:** [Ramananda](/people/ramananda), by tradition born at Prayag, founds the order whose bairagis today fill Khak Chowk.",
            "**Early 16th century:** [Chaitanya Mahaprabhu](/people/chaitanya-mahaprabhu) visits Prayag at the time of the Magh Mela and teaches Rupa Goswami there.",
            "**16th century:** [Tulsidas](/people/tulsidas) writes in the Ramcharitmanas that when the sun enters Capricorn in Magh, everyone comes to the king of tirthas: the best-known description of the yearly Mela.",
            "**1583:** [Akbar](/people/akbar) founds Ilahabas and builds his fort at the Sangam, around the Akshayvat; records of his reign show the yearly Magh Mela in full swing.",
            "**1896:** [Mark Twain](/people/mark-twain) watches the Mela from the fort's ramparts and writes about it in Following the Equator.",
            "**1924:** [Madan Mohan Malaviya](/people/madan-mohan-malaviya) leads a satyagraha at the Sangam.",
            "**2017:** the Kumbh Mela, the great twelve-yearly form of the gathering, is inscribed on UNESCO's list of the intangible cultural heritage of humanity.",
            "**Today:** the Uttar Pradesh government builds a tent city of hundreds of hectares on the sands each winter; the administration reported more than 2 crore bathers on Maghi Purnima alone in 2026.",
          ],
        },
      ],
    },
    {
      id: "magh-mela-and-kumbh",
      heading: "Magh Mela and Kumbh",
      blocks: [
        {
          type: "p",
          text: "The **Magh Mela** is held every year. Every twelve years the same gathering becomes the **Kumbh Mela**, and at six years the **Ardh Kumbh**, when all thirteen [akharas](/discover/akharas) camp in full strength and the processions of the Amrit Snan take place. How the yearly Magh Mela and the Kumbh grew into their present forms is debated by historians; what is certain is that the yearly bath at Prayag in Magh is described in sources centuries old.",
        },
      ],
    },
    {
      id: "what-twain-saw",
      heading: "What the travellers saw",
      blocks: [
        {
          type: "p",
          text: "Visitors have always been struck by the faith of the pilgrims. Xuanzang wrote of the crowds bathing to wash away their sins. Mark Twain, in 1896, marvelled that old and frail pilgrims had walked for months, in cold and hardship, to bathe at the confluence. Read their own words on their pages, and see how little the heart of the Mela has changed.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How old is the Magh Mela?",
      a: "The oldest eyewitness account of a great gathering at Prayag is Xuanzang's, from about 643 CE, and the bath at Prayag in Magh is praised in the Puranas. Tulsidas described the yearly Mela in the 16th century.",
    },
    {
      q: "Is the Magh Mela the same as the Kumbh Mela?",
      a: "They are the same gathering at the same place. The Magh Mela is held every year; every twelve years it takes the larger form of the Kumbh, and at six years the Ardh Kumbh.",
    },
  ],
  related: [
    { label: "Xuanzang", href: "/people/xuanzang", description: "The oldest eyewitness account, about 643 CE" },
    { label: "Mark Twain", href: "/people/mark-twain", description: "The Mela seen from the fort in 1896" },
    { label: "Tulsidas", href: "/people/tulsidas", description: "The best-known verse about the Magh Mela" },
    { label: "Sacred Geography", href: "/interests/sacred-geography", description: "The Sangam, the fort and the temples" },
  ],
};

// ── A day at the Mela ───────────────────────────────────────────────────────
const dayGuide: Guide = {
  path: storyPath("a-day-at-the-mela"),
  trail,
  eyebrow: "Chronicle",
  title: "A Day at the Mela: from the first dip to the last lamp",
  metaTitle: "A Day at the Magh Mela: Dawn Dip to Evening Aarti",
  description:
    "One winter day at the Magh Mela, hour by hour: the dawn dip in the fog, boats among the gulls, katha in the camps, sunset on the pontoon bridges and aarti on the river.",
  lead: "What is a day at the Magh Mela like? It begins in the dark and the cold, with bells, conch shells and the shuffle of bare feet on sand. It ends with lamps floating on the river and the tent city glowing to the horizon. In between are boats and gulls, the smell of woodsmoke and incense, the voices of storytellers, and a million small acts of devotion. Here is one winter day, hour by hour.",
  updated: "2026-12-07",
  factCheck: { checkedOn: null, sources: [sources.maghMelaWiki, ...officialSources] },
  sections: [
    {
      id: "before-sunrise",
      heading: "Before sunrise: the first dip",
      blocks: [
        {
          type: "p",
          text: "Long before dawn, loudspeakers crackle with prayers and announcements, and the camps stir. Kalpvasis in shawls walk through the fog to the river, carrying brass lotas. At the water's edge they make their resolve, step into the cold river and dip three times, then stand and pour water towards the east as the sun rises. Steam lifts off the river and off the bathers.",
        },
      ],
    },
    {
      id: "morning",
      heading: "Morning: boats among the gulls",
      blocks: [
        {
          type: "p",
          text: "As the fog lifts, the boats come out. Boatmen row families to the point where the pale Ganga meets the darker Yamuna, and flocks of winter gulls wheel around them, swooping for the grain pilgrims throw. On the sands, barbers set up their mirrors, priests sit under their flags with their registers, and the paths fill with traders selling marigolds, diyas and tilak.",
        },
      ],
    },
    {
      id: "midday",
      heading: "Midday: the single meal and the bhandara",
      blocks: [
        {
          type: "p",
          text: "In the Kalpvasi tents, the day's one simple meal is cooked on small stoves. In the camps of the saints and institutions, long rows of people sit on the ground to be served at a bhandara, a free meal offered as seva. Volunteers guide lost elders to help points, and the police turn the busiest roads one-way.",
        },
      ],
    },
    {
      id: "afternoon",
      heading: "Afternoon: katha in the camps",
      blocks: [
        {
          type: "p",
          text: "The afternoon belongs to the storytellers. In hundreds of pandals, kathavachaks sing and explain the Ramcharitmanas and the Bhagavata, and audiences sit for hours on straw, laughing at a parable, joining a refrain, wiping their eyes at the parting of Rama and Bharata. Elsewhere, saints give discourses, and devotees queue to touch their feet.",
        },
      ],
    },
    {
      id: "sunset",
      heading: "Sunset: across the pontoon bridges",
      blocks: [
        {
          type: "p",
          text: "As the sun sinks into the winter haze, crowds cross the floating bridges between the sectors, which sway gently under thousands of feet. The river turns gold and then grey. Smoke from cooking fires drifts across the camps.",
        },
      ],
    },
    {
      id: "evening",
      heading: "Evening: aarti and floating lamps",
      blocks: [
        {
          type: "p",
          text: "At the ghats, priests raise great brass lamps to the river with bells and conch shells, and pilgrims set leaf-cup diyas afloat; they drift away on the current like a scatter of stars. Across the sands the camp gates light up, music and bhajans rise from the pandals, and the tent city glows to the horizon. Then, slowly, it grows quiet, until the bells begin again before dawn.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What time do pilgrims bathe at the Magh Mela?",
      a: "Most bathe from before sunrise to mid-morning; the dawn bath is held to be the most auspicious. On the main snan days bathing goes on all day.",
    },
    {
      q: "When is the aarti at the Sangam?",
      a: "Around sunset, at the ghats and in many camps. Arrive before sunset to find a place.",
    },
  ],
  related: [
    { label: sections.experiences.label, href: sections.experiences.href, description: "12 things to witness at the Mela" },
    { label: "The Mela City", href: "/discover/mela-city", description: "How the tent city works" },
    { label: "Mela calendar", href: "/calendar", description: "The season and the snan days" },
    { label: "People of the Mela", href: storyPath("people-of-the-mela"), description: "Saints, Kalpvasis, priests and boatmen" },
  ],
};

/** The Chronicles, in display order (the featured story first). Read times are added below. */
const storyList: Story[] = [
  {
    guide: peopleGuide,
    altName: { text: "मेले के लोग", lang: "hi" },
    badges: ["Featured story"],
    tone: "forest",
    facts: [
      { icon: "count", label: "Profiles", value: "Saints, Kalpvasis, priests, boatmen, workers and travellers, each with its own page" },
      { icon: "where", label: "Where you meet them", value: "On the ghats, in the camps and pandals, on the boats and bridges" },
      { icon: "when", label: "When", value: "Through the month of Magh, most of all on the great snan days" },
      { icon: "recognise", label: "Meeting them respectfully", value: "Ask before you photograph anyone, and remember the camps are homes.", feature: true },
    ],
    chapters: peopleGuide.sections,
    courtesies: null,
  },
  {
    guide: historyGuide,
    altName: { text: "माघ मेले का इतिहास", lang: "hi" },
    badges: ["Chronicle"],
    tone: "maroon",
    facts: [
      { icon: "knownFrom", label: "Oldest eyewitness account", value: "Xuanzang, about 643 CE, at King Harsha's assembly at Prayag" },
      { icon: "lived", label: "Best-known verse", value: "Tulsidas's Ramcharitmanas, 16th century" },
      { icon: "founded", label: "The fort at the Sangam", value: "Built by Akbar from 1583, around the Akshayvat" },
      { icon: "magh", label: "Every year", value: "The Magh Mela is yearly; every twelve years it becomes the Kumbh.", feature: true },
    ],
    factsNote: "Scripture and tradition are marked as such; dated events come from the sources on each linked page.",
    chapters: historyGuide.sections,
    courtesies: null,
  },
  {
    guide: dayGuide,
    altName: { text: "मेले में एक दिन", lang: "hi" },
    badges: ["Chronicle"],
    tone: "sand",
    facts: [
      { icon: "when", label: "Before sunrise", value: "The first dip and arghya to the sun" },
      { icon: "where", label: "Afternoon", value: "Katha and satsang in the pandals" },
      { icon: "snan", label: "Sunset", value: "Aarti and floating lamps on the river" },
      { icon: "recognise", label: "Plan your own day", value: "Go on an ordinary day for calm, or a snan day for the great crowds.", feature: true },
    ],
    chapters: dayGuide.sections,
    courtesies: null,
  },
];

/** Words in a story's visible text (lead, chapters, FAQ), markup removed. */
export function storyWords(g: Guide): number {
  const blockText = g.sections.flatMap((sec) =>
    sec.blocks.flatMap((b) => {
      if (b.type === "p" || b.type === "callout") return [b.text, b.type === "callout" ? (b.title ?? "") : ""];
      if (b.type === "ul" || b.type === "ol" || b.type === "checklist") return b.items;
      if (b.type === "table") return [...b.head, ...b.rows.flat()];
      return [];
    }),
  );
  const text = [g.lead, ...blockText, ...g.faqs.flatMap((f) => [f.q, f.a])].join(" ").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "");
  return text.split(/\s+/).filter(Boolean).length;
}

/** Minutes to read at 200 words a minute, at least 1. Counted from the text, never typed in. */
export const readMinutes = (g: Guide): number => Math.max(1, Math.ceil(storyWords(g) / 200));

export const stories: Story[] = storyList.map((s) => ({ ...s, badges: [...s.badges, `About ${readMinutes(s.guide)} min read`] }));

export const storyGuides: Guide[] = stories.map((s) => s.guide);

export function getStory(slug: string): Story | undefined {
  return stories.find((s) => s.guide.path === storyPath(slug));
}

export const storySlugs = (): string[] => stories.map((s) => s.guide.path.slice(STORIES_PATH.length + 1));

export const storiesIntro = {
  title: "Chronicles of the Magh Mela",
  metaTitle: "Magh Mela Stories: People, History and a Day at the Mela",
  description:
    "Long reads about the Magh Mela at Prayagraj: the people who make it, its history from Xuanzang to Mark Twain, and one winter day from the first dip to the last lamp.",
  lead: "Long reads about the Magh Mela: the people who make it, the history behind it, and what a day on the sands of the Sangam is really like.",
};
