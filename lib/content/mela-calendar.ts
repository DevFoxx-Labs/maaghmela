/**
 * Mela calendar: the season at a glance (official start/end, the snan days, the Kalpvas
 * month), what happens on ordinary days, and where events and discourses are announced.
 * Every date is built from edition.ts; snan days carry the provisional label until the
 * official notice (bathingDatesStatus). Nothing here invents an event or a programme.
 */
import { melaEdition } from "./edition.ts";
import { snanDatesProvisional, snanFactCheck } from "./snan.ts";
import { sections } from "./sections.ts";
import type { Guide } from "./types.ts";

const year = melaEdition.year;

export const CALENDAR_PATH = "/calendar";

const longDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

function seasonSentence(): string {
  const { startDate, endDate, sourceNotice } = melaEdition;
  if (!startDate || !endDate) {
    return `The dates of Magh Mela ${year} will be added here as soon as an official source publishes them.`;
  }
  return `Magh Mela ${year} runs from **${longDate(startDate)}** to **${longDate(endDate)}**, according to ${sourceNotice ?? "the official notice"}.`;
}

function kalpvasSentence(): string {
  const start = melaEdition.bathingDates["paush-purnima"];
  const end = melaEdition.bathingDates["maghi-purnima"];
  const tag = snanDatesProvisional() ? " (provisional, by the Hindu panchang)" : "";
  if (!start || !end) {
    return "The Kalpvas month traditionally runs from **Paush Purnima** to **Maghi Purnima**; the dates will be added once they are confirmed.";
  }
  return `The Kalpvas month traditionally runs from **Paush Purnima** (${longDate(start)}) to **Maghi Purnima** (${longDate(end)})${tag}. See [The Kalpvas Vow](/discover/kalpvas).`;
}

export const calendarGuide: Guide = {
  path: CALENDAR_PATH,
  trail: [{ label: sections.handbook.label, href: sections.handbook.href }],
  eyebrow: `Magh Mela ${year}`,
  title: `Magh Mela ${year} calendar and schedule`,
  metaTitle: `Magh Mela ${year} Calendar: Schedule, Snan Days, Kalpvas Month`,
  description: `The Magh Mela ${year} calendar: when the Mela starts and ends, the six snan days, the Kalpvas month, the rhythm of a Mela day, and where events are announced.`,
  lead: `${seasonSentence()} Within it fall **six great bathing days** (snan parva) and the month-long **Kalpvas**. Between those days the Mela keeps a steady daily rhythm of dawn baths, discourses, bhandaras and evening aarti. ${
    snanDatesProvisional()
      ? "The snan dates below are **provisional**: they follow the Hindu panchang until the Mela administration publishes its notice."
      : ""
  }`.trim(),
  updated: "2026-12-07",
  factCheck: snanFactCheck(),
  sections: [
    {
      id: "schedule",
      heading: "The Mela schedule",
      blocks: [
        { type: "p", text: seasonSentence() },
        { type: "slot", name: "snan-table" },
        { type: "p", text: kalpvasSentence() },
        {
          type: "p",
          text: "Each bathing day has its own page with its meaning, its rites and how to plan for the crowds: start with [Mauni Amavasya](/snan-dates/mauni-amavasya), usually the biggest day of the Mela.",
        },
      ],
    },
    {
      id: "season",
      heading: "How the season unfolds",
      blocks: [
        {
          type: "table",
          caption: "Phases of the Magh Mela season",
          head: ["Phase", "What happens"],
          rows: [
            ["**Before the Mela**", "The river recedes, the Mela City is built, land is allotted to akharas, saints' blocks, Prayagwals and institutions, and camps go up."],
            ["**Makar Sankranti**", "Often the first great bath. Pilgrims give til (sesame), gur (jaggery) and khichdi in charity."],
            ["**Paush Purnima**", "The Kalpvasis take their vow (sankalp) and the Kalpvas month begins. The camps fill."],
            ["**Mauni Amavasya**", "The day of silence and usually the biggest crowd of the Mela."],
            ["**Basant Panchami**", "The festival of spring and of Saraswati; pilgrims often wear yellow."],
            ["**Maghi Purnima**", "The Kalpvas month ends; Kalpvasis complete their rites and many camps leave."],
            ["**Maha Shivratri**", "The last great bath of the season, for Shiva."],
            ["**After the Mela**", "Tents come down, roads and bridges are lifted, and the sands are cleared before the river rises."],
          ],
        },
      ],
    },
    {
      id: "daily-rhythm",
      heading: "The rhythm of an ordinary Mela day",
      blocks: [
        {
          type: "table",
          caption: "A typical day at the Magh Mela",
          head: ["Time", "What happens", "Where"],
          rows: [
            ["Before sunrise", "First bath and arghya to the sun", "Ghats and the Sangam"],
            ["Morning", "Puja in the camps; boats to the confluence; markets open", "Camps, ghats, main roads"],
            ["Late morning", "Kalpvasis' single meal; bhandaras begin", "Camps"],
            ["Afternoon", "Katha, pravachan and satsang", "Pandals of saints and institutions"],
            ["Sunset", "Aarti and deep daan", "Ghats and camps"],
            ["Evening", "Bhajan and kirtan; the city lights up", "Camps"],
          ],
        },
        {
          type: "p",
          text: "Timings vary by camp and by the day. For what to see and do, read [Living Rituals](/experiences) and [A Day at the Mela](/stories/a-day-at-the-mela).",
        },
      ],
    },
    {
      id: "events",
      heading: "Events and discourses",
      blocks: [
        {
          type: "p",
          text: "Most of the Mela's events are **katha, pravachan and satsang** in the camps of saints and institutions, held every day through the season. Each camp sets its own programme, usually announced on banners at its gate, in local newspapers and on the camp's own notices. Large camps often hold a single katha over seven or nine days.",
        },
        {
          type: "p",
          text: "In some years the state government and its departments have also organised cultural stages, exhibitions and other programmes in the Mela area. We list an event here only when its organiser has announced it publicly, and we will add the official programme for the coming Mela when it is published.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Want to find a katha?",
          text: "Ask at your camp or sector office, look at the banners at camp gates, or read about [kathavachaks](/people/kathavachaks) and the [Shankaracharyas](/people/shankaracharyas), whose camps draw large audiences.",
        },
      ],
    },
    {
      id: "plan-your-dates",
      heading: "Choosing your dates",
      blocks: [
        {
          type: "ul",
          items: [
            "**For the experience of a great snan:** come for one of the six bathing days, and plan for closed roads, long walks and huge crowds.",
            "**For a calmer visit:** come on the days between, when the ghats are easier and the camps have time for visitors.",
            "**For Kalpvas:** arrive before Paush Purnima and stay until Maghi Purnima.",
            "**For elders and children:** avoid Mauni Amavasya and the other peak days.",
          ],
        },
        {
          type: "p",
          text: "Add the bathing days to your phone's calendar from the [Snan Parva Calendar](/snan-dates), and see [Journey to Prayagraj](/guides/getting-there) for travel on the big days.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: `When does Magh Mela ${year} start and end?`,
      a: seasonSentence(),
    },
    {
      q: "Which is the biggest day of the Magh Mela?",
      a: "Usually Mauni Amavasya, the day of silence, which draws the largest crowd of the season.",
    },
    {
      q: "When does Kalpvas begin?",
      a: "Traditionally on Paush Purnima, ending on Maghi Purnima, about one lunar month. Some families follow their own tradition.",
    },
    {
      q: "Is there an official programme of events?",
      a: "Most events are the daily katha and satsang in the camps, each with its own programme. We will add the official programme here when the administration publishes it.",
    },
  ],
  related: [
    { label: sections.snan.label, href: sections.snan.href, description: "The six great bathing days, with calendar links" },
    { label: sections.experiences.label, href: sections.experiences.href, description: "What to witness and take part in" },
    { label: sections.kalpvas.label, href: sections.kalpvas.href, description: "A month of austerity and prayer by the Sangam" },
    { label: sections.reach.label, href: sections.reach.href, description: "Rail, air and road, and the snan-day diversions" },
  ],
};
