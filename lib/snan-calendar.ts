/** Turns snan days into calendar events and schema.org Events. Only dated days qualify. */
import type { CalendarEvent } from "./calendar.ts";
import { bathingDatesOfficial, melaEdition } from "./content/edition.ts";
import type { SnanDay } from "./content/snan.ts";
import { absoluteUrl } from "./seo.ts";

const LOCATION = "Triveni Sangam, Prayagraj, Uttar Pradesh, India";

export function snanCalendarEvent(day: Pick<SnanDay, "slug" | "name" | "summary" | "path"> & { date: string }): CalendarEvent {
  return {
    uid: `${day.slug}-${melaEdition.year}@maghmela-snan`,
    title: `${day.name}: Magh Mela snan`,
    description: bathingDatesOfficial()
      ? day.summary
      : `${day.summary} Date is provisional (Hindu panchang); check the official Mela notice before you travel.`,
    location: LOCATION,
    date: day.date,
    url: absoluteUrl(day.path),
  };
}

/**
 * The Mela itself as a schema.org Event (Google event results for "magh mela 2027").
 * Null until both official start and end dates are recorded in `edition.ts` — never guessed.
 */
export function melaEventJsonLd() {
  const { year, startDate, endDate, sourceUrl } = melaEdition;
  if (!startDate || !endDate) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `Magh Mela ${year}`,
    alternateName: `माघ मेला ${year}`,
    description: `The annual Magh Mela at Triveni Sangam, Prayagraj: a month of holy dips, Kalpvas and the main snan days.`,
    startDate,
    endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    url: absoluteUrl("/snan-dates"),
    ...(sourceUrl ? { sameAs: sourceUrl } : {}),
    location: {
      "@type": "Place",
      name: "Triveni Sangam",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Prayagraj",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
  };
}

export function snanEventJsonLd(day: Pick<SnanDay, "name" | "summary" | "path"> & { date: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${day.name} snan, Magh Mela ${melaEdition.year}`,
    description: day.summary,
    startDate: day.date,
    endDate: day.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    url: absoluteUrl(day.path),
    location: {
      "@type": "Place",
      name: "Triveni Sangam",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Prayagraj",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
  };
}
