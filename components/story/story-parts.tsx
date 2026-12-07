import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight01Icon, CheckmarkCircle02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import type { StoryTone } from "@/lib/content/story";
import type { Photo } from "@/lib/content/photos";
import type { RelatedLink } from "@/lib/content/types";

/**
 * Building blocks shared by the story pages (profile pages and the People hub).
 * Server Components; no JavaScript of their own. Motion comes from app/motion.css (`mm-*`),
 * so with reduced motion or an older browser everything is simply visible.
 */

/** Theme-token colour sets per tone. All pairs are the ones the site already uses for contrast. */
export const TONES: Record<
  StoryTone,
  { surface: string; muted: string; chip: string; watermark: string; iconWrap: string }
> = {
  maroon: {
    surface: "bg-maroon text-white",
    muted: "text-white/85",
    chip: "bg-white/12 text-white ring-1 ring-white/25",
    watermark: "text-white/[0.07]",
    iconWrap: "bg-white/15 text-white",
  },
  forest: {
    surface: "bg-forest-deep text-forest-ink",
    muted: "text-forest-ink/90",
    chip: "bg-white/10 text-forest-ink ring-1 ring-white/20",
    watermark: "text-white/[0.07]",
    iconWrap: "bg-white/12 text-forest-ink",
  },
  sand: {
    surface: "bg-sand text-ink",
    muted: "text-ink-muted",
    chip: "bg-paper-raised/85 text-ink ring-1 ring-line",
    watermark: "text-saffron-icon/[0.12]",
    iconWrap: "bg-paper-raised text-saffron-icon",
  },
};

type HeroProps = {
  eyebrow: string;
  title: string;
  altName?: { text: string; lang: string };
  badges: string[];
  tone: StoryTone;
  photo?: Photo;
  photoCaption?: string;
  /** Small status pill (e.g. fact-check state) linking to the sources. */
  status?: { label: string; verified: boolean; href: string };
};

/**
 * Full-width hero. With a photo: the photo under a dark scrim, text on top (the photo is the
 * LCP element, so it loads eagerly). Without: a tone-coloured panel with the name in the other
 * script as a large watermark and the gradient motif (no image request at all).
 */
export function StoryHero({ eyebrow, title, altName, badges, tone, photo, photoCaption, status }: HeroProps) {
  const t = TONES[tone];
  const onPhoto = Boolean(photo);
  const chip = onPhoto ? TONES.maroon.chip : t.chip;
  return (
    <figure className="m-0">
      <div
        className={`relative isolate flex overflow-hidden rounded-xl ${
          onPhoto ? "min-h-[26rem] bg-maroon text-white md:min-h-[30rem]" : `story-motif min-h-[17rem] md:min-h-[21rem] ${t.surface}`
        }`}
      >
        {photo && (
          <>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1400px) 1360px, calc(100vw - 2.5rem)"
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
              className="-z-20 object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(20_12_6/0.88),rgb(20_12_6/0.35)_55%,transparent)]" />
          </>
        )}
        {!photo && altName && (
          <span
            aria-hidden="true"
            lang={altName.lang}
            className={`pointer-events-none absolute -end-4 -bottom-6 -z-10 font-serif text-[clamp(6rem,22vw,15rem)] leading-none font-bold whitespace-nowrap select-none ${t.watermark}`}
          >
            {altName.text}
          </span>
        )}
        <div className="flex w-full flex-col justify-end gap-4 p-6 md:p-10">
          <p className={`eyebrow ${onPhoto ? "text-white/85" : t.muted}`}>{eyebrow}</p>
          <div>
            <h1 className="font-serif text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.02] font-bold break-words">{title}</h1>
            {altName && (
              <p lang={altName.lang} className={`mt-2 font-serif text-[clamp(1.25rem,2.4vw,1.75rem)] ${onPhoto ? "text-white/85" : t.muted}`}>
                {altName.text}
              </p>
            )}
          </div>
          {(badges.length > 0 || status) && (
            <ul className="flex flex-wrap gap-2">
              {badges.map((b) => (
                <li key={b} className={`rounded-lg px-3 py-1 text-sm ${chip}`}>
                  {b}
                </li>
              ))}
              {status && (
                <li>
                  <a href={status.href} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-sm underline-offset-2 hover:underline ${chip}`}>
                    <Icon icon={status.verified ? CheckmarkCircle02Icon : InformationCircleIcon} size={16} />
                    {status.label}
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>
      {photo && photoCaption && <figcaption className="mt-2 text-xs text-ink-subtle">{photoCaption}</figcaption>}
    </figure>
  );
}

/** Sticky row of anchor chips under the site header. Pure links: works without JavaScript. */
export function ChipNav({ label, items }: { label: string; items: { id: string; label: string }[] }) {
  return (
    <nav aria-label={label} className="sticky top-16 z-30 border-b border-line/70 bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="container-mela">
        <ol className="scroll-row flex gap-2 py-2.5">
          {items.map((it) => (
            <li key={it.id} className="shrink-0">
              <a
                href={`#${it.id}`}
                className="inline-flex min-h-10 items-center rounded-lg border border-line bg-paper-raised px-4 text-sm text-ink-muted hover:border-saffron-icon hover:text-ink"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

/** A section title with a large chapter number beside it. */
export function ChapterTitle({ id, n, children }: { id: string; n?: number; children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-end gap-4">
      {n !== undefined && (
        <span aria-hidden="true" className="font-serif text-[clamp(2.75rem,5vw,3.75rem)] leading-[0.85] font-bold text-saffron-icon/45">
          {String(n).padStart(2, "0")}
        </span>
      )}
      <h2 id={id} className="font-serif text-[clamp(1.6rem,2.8vw,2.25rem)] leading-tight font-bold text-ink">
        {children}
      </h2>
    </div>
  );
}

/**
 * Link cards in a swipe row on phones (one and a bit cards visible, snapping) and a grid
 * from 640 px.
 */
export function SwipeCards({ items, hint }: { items: (RelatedLink & { meta?: string })[]; hint?: string }) {
  return (
    <>
      <ul className="scroll-row -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 xl:grid-cols-3">
        {items.map((r, i) => (
          <li key={r.href} className="w-[82%] shrink-0 snap-start sm:w-auto">
            <Link
              href={r.href}
              style={{ "--i": i } as React.CSSProperties}
              className="mm-card-rise group flex h-full flex-col rounded-xl border border-line bg-paper-raised p-5 transition-[translate,border-color] duration-150 hover:-translate-y-1 hover:border-saffron-icon"
            >
              {r.meta && <span className="eyebrow text-saffron-text">{r.meta}</span>}
              <span className="mt-1 flex items-start justify-between gap-2 font-serif text-xl font-bold text-ink">
                {r.label}
                <Icon
                  icon={ArrowRight01Icon}
                  size={20}
                  className="flip-rtl mt-1 shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </span>
              {r.description && <span className="mt-2 text-sm leading-relaxed text-ink-muted">{r.description}</span>}
            </Link>
          </li>
        ))}
      </ul>
      {hint && items.length > 1 && (
        <p aria-hidden="true" className="mt-2 text-xs text-ink-subtle sm:hidden">
          {hint} →
        </p>
      )}
    </>
  );
}
