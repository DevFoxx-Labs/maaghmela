import type { Messages } from "@/lib/i18n/messages/en";

/**
 * UI strings for the cookie banner and preferences dialog, in every language. They live in
 * `lib/i18n/messages/<code>.ts` (`consent`); the root layout passes the current language's
 * set to <ConsentProvider>, so the client bundle carries one language only.
 * `{labels}` and `{when}` are filled with `format()` from lib/i18n/format.ts.
 */
export type ConsentStrings = Messages["consent"];

export function consentText(t: Messages): ConsentStrings {
  return t.consent;
}
