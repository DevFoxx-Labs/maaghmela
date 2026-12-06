import Link from "@/components/i18n/link";
import { CalendarAdd01Icon, Download04Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { NextSnanCountdown } from "./next-snan-countdown";
import { googleCalendarUrl } from "@/lib/calendar";
import { snanCalendarEvent } from "@/lib/snan-calendar";
import { PROVISIONAL_NOTE, snanDatesProvisional, type SnanDay } from "@/lib/content/snan";

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const dayFmt = new Intl.DateTimeFormat("en-IN", { weekday: "long", timeZone: "UTC" });
const asDate = (iso: string) => new Date(`${iso}T00:00:00Z`);

/** The main snan days with dates (or "to be confirmed"), calendar links and the countdown. */
export function SnanTable({ days }: { days: SnanDay[] }) {
  const dated = days.filter((d): d is SnanDay & { date: string } => Boolean(d.date));
  const allConfirmed = dated.length === days.length;
  const provisional = snanDatesProvisional();

  return (
    <div className="space-y-4">
      {dated.length > 0 && <NextSnanCountdown days={dated.map((d) => ({ name: d.name, date: d.date, path: d.path }))} />}

      {!allConfirmed && (
        <p role="note" className="rounded-lg border border-line bg-sand px-4 py-3 text-sm">
          {dated.length === 0 ? "The dates" : "Some dates"} will appear here once the Mela administration publishes the
          official notice. Until then, check with the official sources linked at the top of this page.
        </p>
      )}

      {dated.length > 0 && provisional && (
        <p role="note" className="flex gap-2 rounded-lg border border-line bg-sand px-4 py-3 text-sm text-ink">
          <Icon icon={InformationCircleIcon} size={18} className="mt-0.5 shrink-0 text-saffron-icon" />
          <span>{PROVISIONAL_NOTE}</span>
        </p>
      )}

      <div role="region" aria-label="Snan dates table (scroll sideways to see all columns)" tabIndex={0} className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Main snan days and their dates</caption>
          <thead className="bg-sand text-sm text-ink">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-semibold">Snan</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">Date</th>
              <th scope="col" className="hidden px-4 py-2.5 font-semibold sm:table-cell">Day</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">
                <span className="sr-only">Calendar</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d.slug} className="border-t border-line align-middle">
                <th scope="row" className="px-3 py-3 text-left font-normal sm:px-4">
                  <Link href={d.path} className="font-serif text-lg font-bold text-ink underline-offset-4 hover:underline">
                    {d.name}
                  </Link>
                  <span lang="hi" className="block text-sm text-ink-subtle">
                    {d.nameHi}
                  </span>
                </th>
                <td className="px-4 py-3 text-ink">
                  {d.date ? (
                    <>
                      <time dateTime={d.date} className="font-medium">
                        {dateFmt.format(asDate(d.date))}
                      </time>
                      {provisional && <span className="block text-xs text-ink-subtle">Provisional</span>}
                    </>
                  ) : (
                    <span className="text-sm text-ink-subtle">To be confirmed</span>
                  )}
                </td>
                <td className="hidden px-4 py-3 text-ink-muted sm:table-cell">{d.date ? dayFmt.format(asDate(d.date)) : "—"}</td>
                <td className="px-4 py-3 text-right">
                  {d.date && (
                    <a
                      href={googleCalendarUrl(snanCalendarEvent({ ...d, date: d.date }))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Add ${d.name} to Google Calendar`}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ink hover:bg-sand"
                    >
                      <Icon icon={CalendarAdd01Icon} size={18} className="text-saffron-icon" />
                      <span className="hidden sm:inline">Google Calendar</span>
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {dated.length > 0 && (
        <a
          href="/snan-dates/calendar.ics"
          download
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/70 px-5 text-sm font-medium text-ink hover:bg-ink hover:text-paper"
        >
          <Icon icon={Download04Icon} size={18} />
          Add all dates to your calendar (.ics)
        </a>
      )}
    </div>
  );
}
