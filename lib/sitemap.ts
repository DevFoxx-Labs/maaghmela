/**
 * Entries for /sitemap.xml. Built pages only (never "coming soon" routes), absolute canonical
 * URLs, a real lastmod where one is known, and hreflang pairs for the English/Hindi legal
 * pages. Google ignores changefreq/priority, so they are left out.
 */
import { publicPages } from "./content/guides.ts";
import { notices } from "./legal/index.ts";
import { legalBase, noticePath } from "./legal/paths.ts";
import { absoluteUrl, hreflang } from "./seo.ts";

export type SitemapEntry = {
  url: string;
  lastModified?: string;
  alternates?: { languages: Record<string, string> };
};

function pair(en: string, hi: string, lastModified?: string): SitemapEntry[] {
  const languages = Object.fromEntries(Object.entries(hreflang({ en, hi })).map(([k, v]) => [k, absoluteUrl(v)]));
  return [en, hi].map((path) => ({
    url: absoluteUrl(path),
    ...(lastModified ? { lastModified } : {}),
    alternates: { languages },
  }));
}

export function sitemapEntries(): SitemapEntry[] {
  const pages: SitemapEntry[] = publicPages().map((p) => ({
    url: absoluteUrl(p.path),
    ...(p.updated ? { lastModified: p.updated } : {}),
  }));
  const legalUpdated = notices.map((n) => n.lastUpdated).sort().at(-1);
  const legal = [
    ...pair(legalBase("en"), legalBase("hi"), legalUpdated),
    ...notices.flatMap((n) => pair(noticePath(n.slug, "en"), noticePath(n.slug, "hi"), n.lastUpdated)),
  ];
  return [...pages, ...legal];
}
