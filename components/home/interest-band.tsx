import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "@/components/i18n/link";
import type { HomeContent } from "@/lib/content/home";

/** Full-bleed green band with six interest chips (DESIGN.md §4.5). */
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
    <section aria-labelledby="interests-title" className="mm-waves relative overflow-hidden bg-forest-deep text-white dark:bg-forest-deep">
      <div className="container-mela relative flex flex-col gap-5 py-6 xl:flex-row xl:items-center xl:gap-8 xl:py-5">
        <h2
          id="interests-title"
          className="shrink-0 font-serif text-[1.75rem] leading-[1.1] font-bold xl:w-44 xl:border-e xl:border-white/30 xl:pe-6"
        >
          <span className="whitespace-nowrap xl:block">{titleStart}</span> {titleEnd}
        </h2>
        <ul className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 pb-1 [scrollbar-width:thin] *:shrink-0 *:snap-start xl:mx-0 xl:grid xl:flex-1 xl:grid-cols-6 xl:overflow-visible xl:px-0 xl:pb-0">
          {interests.map((item, i) => (
            <li key={item.slug} className="mm-slide w-56 xl:w-auto" style={{ "--i": i } as CSSProperties}>
              <Link
                href={`/interests/${item.slug}`}
                className="group flex h-14 items-center gap-3 overflow-hidden rounded-lg border border-white/40 bg-white/5 pe-3 transition-colors duration-150 hover:border-white hover:bg-white/12"
              >
                <span className="relative h-full w-[5.25rem] shrink-0 overflow-hidden xl:w-16">
                  <Image src={item.image} alt="" fill sizes="84px" className="object-cover transition-[scale] duration-500 ease-mela group-hover:scale-110" />
                </span>
                <span className="min-w-0 text-[0.9375rem] leading-tight break-words xl:text-sm">
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
