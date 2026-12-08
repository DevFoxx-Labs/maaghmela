/**
 * SEO / Search Console guards, run by `pnpm check:seo` (Node 24, no extra packages).
 * Indexing fails closed off production; verification tokens can't inject markup; every
 * page builds metadata with the shared helpers (canonical + og:site_name kept); titles and
 * descriptions are unique; the sitemap lists only real pages with absolute URLs and hreflang.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { canonicalRedirectHost, isIndexable } from "../lib/seo-env.ts";
import { guideMetadata, pageMetadata, robotsMetadata, verificationMetadata, websiteJsonLd, organizationJsonLd } from "../lib/seo.ts";
import { sitemapEntries } from "../lib/sitemap.ts";
import { guides, interestGuides, publicPages, publicPaths, storyGuides } from "../lib/content/guides.ts";
import { discoverIntro } from "../lib/content/discover.ts";
import { storiesIntro } from "../lib/content/stories.ts";
import { getSnanDays } from "../lib/content/snan.ts";
import { snanDayGuide } from "../lib/content/snan-day-guide.ts";
import { places, placesIntro } from "../lib/content/places.ts";
import { placeGuide } from "../lib/content/place-guide.ts";
import { melaEventJsonLd } from "../lib/snan-calendar.ts";
import { melaEdition } from "../lib/content/edition.ts";
import { notices } from "../lib/legal/index.ts";
import { INDEXED_LOCALES, LOCALE_CODES } from "../lib/i18n/locales.ts";

const PROD = { SITE_URL: "https://example.org" };

test("indexing is on only for an https SITE_URL that isn't staging or a preview", () => {
  assert.equal(isIndexable({}), false);
  assert.equal(isIndexable({ SITE_URL: "http://localhost:3000" }), false);
  assert.equal(isIndexable({ SITE_URL: "http://example.org" }), false);
  assert.equal(isIndexable(PROD), true);
  assert.equal(isIndexable({ ...PROD, SITE_NOINDEX: "true" }), false);
  assert.equal(isIndexable({ ...PROD, VERCEL_ENV: "preview" }), false);
  assert.equal(isIndexable({ ...PROD, VERCEL_ENV: "production" }), true);
  assert.deepEqual(robotsMetadata({}), { index: false, follow: false });
  const live = robotsMetadata(PROD) as { index: boolean; googleBot: Record<string, unknown> };
  assert.equal(live.index, true);
  assert.equal(live.googleBot["max-image-preview"], "large");
});

test("canonical-host redirect is opt-in and only to the https SITE_URL host", () => {
  assert.equal(canonicalRedirectHost(PROD), null);
  assert.equal(canonicalRedirectHost({ SITE_URL: "http://example.org", SITE_CANONICAL_REDIRECT: "true" }), null);
  assert.equal(canonicalRedirectHost({ SITE_URL: "https://www.example.org", SITE_CANONICAL_REDIRECT: "true" }), "www.example.org");
  assert.equal(canonicalRedirectHost({ SITE_URL: "https://example.org", SITE_CANONICAL_REDIRECT: "yes" }), null);
});

test("verification tokens are allow-listed (no markup injection via env)", () => {
  assert.equal(verificationMetadata({}), undefined);
  assert.deepEqual(verificationMetadata({ GOOGLE_SITE_VERIFICATION: "abcDEF123_-xyz" }), { google: "abcDEF123_-xyz" });
  assert.deepEqual(verificationMetadata({ GOOGLE_SITE_VERIFICATION: "tokenAAAA1, tokenBBBB2" }), { google: ["tokenAAAA1", "tokenBBBB2"] });
  assert.deepEqual(verificationMetadata({ BING_SITE_VERIFICATION: "0123456789ABCDEF0123456789ABCDEF" }), {
    other: { "msvalidate.01": "0123456789ABCDEF0123456789ABCDEF" },
  });
  assert.equal(verificationMetadata({ GOOGLE_SITE_VERIFICATION: '"><script>alert(1)</script>' }), undefined);
  assert.equal(verificationMetadata({ GOOGLE_SITE_VERIFICATION: "short" }), undefined);
});

test("page metadata keeps canonical, og:site_name/locale/type and hreflang with x-default", () => {
  const legal = ["en", "hi"] as const;
  const m = pageMetadata({ title: "T", description: "D", path: "/legal", lang: "en", translated: legal });
  assert.equal(m.alternates?.canonical, "/legal");
  assert.deepEqual(m.alternates?.languages, { en: "/legal", hi: "/hi/legal", "x-default": "/legal" });
  assert.equal(m.robots, undefined, "a real translation keeps the site-wide robots");
  const og = m.openGraph as Record<string, unknown>;
  assert.equal(og.siteName, "Magh Mela Prayagraj");
  assert.equal(og.locale, "en_IN");
  assert.equal(og.url, "/legal");
  assert.ok(Array.isArray(og.images) && og.images.length === 1, "every page keeps the share image");
  assert.ok(Array.isArray((m.twitter as Record<string, unknown>).images));
  const hi = pageMetadata({ title: "T", description: "D", path: "/legal", lang: "hi", translated: legal });
  assert.equal((hi.openGraph as Record<string, unknown>).locale, "hi_IN");
  assert.equal(hi.alternates?.canonical, "/hi/legal");
  const g = guideMetadata(guides[0]);
  assert.equal(g.alternates?.canonical, guides[0].path);
  assert.equal((g.openGraph as Record<string, unknown>).type, "article");
});

test("languages: untranslated or unreviewed versions are noindex with the English canonical", () => {
  // A guide in Tamil: menus translated, content English → noindex, canonical = English page.
  const ta = guideMetadata(guides[0], "ta");
  assert.deepEqual(ta.robots, { index: false, follow: true });
  assert.equal(ta.alternates?.canonical, guides[0].path);
  assert.equal(ta.alternates?.languages, undefined);
  // Home in Tamil is translated but not yet reviewed (index: false) → noindex, own canonical.
  const home = pageMetadata({ title: "T", description: "D", path: "/", lang: "ta", translated: LOCALE_CODES });
  assert.deepEqual(home.robots, { index: false, follow: true });
  assert.equal(home.alternates?.canonical, "/ta");
  // Indexed home versions list only indexed languages in hreflang.
  const hiHome = pageMetadata({ title: "T", description: "D", path: "/", lang: "hi", translated: LOCALE_CODES });
  assert.equal(hiHome.robots, undefined);
  assert.deepEqual(Object.keys(hiHome.alternates?.languages ?? {}).sort(), [...INDEXED_LOCALES, "x-default"].sort());
});

function pageFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return pageFiles(p);
    // The catch-all 404 route only calls notFound(); it has no metadata of its own.
    return name === "page.tsx" && !p.includes("[...missing]") ? [p] : [];
  });
}

test("every page builds its metadata with pageMetadata()/guideMetadata() (canonical never missing)", () => {
  const files = pageFiles("app");
  assert.ok(files.length > 5);
  for (const f of files) {
    const src = readFileSync(f, "utf8");
    assert.match(src, /\b(pageMetadata|guideMetadata|localizedGuideMetadata)\(/, `${f}: use pageMetadata()/guideMetadata() from lib/seo`);
    assert.doesNotMatch(src, /openGraph:\s*\{/, `${f}: set Open Graph via the helper (Next merges metadata shallowly)`);
  }
  // The translated-guide helper must itself build metadata with guideMetadata().
  assert.match(readFileSync("components/guide/localized-guide-page.tsx", "utf8"), /\bguideMetadata\(/);
  const layout = readFileSync("app/[lang]/layout.tsx", "utf8");
  assert.doesNotMatch(layout, /alternates\s*:/,"a canonical in the root layout would be inherited by every page");
});

test("titles and descriptions are unique across indexable pages", () => {
  const pages = [
    ...guides,
    ...getSnanDays().map(snanDayGuide),
    ...places.map(placeGuide),
    ...interestGuides,
    ...storyGuides,
    { path: "/places", metaTitle: placesIntro.metaTitle, description: placesIntro.description },
    { path: "/discover", metaTitle: discoverIntro.metaTitle, description: discoverIntro.description },
    { path: "/stories", metaTitle: storiesIntro.metaTitle, description: storiesIntro.description },
  ];
  for (const key of ["metaTitle", "description"] as const) {
    const seen = new Map<string, string>();
    for (const p of pages) {
      const v = p[key].trim().toLowerCase();
      assert.ok(!seen.has(v), `${p.path} duplicates the ${key} of ${seen.get(v)}`);
      seen.set(v, p.path);
    }
  }
});

test("sitemap: real pages only, absolute unique URLs, ISO lastmod, hreflang for language groups", () => {
  const entries = sitemapEntries();
  const urls = entries.map((e) => e.url);
  assert.equal(new Set(urls).size, urls.length, "duplicate sitemap URL");
  const known = new Set([
    ...publicPaths(),
    // Pages translated into an indexed language (the People section in Hindi) also live at /<lang>/….
    ...publicPages().flatMap((p) => (p.translated ?? []).filter((l) => l !== "en" && INDEXED_LOCALES.includes(l)).map((l) => `/${l}${p.path}`)),
    ...INDEXED_LOCALES.filter((l) => l !== "en").map((l) => `/${l}`),
    "/legal",
    "/hi/legal",
    ...notices.flatMap((n) => [`/legal/${n.slug}`, `/hi/legal/${n.slug}`]),
  ]);
  for (const e of entries) {
    const u = new URL(e.url);
    assert.ok(known.has(u.pathname), `sitemap lists unknown page ${u.pathname}`);
    assert.ok(!u.pathname.startsWith("/api/"));
    assert.ok(!u.search && !u.hash, `${e.url}: no query/hash in sitemap URLs`);
    if (e.lastModified) assert.match(e.lastModified, /^\d{4}-\d{2}-\d{2}$/);
  }
  for (const p of publicPaths()) assert.ok(urls.some((u) => new URL(u).pathname === p), `${p} missing from sitemap`);
  const privacy = entries.find((e) => new URL(e.url).pathname === "/hi/legal/privacy");
  assert.ok(privacy?.alternates?.languages["x-default"]?.endsWith("/legal/privacy"));
  // Unreviewed languages never reach the sitemap.
  const notIndexed = LOCALE_CODES.filter((l) => !INDEXED_LOCALES.includes(l));
  for (const e of entries) {
    const first = new URL(e.url).pathname.split("/")[1];
    assert.ok(!notIndexed.includes(first as never), `${e.url}: unreviewed language in sitemap`);
  }
});

test("structured data: no placeholder organisation, Mela event only with official dates", () => {
  // SITE_ORG_NAME is unset in checks, so no Organization and no publisher reference.
  if (!process.env.SITE_ORG_NAME) {
    assert.equal(organizationJsonLd(), null);
    assert.ok(!("publisher" in websiteJsonLd()));
  }
  const event = melaEventJsonLd();
  if (!melaEdition.startDate || !melaEdition.endDate) assert.equal(event, null);
  else assert.equal(event?.startDate, melaEdition.startDate);
});

test("People pages: English and Hindi versions, each indexed with hreflang to the other", () => {
  const entries = sitemapEntries();
  const en = entries.find((e) => new URL(e.url).pathname === "/people/kalpvasis");
  const hi = entries.find((e) => new URL(e.url).pathname === "/hi/people/kalpvasis");
  assert.ok(en && hi, "both language versions of a People page are in the sitemap");
  assert.ok(hi.alternates?.languages.en?.endsWith("/people/kalpvasis"));
  assert.ok(hi.alternates?.languages.hi?.endsWith("/hi/people/kalpvasis"));
  assert.ok(!entries.some((e) => new URL(e.url).pathname === "/ta/people"), "untranslated languages stay out");
  const m = pageMetadata({ title: "T", description: "D", path: "/people", lang: "hi", translated: ["en", "hi"] });
  assert.equal(m.alternates?.canonical, "/hi/people", "Hindi People page is its own canonical");
  assert.equal(m.robots, undefined, "Hindi People page is indexable");
});

test("new sections are in the sitemap; internal search stays out of the index", () => {
  const paths = new Set(sitemapEntries().map((e) => new URL(e.url).pathname));
  for (const p of ["/discover", "/discover/mela-city", "/stories", "/stories/people-of-the-mela", "/experiences", "/calendar", "/guides/stay", "/guides/facilities", "/interests/rituals-practices"]) {
    assert.ok(paths.has(p), `${p} missing from the sitemap`);
  }
  assert.ok(!paths.has("/search"), "search results must not be in the sitemap");
  const src = readFileSync("app/[lang]/search/page.tsx", "utf8");
  assert.match(src, /robots:\s*\{\s*index:\s*false,\s*follow:\s*true\s*\}/, "/search must be noindex, follow");
});
