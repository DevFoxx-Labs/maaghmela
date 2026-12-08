import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "@/components/i18n/link";
import {
  ArrowRight02Icon,
  Call02Icon,
  Camera01Icon,
  Car01Icon,
  Hospital01Icon,
  LocationUser01Icon,
  Location01Icon,
  LockIcon,
  MapsLocation01Icon,
  PoliceStationIcon,
  Route01Icon,
  SecurityCheckIcon,
  TentIcon,
  Toilet01Icon,
  UserGroupIcon,
  GridIcon,
  WifiOff01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { SplitWords } from "@/components/ui/split-words";
import { sections } from "@/lib/content/sections";
// Same file as the home page's map card: one download, shared cache.
import aerial from "@/assets/photos/home/map-mela-city.webp";

/**
 * Server sections around the interactive map on /map (docs/features/mela-map.md).
 * No JavaScript of their own; motion comes from app/motion.css (`mm-*`), so with reduced
 * motion or an older browser everything is simply visible.
 */

/** Decorative pins dropped on the hero photo (not real positions). */
const HERO_PINS = [
  { x: "58%", y: "30%" },
  { x: "74%", y: "56%" },
  { x: "88%", y: "36%" },
];

export function AtlasHero({
  year,
  title,
  pinCount,
  kindCount,
}: {
  year: number;
  title: string;
  pinCount: number;
  kindCount: number;
}) {
  const promises = [
    { icon: MapsLocation01Icon, text: `${pinCount} places pinned, ${kindCount} kinds` },
    { icon: LockIcon, text: "Your location stays on your phone" },
    { icon: SecurityCheckIcon, text: "No map company, no tracking" },
  ];
  return (
    <figure className="m-0">
      <div className="relative isolate flex min-h-[30rem] overflow-hidden rounded-xl bg-forest-deep text-white shadow-[0_8px_24px_-12px_rgb(43_26_18/0.45)] md:min-h-[26rem]">
        <div className="absolute inset-0 -z-10 lg:start-auto lg:w-[64%]">
          <Image
            src={aerial}
            alt="Aerial view of the Sangam with crowds along the river banks at dusk."
            fill
            sizes="(min-width: 1400px) 870px, (min-width: 1024px) 62vw, calc(100vw - 2.5rem)"
            loading="eager"
            fetchPriority="high"
            placeholder="blur"
            className="object-cover"
          />
          {/* Phones: dark from the bottom, where the text sits. Desktop: the band fades into the photo. */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_top,var(--forest-deep)_12%,color-mix(in_oklab,var(--forest-deep)_70%,transparent)_50%,rgb(20_12_6/0.15))] lg:bg-[linear-gradient(90deg,var(--forest-deep)_0%,color-mix(in_oklab,var(--forest-deep)_55%,transparent)_30%,transparent_70%)] rtl:lg:bg-[linear-gradient(270deg,var(--forest-deep)_0%,color-mix(in_oklab,var(--forest-deep)_55%,transparent)_30%,transparent_70%)]"
          />
          {HERO_PINS.map((pin, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="mm-pin mm-pulse absolute hidden size-8 place-items-center rounded-full bg-white text-forest shadow-[0_4px_12px_-4px_rgb(0_0_0/0.6)] lg:grid"
              style={{ insetInlineStart: pin.x, top: pin.y, "--i": i } as CSSProperties}
            >
              <Icon icon={Location01Icon} size={18} />
            </span>
          ))}
        </div>

        <div className="flex w-full flex-col justify-end gap-5 p-6 md:p-10 lg:max-w-[52%] lg:justify-center">
          <Eyebrow rule className="text-white/85">
            Magh Mela {year}
          </Eyebrow>
          <div>
            <h1 className="font-serif text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.02] font-bold">
              <SplitWords text={title} />
            </h1>
            <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-forest-ink">
              The Sangam, ghats, temples, railway and bus stations around the Mela. See where you are, save your camp,
              and find your way back to it, even when the crowd hides every landmark.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#atlas"
              className="mm-shine group inline-flex min-h-11 items-center gap-2 rounded-lg bg-paper-raised px-5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-white"
            >
              <Icon icon={MapsLocation01Icon} size={18} />
              Open the map
            </a>
            <Link
              href={sections.places.href}
              className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/70 px-5 text-[0.9375rem] font-medium text-white transition-colors hover:bg-white hover:text-ink"
            >
              Read about each place
              <Icon
                icon={ArrowRight02Icon}
                size={18}
                className="flip-rtl transition-transform duration-150 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
              />
            </Link>
          </div>
          <ul className="flex flex-wrap gap-2 text-sm">
            {promises.map((p) => (
              <li key={p.text} className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-forest-ink ring-1 ring-white/20 backdrop-blur-sm">
                <Icon icon={p.icon} size={16} />
                {p.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-2 text-xs text-ink-subtle">Illustrative image.</figcaption>
    </figure>
  );
}

const STEPS: { icon: IconSvgElement; title: string; body: string }[] = [
  { icon: Search01Icon, title: "Find a place", body: "Switch kinds of places on or off, tap a pin, get directions." },
  { icon: LocationUser01Icon, title: "See where you are", body: "A blue dot follows you. Nearest places come first in the list." },
  { icon: TentIcon, title: "Save your camp", body: "Pin your tent once. The map points the way back and shares it with family." },
];

/** How the Atlas works, in three steps. Links jump to the map. */
export function AtlasSteps() {
  return (
    <ol className="grid gap-3 md:grid-cols-3">
      {STEPS.map((s, i) => (
        <li key={s.title}>
          <a
            href="#atlas"
            style={{ "--i": i } as CSSProperties}
            className="mm-card-rise group flex h-full items-start gap-4 rounded-xl border border-line bg-paper-raised p-5 transition-[translate,border-color] duration-150 hover:-translate-y-1 hover:border-saffron-icon"
          >
            <span className="relative grid size-12 shrink-0 place-items-center rounded-lg bg-sand text-saffron-icon">
              <span className="mm-icon-hop" style={{ "--i": i } as CSSProperties}>
                <Icon icon={s.icon} size={24} />
              </span>
              <span
                aria-hidden="true"
                className="absolute -end-2 -top-2 grid size-6 place-items-center rounded-full bg-forest text-xs font-semibold text-white"
              >
                {i + 1}
              </span>
            </span>
            <span>
              <span className="block font-serif text-lg font-bold text-ink">{s.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{s.body}</span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

const TIPS: { icon: IconSvgElement; text: string }[] = [
  { icon: TentIcon, text: "Save your camp while you still have signal, and share it with your family." },
  {
    icon: WifiOff01Icon,
    text: "Open this map once at your stay and look around the areas you need: your browser keeps the map pieces it has shown.",
  },
  { icon: Camera01Icon, text: "Take a screenshot as a backup. Phone networks are very slow in big crowds." },
  { icon: UserGroupIcon, text: "Agree a meeting point with your group, such as a sign, temple or sector gate." },
];

export function SnanDayTips() {
  return (
    <section aria-labelledby="tips-h">
      <Eyebrow rule>Before a snan day</Eyebrow>
      <h2 id="tips-h" className="mt-2 font-serif text-[clamp(1.6rem,2.8vw,2.25rem)] leading-tight font-bold text-ink">
        <SplitWords text="Four minutes now, no panic later" />
      </h2>
      <ol className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {TIPS.map((t, i) => (
          <li
            key={t.text}
            style={{ "--i": i } as CSSProperties}
            className="mm-card-rise relative overflow-hidden rounded-xl border border-line bg-paper-raised p-5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -end-1 -top-3 font-serif text-[4.5rem] leading-none font-bold text-saffron-icon/15 select-none"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="grid size-11 place-items-center rounded-lg bg-sand text-saffron-icon">
              <Icon icon={t.icon} size={22} />
            </span>
            <p className="mt-3 text-sm leading-relaxed text-ink">{t.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const COMING: { icon: IconSvgElement; label: string }[] = [
  { icon: GridIcon, label: "Sectors" },
  { icon: Route01Icon, label: "Pontoon bridges" },
  { icon: Toilet01Icon, label: "Toilets" },
  { icon: Hospital01Icon, label: "Medical camps" },
  { icon: PoliceStationIcon, label: "Police posts" },
  { icon: UserGroupIcon, label: "Lost & found centres" },
  { icon: Car01Icon, label: "Parking" },
];

/** Mela-only facilities that wait for the official layout (gap G-22). */
export function ComingLayers({ year }: { year: number }) {
  return (
    <section aria-labelledby="coming-h" className="mm-waves relative isolate overflow-hidden rounded-xl bg-forest-deep p-6 text-white md:p-8">
      <Eyebrow className="text-forest-ink">Not on the map yet</Eyebrow>
      <h2 id="coming-h" className="mt-2 font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight font-bold">
        The {year} Mela layers are on their way
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-forest-ink">
        These change every year. We will add them from the official {year} Mela layout as soon as the Mela
        administration publishes it. We don&apos;t copy them from other websites.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {COMING.map((c, i) => (
          <li
            key={c.label}
            style={{ "--i": i } as CSSProperties}
            className="mm-pop inline-flex min-h-10 items-center gap-2 rounded-lg border border-dashed border-white/35 bg-white/5 px-3 text-sm text-forest-ink"
          >
            <Icon icon={c.icon} size={18} />
            {c.label}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SosCard() {
  return (
    <section
      aria-labelledby="sos-h"
      className="flex flex-col justify-between gap-5 rounded-xl bg-maroon p-6 text-white md:p-8"
    >
      <div>
        <Eyebrow className="text-white/80">Lost someone?</Eyebrow>
        <h2 id="sos-h" className="mt-2 font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight font-bold">
          Help is a call away
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-white/85">
          Call the emergency number 112, and see the {sections.safety.label} for what to do next.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          href="tel:112"
          className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-paper-raised px-5 text-base font-semibold text-ink transition-colors hover:bg-white"
        >
          <Icon icon={Call02Icon} size={20} />
          Call 112
        </a>
        <Link
          href={sections.safety.href}
          className="group inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/70 px-5 font-medium text-white transition-colors hover:bg-white hover:text-ink"
        >
          {sections.safety.label}
          <Icon icon={ArrowRight02Icon} size={18} className="flip-rtl" />
        </Link>
      </div>
    </section>
  );
}
