import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import type { HomeContent } from "@/lib/content/home";

/**
 * "Explore by Interest" (DESIGN.md §4.5, redesigned 2026-12-07): a full-bleed brand band with
 * six photo tiles. Each tile is a link whose label names it, so photos are decorative (alt="").
 * Below 640 px the tiles scroll sideways with snap; 2 columns from 640 px, 3 from 1024 px, and
 * from 1280 px the heading sits in its own column beside a 3 × 2 grid.
 * Text is the translated `home.interests` strings only (no new copy to translate).
 */
export function InterestBand({
  interests,
  titleStart,
  titleEnd,
}: {
  interests: HomeContent["interests"];
  titleStart: string;
  titleEnd: string;
}) {
  return (
    <section aria-labelledby="interests-title" className="mm-waves relative overflow-hidden bg-forest-deep text-white">
      <div className="container-mela relative grid gap-6 py-10 md:py-14 xl:grid-cols-12 xl:items-center xl:gap-8">
        <div className="mm-rise xl:col-span-3">
          <h2 id="interests-title" className="font-serif text-[clamp(1.875rem,3vw,2.5rem)] leading-[1.1] font-bold text-balance">
            <span className="block text-white/80">{titleStart}</span> {titleEnd}
          </h2>
          <span aria-hidden="true" className="mm-rule mt-5 block h-px w-16 bg-white/50" />
        </div>

        <ul className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 pb-2 [scrollbar-width:thin] *:shrink-0 *:snap-start sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:col-span-9">
          {interests.map((item, i) => (
            <li key={item.slug} style={{ "--i": i } as CSSProperties} className="mm-card-rise w-[78%] sm:w-auto">
              <Link
                href={item.href}
                className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-xl bg-forest ring-1 ring-white/15 transition-[translate] duration-300 ease-mela hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:hover:translate-y-0 sm:aspect-[16/10] lg:aspect-[4/3]"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1400px) 330px, (min-width: 1280px) 23vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 78vw"
                  placeholder="blur"
                  className="object-cover transition-[scale] duration-500 ease-mela group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                {/* Bottom scrim so the white label passes contrast on the brightest photo. */}
                <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_12_6/0.85),rgb(20_12_6/0.35)_45%,transparent_70%)]" />
                <span aria-hidden="true" className="absolute start-3 top-3 rounded-md bg-[rgb(20_12_6/0.55)] px-1.5 py-0.5 font-serif text-xs font-bold text-white tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative flex w-full items-end justify-between gap-3 p-4">
                  <span className="font-serif text-[1.25rem] leading-tight font-bold break-words">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full border border-white/90 transition-colors duration-150 group-hover:bg-white group-hover:text-forest"
                  >
                    <Icon icon={ArrowRight01Icon} size={16} className="flip-rtl" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
