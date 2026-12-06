import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import type { HomeContent } from "@/lib/content/home";
import { SplitWords } from "@/components/ui/split-words";

type World = HomeContent["worlds"][number];

/** "The many worlds of Magh Mela" — intro + four world cards (DESIGN.md §4.4). */
export function WorldsSection({
  intro: worldsIntro,
  worlds,
  listLabel,
}: {
  intro: HomeContent["worldsIntro"];
  worlds: World[];
  listLabel: string;
}) {
  return (
    <section aria-labelledby="worlds-title" className="container-mela py-10 md:py-14">
      <div className="grid gap-8 xl:grid-cols-12 xl:items-center xl:gap-6">
        <div className="mm-rise xl:col-span-3 xl:pe-4">
          <Eyebrow rule>{worldsIntro.eyebrow}</Eyebrow>
          <h2
            id="worlds-title"
            className="mt-3 font-serif text-[clamp(1.875rem,3vw,2.5rem)] leading-[1.1] font-bold text-balance text-ink"
          >
            <SplitWords text={worldsIntro.title} />
          </h2>
          <p className="mt-4 max-w-prose text-[0.9375rem] leading-relaxed text-ink-muted">
            {worldsIntro.body}
          </p>
          <ButtonLink href={worldsIntro.cta.href} className="mt-6">
            {worldsIntro.cta.label}
          </ButtonLink>
        </div>

        <ul
          aria-label={listLabel}
          className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 pb-2 [scrollbar-width:thin] *:shrink-0 *:snap-start md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 xl:col-span-9 xl:grid-cols-4"
        >
          {worlds.map((world, i) => (
            <li
              key={world.slug}
              style={{ "--i": i } as CSSProperties}
              className="mm-card-rise mm-focus-card w-[78%] sm:w-[45%] md:w-auto"
            >
              <WorldCard world={world} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WorldCard({ world }: { world: World }) {
  return (
    <Link
      href={`/discover/${world.slug}`}
      className="group relative flex aspect-[4/3] w-full flex-col justify-end overflow-hidden rounded-xl bg-forest-deep p-5 text-white shadow-[0_8px_24px_-12px_rgb(43_26_18/0.35)] transition-[translate] duration-300 ease-mela hover:-translate-y-1"
    >
      {/* The photo drifts inside its frame while the card crosses the screen (app/motion.css). */}
      <span className="mm-img-parallax absolute inset-0">
        <Image
          src={world.image}
          alt={world.alt}
          fill
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 45vw, 78vw"
          placeholder="blur"
          className="-z-0 object-cover transition-transform duration-500 ease-mela group-hover:scale-[1.04]"
        />
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--band-shade)_92%,transparent)_0%,color-mix(in_oklab,var(--band-shade)_55%,transparent)_45%,transparent_75%)]"
      />
      <span className="relative pe-10">
        <span className="block font-serif text-[1.5rem] leading-tight font-bold">{world.title}</span>
        <span className="mt-1.5 block text-[0.875rem] leading-snug text-white/90">{world.description}</span>
      </span>
      <span
        aria-hidden="true"
        className="absolute end-4 bottom-5 grid size-8 place-items-center rounded-full border border-white/90 transition-colors duration-150 group-hover:bg-white group-hover:text-forest"
      >
        <Icon icon={ArrowRight01Icon} size={16} className="flip-rtl" />
      </span>
    </Link>
  );
}
