import Image from "next/image";
import Link from "next/link";
import { ArrowRight01Icon, Calendar03Icon, PlayIcon } from "@hugeicons/core-free-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { calendarLinks, featuredStory, mapTeaser, melaEdition } from "@/lib/content/home";
import { formatDateRange, inclusiveDays } from "@/lib/dates";
import bells from "@/assets/placeholder/bells.png";

/** Featured story · calendar · map teaser (DESIGN.md §4.6). */
export function FeatureTrio() {
  return (
    <section aria-label="Highlights" className="container-mela pb-10 md:pb-14">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-[1.25fr_1fr_1.05fr]">
        <FeaturedStoryCard />
        <CalendarCard />
        <MapTeaserCard />
      </div>
    </section>
  );
}

function FeaturedStoryCard() {
  const story = featuredStory;
  return (
    <article className="relative isolate flex min-h-60 overflow-hidden rounded-xl bg-maroon text-white md:col-span-2 xl:col-span-1">
      <div className="absolute inset-y-0 right-0 -z-10 w-[55%]">
        <Image
          src={story.image}
          alt={story.alt}
          fill
          sizes="(min-width: 1280px) 18vw, 55vw"
          className="object-cover object-[60%_30%]"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,var(--maroon)_0%,transparent_45%)]" />
      </div>
      <div className="flex max-w-[62%] flex-col justify-center p-6 sm:max-w-[55%]">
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
            <Icon icon={story.video ? PlayIcon : ArrowRight01Icon} size={18} />
          </span>
          {story.video ? `Watch Story (${story.video.duration})` : "Read the story"}
        </Link>
      </div>
    </article>
  );
}

function CalendarCard() {
  const { year, startDate, endDate } = melaEdition;
  const confirmed = Boolean(startDate && endDate);
  const days = confirmed ? inclusiveDays(startDate!, endDate!) : null;

  return (
    <article className="relative flex flex-col overflow-hidden rounded-xl border border-line bg-sand p-6">
      <Image
        src={bells}
        alt=""
        width={44}
        height={58}
        className="absolute top-0 right-6 mix-blend-multiply dark:hidden"
      />
      <div className="flex items-center gap-3 text-saffron-icon">
        <Icon icon={Calendar03Icon} size={24} />
        <Eyebrow className="text-ink">Magh Mela {year}</Eyebrow>
      </div>
      <h2 className="mt-3 pr-12 font-serif text-[clamp(1.375rem,2vw,1.75rem)] leading-tight font-bold text-ink">
        {confirmed ? formatDateRange(startDate!, endDate!) : "Dates to be announced"}
      </h2>
      {!confirmed && (
        <p className="mt-1 text-sm text-ink-muted">
          We publish the dates and bathing days once the official Mela notice is out.
        </p>
      )}

      <ul className="mt-5 grid grid-cols-2 gap-y-3 text-center sm:grid-cols-4">
        <li className="flex flex-col justify-center px-1 sm:border-r sm:border-line">
          <span className="font-serif text-lg font-bold text-ink">{days ?? "—"}</span>
          <span className="text-xs text-ink-muted">Days</span>
        </li>
        {calendarLinks.map((link, i) => (
          <li
            key={link.href}
            className={`px-1 ${i < calendarLinks.length - 1 ? "sm:border-r sm:border-line" : ""}`}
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
        View Full Calendar
      </ButtonLink>
    </article>
  );
}

function MapTeaserCard() {
  return (
    <article className="relative isolate flex min-h-60 overflow-hidden rounded-xl bg-forest-deep text-white">
      <div className="absolute inset-y-0 right-0 -z-10 w-[62%]">
        <Image
          src={mapTeaser.image}
          alt="Aerial view of the Mela City along the river, with pontoon bridges."
          fill
          sizes="(min-width: 1280px) 20vw, (min-width: 768px) 30vw, 62vw"
          className="object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,var(--forest-deep)_0%,transparent_50%)]"
        />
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
