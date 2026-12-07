# Site search

_Last updated: 2026-12-07 · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md) (entry "2026-12-07 — All linked pages built (no more 404s)") · Related: [discover-and-chronicles.md](discover-and-chronicles.md), [seo-and-search-console.md](seo-and-search-console.md)_

## What it does and why

The search box on the home page and the 🔍 in the header open `/search`. It finds the site's pages:
- guides, snan days and sacred sites;
- akharas, People profiles, interests and Chronicles;
- the main sections.

It works with English and Hindi words: "मौनी" finds Mauni Amavasya.

## Who uses it

Visitors, on any page. No account.

## How it works

```mermaid
flowchart LR
  B[next build] -->|reads lib/content registry| I[Search index: title, description, headings, Hindi names]
  I --> P[/search page, static HTML + index/]
  V[Visitor types words, presses Enter] -->|GET /search?q=…| P
  P -->|browser matches q against the index| R[Results list]
```

1. **At build time** `buildSearchIndex()` (`lib/search.ts`) lists every page from the same registry as the sitemap. Each entry holds:
   - the title and description;
   - the section headings;
   - Hindi names where the page has them.

   The index has 86 entries, about 37 KB of text, and is sent with the page.
2. The visitor submits the form. It is a plain GET to the same URL, so it works without JavaScript and keeps the language prefix.
3. **In the browser**, `components/search/site-search.tsx` reads `?q=` and matches it (`lib/search-match.ts`):
   - the query is cut to 120 characters and at most 8 words;
   - Latin accents are dropped and other spellings are mapped (Kalpavas → Kalpvas, Allahabad → Prayagraj, Shahi → Amrit, plurals);
   - **every word must match**;
   - a match in the title counts most; the top 30 results are shown.
4. With no query, or no results, the page shows popular pages.

**The query is never processed by our code on the server.** The page is static, so there is no search endpoint to abuse or rate-limit. Like any URL, the address with `?q=` appears in the host's technical logs. The Privacy Notice already lists "words you type in the search box" with the technical logs.

## Search engines

`/search` is `noindex, follow` and is left out of the sitemap, because Google asks sites not to index their own search results. The links on it are still followed.

## Rules and limits

- The match is on words: no typo tolerance and no ranking by popularity.
- Text is rendered by React (escaped). A query like `<script>` is just words.
- Without JavaScript, the form shows but the results don't; a note says so.
- New pages appear in search automatically once they are added to `lib/content/guides.ts`.

## Data stored

None by us. The search words reach only the hosting provider's access logs, as part of the URL (Privacy Notice: technical data, kept for `logRetentionDays`).

## How to test it by hand

- [ ] Home hero: type "kalpavas" and press Enter. The Kalpvas guide is first.
- [ ] `/search?q=where to stay` shows Camps & Stays.
- [ ] `/search?q=मौनी` shows Mauni Amavasya.
- [ ] `/search?q=zzzz` shows "No results" and popular pages.
- [ ] View source of `/search`: `noindex, follow`. `/sitemap.xml` has no `/search`.
- [ ] DevTools → Network: typing and searching makes no request other than the page itself.

## Key files

- `lib/search.ts`: index builder (server/build only).
- `lib/search-match.ts`: matching (browser; no content imports, so the bundle stays small).
- `components/search/site-search.tsx`, `app/[lang]/search/page.tsx`.
- Tests: `scripts/check-content.ts` ("search: …", "search index: …").
