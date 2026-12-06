import type { CSSProperties } from "react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import type { HomeContent } from "@/lib/content/home";
import { SplitWords } from "@/components/ui/split-words";

/** Full-bleed closing banner (DESIGN.md §4.8). Styled like an h1, marked up as h2. */
export function ClosingBanner({ banner: closingBanner }: { banner: HomeContent["closingBanner"] }) {
  return (
    <section
      aria-labelledby="closing-title"
      className="defer-render relative isolate overflow-hidden bg-maroon text-white"
    >
      {/* Taller than the banner so the photo can move slower than the page (app/motion.css). */}
      <div className="mm-banner-img absolute inset-x-0 -top-[12%] -bottom-[12%] -z-10">
        <Image
          src={closingBanner.image}
          alt=""
          fill
          sizes="100vw"
          quality={60}
          placeholder="blur"
          className="object-cover"
        />
      </div>
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[rgb(20_12_6/0.55)]" />
      <div className="container-mela flex min-h-60 flex-col items-center justify-center py-14 text-center md:min-h-80">
        <h2
          id="closing-title"
          className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-bold text-balance"
        >
          {/* Each word rises in turn as the banner scrolls in. */}
          <SplitWords text={closingBanner.title} />
        </h2>
        <p className="mm-rise mt-3 max-w-xl text-[1.0625rem] text-white/90" style={{ "--i": 3 } as CSSProperties}>{closingBanner.body}</p>
        <ButtonLink href={closingBanner.cta.href} variant="ghost-inverse" className="mm-rise mm-shine mt-6" style={{ "--i": 4 } as CSSProperties}>
          {closingBanner.cta.label}
        </ButtonLink>
      </div>
    </section>
  );
}
