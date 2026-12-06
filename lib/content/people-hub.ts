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
  ["[Boatmen](/people/boatmen)", "Numbered wooden boats, life jackets, a fare chart at the ghat", "Nishad boat families"],
  ["[Police and rescue](/people/police-and-rescue)", "Police uniforms, Jal Police boats, orange NDRF/SDRF teams", "The people to go to in trouble"],
];

/** "Who to go to for what": practical routing. */
export const whoToAskRows: string[][] = [
  ["Emergency, crime, a medical crisis", "Call **112**, or go to the nearest police post. See the [Safety Desk](/help)."],
  ["You have lost someone in your group", "The nearest police post or lost-and-found centre, at once."],
  ["Sankalp, pind daan, mundan or other rites at the Sangam", "Your family's teerth purohit. See [Prayagwals](/people/prayagwals)."],
  ["Kalpvas: a plot and tent for the month", "Your family's purohit, or a saint's or organisation's camp. See [The Kalpvas Vow](/discover/kalpvas)."],
  ["A boat to the Sangam", "A licensed boatman at an official boat ghat, using the fare chart. See [Boatmen](/people/boatmen)."],
  ["Satsang, katha or darshan of saints", "The camps of the akharas, the Dandi Bada, the Acharya Bada and Khak Chowk; times are posted at each camp."],
  ["A dirty or broken toilet, or rubbish", "The nearest help point or sanitation supervisor. See [Sanitation workers](/people/sanitation-workers)."],
  ["A word you don't understand", "The [glossary of titles and terms](/people/titles)."],
];

/** Pages planned for this section (plain text until they are built; never a dead link). */
export const peopleComingSoon: string[] = [
  "Kinnar Akhara",
  "Women ascetics",
  "Udasin sadhus",
  "Kathavachaks",
  "Ghat barbers",
  "Sangam traders",
  "The Mela administration",
  "Tent and bridge builders",
  "Pilgrims and yatris",
  "Through history: Bharadwaj, Harshavardhana and Xuanzang, Tulsidas, Akbar and other figures",
];

export const peopleHubFactCheck: FactCheck = {
  checkedOn: null,
  sources: [
    ...peopleGeneralSources,
    { label: "Magh Mela land allotment: Dandi Bada, Acharya Bada, Khak Chowk (Amrit Vichar)", href: "https://www.amritvichar.com/article/562937/land-allotment-work-continues-for-magh-mela-in-prayagraj" },
  ],
};
