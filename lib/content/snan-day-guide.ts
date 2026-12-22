/** Builds the guide page for one snan day from its content (one template for all six). */
import { melaEdition } from "./edition.ts";
import { getSnanDays, snanDatesProvisional, snanFactCheck, type SnanDay } from "./snan.ts";
import type { Guide, Section } from "./types.ts";
import { sections as siteSections } from "./sections.ts";
import { snanPlanSections } from "./snan-plan.ts";

const year = melaEdition.year;
const longDate = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function snanDayGuide(day: SnanDay): Guide {
  const dateText = day.date ? longDate.format(new Date(`${day.date}T00:00:00Z`)) : null;
  const others = getSnanDays().filter((d) => d.slug !== day.slug);

  const sections: Section[] = [
    { id: "date", heading: `${day.name} ${year} date`, blocks: [{ type: "slot", name: "snan-date" }] },
    {
      id: "meaning",
      heading: `Why ${day.name} matters`,
      blocks: [
        ...(day.highlight ? [{ type: "callout" as const, tone: "info" as const, text: day.highlight }] : []),
        ...day.meaning.map((text) => ({ type: "p" as const, text })),
      ],
    },
    { id: "customs", heading: "What people do", blocks: [{ type: "ul", items: day.customs }] },
    {
      id: "tips",
      heading: "Tips for the day",
      blocks: [
        { type: "ul", items: day.tips },
        {
          type: "p",
          text: "Before you go, save the [emergency numbers](/help) and read the [dos, don'ts and packing list](/guides/guidelines).",
        },
      ],
    },
    // WP-06: the snan-day crowd and safety plan (official part + general advice).
    ...snanPlanSections("en"),
  ];

  return {
    path: day.path,
    trail: [{ label: siteSections.snan.label, href: siteSections.snan.href }],
    eyebrow: `Magh Mela ${year} · Snan day`,
    title: day.name,
    metaTitle: dateText
      ? `${day.name} ${year}: Magh Mela Snan on ${dateText}`
      : `${day.name} ${year}: Magh Mela Snan Date and Meaning`,
    description: `${day.summary} ${dateText ? `Date: ${dateText}.` : "Date, meaning, customs and crowd tips"} for the Magh Mela at the Sangam, Prayagraj.`.slice(0, 200),
    lead: `**${day.name}** (${day.nameHi}) ${dateText ? `falls on **${dateText}** in ${year}${snanDatesProvisional() ? " (provisional, by the Hindu panchang)" : ""}.` : `is one of the six main snan days of Magh Mela ${year}; its date will be shown here once the official notice confirms it.`} ${day.summary}`,
    updated: "2026-12-22",
    factCheck: snanFactCheck(),
    sections,
    faqs: [
      {
        q: `When is ${day.name} ${year}?`,
        a: dateText
          ? snanDatesProvisional()
            ? `By the Hindu panchang, ${day.name} falls on ${dateText}. This date is provisional until the Mela administration publishes its official notice.`
            : `${day.name} falls on ${dateText}, according to the official Mela notice.`
          : "The date will be shown on this page once the Mela administration publishes the official notice. See the [snan dates page](/snan-dates) for all six days.",
      },
      ...day.faqs,
    ],
    related: others.slice(0, 3).map((o) => ({ label: o.name, href: o.path, description: o.summary })),
  };
}
