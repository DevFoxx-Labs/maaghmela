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

/** The first event on or after `todayIso`, with the number of days left; null when all are past. */
export function nextEvent<T extends { date: string }>(events: T[], todayIso: string): (T & { daysLeft: number }) | null {
  const upcoming = events
    .map((e) => ({ ...e, daysLeft: daysBetween(todayIso, e.date) }))
    .filter((e) => e.daysLeft >= 0)
    .sort((a, b) => a.daysLeft - b.daysLeft);
  return upcoming[0] ?? null;
}
