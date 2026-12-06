/**
 * Text for the `/people` hub. The cards come from `people.ts`; this file holds the intro,
 * the "who's who" recognition guide and the "who to go to" table. Rules: see `people.ts`.
 */
import { melaEdition } from "./edition.ts";
import { peopleGeneralSources } from "./people.ts";
import type { FactCheck } from "./types.ts";

export const peopleIntro = {
  title: "People of the Magh Mela",
  metaTitle: `People of the Magh Mela ${melaEdition.year}: Saints, Kalpvasis & More`,
  description:
    "Who's who at the Magh Mela, Prayagraj: Kalpvasis, Dandi Swamis, Vaishnava acharyas, Naga sadhus, Prayagwal priests, boatmen, and the workers who run the tent city.",
  lead: "For a few weeks each winter, a city of tents rises on the sands of the Sangam, and with it a whole society: **Kalpvasis** keeping their month-long vow, **saints** of many orders in their camps, the hereditary **Prayagwal** priests under their flags, the **boatmen** of the rivers, and thousands of **workers** who build, clean and guard the Mela. This section explains who they are, how to recognise them, and how to meet them with respect.",
};

/** "Who's who at a glance": what to look for. Cells use the safe inline syntax. */
export const recogniseRows: string[][] = [
  ["[Kalpvasis](/people/kalpvasis)", "Plain white clothes, a straw-floored tent with a tulsi plant and sprouting barley", "Householders keeping a month's vow"],
  ["[Dandi Swamis](/people/dandi-sanyasis)", "Saffron robes and a staff (danda), often wrapped in cloth", "Sanyasis of the Shankaracharya tradition"],
  ["[Shaiva sanyasis](/discover/akharas)", "Saffron, rudraksha beads, three horizontal lines of ash on the forehead", "Renunciants devoted to Shiva"],
  ["[Naga sadhus](/people/naga-sadhus)", "Ash-covered, unclothed, matted hair, a trident and a burning dhuni", "Ascetics of the akharas; few at the Magh Mela"],
  ["[Vaishnava bairagis](/people/khak-chowk)", "White or saffron, a tall U-shaped tilak with a red line, tulsi beads, a Hanuman flag", "Renunciants devoted to Sita and Rama"],
  ["[Prayagwals](/people/prayagwals)", "A wooden platform by the river, cloth-bound registers, a family flag on a tall bamboo pole", "Hereditary pilgrimage priests"],
  ["[Women ascetics](/people/women-ascetics)", "Saffron or white cloth, beads, in camps beside their akharas", "Sadhvis and sanyasinis"],
  ["[Udasin sadhus](/people/udasins)", "Ochre cloth, ash, the image of Sri Chand in the camp", "Followers of Guru Nanak's son Sri Chand"],
  ["[Kathavachaks](/people/kathavachaks)", "A raised seat with a scripture on a stand, musicians, an audience on straw", "Storytellers of the sacred texts"],
  ["[Boatmen](/people/boatmen)", "Numbered wooden boats, life jackets, a fare chart at the ghat", "Nishad boat families"],
  ["[Ghat barbers](/people/ghat-barbers)", "A stool, mirror and razor at the water's edge", "Mundan and hair offerings"],
  ["[Police and rescue](/people/police-and-rescue)", "Police uniforms, Jal Police boats, orange NDRF/SDRF teams", "The people to go to in trouble"],
];

/** "Who to go to for what": practical routing. */
export const whoToAskRows: string[][] = [
  ["Emergency, crime, a medical crisis", "Call **112**, or go to the nearest police post. See the [Safety Desk](/help)."],
  ["You have lost someone in your group", "The nearest police post or lost-and-found centre, at once."],
  ["Sankalp, pind daan, mundan or other rites at the Sangam", "Your family's teerth purohit. See [Prayagwals](/people/prayagwals)."],
  ["Kalpvas: a plot and tent for the month", "Your family's purohit, or a saint's or organisation's camp. See [The Kalpvas Vow](/discover/kalpvas)."],
  ["A boat to the Sangam", "A licensed boatman at an official boat ghat, using the fare chart. See [Boatmen](/people/boatmen)."],
  ["Satsang, katha or darshan of saints", "The camps of the akharas, the Dandi Bada, the Acharya Bada and Khak Chowk; times are posted at each camp. See [Kathavachaks](/people/kathavachaks)."],
  ["Mundan or veni daan", "Your purohit and a ghat barber. See [Ghat barbers](/people/ghat-barbers)."],
  ["A doctor or medicine", "The nearest Mela hospital or health centre; treatment is free. See [Doctors and volunteers](/people/doctors-and-volunteers)."],
  ["A dirty or broken toilet, or rubbish", "The nearest help point or sanitation supervisor. See [Sanitation workers](/people/sanitation-workers)."],
  ["A word you don't understand", "The [glossary of titles and terms](/people/titles)."],
];

/** Pages planned for this section (plain text until they are built; never a dead link). */
export const peopleComingSoon: string[] = [
  "Consented profiles of individual saints and purohits (only with their written consent)",
  "Voices of the Mela: oral histories, with consent",
];

/**
 * Events on the hub timeline that have no page of their own. The historical figures are added
 * from `people.ts`. Years only (never day and month), each with a source in the hub's fact check.
 */
export const timelineEvents: { sortYear: number; when: string; text: string }[] = [
  { sortYear: 1575, when: "c. 1575", text: "Raja Birbal has his Magh pilgrimage to \"Tirth Raj Prayag\" carved on the Ashoka pillar." },
  { sortYear: 1765, when: "1765", text: "The East India Company takes over the Prayag area; its records describe the Mela as yearly, held in Magh." },
  { sortYear: 1870, when: "c. 1870", text: "The first fair at Allahabad known to have been called a \"Kumbh Mela\", according to historian Kama Maclean." },
  { sortYear: 1942, when: "1942", text: "In the Second World War, the government restricts travel to the Mela for fear of air raids." },
  { sortYear: 1954, when: "1954", text: "A deadly crowd crush at the Kumbh; the akharas then form the Akhil Bharatiya Akhara Parishad." },
  { sortYear: 2018, when: "2018", text: "Allahabad is officially renamed Prayagraj." },
];

export const peopleHubFactCheck: FactCheck = {
  checkedOn: null,
  sources: [
    ...peopleGeneralSources,
    { label: "Magh Mela land allotment: Dandi Bada, Acharya Bada, Khak Chowk (Amrit Vichar)", href: "https://www.amritvichar.com/article/562937/land-allotment-work-continues-for-magh-mela-in-prayagraj" },
    { label: "Allahabad Pillar: Birbal's Magh Mela inscription (Wikipedia)", href: "https://en.wikipedia.org/wiki/Allahabad_Pillar" },
    { label: "Timeline of Prayagraj (Wikipedia)", href: "https://en.wikipedia.org/wiki/Timeline_of_Prayagraj" },
  ],
};

/** Every word on the hub page, per language. The English values come from the exports above. */
export type PeopleHubText = {
  intro: { title: string; metaTitle: string; description: string; lead: string };
  recogniseRows: string[][];
  whoToAskRows: string[][];
  comingSoon: string[];
  timelineEvents: { sortYear: number; when: string; text: string }[];
  ui: {
    home: string;
    section: string;
    timeline: string;
    timelineIntro: string;
    whosWho: string;
    whosWhoIntro: string;
    recogniseCaption: string;
    recogniseHead: string[];
    fakesNote: string;
    whoToAsk: string;
    whoToAskIntro: string;
    whoToAskHead: string[];
    glossary: string;
    glossaryTitle: string;
    glossaryBody: string;
    comingTitle: string;
    privacyNote: string;
  };
};

export const peopleHubEn: PeopleHubText = {
  intro: peopleIntro,
  recogniseRows,
  whoToAskRows,
  comingSoon: peopleComingSoon,
  timelineEvents,
  ui: {
    home: "Home",
    section: "People",
    timeline: "The Mela through time",
    timelineIntro: "From the sages of Magh to the city of today. Early dates are tradition.",
    whosWho: "Who’s who at a glance",
    whosWhoIntro: "What to look for when you walk through the Mela.",
    recogniseCaption: "How to recognise the people of the Mela",
    recogniseHead: ["Who", "What you will see", "Who they are"],
    fakesNote: "Every Mela also sees people dressed as sadhus who ask for money. Give only at a camp's own counter. See [Mela Etiquette & Packing](/guides/guidelines).",
    whoToAsk: "Who to go to for what",
    whoToAskIntro: "The right person for the most common needs at the Mela.",
    whoToAskHead: ["You need", "Go to"],
    glossary: "Glossary",
    glossaryTitle: "Titles and terms of the Mela",
    glossaryBody: "Mahant, Mahamandaleshwar, Jagadguru, Bairagi, danda, dhuni, tilak: what they mean and how to greet saints.",
    comingTitle: "Still to come",
    privacyNote:
      "These pages describe communities and roles, not individuals, and we don't name living office-bearers. Pictures on this site are illustrative. To correct something or ask for a picture to be removed, use the [rights and grievance page](/legal/grievance).",
  },
};
