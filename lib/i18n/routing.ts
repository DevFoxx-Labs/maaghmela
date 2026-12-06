/**
 * The proxy's language decision as a pure function, so `pnpm check:i18n` can test it.
 */
import { DEFAULT_LOCALE, isLocale, LOCALE_COOKIE } from "./locales.ts";
import { localeOfPath, localizeHref, stripLocale } from "./paths.ts";

export type LocaleDecision =
  | { type: "next" }
  | { type: "rewrite"; pathname: string }
  | { type: "redirect"; pathname: string; status: 307 | 308 };

export { LOCALE_COOKIE };

/**
 * @param fromOwnSite true when the visitor clicked a link on this website. The remembered
 *   language only applies when someone *arrives* (bookmark, search result, typed URL, shared
 *   link): a deliberate click on an English link, e.g. "Read in English", is never overridden.
 */
export function localeDecision(pathname: string, cookie: string | undefined, fromOwnSite = false): LocaleDecision {
  const loc = localeOfPath(pathname);
  // `/en/...` is internal only: the public English URL has no prefix.
  if (loc === DEFAULT_LOCALE) return { type: "redirect", pathname: stripLocale(pathname), status: 308 };
  if (loc) return { type: "next" };
  // Remembered choice (validated against the allow-list; anything else is ignored).
  if (!fromOwnSite && isLocale(cookie) && cookie !== DEFAULT_LOCALE) {
    return { type: "redirect", pathname: localizeHref(pathname, cookie), status: 307 };
  }
  return { type: "rewrite", pathname: pathname === "/" ? "/en" : `/en${pathname}` };
}
