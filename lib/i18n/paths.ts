/**
 * Locale-aware URL helpers. English pages have no prefix (`/places`); every other language
 * lives under its code (`/ta/places`). Internally the proxy rewrites English to `/en/...`
 * so one `app/[lang]` tree serves every language. Pure functions, tested by `pnpm check:i18n`.
 */
import { DEFAULT_LOCALE, isLocale, type Locale } from "./locales.ts";

/** Paths that are files or APIs, never pages: never prefixed with a language. */
function isNonPage(path: string): boolean {
  if (path.startsWith("/api/") || path === "/api") return true;
  if (path.startsWith("/_next/")) return true;
  const last = path.split(/[?#]/)[0].split("/").pop() ?? "";
  return last.includes("."); // calendar.ics, images, sitemap.xml…
}

/** The language a path starts with, or null for an unprefixed (English) path. */
export function localeOfPath(path: string): Locale | null {
  const first = path.split(/[?#]/)[0].split("/")[1] ?? "";
  return isLocale(first) ? first : null;
}

/**
 * Removes any language prefix, including the internal `/en`: `/ta/places` → `/places`,
 * `/en` → `/`. Used so the server render (which sees `/en/...` after the rewrite) and the
 * browser (which sees `/...`) agree, avoiding hydration mismatches.
 */
export function stripLocale(path: string): string {
  const loc = localeOfPath(path);
  if (!loc) return path || "/";
  const rest = path.slice(loc.length + 1);
  if (rest === "") return "/";
  return rest.startsWith("/") ? rest : `/${rest}`;
}

/**
 * Puts an internal link into a language: `/places` + `ta` → `/ta/places`; `/` + `ta` → `/ta`.
 * Leaves alone: external URLs, `#anchors`, `mailto:`/`tel:`, files and APIs, and paths that
 * already carry a language (they were chosen on purpose, e.g. "/hi/legal"). `/en/...` in content
 * means "the English page on purpose" and becomes the public English URL (`/en/x` → `/x`).
 */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (isNonPage(href)) return href;
  const explicit = localeOfPath(href);
  if (explicit === DEFAULT_LOCALE) return stripLocale(href);
  if (explicit) return href;
  if (locale === DEFAULT_LOCALE) return href;
  if (href === "/") return `/${locale}`;
  if (href.startsWith("/?") || href.startsWith("/#")) return `/${locale}${href.slice(1)}`;
  return `/${locale}${href}`;
}

/** Same page in another language: `/ta/places` → `/places` (en) or `/hi/places` (hi). */
export function switchLocalePath(currentPath: string, target: Locale): string {
  const bare = stripLocale(currentPath);
  return target === DEFAULT_LOCALE ? bare : localizeHref(bare, target);
}
