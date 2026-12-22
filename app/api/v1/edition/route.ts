import { bathingDatesOfficial, melaEdition } from "@/lib/content/edition";
import { getSnanDays } from "@/lib/content/snan";
import { UPDATES_PATH } from "@/lib/content/updates";
import { json } from "@/lib/http/api";

/** Public facts that change rarely; partners may cache for 5 minutes. */
const CACHE = { "Cache-Control": "public, max-age=300, stale-while-revalidate=600" };

/**
 * GET /api/v1/edition — the current Mela edition for partner sites (TeerthRajPrayag) and the app:
 * start/end dates with their official source, and the snan days with their status.
 *
 * - One source of truth: everything comes from `lib/content/edition.ts` and `lib/content/snan.ts`.
 *   Partners must not keep their own copy of the dates.
 * - `bathingDatesStatus: "provisional"` means panchang dates, not yet in the official notice.
 *   Partners must show that label next to every snan date.
 * - Public data only, read-only, no parameters, no cookies; prerendered at build.
 */
export function GET() {
  const official = bathingDatesOfficial();
  return json(
    {
      year: melaEdition.year,
      startDate: melaEdition.startDate,
      endDate: melaEdition.endDate,
      source: melaEdition.sourceUrl ? { title: melaEdition.sourceNotice, url: melaEdition.sourceUrl, checkedOn: melaEdition.checkedOn } : null,
      bathingDatesStatus: official ? "official" : "provisional",
      bathingSource: official ? { title: melaEdition.bathingSourceNotice, url: melaEdition.bathingSourceUrl } : null,
      snanDays: getSnanDays().map((d) => ({ slug: d.slug, name: d.name, nameHi: d.nameHi, date: d.date, path: d.path })),
      paths: { snanDates: "/snan-dates", updates: UPDATES_PATH, map: "/map", help: "/help", lost: "/help/lost" },
    },
    200,
    CACHE,
  );
}
