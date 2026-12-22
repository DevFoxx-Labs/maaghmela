/**
 * Official updates (implementation plan WP-07 + N-6; problems N01, N04, N10, N11, B05, B13,
 * M02, M07, M09, I15, I18, K13). We RE-PUBLISH announcements made by the Mela administration,
 * the police, the railways or the district. We never write our own crowd estimates, "safe time"
 * claims or rumours (solution-plan §6). Every update has an official source, a start and an end.
 *
 * Pure code (no Next.js imports) so `pnpm check:updates` can test it with node --test.
 * Data: lib/content/updates.ts. Cached view: lib/updates/cached.ts.
 */
import type { Source } from "../content/types.ts";
import { parseInline } from "../legal/inline.ts";

export type UpdateSeverity = "info" | "important" | "urgent";
export type UpdateKind = "closure" | "diversion" | "alert" | "helpline" | "transport" | "weather" | "general";

/** Title and body in one language. Body uses the safe inline syntax: **bold** and [label](href). */
export type UpdateText = { title: string; body: string };

export type OfficialUpdate = {
  /** Stable kebab-case id, unique. Used in the page anchor (#id) and the feed. Never reused. */
  id: string;
  kind: UpdateKind;
  severity: UpdateSeverity;
  /** When the authority issued it: ISO date-time with offset, e.g. "2027-01-28T06:30:00+05:30". Not shown before this time. */
  publishedAt: string;
  /** When it takes effect, if later than publishedAt (e.g. a diversion from midnight). Shown as "Coming up" until then. */
  validFrom?: string;
  /** When it stops being true. Required: every update ends. After this it moves to "Ended". */
  validUntil: string;
  /** Where it applies, in plain words ("Sector 4", "Prayagraj city", "Prayagraj Junction"). Empty = whole Mela. */
  areas: { en: string; hi: string }[];
  /** N-6: every update in English AND Hindi, so people who can't hear an announcement can read it. */
  en: UpdateText;
  hi: UpdateText;
  /** The official notice, post or page it comes from. https, official host only (see isOfficialSource). */
  source: Source;
};

export const SEVERITIES: readonly UpdateSeverity[] = ["urgent", "important", "info"];
export const KINDS: readonly UpdateKind[] = ["closure", "diversion", "alert", "helpline", "transport", "weather", "general"];

export const LIMITS = {
  title: 120,
  body: 1200,
  area: 60,
  /** An urgent banner can't be left up for days by mistake. */
  urgentHours: 72,
  /** Nothing stays "in force" longer than a Mela season. */
  maxDays: 120,
  /** How many ended updates the page and feed still show. */
  ended: 20,
} as const;

/**
 * Official accounts that are not on a .gov.in / .nic.in host (e.g. the Mela police's verified
 * X account). Full https URL prefixes, added by the owner after checking them (owner-todo).
 * Empty until then, so only government websites count as a source.
 */
export const OFFICIAL_ACCOUNT_PREFIXES: readonly string[] = [];

const DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/;
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const DEVANAGARI = /[ऀ-ॿ]/;
// Control characters and bidirectional overrides could make a number or a date read differently.
const UNSAFE_CHARS = /[\u0000-\u0008\u000B-\u001F\u007F\u202A-\u202E\u2066-\u2069\u200E\u200F\u061C]/;

/** Milliseconds since 1970, or NaN when the text isn't a date-time with an explicit offset. */
export function parseTime(value: string): number {
  return DATE_TIME.test(value) ? Date.parse(value) : Number.NaN;
}

/** Government websites (.gov.in, .nic.in) or an allow-listed official account. */
export function isOfficialSource(href: string): boolean {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return false;
  }
  if (url.protocol !== "https:" || url.username || url.password) return false;
  const host = url.hostname.toLowerCase();
  if (/(^|\.)gov\.in$/.test(host) || /(^|\.)nic\.in$/.test(host)) return true;
  return OFFICIAL_ACCOUNT_PREFIXES.some((p) => href === p || href.startsWith(p.endsWith("/") ? p : `${p}/`));
}

export const startOf = (u: OfficialUpdate): number => parseTime(u.validFrom ?? u.publishedAt);
export const endOf = (u: OfficialUpdate): number => parseTime(u.validUntil);

function textProblems(t: UpdateText, lang: "en" | "hi"): string[] {
  const p: string[] = [];
  if (!t.title.trim()) p.push(`${lang}.title is empty`);
  if (!t.body.trim()) p.push(`${lang}.body is empty`);
  if (t.title.length > LIMITS.title) p.push(`${lang}.title is longer than ${LIMITS.title}`);
  if (t.body.length > LIMITS.body) p.push(`${lang}.body is longer than ${LIMITS.body}`);
  if (UNSAFE_CHARS.test(t.title) || UNSAFE_CHARS.test(t.body)) p.push(`${lang} text has control or direction characters`);
  if (lang === "hi" && !DEVANAGARI.test(t.title + t.body)) p.push("hi text has no Hindi (Devanagari) in it");
  // Links in an update go to our own pages or to an official source, never to other sites.
  for (const tok of parseInline(t.body)) {
    if (tok.type === "link" && !tok.href.startsWith("/") && !isOfficialSource(tok.href)) {
      p.push(`${lang}.body links to "${tok.href}", which is not an internal page or an official source`);
    }
  }
  return p;
}

/** Rule violations for one update; empty when it's fine. Used by `pnpm check:updates`. */
export function updateProblems(u: OfficialUpdate): string[] {
  const p: string[] = [];
  if (!ID.test(u.id)) p.push(`id "${u.id}" must be kebab-case`);
  if (!SEVERITIES.includes(u.severity)) p.push(`severity "${u.severity}" is unknown`);
  if (!KINDS.includes(u.kind)) p.push(`kind "${u.kind}" is unknown`);
  const published = parseTime(u.publishedAt);
  const start = startOf(u);
  const end = endOf(u);
  if (Number.isNaN(published)) p.push(`publishedAt "${u.publishedAt}" must be a date-time with an offset, e.g. 2027-01-28T06:30:00+05:30`);
  if (u.validFrom !== undefined && Number.isNaN(parseTime(u.validFrom))) p.push(`validFrom "${u.validFrom}" must be a date-time with an offset`);
  if (Number.isNaN(end)) p.push(`validUntil "${u.validUntil}" must be a date-time with an offset`);
  if (!Number.isNaN(published) && !Number.isNaN(start) && start < published) p.push("validFrom is before publishedAt");
  if (!Number.isNaN(start) && !Number.isNaN(end)) {
    if (end <= start) p.push("validUntil must be after the start");
    const hours = (end - start) / 3_600_000;
    if (u.severity === "urgent" && hours > LIMITS.urgentHours) p.push(`an urgent update can last at most ${LIMITS.urgentHours} hours`);
    if (hours > LIMITS.maxDays * 24) p.push(`an update can last at most ${LIMITS.maxDays} days`);
  }
  if (!u.source || !isOfficialSource(u.source.href)) p.push(`source "${u.source?.href ?? ""}" is not an official https source`);
  if (!u.source?.label.trim()) p.push("source needs a label (the notice or account name)");
  for (const a of u.areas) {
    if (!a.en.trim() || !a.hi.trim()) p.push("every area needs an English and a Hindi name");
    if (a.en.length > LIMITS.area || a.hi.length > LIMITS.area) p.push(`area names are at most ${LIMITS.area} characters`);
    if (UNSAFE_CHARS.test(a.en + a.hi)) p.push("area name has control or direction characters");
  }
  p.push(...textProblems(u.en, "en"), ...textProblems(u.hi, "hi"));
  return p;
}

/** Problems across the list (duplicate ids) plus each item's own problems, labelled by id. */
export function listProblems(all: readonly OfficialUpdate[]): string[] {
  const p: string[] = [];
  const seen = new Set<string>();
  for (const u of all) {
    if (seen.has(u.id)) p.push(`duplicate id "${u.id}"`);
    seen.add(u.id);
    for (const x of updateProblems(u)) p.push(`${u.id}: ${x}`);
  }
  return p;
}

export type UpdatesView = {
  /** ISO time the view was made (server clock). */
  generatedAt: string;
  /** In force now. Urgent first, then important, then info; newest first within each. */
  live: OfficialUpdate[];
  /** Announced, starting later. Soonest first. */
  upcoming: OfficialUpdate[];
  /** No longer in force, most recently ended first (at most LIMITS.ended). */
  ended: OfficialUpdate[];
  /** The newest urgent update in force, for the banner on Help, Map and snan pages. */
  banner: OfficialUpdate | null;
};

const rank = (s: UpdateSeverity) => SEVERITIES.indexOf(s);

/**
 * Splits the list by time. Items with broken dates are left out (the check fails on them anyway),
 * so a typo can never keep a banner up forever.
 */
export function selectUpdates(all: readonly OfficialUpdate[], now: number): UpdatesView {
  const valid = all.filter((u) => {
    const pub = parseTime(u.publishedAt);
    return !Number.isNaN(pub) && !Number.isNaN(startOf(u)) && !Number.isNaN(endOf(u)) && pub <= now;
  });
  const live = valid
    .filter((u) => startOf(u) <= now && now < endOf(u))
    .sort((a, b) => rank(a.severity) - rank(b.severity) || parseTime(b.publishedAt) - parseTime(a.publishedAt));
  const upcoming = valid.filter((u) => now < startOf(u)).sort((a, b) => startOf(a) - startOf(b));
  const ended = valid
    .filter((u) => endOf(u) <= now)
    .sort((a, b) => endOf(b) - endOf(a))
    .slice(0, LIMITS.ended);
  const banner =
    live.filter((u) => u.severity === "urgent").sort((a, b) => parseTime(b.publishedAt) - parseTime(a.publishedAt))[0] ?? null;
  return { generatedAt: new Date(now).toISOString(), live, upcoming, ended, banner };
}

// ── Atom feed ────────────────────────────────────────────────────────────────

function xml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]!);
}

function plain(text: string): string {
  return parseInline(text)
    .map((t) => (t.type === "link" ? `${t.label} (${t.href})` : t.value))
    .join("");
}

/**
 * Atom 1.0 feed of the live, upcoming and recently ended updates in one language. Content is
 * plain text (type="text"), so a feed reader never renders HTML from it.
 */
export function atomFeed(view: UpdatesView, opts: { lang: "en" | "hi"; siteUrl: string; pagePath: string; feedPath: string; title: string; author: string }): string {
  const page = new URL(opts.pagePath, opts.siteUrl).href;
  const self = new URL(opts.feedPath, opts.siteUrl).href;
  const items = [...view.live, ...view.upcoming, ...view.ended];
  const newest = items.reduce((max, u) => Math.max(max, parseTime(u.publishedAt)), 0);
  const updated = new Date(newest || Date.parse(view.generatedAt)).toISOString();
  const entries = items.map((u) => {
    const t = u[opts.lang];
    const ended = endOf(u) <= Date.parse(view.generatedAt);
    const body = [
      plain(t.body),
      "",
      `${opts.lang === "hi" ? "स्रोत" : "Source"}: ${u.source.label} (${u.source.href})`,
      `${opts.lang === "hi" ? "कब तक" : "Until"}: ${u.validUntil}`,
    ].join("\n");
    return [
      "  <entry>",
      `    <id>${xml(`${page}#${u.id}`)}</id>`,
      `    <title type="text">${xml((ended ? (opts.lang === "hi" ? "[समाप्त] " : "[Ended] ") : "") + t.title)}</title>`,
      `    <link rel="alternate" href="${xml(`${page}#${u.id}`)}"/>`,
      `    <published>${new Date(parseTime(u.publishedAt)).toISOString()}</published>`,
      `    <updated>${new Date(parseTime(u.publishedAt)).toISOString()}</updated>`,
      `    <category term="${u.severity}"/>`,
      `    <category term="${u.kind}"/>`,
      `    <content type="text">${xml(body)}</content>`,
      "  </entry>",
    ].join("\n");
  });
  return [
    '<?xml version="1.0" encoding="utf-8"?>',
    `<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${opts.lang === "hi" ? "hi-IN" : "en-IN"}">`,
    `  <id>${xml(page)}</id>`,
    `  <title type="text">${xml(opts.title)}</title>`,
    `  <updated>${updated}</updated>`,
    `  <link rel="self" type="application/atom+xml" href="${xml(self)}"/>`,
    `  <link rel="alternate" type="text/html" href="${xml(page)}"/>`,
    `  <author><name>${xml(opts.author)}</name></author>`,
    ...entries,
    "</feed>",
    "",
  ].join("\n");
}
