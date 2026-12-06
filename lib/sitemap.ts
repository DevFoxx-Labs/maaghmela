/**
 * Entries for /sitemap.xml. Built pages only (never "coming soon" routes), absolute canonical
 * URLs, a real lastmod where one is known, and hreflang groups for pages that exist in more
 * than one language. Only indexed languages appear (lib/i18n/locales.ts `index`); untranslated
 * or unreviewed language versions are `noindex` and left out. Google ignores
 * changefreq/priority, so they are left out.
 */
import { publicPages } from "./content/guides.ts";
import { notices } from "./legal/index.ts";
import { LEGAL_LOCALES } from "./legal/paths.ts";
import { LOCALE_CODES, INDEXED_LOCALES, type Locale } from "./i18n/locales.ts";
import { localizeHref } from "./i18n/paths.ts";
import { absoluteUrl, hreflangFor } from "./seo.ts";

export type SitemapEntry = {
  url: string;
  lastModified?: string;
  alternates?: { languages: Record<string, string> };
};

/** Every indexed language version of a page, each listing all versions (hreflang). */
function group(path: string, translated: readonly Locale[], lastModified?: string): SitemapEntry[] {
  const versions = translated.filter((l) => INDEXED_LOCALES.includes(l));
  const languages = Object.fromEntries(Object.entries(hreflangFor(path, translated)).map(([k, v]) => [k, absoluteUrl(v)]));
  return versions.map((l) => ({
    url: absoluteUrl(localizeHref(path, l)),
    ...(lastModified ? { lastModified } : {}),
    ...(versions.length > 1 ? { alternates: { languages } } : {}),
  }));
}

export function sitemapEntries(): SitemapEntry[] {
  const pages: SitemapEntry[] = publicPages().flatMap((p) =>
    // The home page is translated into every language; the People pages into Hindi; the other
    // guides are English only (G-25).
    group(p.path, p.path === "/" ? LOCALE_CODES : (p.translated ?? ["en"]), p.updated ?? undefined),
  );
  const legalUpdated = notices.map((n) => n.lastUpdated).sort().at(-1);
  const legal = [
    ...group("/legal", LEGAL_LOCALES, legalUpdated),
    ...notices.flatMap((n) => group(`/legal/${n.slug}`, LEGAL_LOCALES, n.lastUpdated)),
  ];
  return [...pages, ...legal];
}
