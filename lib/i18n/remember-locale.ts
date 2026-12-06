/**
 * Browser-only: remembers the visitor's language in the `mm_lang` cookie (strictly necessary,
 * set only when they pick a language; listed in the Cookie Policy). Read by proxy.ts.
 */
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, type Locale } from "./locales.ts";

export function rememberLocale(code: Locale): void {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LOCALE_COOKIE}=${code}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
}
