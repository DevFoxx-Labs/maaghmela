/**
 * Guide pages in other languages (implementation plan WP-04; gaps G-19/G-25). English is the
 * source; a translation is a full Guide object for the same `path` with the same structure:
 * same section ids in the same order, same block types, same slots, same links, same FAQ count.
 * `pnpm check:i18n` (guide parity test) fails when a translation drifts from the English page.
 *
 * Order of work (P0 first): Help & SOS → lost flow/family card (own modules) → snan pages →
 * Essentials → Etiquette → Journey → Kalpvas. Each translation is machine-assisted until a human
 * reviewer signs it off; then set `reviewed: true` (shown in the change log).
 */
import type { Locale } from "../i18n/locales.ts";
import type { Guide } from "./types.ts";
import { helpGuideHi } from "./hi/help.ts";
import { guidelinesGuideHi } from "./hi/guidelines.ts";
import { gettingThereGuideHi } from "./hi/getting-there.ts";
import { kalpvasGuideHi } from "./hi/kalpvas.ts";
import { facilitiesGuideHi } from "./hi/facilities.ts";
import { snanDatesGuideHi, snanDayGuideHi } from "./hi/snan.ts";
import { getSnanDays } from "./snan.ts";

export type GuideTranslation = { locale: Exclude<Locale, "en">; guide: Guide; reviewed: boolean };

/** English path → its translations. */
const hi = (guide: Guide): GuideTranslation[] => [{ locale: "hi", guide, reviewed: false }];

const translations: Record<string, GuideTranslation[]> = {
  "/help": hi(helpGuideHi),
  "/snan-dates": hi(snanDatesGuideHi()),
  ...Object.fromEntries(getSnanDays().map((d) => [d.path, hi(snanDayGuideHi(d))])),
  "/guides/facilities": hi(facilitiesGuideHi),
  "/guides/guidelines": hi(guidelinesGuideHi),
  "/guides/getting-there": hi(gettingThereGuideHi),
  "/discover/kalpvas": hi(kalpvasGuideHi),
};

/** The guide to show in `locale`: the translation if there is one, else the English guide. */
export function localizedGuide(guide: Guide, locale: Locale): { guide: Guide; contentLocale: Locale } {
  if (locale === "en") return { guide, contentLocale: "en" };
  const t = translations[guide.path]?.find((x) => x.locale === locale);
  return t ? { guide: t.guide, contentLocale: locale } : { guide, contentLocale: "en" };
}

/** Languages the page's text exists in: always English, plus every translation. */
export function guideLocales(path: string): Locale[] {
  return ["en", ...(translations[path] ?? []).map((t) => t.locale)];
}

export function allGuideTranslations(): { path: string; t: GuideTranslation }[] {
  return Object.entries(translations).flatMap(([path, ts]) => ts.map((t) => ({ path, t })));
}
