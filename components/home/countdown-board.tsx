"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { ArrowRight01Icon, InformationCircleIcon, PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";
import Link from "@/components/i18n/link";
import { Icon } from "@/components/ui/icon";
import { istDate, melaCountdown, pathProgress, type Remaining } from "@/lib/countdown";
import { format } from "@/lib/i18n/format";
import type { Messages } from "@/lib/i18n/messages/en";

export type CountdownSnan = { slug: string; date: string; name: string; dateLabel: string; href: string };

type BoardProps = {
  year: number;
  startDate: string;
  endDate: string;
  /** Long, localised opening date, e.g. "15 January 2027". */
  openingLabel: string;
  snans: CountdownSnan[];
  provisional: boolean;
  s: Messages["home"]["countdown"] & { days: string };
  /** Server-rendered eyebrow + heading. */
  intro: ReactNode;
  /** Server-rendered primary link. */
  action: ReactNode;
};

const nowSeconds = () => Math.floor(Date.now() / 1000);
const serverNow = () => null; // the prerendered HTML has no "now": cards show dashes at their final size

/** Second ticks aligned to the clock, only while the strip is on screen and not paused. */
function useClock(running: boolean): number | null {
  const subscribe = useCallback(
    (notify: () => void) => {
      if (!running) return () => {};
      let id = 0;
      const tick = () => {
        notify();
        id = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 15);
      };
      id = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 15);
      const onVisible = () => !document.hidden && notify();
      document.addEventListener("visibilitychange", onVisible);
      return () => {
        window.clearTimeout(id);
        document.removeEventListener("visibilitychange", onVisible);
      };
    },
    [running],
  );
  return useSyncExternalStore(subscribe, nowSeconds, serverNow);
}

/** A unit as split-flap cards: one card per digit; a changed digit flips down (CSS `mm-flip`). */
function FlipUnit({ value, label, minDigits = 2 }: { value: number | undefined; label: string; minDigits?: number }) {
  const text = value === undefined ? "–".repeat(minDigits) : String(value).padStart(minDigits, "0");
  const chars = [...text];
  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-1">
        {chars.map((ch, i) => (
          <span key={chars.length - i} className="mm-flap">
            <span key={ch} className="mm-flip">
              {ch}
            </span>
          </span>
        ))}
      </div>
      <span className="mt-1.5 text-[0.625rem] leading-none tracking-[0.14em] text-white/65 uppercase">{label}</span>
    </div>
  );
}

const Colon = () => (
  <span aria-hidden="true" className="mm-colon">
    :
  </span>
);

/**
 * Home-page countdown strip (DESIGN.md §4.3a): one slim row. Counts down to 00:00 IST on the
 * official opening day; while the Mela is on it shows "Day n of N" and counts to the next snan
 * day; afterwards it says the Mela has ended. A thin rail of six dots marks the snan days.
 */
export function CountdownBoard({ year, startDate, endDate, openingLabel, snans, provisional, s, intro, action }: BoardProps) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = inView && !paused;
  const now = useClock(running);
  const state = now === null ? null : melaCountdown(now * 1000, { startDate, endDate, snanDays: snans });
  const today = now === null ? null : istDate(now * 1000);

  let remaining: Remaining | null = null;
  let status = format(s.before, { date: openingLabel });
  if (state?.phase === "before") {
    remaining = state.remaining;
  } else if (state?.phase === "live") {
    const byslug = (slug: string) => snans.find((d) => d.slug === slug);
    const parts = [format(s.live, { day: state.day, total: state.totalDays })];
    if (state.today) parts.push(format(s.todaySnan, { name: byslug(state.today.slug)?.name ?? "" }));
    if (state.next) {
      const next = byslug(state.next.slug);
      parts.push(format(s.nextSnan, { name: next?.name ?? "", date: next?.dateLabel ?? "" }));
    }
    status = parts.join(" ");
    remaining = state.next?.remaining ?? { days: 0, hours: 0, minutes: 0, seconds: 0 };
  } else if (state?.phase === "ended") {
    status = format(s.ended, { year });
    remaining = { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const next = today ? snans.find((d) => d.date >= today) : snans[0];
  const fill = now === null ? 0 : pathProgress(now * 1000, snans.map((d) => d.date));

  return (
    <section
      ref={ref}
      aria-labelledby="countdown-title"
      data-playing={running ? "true" : "false"}
      className="mm-count relative isolate overflow-hidden border-y border-white/10 bg-[color-mix(in_oklab,var(--forest-deep)_38%,black)] text-white"
    >
      <div aria-hidden="true" className="mm-count-aura" />

      <div className="container-mela grid items-center gap-x-8 gap-y-4 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:py-6 xl:grid-cols-[minmax(0,1fr)_auto_25rem]">
        {/* 1 · Title and status */}
        <div className="min-w-0 text-center md:text-start">
          {intro}
          {/* Reserved height: the text changes after hydration without moving anything. */}
          <p className="mt-1 min-h-[2.6em] text-[0.875rem] leading-snug text-white/80 md:max-w-sm">{status}</p>
        </div>

        {/* 2 · Flip clock + snan rail */}
        <div className="mm-rise flex flex-col items-center justify-self-center" style={{ "--i": 1 } as CSSProperties}>
          <div className="flex items-start gap-2 sm:gap-3">
          <div aria-hidden="true" dir="ltr" className="flex items-start gap-1.5 sm:gap-2">
            <FlipUnit value={remaining?.days} label={s.days} />
            <Colon />
            <FlipUnit value={remaining?.hours} label={s.hours} />
            <Colon />
            <FlipUnit value={remaining?.minutes} label={s.minutes} />
            <Colon />
            <FlipUnit value={remaining?.seconds} label={s.seconds} />
          </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? s.resume : s.pause}
              title={paused ? s.resume : s.pause}
              className="mm-rail-dot -me-1 grid size-8 shrink-0 self-start mt-1.5 sm:mt-3 place-items-center rounded-full border border-white/20 text-white/80 transition-colors duration-150 hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-icon"
            >
              <Icon icon={paused ? PlayIcon : PauseIcon} size={16} />
            </button>
          </div>
          {remaining && (
            <p className="sr-only">
              {format(s.remaining, { days: remaining.days, hours: remaining.hours, minutes: remaining.minutes })}
            </p>
          )}

          <ol aria-label={s.pathLabel} className="mm-rail relative mt-3 flex w-full items-center justify-between pe-10 sm:pe-11">
            <span aria-hidden="true" className="mm-rail-track end-[calc(0.75rem+2.5rem)] sm:end-[calc(0.75rem+2.75rem)]">
              <span className="mm-rail-fill" style={{ "--fill": fill } as CSSProperties} />
            </span>
            {snans.map((d) => {
              const done = Boolean(today && d.date < today);
              const isNext = d.slug === next?.slug;
              return (
                <li key={d.slug} className="relative">
                  <Link
                    href={d.href}
                    title={`${d.name} · ${d.dateLabel}`}
                    aria-current={today === d.date ? "date" : undefined}
                    className="mm-rail-dot group grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-icon"
                  >
                    <span className={`mm-rail-node ${done ? "is-done" : ""} ${isNext ? "is-next" : ""}`} />
                    <span className="sr-only">
                      {d.name}, {d.dateLabel}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>

        {/* 3 · Next snan + actions */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:col-span-2 md:justify-between xl:col-span-1 xl:justify-end">
          {next && (
            <Link
              href={next.href}
              className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-start transition-colors duration-150 hover:border-white/40 hover:bg-white/10"
            >
              <span className="mm-live-dot" aria-hidden="true" />
              <span className="leading-tight">
                <span className="block font-serif text-[0.9375rem] font-bold">{next.name}</span>
                <span className="block text-xs text-white/65 tabular-nums">{next.dateLabel}</span>
              </span>
              <Icon icon={ArrowRight01Icon} size={16} className="flip-rtl text-white/60 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          )}
          {action}
          {provisional && (
            <p className="flex basis-full items-center justify-center gap-1.5 text-[0.6875rem] leading-snug text-white/60 md:order-first md:basis-auto md:justify-start xl:order-none xl:basis-full xl:justify-end">
              <Icon icon={InformationCircleIcon} size={13} className="shrink-0 text-saffron" />
              <span>{s.provisional}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
