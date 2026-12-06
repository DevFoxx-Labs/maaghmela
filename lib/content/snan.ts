/**
 * Snan (holy bathing) days: what each one means, customs, and practical tips.
 * Dates are NOT here: they come from ./edition.ts (panchang dates, marked provisional until
 * the official notice). Text describes widely known tradition in general terms; customs vary.
 */
import { bathingDatesOfficial, melaEdition, SNAN_SLUGS, type SnanSlug } from "./edition.ts";
import type { Faq, FactCheck, Guide, Source } from "./types.ts";
import { sections } from "./sections.ts";

export type SnanDayContent = {
  slug: SnanSlug;
  name: string;
  /** Devanagari name, rendered with lang="hi". */
  nameHi: string;
  /** One line for lists and the meta description. */
  summary: string;
  meaning: string[];
  customs: string[];
  tips: string[];
  /** Shown as a highlighted note, e.g. "Kalpvas begins on this day". */
  highlight?: string;
  faqs: Faq[];
};

export type SnanDay = SnanDayContent & { date: string | null; path: string };

export const officialSources: Source[] = [
  { label: "Prayagraj district administration", href: "https://prayagraj.nic.in" },
  { label: "Uttar Pradesh Tourism", href: "https://uptourism.gov.in" },
];

const content: Record<SnanSlug, SnanDayContent> = {
  "makar-sankranti": {
    slug: "makar-sankranti",
    name: "Makar Sankranti",
    nameHi: "मकर संक्रांति",
    summary: "The day the sun enters Makara (Capricorn) and turns north. Often the first big bathing day of the Mela.",
    meaning: [
      "Makar Sankranti marks the sun's entry into the sign of Makara (Capricorn) and the start of **Uttarayan**, the sun's northward journey. Because it follows the solar calendar, it falls in mid-January almost every year, unlike most festivals, which follow the moon.",
      "Bathing at the Sangam on this day is believed to be especially meritorious. For many pilgrims it is the day the Magh Mela season truly begins.",
    ],
    customs: [
      "A holy dip at the Sangam or another ghat, usually early in the morning.",
      "**Daan** (giving): sesame (til), jaggery, rice and lentils, blankets and warm clothes.",
      "Eating **khichdi**, and til-and-jaggery sweets. In eastern Uttar Pradesh the day is also called Khichdi.",
    ],
    tips: [
      "Mid-January mornings in Prayagraj are cold and often foggy. Dress in layers and carry dry clothes for after the dip.",
      "Fog can delay trains and flights. Leave spare time in your plan.",
      "Crowds are heavy from the night before. If you can, bathe on a nearby quieter day instead.",
    ],
    faqs: [
      {
        q: "Why is Makar Sankranti almost always on 14 or 15 January?",
        a: "It is fixed to the sun's movement, not the moon's, so it stays in mid-January each year. The exact day depends on when the sun enters Makara.",
      },
    ],
  },
  "paush-purnima": {
    slug: "paush-purnima",
    name: "Paush Purnima",
    nameHi: "पौष पूर्णिमा",
    summary: "The full moon of Paush, when Kalpvas traditionally begins.",
    highlight: "Kalpvas, the month-long stay by the river, traditionally begins on Paush Purnima.",
    meaning: [
      "Paush Purnima is the full-moon day of the month of Paush. At the Magh Mela it has a special place: it is traditionally the day **Kalpvasis** take their vow (sankalp) and begin a month of simple living by the Sangam.",
    ],
    customs: [
      "A holy dip at sunrise, followed by puja and daan.",
      "Kalpvasi families arrive with bedding and supplies and set up their camps.",
      "The Kalpvas vow is taken, often with the family's teerth purohit (pilgrimage priest). Many families also sow barley (jau) near their tent.",
    ],
    tips: [
      "Roads and lanes into the Mela area are busy with families and luggage. Allow extra time.",
      "If you are starting Kalpvas, read our [Kalpvas guide](/discover/kalpvas) for what to bring.",
    ],
    faqs: [
      {
        q: "Do I have to be a Kalpvasi to bathe on Paush Purnima?",
        a: "No. Anyone can bathe on any snan day. Paush Purnima is simply when Kalpvas traditionally starts.",
      },
    ],
  },
  "mauni-amavasya": {
    slug: "mauni-amavasya",
    name: "Mauni Amavasya",
    nameHi: "मौनी अमावस्या",
    summary: "The new moon of Magh. Traditionally the most important bathing day and the biggest crowd of the Mela.",
    highlight: "Expect the largest crowd of the Mela on this day. Plan your route and meeting point in advance.",
    meaning: [
      "Mauni Amavasya is the new-moon day of the month of Magh. It is traditionally regarded as the most important bathing day of the Magh Mela, and it usually draws the largest number of pilgrims.",
      "**Mauna** means silence. Many devotees keep a vow of silence for the day, or at least until they have bathed, as a practice of inner discipline.",
    ],
    customs: [
      "Bathing from the early hours, often before sunrise.",
      "Keeping silence (mauna vrat) for part or all of the day.",
      "Daan of food, clothes and other essentials after bathing.",
    ],
    tips: [
      "Vehicles are usually stopped well outside the Mela area, so be ready to walk several kilometres.",
      "Bathe at the ghat the police and volunteers direct you to. Every ghat on the day carries the same blessing; pushing towards the Sangam point is dangerous.",
      "Fix a meeting point before you enter the crowd, and put a card with your name and a family phone number in each child's and elder's pocket.",
      "Do not stop on pontoon bridges or narrow paths. Bathe, then move on to let others in.",
      "If you have elders or small children with you, consider bathing a day before or after.",
    ],
    faqs: [
      {
        q: "Is it safe to take children and elders on Mauni Amavasya?",
        a: "It can be very crowded. If you go, keep children's and elders' hands held, give each a card with a family phone number, fix a meeting point, and avoid the busiest hours around sunrise. See [Safety Desk](/help).",
      },
      {
        q: "Must I keep silence to bathe on Mauni Amavasya?",
        a: "No. Silence is a personal vow that many devotees choose; it is not a rule for bathing.",
      },
    ],
  },
  "basant-panchami": {
    slug: "basant-panchami",
    name: "Basant Panchami",
    nameHi: "बसंत पंचमी",
    summary: "The fifth day of the bright half of Magh, welcoming spring and honouring Goddess Saraswati.",
    meaning: [
      "Basant (Vasant) Panchami falls on the fifth day of the waxing moon in Magh and marks the arrival of spring. It is dedicated to **Goddess Saraswati**, goddess of learning, music and wisdom. Saraswati is also the hidden third river of the Triveni Sangam, which gives the day added meaning in Prayagraj.",
    ],
    customs: [
      "A holy dip, then Saraswati puja.",
      "Wearing yellow, the colour of mustard flowers and of spring.",
      "Yellow sweets and offerings; some families begin a child's learning on this day.",
    ],
    tips: [
      "This is one of the main snan days, so expect large crowds and vehicle restrictions.",
      "Mornings are still cool. Carry a warm layer even if the afternoon is pleasant.",
    ],
    faqs: [
      {
        q: "Why do people wear yellow on Basant Panchami?",
        a: "Yellow is the colour of spring and of the mustard fields in bloom, and it is associated with Saraswati puja.",
      },
    ],
  },
  "maghi-purnima": {
    slug: "maghi-purnima",
    name: "Maghi Purnima",
    nameHi: "माघी पूर्णिमा",
    summary: "The full moon of Magh, when Kalpvas traditionally ends.",
    highlight: "Kalpvas traditionally ends on Maghi Purnima, so many families leave the Mela after this day.",
    meaning: [
      "Maghi Purnima is the full-moon day of the month of Magh. It traditionally completes the month of **Kalpvas**: Kalpvasis take a final dip, complete their vow, give daan and begin the journey home.",
    ],
    customs: [
      "A final holy dip for Kalpvasis, with puja and the completion of the vow.",
      "Daan to priests, sadhus and those in need.",
      "Camps are packed up over the following days.",
    ],
    tips: [
      "Trains and buses out of Prayagraj are very busy after this day. Book your return journey early.",
      "Roads are crowded with outgoing families and luggage. Allow extra time to reach the station.",
    ],
    faqs: [
      {
        q: "Does the Mela end on Maghi Purnima?",
        a: "Kalpvas usually ends then, but the Mela season traditionally continues until Maha Shivratri.",
      },
    ],
  },
  "maha-shivratri": {
    slug: "maha-shivratri",
    name: "Maha Shivratri",
    nameHi: "महाशिवरात्रि",
    summary: "The great night of Lord Shiva and the last main bathing day of the Mela season.",
    meaning: [
      "Maha Shivratri is the great night dedicated to **Lord Shiva**. At the Magh Mela it is traditionally the last main bathing day and closes the season.",
    ],
    customs: [
      "A holy dip, then worship of Shiva with water, milk and bel leaves.",
      "Fasting and staying awake through the night with prayer and bhajans.",
      "Visits to Shiva temples across Prayagraj.",
    ],
    tips: [
      "Temples are crowded through the night. Keep to the queue and follow the volunteers.",
      "By this time many camps have closed. Check that your stay and food are still available.",
    ],
    faqs: [
      {
        q: "Is Maha Shivratri part of the Magh Mela?",
        a: "Yes. It is traditionally counted as the last main snan day of the Mela season.",
      },
    ],
  },
};

/** Snan days with their dates; sorted by date when dates are known, otherwise in list order. */
export function getSnanDays(): SnanDay[] {
  const days = SNAN_SLUGS.map((slug) => ({
    ...content[slug],
    date: melaEdition.bathingDates[slug],
    path: `/snan-dates/${slug}`,
  }));
  return sortSnanDays(days);
}

export function sortSnanDays<T extends { date: string | null }>(days: T[]): T[] {
  // Stable sort: dated days by date, undated days keep their order after them.
  return days
    .map((d, i) => ({ d, i }))
    .sort((a, b) => {
      if (a.d.date && b.d.date) return a.d.date.localeCompare(b.d.date) || a.i - b.i;
      if (a.d.date) return -1;
      if (b.d.date) return 1;
      return a.i - b.i;
    })
    .map(({ d }) => d);
}

export function getSnanDay(slug: string): SnanDay | undefined {
  return getSnanDays().find((d) => d.slug === slug);
}

/** Short note shown next to provisional snan dates. Null once the official notice is recorded. */
export const PROVISIONAL_NOTE =
  "Provisional: worked out from the Hindu panchang. The Mela administration has not published its official snan notice yet; we will check every date against it as soon as it is out.";

export function snanDatesProvisional(): boolean {
  return !bathingDatesOfficial();
}

/**
 * Fact-check stamp for date pages. "Checked against official sources" appears only once the
 * snan days themselves come from the official notice — never for provisional panchang dates.
 */
export function snanFactCheck(): FactCheck {
  const sources: Source[] = [...officialSources];
  if (melaEdition.sourceUrl && melaEdition.sourceNotice) {
    sources.unshift({ label: `${melaEdition.sourceNotice} (Mela start and end dates)`, href: melaEdition.sourceUrl });
  }
  if (bathingDatesOfficial() && melaEdition.bathingSourceNotice && melaEdition.bathingSourceUrl) {
    sources.unshift({ label: melaEdition.bathingSourceNotice, href: melaEdition.bathingSourceUrl });
  }
  return {
    checkedOn: bathingDatesOfficial() ? melaEdition.checkedOn : null,
    sources,
  };
}

const year = melaEdition.year;
const dayMonth = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", timeZone: "UTC" });
const fmtDayMonth = (iso: string) => dayMonth.format(new Date(`${iso}T00:00:00Z`));

/** "Magh Mela 2027 runs from 15 January to 6 March 2027 at the Sangam, Prayagraj. " or "". */
function melaRangeSentence(): string {
  const { startDate, endDate } = melaEdition;
  if (!startDate || !endDate) return "";
  return `Magh Mela ${year} runs from **${fmtDayMonth(startDate)} to ${fmtDayMonth(endDate)} ${endDate.slice(0, 4)}** at the Sangam, Prayagraj. `;
}

function snanDatesAnswer(): string {
  const days = getSnanDays();
  if (days.some((d) => !d.date)) {
    return "The six main snan days are Makar Sankranti, Paush Purnima, Mauni Amavasya, Basant Panchami, Maghi Purnima and Maha Shivratri. The table on this page shows each date once it is known.";
  }
  const list = days.map((d) => `${d.name} (${fmtDayMonth(d.date!)})`).join(", ");
  return snanDatesProvisional()
    ? `By the Hindu panchang: ${list}. These dates are provisional until the Mela administration publishes its official notice.`
    : `According to the official Mela notice: ${list}.`;
}

/** The /snan-dates page. Dates come from getSnanDays(); this holds the words around them. */
export const snanDatesGuide: Guide = {
  path: "/snan-dates",
  trail: [],
  eyebrow: `Magh Mela ${year}`,
  title: `The Snan Parva calendar, Magh Mela ${year}`,
  metaTitle: `Magh Mela ${year} Snan Dates: Bathing Calendar, Prayagraj`,
  description: `The main snan (holy bathing) days of Magh Mela ${year} at the Sangam, Prayagraj: what each day means, crowd tips, and add-to-calendar links.`,
  lead: `${melaRangeSentence()}Magh Mela has six main snan (holy bathing) days: Makar Sankranti, Paush Purnima, Mauni Amavasya, Basant Panchami, Maghi Purnima and Maha Shivratri. Their dates follow the Hindu calendar and are announced by the Mela administration each year. Mauni Amavasya is traditionally the biggest.`,
  updated: "2026-12-06",
  factCheck: snanFactCheck(),
  sections: [
    {
      id: "dates",
      heading: `Main snan days of ${year}`,
      blocks: [{ type: "slot", name: "snan-table" }],
    },
    {
      id: "what-is-snan",
      heading: "What is a snan day?",
      blocks: [
        {
          type: "p",
          text: "A **snan** is a ritual bath. At the Magh Mela, pilgrims bathe at the **Triveni Sangam**, where the Ganga and Yamuna meet the hidden Saraswati. You can bathe on any day of the Mela, but certain days of the Hindu calendar are believed to be especially auspicious. Those are the main snan days, and they draw the biggest crowds.",
        },
        {
          type: "p",
          text: "The dates move each year because most of them follow the moon (full moon, new moon, the fifth day of the waxing moon). Makar Sankranti is the exception: it follows the sun.",
        },
      ],
    },
    {
      id: "plan-your-day",
      heading: "How to plan a snan day",
      blocks: [
        {
          type: "ol",
          items: [
            "**Arrive the day before** if you can. On main snan days vehicles are usually stopped far from the river, and the last few kilometres are on foot.",
            "**Fix a meeting point** with your group (a sign, a temple, a sector gate) before you enter the crowd.",
            "**Carry very little:** ID, a phone, some cash, a towel and dry clothes in a small bag. Leave valuables at your stay.",
            "**Bathe where you are directed.** Police and volunteers spread people across many ghats. Every ghat carries the same blessing.",
            "**Bathe, then move on.** Don't stop on bridges or narrow paths.",
            "**Warm up straight away.** January and February mornings are cold; change into dry clothes after the dip.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Read the full [dos and don'ts and packing list](/guides/guidelines), and save the [emergency numbers](/help) on your phone before you go.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: `What are the snan dates of Magh Mela ${year}?`,
      a: snanDatesAnswer(),
    },
    {
      q: "Which is the biggest snan day?",
      a: "Mauni Amavasya is traditionally the most important bathing day and usually draws the largest crowd.",
    },
    {
      q: "Can I bathe on days that are not main snan days?",
      a: "Yes. You can bathe at the Sangam on any day of the Mela. Other days are far less crowded, which makes them a good choice for elders and families with children.",
    },
    {
      q: "What time should I bathe?",
      a: "Many pilgrims bathe before or around sunrise. On main snan days the ghats are busy from the night before, so the hours around sunrise are the most crowded.",
    },
    {
      q: "Why do the dates change every year?",
      a: "Most snan days follow the lunar Hindu calendar, so their Gregorian dates move from year to year. Only Makar Sankranti follows the sun and stays in mid-January.",
    },
  ],
  related: [
    { label: sections.kalpvas.label, href: sections.kalpvas.href, description: "The month-long stay between Paush Purnima and Maghi Purnima" },
    { label: sections.reach.label, href: sections.reach.href, description: "Trains, flights, roads and snan-day traffic" },
    { label: sections.safety.label, href: sections.safety.href, description: "Emergency numbers and what to do if someone is lost" },
  ],
};
