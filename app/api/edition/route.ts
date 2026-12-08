import { melaEdition } from "@/lib/content/edition";
import { getSnanDays, PROVISIONAL_NOTE, snanDatesProvisional } from "@/lib/content/snan";
import hi from "@/lib/i18n/messages/hi";

/**
 * GET /api/edition — the Mela edition (start/end dates with their official source) and the six
 * main snan days, for the mobile app. Same source as the website (lib/content/edition.ts), so the
 * app can never show a different date. Read-only, no personal data, no query parameters.
 * While `bathingDatesStatus` is "provisional" the app must show `snan.note` next to the dates.
 */
export function GET() {
  const provisional = snanDatesProvisional();
  return Response.json({
    edition: {
      year: melaEdition.year,
      startDate: melaEdition.startDate,
      endDate: melaEdition.endDate,
      source:
        melaEdition.sourceNotice && melaEdition.sourceUrl
          ? { notice: melaEdition.sourceNotice, url: melaEdition.sourceUrl, checkedOn: melaEdition.checkedOn }
          : null,
    },
    snan: {
      status: melaEdition.bathingDatesStatus,
      provisional,
      note: provisional ? { en: PROVISIONAL_NOTE, hi: hi.home.countdown.provisional } : null,
      source:
        !provisional && melaEdition.bathingSourceNotice && melaEdition.bathingSourceUrl
          ? { notice: melaEdition.bathingSourceNotice, url: melaEdition.bathingSourceUrl }
          : null,
      days: getSnanDays().map((d) => ({
        slug: d.slug,
        name: d.name,
        nameHi: d.nameHi,
        summary: d.summary,
        date: d.date,
        path: d.path,
      })),
    },
  });
}
