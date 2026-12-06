"use client";

import Image, { getImageProps, type StaticImageData } from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { preload } from "react-dom";
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Location01Icon,
  PauseIcon,
  PlayIcon,
} from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { MarigoldPetals } from "./marigold-petals";
import { format } from "@/lib/i18n/format";

type Slide = { image: StaticImageData; mobileImage?: StaticImageData; alt: string; location: string };

const IMAGE_CLASS = "object-cover object-[35%_50%] md:object-center";
const PHONE = "(max-width: 767px)";
const WIDER = "(min-width: 768px)";

/**
 * A slide with a portrait crop for phones and a landscape one from 768 px (art direction).
 * The LCP slide preloads each source only for its own media query, so a phone never
 * downloads the desktop picture and vice versa.
 */
function ArtDirectedImage({
  image,
  mobileImage,
  alt,
  lcp,
}: {
  image: StaticImageData;
  mobileImage: StaticImageData;
  alt: string;
  lcp: boolean;
}) {
  const common = { alt, fill: true, sizes: "100vw" } as const;
  const { props: phone } = getImageProps({ ...common, src: mobileImage });
  const { props: wide } = getImageProps({
    ...common,
    src: image,
    loading: lcp ? "eager" : "lazy",
    fetchPriority: lcp ? "high" : undefined,
  });
  if (lcp) {
    preload(phone.src, { as: "image", imageSrcSet: phone.srcSet, imageSizes: "100vw", media: PHONE, fetchPriority: "high" });
    preload(wide.src, { as: "image", imageSrcSet: wide.srcSet, imageSizes: "100vw", media: WIDER, fetchPriority: "high" });
  }
  return (
    <picture>
      <source media={PHONE} srcSet={phone.srcSet} sizes="100vw" />
      <img {...wide} alt={alt} className={IMAGE_CLASS} />
    </picture>
  );
}

export type CarouselLabels = { carouselLabel: string; previous: string; next: string; pause: string; play: string; slideOf: string };

const INTERVAL_MS = 7000;

/**
 * Hero carousel (DESIGN.md §4.2).
 * - Slide 1 is server-rendered and preloaded: it is the LCP element.
 * - Slides 2..n are only rendered after the window `load` event, so they never
 *   compete with the LCP image.
 * - Autoplay every 7 s; pauses on hover/focus, has a pause button, and is off
 *   with prefers-reduced-motion. Cross-fade uses opacity only.
 */
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function subscribeLoad(onChange: () => void) {
  window.addEventListener("load", onChange);
  return () => window.removeEventListener("load", onChange);
}

export function HeroCarousel({
  slides,
  labels,
  children,
}: {
  slides: Slide[];
  labels: CarouselLabels;
  children: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  /** null = user hasn't chosen; then autoplay follows the reduced-motion setting. */
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const total = slides.length;

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true, // server: assume no autoplay
  );
  const restReady = useSyncExternalStore(
    subscribeLoad,
    () => document.readyState === "complete",
    () => false,
  );
  const playing = userPaused === null ? !reducedMotion : !userPaused;

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + total) % total), [total]);

  const autoplay = playing && !hovered && !focused && restReady && total > 1;
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => go(1), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, index, go]);

  const pad = (n: number) => String(n).padStart(2, "0");
  const current = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.carouselLabel}
      className="mm-hero relative isolate flex min-h-[max(34rem,78svh)] overflow-hidden bg-maroon text-white md:min-h-[clamp(27.5rem,42vw,35rem)]"
      data-playing={playing}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
    >
      {/* mm-depth-bg: the photo drifts slower than the page as the hero scrolls away (app/motion.css). */}
      <div className="mm-depth-bg absolute inset-0 -z-10" aria-live={autoplay ? "off" : "polite"}>
        {slides.map((slide, i) => {
          const active = i === index;
          if (i > 0 && !restReady) return null;
          return (
            <div
              key={slide.location}
              role="group"
              aria-roledescription="slide"
              aria-label={`${format(labels.slideOf, { n: i + 1, total })}: ${slide.location}`}
              aria-hidden={!active}
              className={`mm-hero-slide absolute inset-0 transition-opacity duration-700 ease-mela ${active ? "opacity-100" : "opacity-0"}`}
            >
              {slide.mobileImage ? (
                <ArtDirectedImage image={slide.image} mobileImage={slide.mobileImage} alt={slide.alt} lcp={i === 0} />
              ) : (
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  preload={i === 0}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={IMAGE_CLASS}
                />
              )}
            </div>
          );
        })}
        {/* Scrims keep white text above 4.5:1 on the brightest slide. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_12_6/0.88)_0%,rgb(20_12_6/0.45)_55%,rgb(20_12_6/0.2)_100%)] md:bg-[linear-gradient(90deg,rgb(20_12_6/0.78)_0%,rgb(20_12_6/0.45)_42%,rgb(20_12_6/0)_72%)]"
        />
        <MarigoldPetals />
      </div>

      <div className="container-mela flex flex-col justify-end pt-16 pb-6 md:justify-center md:py-12">
        <div className="mm-depth-copy max-w-xl">{children}</div>

        <div className="mt-8 flex items-center justify-between gap-4 md:absolute md:end-[max(3.5rem,calc((100vw-1400px)/2+3.5rem))] md:bottom-8 md:mt-0 md:flex-col md:items-end md:justify-end">
          <p className="flex min-w-0 items-center gap-1.5 text-sm text-white/90">
            <Icon icon={Location01Icon} size={18} className="shrink-0" />
            <span className="min-w-0 [overflow-wrap:anywhere]">{current.location}</span>
          </p>

          {total > 1 && (
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                aria-label={playing ? labels.pause : labels.play}
                onClick={() => setUserPaused(playing)}
                className="grid size-11 place-items-center rounded-full hover:bg-white/15"
              >
                <Icon icon={playing ? PauseIcon : PlayIcon} size={18} />
              </button>
              <button
                type="button"
                aria-label={labels.previous}
                onClick={() => go(-1)}
                className="grid size-11 place-items-center rounded-full hover:bg-white/15"
              >
                <Icon icon={ArrowLeft02Icon} size={22} className="flip-rtl" />
              </button>
              <div className="flex w-14 flex-col items-center gap-1.5">
                <span className="text-xs tabular-nums" dir="ltr">
                  <span className="sr-only">{format(labels.slideOf, { n: index + 1, total })}</span>
                  <span aria-hidden="true">
                    {pad(index + 1)} / {pad(total)}
                  </span>
                </span>
                <span aria-hidden="true" className="h-0.5 w-full overflow-hidden rounded-full bg-white/30">
                  <span
                    className="block h-full w-full origin-left bg-white rtl:origin-right transition-transform duration-500 ease-mela"
                    style={{ transform: `scaleX(${(index + 1) / total})` }}
                  />
                </span>
              </div>
              <button
                type="button"
                aria-label={labels.next}
                onClick={() => go(1)}
                className="grid size-11 place-items-center rounded-full hover:bg-white/15"
              >
                <Icon icon={ArrowRight02Icon} size={22} className="flip-rtl" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
