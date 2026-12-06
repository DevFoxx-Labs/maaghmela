/** URL helpers for legal pages. Kept separate so client components don't bundle the notice texts. */
import type { Lang } from "./types.ts";

export function legalBase(lang: Lang): string {
  return lang === "hi" ? "/hi/legal" : "/legal";
}

export function noticePath(slug: string, lang: Lang): string {
  return `${legalBase(lang)}/${slug}`;
}

/** Site languages the legal notices are written in; other languages show the English text with a note. */
export const LEGAL_LOCALES = ["en", "hi"] as const satisfies readonly Lang[];
