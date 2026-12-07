import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitWords } from "@/components/ui/split-words";
import { bathingDatesOfficial, melaEdition, SNAN_SLUGS } from "@/lib/content/edition";
import { sections } from "@/lib/content/sections";
import type { HomeContent } from "@/lib/content/home";
import { format } from "@/lib/i18n/format";
import type { Messages } from "@/lib/i18n/messages/en";
import { CountdownBoard, type CountdownSnan } from "./countdown-board";

type Props = {
  t: Messages;
  /** Intl locale, e.g. "ta-IN". */
  intl: string;
  plan: HomeContent["planVisit"];
};

const utcDate = (iso: string) => new Date(`${iso}T00:00:00Z`);

/**
 * "The Sangam is calling" countdown band (DESIGN.md §4.3a). Dates come only from
 * lib/content/edition.ts; nothing renders until the official start and end dates are recorded.
 */
export function MelaCountdown({ t, intl, plan }: Props) {
  const { year, startDate, endDate, bathingDates } = melaEdition;
  if (!startDate || !endDate) return null;

  const c = t.home.countdown;
  const short = new Intl.DateTimeFormat(intl, { day: "numeric", month: "short", timeZone: "UTC" });
  const long = new Intl.DateTimeFormat(intl, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  const snans: CountdownSnan[] = SNAN_SLUGS.flatMap((slug, i) => {
    const date = bathingDates[slug];
    return date
      ? [{ slug, date, name: c.snanNames[i], dateLabel: short.format(utcDate(date)), href: `/snan-dates/${slug}` }]
      : [];
  }).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <CountdownBoard
      year={year}
      startDate={startDate}
      endDate={endDate}
      openingLabel={long.format(utcDate(startDate))}
      snans={snans}
      provisional={!bathingDatesOfficial()}
      s={{ ...c, days: t.home.calendar.days }}
      intro={
        <>
          <Eyebrow rule className="mm-rise text-white/85">
            {format(t.home.calendar.eyebrow, { year })}
          </Eyebrow>
          <h2
            id="countdown-title"
            className="mt-3 max-w-2xl font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.1] font-bold text-balance"
          >
            <SplitWords text={c.title} />
          </h2>
        </>
      }
      actions={
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={sections.snan.href} variant="inverse" className="mm-shine">
            {format(c.cta, { snan: t.sections.snan.label })}
          </ButtonLink>
          <ButtonLink href={plan.cta.href} variant="ghost-inverse">
            {plan.cta.label}
          </ButtonLink>
        </div>
      }
    />
  );
}
