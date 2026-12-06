import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight01Icon, Calendar03Icon, Location01Icon, PlayIcon } from "@hugeicons/core-free-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { melaEdition, type HomeContent } from "@/lib/content/home";
import type { Messages } from "@/lib/i18n/messages/en";
import { format } from "@/lib/i18n/format";
import { formatDateRange, inclusiveDays } from "@/lib/dates";
import bells from "@/assets/photos/home/bells.webp";

/** Featured story · calendar · map teaser (DESIGN.md §4.6). */
type TrioProps = {
  home: HomeContent;
  t: Messages["home"];
  /** Intl locale for the date range (e.g. "ta-IN"). */
  intl: string;
};

export function FeatureTrio({ home, t, intl }: TrioProps) {
  return (
    <section aria-label={t.highlightsLabel} className="container-mela pb-10 md:pb-14">
      <div className="mm-trio grid gap-5 md:grid-cols-2 xl:grid-cols-[1.25fr_1fr_1.05fr] xl:*:min-h-72">
        <FeaturedStoryCard story={home.featuredStory} />
        <CalendarCard links={home.calendarLinks} t={t.calendar} intl={intl} />
        <MapTeaserCard mapTeaser={home.mapTeaser} />
      </div>
    </section>
  );
}

function FeaturedStoryCard({ story }: { story: HomeContent["featuredStory"] }) {
  return (
    <article className="mm-tilt group relative isolate flex min-h-64 overflow-hidden rounded-xl bg-maroon text-white shadow-[0_8px_24px_-12px_rgb(43_26_18/0.45)] transition-[translate] duration-300 ease-mela hover:-translate-y-1 md:col-span-2 xl:col-span-1">
      {/* overflow-hidden: the portrait zooms (mm-settle / hover) and must never spill past the fade. */}
      <div className="absolute inset-y-0 end-0 -z-10 w-[58%] overflow-hidden">
        <Image
          src={story.image}
          alt={story.alt}
          fill
          sizes="(min-width: 1280px) 18vw, 55vw"
          placeholder="blur"
          className="mm-settle object-cover object-[60%_30%] transition-[scale] duration-500 ease-mela group-hover:scale-[1.05]"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,var(--maroon)_0%,color-mix(in_oklab,var(--maroon)_55%,transparent)_22%,transparent_55%)] rtl:bg-[linear-gradient(270deg,var(--maroon)_0%,color-mix(in_oklab,var(--maroon)_55%,transparent)_22%,transparent_55%)]" />
      </div>
      <div className="relative flex max-w-[60%] flex-col justify-center p-6 sm:max-w-[52%]">
        <Eyebrow className="text-[0.6875rem] text-white/85">{story.eyebrow}</Eyebrow>
        <h2 className="mt-2 font-serif text-[clamp(1.375rem,2vw,1.75rem)] leading-tight font-bold">
          {story.title}
        </h2>
        <p className="mt-2 text-sm leading-snug text-white/90">{story.excerpt}</p>
        <Link
          href={story.href}
          className="group mt-4 inline-flex items-center gap-3 self-start text-sm font-medium after:absolute after:inset-0"
        >
          <span className="grid size-10 place-items-center rounded-full bg-white text-maroon transition-transform duration-150 group-hover:scale-105">
            <Icon icon={story.video ? PlayIcon : ArrowRight01Icon} size={18} className="flip-rtl" />
          </span>
          {story.video ? format(story.watch, { duration: story.video.duration }) : story.read}
        </Link>
      </div>
    </article>
  );
}

function CalendarCard({
  links: calendarLinks,
  t,
  intl,
}: {
  links: HomeContent["calendarLinks"];
  t: Messages["home"]["calendar"];
  intl: string;
}) {
  const { year, startDate, endDate } = melaEdition;
  const confirmed = Boolean(startDate && endDate);
  const days = confirmed ? inclusiveDays(startDate!, endDate!) : null;

  return (
    <article
      style={{ "--i": 1 } as CSSProperties}
      className="mm-tilt relative flex flex-col overflow-hidden rounded-xl border border-line bg-sand p-6 transition-[translate] duration-300 ease-mela hover:-translate-y-1"
    >
      <Image
        src={bells}
        alt=""
        width={37}
        height={58}
        className="mm-bell absolute end-6 top-0"
      />
      <div className="flex items-center gap-3 text-saffron-icon">
        <Icon icon={Calendar03Icon} size={24} />
        <Eyebrow className="text-ink">{format(t.eyebrow, { year })}</Eyebrow>
      </div>
      <h2 className="mt-3 pe-12 font-serif text-[clamp(1.375rem,2vw,1.75rem)] leading-tight font-bold text-ink">
        {confirmed ? formatDateRange(startDate!, endDate!, intl) : t.tba}
      </h2>
      {!confirmed && (
        <p className="mt-1 text-sm text-ink-muted">
          {t.tbaNote}
        </p>
      )}

      <ul className="mt-5 grid grid-cols-2 gap-y-3 text-center sm:grid-cols-4">
        <li className="flex flex-col justify-center px-1 sm:border-e sm:border-line">
          <span className="font-serif text-lg font-bold text-ink">{days ?? "—"}</span>
          <span className="text-xs text-ink-muted">{t.days}</span>
        </li>
        {calendarLinks.map((link, i) => (
          <li
            key={link.href}
            className={`px-1 ${i < calendarLinks.length - 1 ? "sm:border-e sm:border-line" : ""}`}
          >
            <Link
              href={link.href}
              className="flex h-full min-h-11 items-center justify-center text-[0.8125rem] leading-tight font-medium text-ink hover:text-saffron-text hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <ButtonLink href="/calendar" variant="secondary" size="sm" className="mt-5 self-center">
        {t.viewFull}
      </ButtonLink>
    </article>
  );
}

/** Pin positions on the map photo (decorative; not real coordinates). */
const MAP_PINS = [
  { x: "40%", y: "28%" },
  { x: "66%", y: "52%" },
  { x: "52%", y: "72%" },
];

function MapTeaserCard({ mapTeaser }: { mapTeaser: HomeContent["mapTeaser"] }) {
  return (
    <article
      style={{ "--i": 2 } as CSSProperties}
      className="mm-tilt group relative isolate flex min-h-64 overflow-hidden rounded-xl bg-forest-deep text-white shadow-[0_8px_24px_-12px_rgb(43_26_18/0.45)] transition-[translate] duration-300 ease-mela hover:-translate-y-1"
    >
      <div className="absolute inset-y-0 end-0 -z-10 w-[62%] overflow-hidden">
        <Image
          src={mapTeaser.image}
          alt={mapTeaser.alt}
          fill
          sizes="(min-width: 1280px) 20vw, (min-width: 768px) 30vw, 62vw"
          placeholder="blur"
          className="object-cover transition-[scale] duration-500 ease-mela group-hover:scale-[1.05]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,var(--forest-deep)_0%,color-mix(in_oklab,var(--forest-deep)_50%,transparent)_25%,transparent_60%)] rtl:bg-[linear-gradient(270deg,var(--forest-deep)_0%,color-mix(in_oklab,var(--forest-deep)_50%,transparent)_25%,transparent_60%)]"
        />
        {/* Decorative pins that drop onto the aerial photo as the card scrolls in (DESIGN.md §4.6c). */}
        {MAP_PINS.map((pin, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="mm-pin mm-pulse absolute grid size-7 place-items-center rounded-full bg-white text-forest shadow-[0_4px_12px_-4px_rgb(0_0_0/0.6)]"
            style={{ insetInlineStart: pin.x, top: pin.y, "--i": i } as CSSProperties}
          >
            <Icon icon={Location01Icon} size={16} />
          </span>
        ))}
      </div>
      <div className="flex max-w-[58%] flex-col justify-center p-6">
        <h2 className="font-serif text-[clamp(1.375rem,2vw,1.75rem)] leading-tight font-bold">
          {mapTeaser.title}
        </h2>
        <p className="mt-2 text-sm leading-snug text-forest-ink">{mapTeaser.body}</p>
        <ButtonLink href={mapTeaser.cta.href} variant="inverse" size="sm" className="mt-4 self-start">
          {mapTeaser.cta.label}
        </ButtonLink>
      </div>
    </article>
  );
}
