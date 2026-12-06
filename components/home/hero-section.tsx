import { Search01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import type { HomeContent } from "@/lib/content/home";
import { HeroCarousel } from "./hero-carousel";

export function HeroSection({ hero }: { hero: HomeContent["hero"] }) {
  const { carouselLabel, previous, next, pause, play, slideOf } = hero;
  return (
    <HeroCarousel slides={hero.slides} labels={{ carouselLabel, previous, next, pause, play, slideOf }}>
      <p className="mm-load eyebrow mb-3 tracking-[0.3em] text-white/90">{hero.eyebrow}</p>
      <h1 className="mm-load [--i:1] font-serif text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.05] font-bold text-balance">
        {hero.title}
      </h1>
      <p className="mm-load [--i:2] mt-4 max-w-md text-[1.0625rem] leading-relaxed text-white/90">{hero.subtitle}</p>

      {/* Plain GET form: works without JavaScript. */}
      <form action="/search" method="get" role="search" className="mm-load [--i:3] mt-6 max-w-[26rem]">
        <label htmlFor="hero-search" className="sr-only">
          {hero.searchLabel}
        </label>
        <div className="flex h-12 items-center rounded-lg bg-paper-raised ps-1 pe-5 text-ink shadow-[0_8px_24px_-12px_rgb(0_0_0/0.5)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white">
          <button
            type="submit"
            aria-label={hero.searchLabel}
            className="grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-sand"
          >
            <Icon icon={Search01Icon} size={20} />
          </button>
          <input
            id="hero-search"
            name="q"
            type="search"
            maxLength={120}
            autoComplete="off"
            enterKeyHint="search"
            placeholder={hero.searchPlaceholder}
            className="h-full w-full min-w-0 bg-transparent text-[0.9375rem] text-ink placeholder:text-ink-subtle focus:outline-none"
          />
        </div>
      </form>
    </HeroCarousel>
  );
}
