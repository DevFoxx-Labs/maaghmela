# SEO and Google Search Console readiness

_Last updated: 2026-12-08 · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md) (entry "2026-12-06 — SEO and Search Console readiness") · Related: [visitor-guides.md](visitor-guides.md), [legal-and-consent.md](legal-and-consent.md), [brand-identity.md](brand-identity.md)_

## What it does and why

It makes every page easy for Google and Bing to find, understand and show well. It also makes the site ready to be added to **Google Search Console** and **Bing Webmaster Tools** on the day it goes live.

- Each page has **one canonical URL**, a unique title and description, a share image and the right language tags.
- `/sitemap.xml` lists every real page with the date its text last changed.
- `/robots.txt` points search engines to the sitemap.
- **Structured data** (schema.org JSON-LD) tells Google what a page is: the website, articles, breadcrumbs, FAQs, places, temples and, once official dates exist, the Mela and each snan day as Events.
- **Safety switch:** only the real https site can be indexed. Local, staging and preview copies tell search engines to stay away, so a test copy never competes with the live site.

No personal data, cookies or third-party scripts are added. The verification tags are plain text in the page head. Search Console only reads public pages, so the notices and the cookie registry stay as they are.

## Who uses it

- **Search engines** (Googlebot, Bingbot) read the tags, robots.txt, the sitemap and the structured data.
- **The owner** sets the env values below and does the Search Console steps (owner-todo).
- **Visitors** see better search results and link previews (WhatsApp, X, Facebook).

## How it works

```mermaid
flowchart LR
  ENV[SITE_URL, SITE_NOINDEX,<br/>verification tokens] --> B[next build]
  CONTENT[lib/content/*.ts<br/>lib/legal/notices] --> B
  B --> R[/robots.txt/]
  B --> S[/sitemap.xml/]
  B --> P[Pages: title, description,<br/>canonical, hreflang, og/twitter,<br/>robots, JSON-LD]
  R -->|Sitemap: line| S
  GSC[Google Search Console /<br/>Bing Webmaster] -->|verify via DNS or meta tag| P
  GSC -->|submit| S
```

1. **At build time** the env values are read. `isIndexable()` is true only when `SITE_URL` starts with `https://`, `SITE_NOINDEX` is not `true`, and it isn't a Vercel preview.
2. **robots.txt**
   - Live site: `Allow: /`, `Disallow: /api/`, `Sitemap: https://<domain>/sitemap.xml`.
   - Any other build: `Disallow: /`.
3. **Every page** builds its head tags with `pageMetadata()` or `guideMetadata()` from `lib/seo.ts`:
   - `<title>` is the page title plus ` · Magh Mela Prayagraj`. The home page uses a full title of its own.
   - Meta description.
   - `<link rel="canonical">` points to the page's own path on `SITE_URL`.
   - English and Hindi legal pages get `hreflang` en / hi / x-default (x-default is English).
   - Open Graph and Twitter tags: site name, locale (`en_IN` / `hi_IN`), type (`article` for guides) and the 1200×630 share image.
   - Robots: live = `index, follow` plus `max-image-preview:large` (needed for Google Discover); otherwise `noindex, nofollow`. The 404 page is always `noindex`.
   - Verification tags `google-site-verification` and `msvalidate.01`, if the tokens are set.
4. **Why a helper:** Next.js merges page metadata **shallowly**. A page that sets its own `openGraph` loses the layout's site name, locale and share image. Before this change the guide pages had no `og:image` at all. The helper rebuilds the whole set every time.
5. **Structured data** (JSON-LD, escaped by `serializeJsonLd`):

   | Page | Types |
   |---|---|
   | Home | `WebSite` (sets the site name Google shows), `Organization` (only once `SITE_ORG_NAME` is set), `Event` for the whole Mela (only once official start and end dates are in `edition.ts`) |
   | Every guide page | `BreadcrumbList`, `Article` (headline, `dateModified`), `FAQPage` |
   | Snan dates hub / snan-day pages | plus a Mela `Event` and snan-day `Event`s, only for confirmed dates |
   | Place pages | plus `TouristAttraction` or `HinduTemple` (with `streetAddress` and `isAccessibleForFree` for places with a long guide); `geo` only once coordinates are checked (G-20). Long guides for the Search Console queries: [place-guides-and-routes.md](place-guides-and-routes.md) |
   | Guides and places index | `BreadcrumbList` |

6. **Sitemap** (`lib/sitemap.ts`):
   - Lists every page from `publicPages()` plus the 10 legal pages.
   - `lastmod` comes from each guide's `updated` date or the notice's `lastUpdated`. It is never invented. The home page has none.
   - The legal pairs carry hreflang links.
   - "Coming soon" routes are never listed.
7. **One host:** with `SITE_CANONICAL_REDIRECT=true`, any request on another host gets a permanent (308) redirect to the `SITE_URL` host, path kept. "Another host" means the www/apex twin or a platform domain such as `*.vercel.app`.
8. `/api/*` responses carry `X-Robots-Tag: noindex, nofollow`.

## Switches (env, read at build time)

| Variable | Effect | When unset |
|---|---|---|
| `SITE_URL` | Origin for canonicals, sitemap and share images. Must be `https://…` for indexing. | `http://localhost:3000`, not indexable |
| `SITE_NOINDEX` | `true` = block indexing (use on staging). | Indexable if `SITE_URL` is https |
| `SITE_CANONICAL_REDIRECT` | `true` = 308 other hosts to the `SITE_URL` host. | Off |
| `GOOGLE_SITE_VERIFICATION` | Value of Google's `content="…"`. Comma-separate several owners. | No tag |
| `BING_SITE_VERIFICATION` | Value of Bing's `msvalidate.01` `content="…"`. | No tag |
| `SITE_SOCIAL_PROFILES` | Official profile URLs (https, comma-separated) → `Organization.sameAs`. | None |
| `SITE_ORG_NAME` | Turns on the `Organization` schema and publisher links. | No Organization schema (never a placeholder) |

Tokens must match `[A-Za-z0-9_-]{8,128}`; anything else is ignored. Social URLs must be https. After changing any of these, **rebuild**.

## Search Console setup (owner, once the domain is live)

1. In production set `SITE_URL=https://<domain>`. On staging set `SITE_NOINDEX=true`.
2. **Add a Domain property** in Search Console (covers http/https/www/apex) and verify by the **DNS TXT record** at the domain registrar. This is the best option: no code and it survives redesigns.
   - _Alternative:_ a URL-prefix property verified by meta tag. Put the token in `GOOGLE_SITE_VERIFICATION` and rebuild.
3. **Sitemaps** → submit `sitemap.xml`. Status should be "Success", with about 134 URLs discovered (English pages, the Hindi People pages and the legal pages; 2026-12-07).
4. **URL Inspection** → test the home page, `/snan-dates` and one place page → "Request indexing".
5. In **Bing Webmaster Tools**, choose "Import from Google Search Console" (or use `BING_SITE_VERIFICATION`). Then submit the sitemap. Bing also feeds DuckDuckGo and Yahoo.
6. Pick www or apex. Set the same host in `SITE_URL` and either set `SITE_CANONICAL_REDIRECT=true` or add the redirect in the hosting dashboard.
7. After 3–7 days, check **Pages** (indexing), **Enhancements** (Breadcrumbs, FAQ, Events), **Core Web Vitals** and **HTTPS** reports.

## Rules and limits

- Never put a canonical in the root layout: every page would inherit it and point at `/`. `pnpm check:seo` blocks this.
- Each new `page.tsx` must use `pageMetadata()` / `guideMetadata()` and must not set `openGraph` itself. `pnpm check:seo` fails otherwise.
- Titles: keyword first, ≤ 70 characters before the site-name suffix. Descriptions: 70–200 characters, unique per page (`check:content` + `check:seo`).
- Structured data only states verified facts:
  - no Event without official dates;
  - no Organization with a placeholder name;
  - no coordinates that haven't been checked.
- New pages are added to `publicPages()` in `lib/content/guides.ts`, so the sitemap and the dead-link check pick them up.

## Data stored

None. No cookies, no logs, no third-party requests. Search Console reports are aggregate search data held in the owner's Google account.

## Web vs app vs admin

- **Web:** everything above.
- **App:** no change. `/api/*` is kept out of search.
- **Admin:** not built yet.

## How to test by hand

1. Run `pnpm check:seo`: 11/11 should pass.
2. Run `SITE_URL=https://example.org GOOGLE_SITE_VERIFICATION=testToken_123456 pnpm build && pnpm start`. Then:
   - `curl localhost:3000/robots.txt` shows `Allow: /` and the Sitemap line.
   - `curl localhost:3000/sitemap.xml` lists https URLs with `lastmod`; the legal pages have `xhtml:link` hreflang.
   - View source of `/places/triveni-sangam`:
     - exactly one `rel="canonical"`;
     - `og:image`, `og:site_name`, `google-site-verification`;
     - JSON-LD `Article`, `TouristAttraction`, `BreadcrumbList`.
   - `/hi/legal/privacy` has its own canonical, hreflang en/hi/x-default and `og:locale` `hi_IN`.
   - `/does-not-exist` returns 404 with `noindex`.
3. Run a plain `pnpm build && pnpm start` (no env). robots.txt should say `Disallow: /` and pages should have `noindex, nofollow`.
4. After launch, run Google's [Rich Results Test](https://search.google.com/test/rich-results) on `/snan-dates` and a place page, and the [Schema validator](https://validator.schema.org/).

## Known limits / open gaps

- **Languages:** see [languages.md](languages.md): `pageMetadata({ lang, translated })`; only reviewed languages are indexed; untranslated versions are `noindex` with the English canonical. (G-21 fixed.)
- **G-19 🟠:** guide pages are English-only, so there are no Hindi search pages yet. Hindi queries are a big share of Mela searches.
- **G-08 ✅ (2026-12-07):** `/search` exists and is `noindex, follow` and outside the sitemap ([site-search.md](site-search.md)); every header and home link now opens a real page, checked by `pnpm check:content`.
- **G-16 🟡:** unknown legal slugs return 200 + `noindex`. Search Console may list them as "soft 404"; that's harmless.
- **G-17 🟠:** no official dates yet, so no Event rich results. This is the single biggest ranking lever before mid-January.
- **G-01 🔴:** placeholder images. Real photos with good alt text would help image search and Discover.

## Key files

- `lib/seo.ts`: `pageMetadata`, `guideMetadata`, `robotsMetadata`, `verificationMetadata`, JSON-LD builders.
- `lib/seo-env.ts`: `isIndexable`, `canonicalRedirectHost` (also used by `next.config.ts`).
- `lib/sitemap.ts`, `app/sitemap.ts`, `app/robots.ts`.
- `lib/content/guides.ts`: `publicPages()`, the source of the sitemap.
- `lib/snan-calendar.ts`: `melaEventJsonLd`, `snanEventJsonLd`.
- `app/layout.tsx`: site-wide robots and verification.
- `app/not-found.tsx`: `noindex`.
- `next.config.ts`: `X-Robots-Tag` on `/api`, canonical-host redirect.
- `scripts/check-seo.ts` (`pnpm check:seo`) and `.env.example`.
