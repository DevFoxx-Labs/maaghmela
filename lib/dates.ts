/** Date helpers for Mela editions. Inputs are ISO calendar dates (yyyy-mm-dd), handled in UTC. */

const DAY_MS = 86_400_000;

function parseIsoDate(iso: string): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) throw new Error(`Invalid ISO date: ${iso}`);
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) throw new Error(`Invalid ISO date: ${iso}`);
  return d;
}

/** Number of calendar days from start to end, counting both ends (13 Jan → 12 Feb = 31). */
export function inclusiveDays(startIso: string, endIso: string): number {
  const diff = parseIsoDate(endIso).getTime() - parseIsoDate(startIso).getTime();
  if (diff < 0) throw new Error("End date is before start date");
  return Math.round(diff / DAY_MS) + 1;
}

/** "13 Jan – 12 Feb, 2027" (or "… 2026 – … 2027" across years). */
export function formatDateRange(startIso: string, endIso: string, locale = "en-IN"): string {
  const start = parseIsoDate(startIso);
  const end = parseIsoDate(endIso);
  const dm = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" });
  const sameYear = start.getUTCFullYear() === end.getUTCFullYear();
  const startText = sameYear ? dm.format(start) : `${dm.format(start)} ${start.getUTCFullYear()}`;
  return `${startText} – ${dm.format(end)}, ${end.getUTCFullYear()}`;
}
