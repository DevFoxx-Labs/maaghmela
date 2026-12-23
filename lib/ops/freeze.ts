/**
 * Deploy freeze windows for the Mela (implementation plan WP-13, docs/runbooks/mela-live-ops.md).
 *
 * During a window only CONTENT and fact fixes may be deployed (official updates, helpline numbers,
 * snan-day arrangements, docs). Code changes wait, unless the commit message carries
 * `FREEZE-EXCEPTION: <reason>` — for a security or outage fix, approved by a second person.
 *
 * Windows (India time):
 * - the launch freeze: 11–14 Jan (plan §6), so the site is stable when the Mela opens;
 * - every main snan day: from 00:00 the day before to 23:59 on the day (24 h+ before the crowd).
 * Snan dates come from lib/content/edition.ts (provisional until the official notice; a freeze on
 * a provisional date is harmless, it only blocks code deploys).
 *
 * Pure code: tested by `pnpm check:ops`; enforced in CI by scripts/freeze-guard.ts.
 */
import { melaEdition, SNAN_SLUGS } from "../content/edition.ts";

export type FreezeWindow = { id: string; label: string; from: string; to: string };

/** Pre-launch freeze, from the plan (not an official date). */
export const LAUNCH_FREEZE = { from: "2027-01-11", to: "2027-01-14" } as const;

/** The day before an ISO date. */
function dayBefore(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

/** All freeze windows as ISO dates (inclusive, India time), in date order. */
export function freezeWindows(): FreezeWindow[] {
  const windows: FreezeWindow[] = [{ id: "launch", label: "Launch freeze", ...LAUNCH_FREEZE }];
  for (const slug of SNAN_SLUGS) {
    const date = melaEdition.bathingDates[slug];
    if (date) windows.push({ id: slug, label: `Snan day: ${slug}`, from: dayBefore(date), to: date });
  }
  return windows.sort((a, b) => a.from.localeCompare(b.from));
}

/** Today's date in India (yyyy-mm-dd) for a moment in time. */
export function indiaDate(ms: number): string {
  return new Date(ms + 5.5 * 3_600_000).toISOString().slice(0, 10);
}

/** The windows in force at `ms` (usually none or one; adjacent windows can overlap). */
export function activeFreezes(ms: number, windows = freezeWindows()): FreezeWindow[] {
  const today = indiaDate(ms);
  return windows.filter((w) => w.from <= today && today <= w.to);
}

/**
 * Files that count as content or fact fixes and may be deployed during a freeze. Everything else
 * (components, app routes, styles, config, packages, the service worker) is a code change.
 */
const CONTENT_PATHS: readonly RegExp[] = [
  /^lib\/content\//, // guides, updates, helplines, snan plans, edition facts
  /^lib\/facilities\/data\.ts$/, // official facility list (WP-08)
  /^lib\/legal\/notices\//, // notice text
  /^lib\/i18n\/messages\//, // translated UI text
  /^docs\//,
  /^changes\//,
  /^README\.md$/,
];

export function isContentPath(path: string): boolean {
  const p = path.replace(/\\/g, "/");
  return CONTENT_PATHS.some((re) => re.test(p));
}

export const EXCEPTION_MARK = /FREEZE-EXCEPTION:\s*\S.{4,}/;

export type FreezeVerdict = { ok: boolean; frozen: FreezeWindow[]; codeFiles: string[]; reason: string };

/** Whether a change (its files and commit messages) may be deployed at `ms`. */
export function freezeVerdict(ms: number, changedFiles: string[], messages: string[], windows = freezeWindows()): FreezeVerdict {
  const frozen = activeFreezes(ms, windows);
  const codeFiles = changedFiles.filter((f) => f.trim() && !isContentPath(f));
  if (frozen.length === 0) return { ok: true, frozen, codeFiles, reason: "no freeze in force" };
  if (codeFiles.length === 0) return { ok: true, frozen, codeFiles, reason: "content-only change: allowed during the freeze" };
  if (messages.some((m) => EXCEPTION_MARK.test(m))) return { ok: true, frozen, codeFiles, reason: "FREEZE-EXCEPTION given in the commit message" };
  return {
    ok: false,
    frozen,
    codeFiles,
    reason: `deploy freeze (${frozen.map((w) => w.label).join(", ")}): only content and fact fixes may go live. Wait until the window ends, or add "FREEZE-EXCEPTION: <reason>" to the commit message after a second person agrees (security or outage fixes only).`,
  };
}
