/**
 * OFFICIAL UPDATES — the editor's file (implementation plan WP-07; how-to: docs/features/official-updates.md).
 *
 * Only re-publish what an official body announced: the Mela administration, Prayagraj police,
 * the district, the railways, IMD. Never a rumour, a private website or our own guess about crowds.
 *
 * How to add one:
 *   1. Copy the example below into `officialUpdates`, newest at the top.
 *   2. Write it in English AND Hindi (both are required: people who can't hear the
 *      loudspeaker announcement read it here).
 *   3. `source` = the official notice / post (https, a .gov.in or .nic.in site, or an account
 *      in OFFICIAL_ACCOUNT_PREFIXES in lib/updates/model.ts).
 *   4. `validUntil` = when it stops being true. Times are India time with "+05:30".
 *   5. Run `pnpm check:updates`, open a pull request. `urgent` needs a SECOND person to
 *      approve the PR (it shows as a banner on the Help, Map and snan pages).
 * It goes live on deploy. It moves to "Ended" by itself at `validUntil` (within about a minute),
 * no deploy needed.
 *
 * Example (don't uncomment: it is not real):
 *
 *   {
 *     id: "2027-01-28-pontoon-bridge-5-closed",
 *     kind: "closure",
 *     severity: "important",
 *     publishedAt: "2027-01-28T06:30:00+05:30",
 *     validUntil: "2027-01-29T06:00:00+05:30",
 *     areas: [{ en: "Sector 4", hi: "सेक्टर 4" }],
 *     en: { title: "…", body: "…" },
 *     hi: { title: "…", body: "…" },
 *     source: { label: "Magh Mela police, notice of 28 Jan 2027", href: "https://….gov.in/…" },
 *   },
 */
import type { OfficialUpdate } from "../updates/model.ts";

export const UPDATES_PATH = "/updates";
export const UPDATES_LOCALES = ["en", "hi"] as const;
/** When the page's own text last changed (not the updates: those carry their own times). */
export const UPDATES_UPDATED = "2026-12-18";

export const officialUpdates: OfficialUpdate[] = [];
