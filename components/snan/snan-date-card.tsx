import Link from "@/components/i18n/link";
import { ArrowRight01Icon, Calendar03Icon, CalendarAdd01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { NextSnanCountdown } from "./next-snan-countdown";
import { googleCalendarUrl } from "@/lib/calendar";
import { snanCalendarEvent } from "@/lib/snan-calendar";
import { getSnanDays, PROVISIONAL_NOTE, snanDatesProvisional, type SnanDay } from "@/lib/content/snan";

const longDate = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** The date panel on a single snan page: date or "to be confirmed", countdown, calendar link. */
export function SnanDateCard({ day }: { day: SnanDay }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-line bg-sand p-5">
        <Icon icon={Calendar03Icon} size={28} className="text-saffron-icon" />
        <div className="min-w-0 flex-1">
          {day.date ? (
            <>
              <time dateTime={day.date} className="font-serif text-2xl font-bold text-ink">
                {longDate.format(new Date(`${day.date}T00:00:00Z`))}
              </time>
              {snanDatesProvisional() && <p className="mt-1 text-sm">{PROVISIONAL_NOTE}</p>}
            </>
          ) : (
            <>
              <p className="font-serif text-2xl font-bold text-ink">Date to be confirmed</p>
              <p className="mt-1 text-sm">We will add it as soon as the Mela administration publishes the official notice.</p>
            </>
          )}
        </div>
        {day.date && (
          <a
            href={googleCalendarUrl(snanCalendarEvent({ ...day, date: day.date }))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep"
          >
            <Icon icon={CalendarAdd01Icon} size={18} />
            Add to Google Calendar
          </a>
        )}
      </div>
      {day.date && (
        <NextSnanCountdown
          days={getSnanDays().flatMap((d) => (d.date ? [{ name: d.name, date: d.date, path: d.path }] : []))}
        />
      )}
      <Link href="/snan-dates" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline underline-offset-4">
        All snan dates
        <Icon icon={ArrowRight01Icon} size={16} />
      </Link>
    </div>
  );
}
