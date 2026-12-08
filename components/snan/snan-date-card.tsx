import Link from "@/components/i18n/link";
import { ArrowRight01Icon, Calendar03Icon, CalendarAdd01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { NextSnanCountdown } from "./next-snan-countdown";
import { snanUi, type SnanLang } from "./snan-text";
import { googleCalendarUrl } from "@/lib/calendar";
import { snanCalendarEvent } from "@/lib/snan-calendar";
import { getSnanDays, snanDatesProvisional, type SnanDay } from "@/lib/content/snan";

/** The date panel on a single snan page: date or "to be confirmed", countdown, calendar link. English or Hindi. */
export function SnanDateCard({ day, lang = "en" }: { day: SnanDay; lang?: SnanLang }) {
  const t = snanUi[lang];
  const longDate = new Intl.DateTimeFormat(t.intl, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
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
              {snanDatesProvisional() && <p className="mt-1 text-sm">{t.provisionalNote}</p>}
            </>
          ) : (
            <>
              <p className="font-serif text-2xl font-bold text-ink">{t.dateTbc}</p>
              <p className="mt-1 text-sm">{t.dateTbcBody}</p>
            </>
          )}
        </div>
        {day.date && (
          <a
            href={googleCalendarUrl(snanCalendarEvent({ ...day, date: day.date }))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep"
          >
            <Icon icon={CalendarAdd01Icon} size={18} />
            {t.addToGoogleShort}
          </a>
        )}
      </div>
      {day.date && (
        <NextSnanCountdown
          days={getSnanDays().flatMap((d) => (d.date ? [{ name: lang === "hi" ? d.nameHi : d.name, date: d.date, path: d.path }] : []))}
          strings={{ next: t.next, today: t.today, tomorrow: t.tomorrow, inDays: t.inDays, over: t.over }}
        />
      )}
      <Link href="/snan-dates" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline underline-offset-4">
        {t.allDates}
        <Icon icon={ArrowRight01Icon} size={16} />
      </Link>
    </div>
  );
}
