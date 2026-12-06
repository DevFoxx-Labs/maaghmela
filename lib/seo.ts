/**
 * SEO helpers: absolute URLs, page metadata (canonical, hreflang, Open Graph), indexing
 * switches, Search Console verification and safe JSON-LD. Feature doc:
 * docs/features/seo-and-search-console.md.
 *
 * Pure functions with `.ts` imports, so `pnpm check:seo` can test them without Next.
 */
import type { Metadata } from "next";
import { siteConfig } from "./site-config.ts";
import { toPlainText } from "./legal/inline.ts";
import type { Guide } from "./content/types.ts";
import { isIndexable, type Env } from "./seo-env.ts";
import { DEFAULT_LOCALE, INDEXED_LOCALES, localeInfo, type Locale } from "./i18n/locales.ts";
import { localizeHref } from "./i18n/paths.ts";

export const SITE_TITLE = `${siteConfig.name} ${siteConfig.place}`;

export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

// ── Indexing ────────────────────────────────────────────────────────────────

export { canonicalRedirectHost, isIndexable } from "./seo-env.ts";

/** Site-wide robots meta. Large image previews help Google Discover and image results. */
export function robotsMetadata(env: Env = process.env): Metadata["robots"] {
  if (!isIndexable(env)) return { index: false, follow: false };
  return {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  };
}

// ── Search Console / Bing verification ──────────────────────────────────────

/** Verification tokens are short base64url/hex strings; anything else is dropped (no markup injection via env). */
const TOKEN = /^[A-Za-z0-9_-]{8,128}$/;

function tokens(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter((t) => TOKEN.test(t));
}

/**
 * `<meta name="google-site-verification">` and `<meta name="msvalidate.01">` from env.
 * Comma-separated values allow more than one owner. Prefer the DNS "Domain property" in
 * Search Console; the meta tag is for a URL-prefix property.
 */
export function verificationMetadata(env: Env = process.env): Metadata["verification"] | undefined {
  const google = tokens(env.GOOGLE_SITE_VERIFICATION);
  const bing = tokens(env.BING_SITE_VERIFICATION);
  if (!google.length && !bing.length) return undefined;
  return {
    ...(google.length ? { google: google.length === 1 ? google[0] : google } : {}),
    ...(bing.length ? { other: { "msvalidate.01": bing.length === 1 ? bing[0] : bing } } : {}),
  };
}

// ── Page metadata ───────────────────────────────────────────────────────────

export type PageSeo = {
  /** <title> text; the layout appends " · Magh Mela Prayagraj" unless `absoluteTitle`. */
  title: string;
  description: string;
  /** Site-relative path of the page WITHOUT a language prefix (the English URL). */
  path: string;
  absoluteTitle?: boolean;
  /** Language of the page being rendered (default English). */
  lang?: Locale;
  /**
   * Languages this page's content really exists in (default: English only). In any other
   * language the page still renders (translated menus, English content) but is `noindex` with
   * its canonical on the English page, so search engines never see duplicate English text.
   */
  translated?: readonly Locale[];
  type?: "website" | "article";
  /** Article dates (ISO), for og:article tags. */
  modifiedTime?: string;
};

/**
 * hreflang map for a page in the given languages (only those search engines may index),
 * with x-default → English. Paths are site-relative.
 */
export function hreflangFor(path: string, locales: readonly Locale[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of locales) if (INDEXED_LOCALES.includes(l)) out[l] = localizeHref(path, l);
  out["x-default"] = path;
  return out;
}

/** Whether a page in `lang` is a real, indexable translation. */
export function isIndexedVersion(lang: Locale, translated: readonly Locale[]): boolean {
  return translated.includes(lang) && localeInfo(lang).index;
}

/**
 * Share image: the root `app/opengraph-image.png` / `twitter-image.png` (1200×630, brand kit).
 * Next attaches file-based images only to the segment that holds them, and a page-level
 * `openGraph` drops the inherited one, so every page names it explicitly.
 */
export const SOCIAL_IMAGE = {
  og: "/opengraph-image.png",
  twitter: "/twitter-image.png",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — ${siteConfig.tagline}`,
} as const;

/**
 * Full metadata for a page. Next merges metadata **shallowly**, so a page that sets its own
 * `openGraph` would otherwise lose the layout's siteName/locale/type/image; this rebuilds them.
 */
export function pageMetadata(p: PageSeo): Metadata {
  const lang = p.lang ?? DEFAULT_LOCALE;
  const translated = p.translated ?? [DEFAULT_LOCALE];
  const info = localeInfo(lang);
  const isTranslation = translated.includes(lang);
  const indexed = isIndexedVersion(lang, translated);
  const canonical = isTranslation ? localizeHref(p.path, lang) : p.path;
  const languages = hreflangFor(p.path, translated);
  const hasAlternates = indexed && Object.keys(languages).length > 2; // more than {en, x-default}
  const { width, height, alt } = SOCIAL_IMAGE;
  return {
    title: p.absoluteTitle ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: {
      canonical,
      ...(hasAlternates ? { languages } : {}),
    },
    // Untranslated or unreviewed language versions stay out of search; links are still followed.
    ...(indexed ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      siteName: SITE_TITLE,
      type: p.type ?? "website",
      locale: info.og,
      ...(hasAlternates
        ? { alternateLocale: Object.keys(languages).filter((l) => l !== lang && l !== "x-default").map((l) => localeInfo(l as Locale).og) }
        : {}),
      title: p.title,
      description: p.description,
      url: canonical,
      images: [{ url: SOCIAL_IMAGE.og, width, height, alt }],
      ...(p.type === "article" && p.modifiedTime ? { modifiedTime: p.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.description,
      images: [{ url: SOCIAL_IMAGE.twitter, width, height, alt }],
    },
  };
}

/** Metadata for a visitor-guide page (snan dates, places, how to reach…). */
export function guideMetadata(guide: Guide, lang: Locale = DEFAULT_LOCALE, translated?: readonly Locale[]): Metadata {
  return pageMetadata({
    title: guide.metaTitle,
    description: guide.description,
    path: guide.path,
    lang,
    translated,
    type: "article",
    modifiedTime: guide.updated,
  });
}

// ── JSON-LD ─────────────────────────────────────────────────────────────────

/**
 * JSON for a <script type="application/ld+json">. Every `<`, `>`, `&` and the JS line
 * separators are hex/unicode-escaped so content can never close the script tag
 * (security rule: JSON in <script> is hex-encoded).
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(new RegExp(String.fromCharCode(0x2028), "g"), "\\u2028")
    .replace(new RegExp(String.fromCharCode(0x2029), "g"), "\\u2029");
}

const ORG_ID = "/#organization";
const WEBSITE_ID = "/#website";

/** Publisher organisation — only once the owner has set `SITE_ORG_NAME` (never a placeholder in schema). */
export function organizationJsonLd() {
  if (!siteConfig.organisationConfigured) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl(ORG_ID),
    name: siteConfig.organisationName,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/seo/organization-logo-512.png"),
      width: 512,
      height: 512,
    },
    ...(siteConfig.socialProfiles.length ? { sameAs: siteConfig.socialProfiles } : {}),
  };
}

/** WebSite entity: gives Google the site name shown above results ("Magh Mela Prayagraj"). */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl(WEBSITE_ID),
    name: SITE_TITLE,
    alternateName: [siteConfig.name, "माघ मेला प्रयागराज"],
    url: absoluteUrl("/"),
    description: siteConfig.description,
    inLanguage: INDEXED_LOCALES.map((l) => localeInfo(l).htmlLang),
    ...(siteConfig.organisationConfigured ? { publisher: { "@id": absoluteUrl(ORG_ID) } } : {}),
  };
}

/** Article schema for guide pages: headline and last-modified date (freshness signal). */
export function articleJsonLd(guide: Pick<Guide, "title" | "description" | "path" | "updated">, inLanguage = "en-IN") {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title.slice(0, 110),
    description: guide.description,
    dateModified: guide.updated,
    inLanguage,
    mainEntityOfPage: absoluteUrl(guide.path),
    isPartOf: { "@id": absoluteUrl(WEBSITE_ID) },
    ...(siteConfig.organisationConfigured
      ? { author: { "@id": absoluteUrl(ORG_ID) }, publisher: { "@id": absoluteUrl(ORG_ID) } }
      : {}),
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: toPlainText(f.a) },
    })),
  };
}
