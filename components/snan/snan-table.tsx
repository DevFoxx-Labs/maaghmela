import Link from "@/components/i18n/link";
import { CalendarAdd01Icon, Download04Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { NextSnanCountdown } from "./next-snan-countdown";
import { snanUi, type SnanLang } from "./snan-text";
import { googleCalendarUrl } from "@/lib/calendar";
import { snanCalendarEvent } from "@/lib/snan-calendar";
import { snanDatesProvisional, type SnanDay } from "@/lib/content/snan";
import { format } from "@/lib/i18n/format";

const asDate = (iso: string) => new Date(`${iso}T00:00:00Z`);

/** The main snan days with dates (or "to be confirmed"), calendar links and the countdown. English or Hindi. */
export function SnanTable({ days, lang = "en" }: { days: SnanDay[]; lang?: SnanLang }) {
  const t = snanUi[lang];
  const dateFmt = new Intl.DateTimeFormat(t.intl, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const dayFmt = new Intl.DateTimeFormat(t.intl, { weekday: "long", timeZone: "UTC" });
  const dated = days.filter((d): d is SnanDay & { date: string } => Boolean(d.date));
  const allConfirmed = dated.length === days.length;
  const provisional = snanDatesProvisional();
  // In Hindi the Devanagari name leads; the other script is the small second line.
  const primary = (d: SnanDay) => (lang === "hi" ? d.nameHi : d.name);
  const secondary = (d: SnanDay) => (lang === "hi" ? d.name : d.nameHi);

  return (
    <div className="space-y-4">
      {dated.length > 0 && (
        <NextSnanCountdown
          days={dated.map((d) => ({ name: primary(d), date: d.date, path: d.path }))}
          strings={{ next: t.next, today: t.today, tomorrow: t.tomorrow, inDays: t.inDays, over: t.over }}
        />
      )}

      {!allConfirmed && (
        <p role="note" className="rounded-lg border border-line bg-sand px-4 py-3 text-sm">
          {dated.length === 0 ? t.datesPending : t.somePending}
        </p>
      )}

      {dated.length > 0 && provisional && (
        <p role="note" className="flex gap-2 rounded-lg border border-line bg-sand px-4 py-3 text-sm text-ink">
          <Icon icon={InformationCircleIcon} size={18} className="mt-0.5 shrink-0 text-saffron-icon" />
          <span>{t.provisionalNote}</span>
        </p>
      )}

      <div role="region" aria-label={t.tableLabel} tabIndex={0} className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{t.caption}</caption>
          <thead className="bg-sand text-sm text-ink">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-semibold">{t.colSnan}</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">{t.colDate}</th>
              <th scope="col" className="hidden px-4 py-2.5 font-semibold sm:table-cell">{t.colDay}</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">
                <span className="sr-only">{t.colCalendar}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d.slug} className="border-t border-line align-middle">
                <th scope="row" className="px-3 py-3 text-left font-normal sm:px-4">
                  <Link href={d.path} className="font-serif text-lg font-bold text-ink underline-offset-4 hover:underline">
                    {primary(d)}
                  </Link>
                  <span lang={lang === "hi" ? "en" : "hi"} className="block text-sm text-ink-subtle">
                    {secondary(d)}
                  </span>
                </th>
                <td className="px-4 py-3 text-ink">
                  {d.date ? (
                    <>
                      <time dateTime={d.date} className="font-medium">
                        {dateFmt.format(asDate(d.date))}
                      </time>
                      {provisional && <span className="block text-xs text-ink-subtle">{t.provisional}</span>}
                    </>
                  ) : (
                    <span className="text-sm text-ink-subtle">{t.toBeConfirmed}</span>
                  )}
                </td>
                <td className="hidden px-4 py-3 text-ink-muted sm:table-cell">{d.date ? dayFmt.format(asDate(d.date)) : "—"}</td>
                <td className="px-4 py-3 text-right">
                  {d.date && (
                    <a
                      href={googleCalendarUrl(snanCalendarEvent({ ...d, date: d.date }))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={format(t.addToGoogle, { name: primary(d) })}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-ink hover:bg-sand"
                    >
                      <Icon icon={CalendarAdd01Icon} size={18} className="text-saffron-icon" />
                      <span className="hidden sm:inline">{t.googleCalendar}</span>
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
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-ink/70 px-5 text-sm font-medium text-ink hover:bg-ink hover:text-paper"
        >
          <Icon icon={Download04Icon} size={18} />
          {t.addAll}
        </a>
      )}
    </div>
  );
}
