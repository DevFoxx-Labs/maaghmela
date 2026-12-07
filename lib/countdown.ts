/** Pure countdown helpers. The caller passes "now", so these never read the clock. */

const DAY_MS = 86_400_000;
const IST_OFFSET_MS = 5.5 * 3_600_000;

/** Today's calendar date in India (IST), as ISO yyyy-mm-dd. */
export function istDate(nowMs: number): string {
  return new Date(nowMs + IST_OFFSET_MS).toISOString().slice(0, 10);
}

/** Whole days from one ISO date to another (negative if `to` is earlier). */
export function daysBetween(fromIso: string, toIso: string): number {
  return Math.round((Date.parse(`${toIso}T00:00:00Z`) - Date.parse(`${fromIso}T00:00:00Z`)) / DAY_MS);
}

/** Midnight at the start of an ISO date in India (IST), as epoch milliseconds. */
export function istMidnightMs(iso: string): number {
  return Date.parse(`${iso}T00:00:00Z`) - IST_OFFSET_MS;
}

export type Remaining = { days: number; hours: number; minutes: number; seconds: number };

/** Split a duration into whole days, hours, minutes and seconds (never negative). */
export function splitDuration(ms: number): Remaining {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86_400),
    hours: Math.floor((s % 86_400) / 3_600),
    minutes: Math.floor((s % 3_600) / 60),
    seconds: s % 60,
  };
}

type DatedDay = { slug: string; date: string };

/**
 * Where the Mela stands at `nowMs` (home-page countdown):
 * - `before`: counting down to the opening day (00:00 IST on `startDate`);
 * - `live`: day n of the Mela, counting down to the next snan day (if any is left);
 * - `ended`: after the last day; `unknown`: the dates are not published yet.
 */
export type MelaCountdown =
  | { phase: "unknown" }
  | { phase: "before"; remaining: Remaining }
  | {
      phase: "live";
      day: number;
      totalDays: number;
      today: DatedDay | null;
      next: (DatedDay & { remaining: Remaining }) | null;
    }
  | { phase: "ended" };

export function melaCountdown(
  nowMs: number,
  edition: { startDate: string | null; endDate: string | null; snanDays: DatedDay[] },
): MelaCountdown {
  const { startDate, endDate, snanDays } = edition;
  if (!startDate || !endDate) return { phase: "unknown" };
  const opens = istMidnightMs(startDate);
  if (nowMs < opens) return { phase: "before", remaining: splitDuration(opens - nowMs) };
  if (nowMs >= istMidnightMs(endDate) + DAY_MS) return { phase: "ended" };

  const today = istDate(nowMs);
  const sorted = [...snanDays].sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = sorted.find((d) => d.date > today);
  return {
    phase: "live",
    day: daysBetween(startDate, today) + 1,
    totalDays: daysBetween(startDate, endDate) + 1,
    today: sorted.find((d) => d.date === today) ?? null,
    next: upcoming ? { ...upcoming, remaining: splitDuration(istMidnightMs(upcoming.date) - nowMs) } : null,
  };
}

/**
 * How far along a row of evenly spaced dates "now" is, from 0 (before the first) to 1 (on or
 * after the last). Between two dates it moves smoothly, so a line can fill up to "today".
 */
export function pathProgress(nowMs: number, datesIso: string[]): number {
  if (datesIso.length < 2) return 0;
  const t = datesIso.map(istMidnightMs);
  if (nowMs <= t[0]) return 0;
  if (nowMs >= t[t.length - 1]) return 1;
  const i = t.findIndex((v, k) => nowMs >= v && nowMs < t[k + 1]);
  return (i + (nowMs - t[i]) / (t[i + 1] - t[i])) / (t.length - 1);
}

/** The first event on or after `todayIso`, with the number of days left; null when all are past. */
export function nextEvent<T extends { date: string }>(events: T[], todayIso: string): (T & { daysLeft: number }) | null {
  const upcoming = events
    .map((e) => ({ ...e, daysLeft: daysBetween(todayIso, e.date) }))
    .filter((e) => e.daysLeft >= 0)
    .sort((a, b) => a.daysLeft - b.daysLeft);
  return upcoming[0] ?? null;
}
