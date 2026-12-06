import type { CSSProperties } from "react";
import Image from "next/image";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { HomeContent } from "@/lib/content/home";
import { SplitWords } from "@/components/ui/split-words";

/**
 * "A day at the Mela" (DESIGN.md §4.5a) — a pinned scroll story from dawn snan to evening aarti.
 *
 * Server component, no JavaScript. With scroll-driven animation support (and no reduced-motion
 * preference) the stage sticks to the screen while five full-bleed moments cross-fade and a sun
 * line crosses the bottom (app/motion.css, `mm-day-*`). Otherwise the same markup is a plain
 * grid of photo cards. Photos are decorative: each caption says what the moment is.
 */
/** Full-bleed when pinned; a 1/2/3-column card grid when motion is reduced (static layout). */
const DAY_SIZES =
  "(prefers-reduced-motion: reduce) and (min-width: 1280px) 30vw, (prefers-reduced-motion: reduce) and (min-width: 768px) 48vw, 100vw";

export function DayAtTheMela({ day }: { day: HomeContent["day"] }) {
  return (
    <section aria-labelledby="day-title" className="bg-[color-mix(in_oklab,var(--maroon)_55%,black)] text-white">
      <div className="container-mela pt-12 pb-8 md:pt-16 md:pb-10">
        <Eyebrow rule className="mm-rise text-white/85">
          {day.eyebrow}
        </Eyebrow>
        <h2
          id="day-title"
          className="mt-3 max-w-2xl font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.1] font-bold text-balance"
        >
          <SplitWords text={day.title} />
        </h2>
        <p className="mm-rise mt-3 max-w-xl text-[1.0625rem] leading-relaxed text-white/85">{day.intro}</p>
      </div>

      <div className="mm-day-pin">
        <div className="mm-day-stage">
          <ol className="mm-day-list">
            {day.moments.map((m, i) => (
              <li key={i} className="mm-day-moment" style={{ "--n": i } as CSSProperties}>
                <div className="mm-day-media bg-maroon">
                  <div className="mm-day-zoom">
                    <Image
                      src={m.image}
                      alt=""
                      fill
                      sizes={DAY_SIZES}
                      placeholder="blur"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="mm-day-cap">
                  <p className="eyebrow flex items-center gap-3 text-saffron">
                    <span aria-hidden="true" className="tabular-nums text-white/70" dir="ltr">
                      {String(i + 1).padStart(2, "0")} / {String(day.moments.length).padStart(2, "0")}
                    </span>
                    <span>{m.time}</span>
                  </p>
                  <h3 className="mt-2 font-serif text-[clamp(1.5rem,3.2vw,2.5rem)] leading-tight font-bold text-balance">
                    {m.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-white/90 md:text-[1.0625rem]">
                    {m.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <span aria-hidden="true" className="mm-day-track">
            <span className="mm-day-sun" />
          </span>
        </div>
      </div>
    </section>
  );
}
