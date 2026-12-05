/** Turns snan days into calendar events and schema.org Events. Only dated days qualify. */
import type { CalendarEvent } from "./calendar.ts";
import { melaEdition } from "./content/edition.ts";
import type { SnanDay } from "./content/snan.ts";
import { absoluteUrl } from "./seo.ts";

const LOCATION = "Triveni Sangam, Prayagraj, Uttar Pradesh, India";

export function snanCalendarEvent(day: Pick<SnanDay, "slug" | "name" | "summary" | "path"> & { date: string }): CalendarEvent {
  return {
    uid: `${day.slug}-${melaEdition.year}@maghmela-snan`,
    title: `${day.name}: Magh Mela snan`,
    description: day.summary,
    location: LOCATION,
    date: day.date,
    url: absoluteUrl(day.path),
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
