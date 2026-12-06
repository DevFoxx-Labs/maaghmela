/**
 * Every language the website speaks: English plus the 22 languages of the Eighth Schedule
 * of the Constitution of India. ONE list: the proxy, the root layout, the language switcher,
 * fonts, hreflang and the sitemap all read it. Feature doc: docs/features/languages.md.
 *
 * - `code` is the URL prefix (`/ta/...`). English has no prefix (`/...`).
 * - `htmlLang` is the BCP 47 tag for `<html lang>`; it names the script where a language is
 *   written in more than one (Manipuri in Meetei Mayek, Santali in Ol Chiki, Kashmiri/Sindhi
 *   in Perso-Arabic).
 * - `script` picks the font pair (lib/i18n/fonts.ts) and the line height.
 * - `reviewed`: false until a native speaker has checked the translation. Pages show an
 *   "awaiting review" note while false.
 * - `index`: whether search engines may index this language (hreflang + sitemap). Fails
 *   closed: an unreviewed machine translation stays out of search (scaled-content risk).
 *   Hindi is on because it is the main audience and its legal pages were already indexed.
 *
 * Plain `.ts` imports only, so `pnpm check:i18n` and `proxy.ts` can load it.
 */
export type Script =
  | "latn"
  | "deva"
  | "beng"
  | "gujr"
  | "guru"
  | "orya"
  | "taml"
  | "telu"
  | "knda"
  | "mlym"
  | "mtei"
  | "olck"
  | "arab-nastaliq"
  | "arab-naskh";

export type LocaleInfo = {
  code: string;
  htmlLang: string;
  /** Name in its own script (what the switcher shows). */
  native: string;
  /** English name (shown under the native name, and in docs). */
  english: string;
  script: Script;
  dir: "ltr" | "rtl";
  /** Open Graph locale. */
  og: string;
  /** Intl locale for dates and numbers. */
  intl: string;
  reviewed: boolean;
  index: boolean;
};

export const LOCALES = [
  { code: "en", htmlLang: "en-IN", native: "English", english: "English", script: "latn", dir: "ltr", og: "en_IN", intl: "en-IN", reviewed: true, index: true },
  { code: "hi", htmlLang: "hi", native: "हिन्दी", english: "Hindi", script: "deva", dir: "ltr", og: "hi_IN", intl: "hi-IN", reviewed: false, index: true },
  { code: "bn", htmlLang: "bn", native: "বাংলা", english: "Bengali", script: "beng", dir: "ltr", og: "bn_IN", intl: "bn-IN", reviewed: false, index: false },
  { code: "mr", htmlLang: "mr", native: "मराठी", english: "Marathi", script: "deva", dir: "ltr", og: "mr_IN", intl: "mr-IN", reviewed: false, index: false },
  { code: "te", htmlLang: "te", native: "తెలుగు", english: "Telugu", script: "telu", dir: "ltr", og: "te_IN", intl: "te-IN", reviewed: false, index: false },
  { code: "ta", htmlLang: "ta", native: "தமிழ்", english: "Tamil", script: "taml", dir: "ltr", og: "ta_IN", intl: "ta-IN", reviewed: false, index: false },
  { code: "gu", htmlLang: "gu", native: "ગુજરાતી", english: "Gujarati", script: "gujr", dir: "ltr", og: "gu_IN", intl: "gu-IN", reviewed: false, index: false },
  { code: "ur", htmlLang: "ur", native: "اردو", english: "Urdu", script: "arab-nastaliq", dir: "rtl", og: "ur_IN", intl: "ur-IN", reviewed: false, index: false },
  { code: "kn", htmlLang: "kn", native: "ಕನ್ನಡ", english: "Kannada", script: "knda", dir: "ltr", og: "kn_IN", intl: "kn-IN", reviewed: false, index: false },
  { code: "or", htmlLang: "or", native: "ଓଡ଼ିଆ", english: "Odia", script: "orya", dir: "ltr", og: "or_IN", intl: "or-IN", reviewed: false, index: false },
  { code: "ml", htmlLang: "ml", native: "മലയാളം", english: "Malayalam", script: "mlym", dir: "ltr", og: "ml_IN", intl: "ml-IN", reviewed: false, index: false },
  { code: "pa", htmlLang: "pa", native: "ਪੰਜਾਬੀ", english: "Punjabi", script: "guru", dir: "ltr", og: "pa_IN", intl: "pa-IN", reviewed: false, index: false },
  { code: "as", htmlLang: "as", native: "অসমীয়া", english: "Assamese", script: "beng", dir: "ltr", og: "as_IN", intl: "as-IN", reviewed: false, index: false },
  { code: "mai", htmlLang: "mai", native: "मैथिली", english: "Maithili", script: "deva", dir: "ltr", og: "mai_IN", intl: "mai-IN", reviewed: false, index: false },
  { code: "sat", htmlLang: "sat-Olck", native: "ᱥᱟᱱᱛᱟᱲᱤ", english: "Santali", script: "olck", dir: "ltr", og: "sat_IN", intl: "sat-IN", reviewed: false, index: false },
  { code: "ks", htmlLang: "ks-Arab", native: "کٲشُر", english: "Kashmiri", script: "arab-nastaliq", dir: "rtl", og: "ks_IN", intl: "ks-IN", reviewed: false, index: false },
  { code: "ne", htmlLang: "ne", native: "नेपाली", english: "Nepali", script: "deva", dir: "ltr", og: "ne_IN", intl: "ne-IN", reviewed: false, index: false },
  { code: "sd", htmlLang: "sd-Arab", native: "سنڌي", english: "Sindhi", script: "arab-naskh", dir: "rtl", og: "sd_IN", intl: "sd-IN", reviewed: false, index: false },
  { code: "kok", htmlLang: "kok", native: "कोंकणी", english: "Konkani", script: "deva", dir: "ltr", og: "kok_IN", intl: "kok-IN", reviewed: false, index: false },
  { code: "doi", htmlLang: "doi", native: "डोगरी", english: "Dogri", script: "deva", dir: "ltr", og: "doi_IN", intl: "doi-IN", reviewed: false, index: false },
  { code: "mni", htmlLang: "mni-Mtei", native: "ꯃꯤꯇꯩꯂꯣꯟ", english: "Manipuri", script: "mtei", dir: "ltr", og: "mni_IN", intl: "mni-IN", reviewed: false, index: false },
  { code: "brx", htmlLang: "brx", native: "बड़ो", english: "Bodo", script: "deva", dir: "ltr", og: "brx_IN", intl: "brx-IN", reviewed: false, index: false },
  { code: "sa", htmlLang: "sa", native: "संस्कृतम्", english: "Sanskrit", script: "deva", dir: "ltr", og: "sa_IN", intl: "sa-IN", reviewed: false, index: false },
] as const satisfies readonly LocaleInfo[];

export type Locale = (typeof LOCALES)[number]["code"];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_CODES: readonly Locale[] = LOCALES.map((l) => l.code);

/**
 * Cookie that remembers the visitor's language (owner decision 2026-12-06). Set only when the
 * visitor picks a language in the switcher; strictly necessary (it delivers the language they
 * asked for). Listed in lib/consent/cookie-registry.ts.
 */
export const LOCALE_COOKIE = "mm_lang";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 12 months, in seconds

const byCode = new Map<string, LocaleInfo>(LOCALES.map((l) => [l.code, l]));

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && byCode.has(value);
}

export function localeInfo(code: Locale): LocaleInfo {
  return byCode.get(code)!;
}

/** Locales search engines may see (hreflang alternates, sitemap). */
export const INDEXED_LOCALES: readonly Locale[] = LOCALES.filter((l) => l.index).map((l) => l.code);
