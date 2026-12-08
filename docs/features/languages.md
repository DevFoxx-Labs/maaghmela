# Languages (English + 22 Indian languages)

_Last updated: 2026-12-06 · Change log: [2026-12-06 — Languages](../../changes/CHANGELOG.md)_

## What it does and why

Pilgrims come to Magh Mela from all over India. A visitor can read the website in **English
(default) or any of the 22 languages of the Eighth Schedule of the Constitution**:
हिन्दी, বাংলা, मराठी, తెలుగు, தமிழ், ગુજરાતી, اردو, ಕನ್ನಡ, ଓଡ଼ିଆ, മലയാളം, ਪੰਜਾਬੀ, অসমীয়া,
मैथिली, ᱥᱟᱱᱛᱟᱲᱤ (Santali, Ol Chiki), کٲشُر (Kashmiri), नेपाली, سنڌي (Sindhi), कोंकणी, डोगरी,
ꯃꯤꯇꯩꯂꯣꯟ (Manipuri, Meetei Mayek), बड़ो (Bodo), संस्कृतम्.

The language is chosen with the 🌐 button in the header. The site remembers the choice.

**What is translated today (phase 1):**
- header, phone menu, bottom tab bar, footer, cookie banner and Cookie preferences, 404 page;
- **the whole home page**.

**What is still English (phase 2):** the guide pages (Snan Parva Calendar, Kalpvas, Journey,
Etiquette, Safety Desk, Handbook), Sacred Sites, the Mela Atlas page text and the snan-day pages.
In another language these pages keep the translated menus and show a note in that language:
"This page is not available in தமிழ் yet, so it is shown in English." Legal notices exist in
English and Hindi; other languages see the English notice with a note that it is the one that applies.

## Who uses it

Every visitor (web). There is no app yet; the `/api/legal` JSON is unchanged (English + Hindi).

## How it works, step by step

```mermaid
flowchart LR
  V[Visitor opens /map] --> P{proxy.ts}
  P -- no mm_lang cookie --> R[rewrite to /en/map — URL stays /map]
  P -- mm_lang=ta and arriving from outside --> D[307 to /ta/map]
  P -- /en/map --> E[308 to /map]
  P -- /ta/map --> L[app/[lang] with lang=ta]
  R --> L
  L --> H[html lang=ta dir=ltr + Tamil fonts + Tamil menus]
```

1. **URLs.** English is at the plain URL (`/places`). Every other language puts its code first
   (`/ta/places`, `/ur`, `/hi/legal/privacy`). Page slugs stay English so links never break.
2. **The proxy** (`proxy.ts`, logic in `lib/i18n/routing.ts`) quietly rewrites English URLs to
   the internal `/en/...` so one page tree, `app/[lang]/`, serves all languages. `/en/...` typed by
   hand redirects (308) to the plain URL, so each page has one address.
3. **Choosing a language.** The 🌐 button opens a list of all 23 languages, each in its own script
   with the English name under it. Tapping one:
   - saves `mm_lang=<code>` in a cookie (12 months, strictly necessary, set only on this tap);
   - opens **the same page** in that language (full page load, so the right fonts and direction load).
4. **Coming back.** If the visitor later *arrives* (bookmark, search result, shared link) on an
   English URL, the proxy sends them to the same page in their remembered language (307). Clicks
   inside the site are never redirected, so "Read in English" on a legal page still works.
   Search engines send no cookie, so they always see the URL they asked for.
5. **Rendering.** The root layout (`app/[lang]/layout.tsx`) sets `<html lang dir data-script>`,
   loads the UI text for that language on the server (`lib/i18n/messages/<code>.ts`) and
   passes it to the header, footer, tab bar, home page and cookie banner. Links made with
   `@/components/i18n/link` keep the visitor in their language (`/places` → `/ta/places`).
6. **Right-to-left.** Urdu, Kashmiri and Sindhi get `dir="rtl"`. Layout uses logical spacing
   (`ms-`/`me-`/`ps-`/`pe-`/`start`/`end`), so it mirrors on its own; arrow icons flip (`.flip-rtl`).
7. **Fonts.** Latin fonts (Libre Caslon + Mukta) are preloaded on every page. Each other script has a
   Noto pair (Devanagari keeps Mukta + Tiro) that is **not preloaded** and only switched on for its own
   languages, so English pages never download Indic fonts and a Tamil page downloads only Tamil.
   Non-Latin pages get +0.1 line height (Nastaliq more) and no letter-spacing on small capitals.

## On/off switches

- Language list, review state and search indexing per language: `lib/i18n/locales.ts`
  (`reviewed`, `index`). No feature flag; the switcher is always on.
- **Search indexing fails closed:** only English and Hindi are indexed. Every other language is
  `noindex, follow` until a native speaker has reviewed it and the owner sets `reviewed: true,
  index: true`. Pages that are not translated (guides in Tamil) are always `noindex` with their
  canonical on the English page, so Google never sees duplicate English text.

## Rules and limits

- Translations of the UI are **machine-assisted** and marked on every translated page: "This
  {language} translation was made with machine help and is waiting for review by a native speaker."
  The note disappears when `reviewed: true` is set for that language.
- Translators keep every key and `{placeholder}`; `pnpm check:i18n` fails otherwise.
- New UI text goes into `lib/i18n/messages/en.ts` **and all 22 other files in the same change**.
- Never use `next/link` directly in pages/components (the check fails): use `@/components/i18n/link`.
- Dates use the language's locale (`Intl`, e.g. `ta-IN`); numbers stay as written.
- Structured data (JSON-LD) is published on the English home page only.

## Data stored (DPDP)

| What | Where | Why | How long |
|---|---|---|---|
| `mm_lang` cookie: the code of the chosen language (e.g. `ta`) | Visitor's browser only | Open the site in that language next time | 12 months, or until another language is picked / cookies cleared |

Strictly necessary (delivers what the visitor asked for), so no consent banner. Listed in the
cookie registry → Cookie Policy table, and in the Privacy Notice (EN + HI) data table. Not personal
data on its own; never sent anywhere but our own server with each request. Invalid values are ignored.

## Web vs app vs admin

Web only. No admin. The apps (later) should read the same `lib/i18n/messages` keys.

## How to test by hand

- [ ] `/` is English; 🌐 shows "English". Pick தமிழ் → you land on `/ta`, menus and home page in Tamil, note "awaiting review" at the top.
- [ ] Open `/places` in a new tab → redirected to `/ta/places`; menus Tamil, content English with the "not available in தமிழ் yet" note.
- [ ] Pick English again → `/places` stays English on the next visit.
- [ ] `/ur` reads right-to-left; arrows point the other way; no sideways scroll at 320 px.
- [ ] `/hi/legal/privacy` → "Read in English" opens the English notice even with Hindi remembered.
- [ ] `/en/map` → redirects to `/map`. `/ta/nothing` → 404 page in Tamil.
- [ ] View source of `/ta`: `<html lang="ta">`, `noindex`; `/hi`: indexable, hreflang en/hi/x-default.
- [ ] Network tab on `/`: no Tamil/Bengali/Urdu font files requested.

## Known limits / open gaps

- **G-25 🟠** Since 2026-12-08 every **safety and essentials page is in Hindi**: Help, Someone is lost, Family card, the Snan calendar and all six snan pages, Essentials, Etiquette, Journey and Kalpvas (12 guide pages plus the two safety pages). Still English only: place pages, the map page text, Stays, Discover, People (already in Hindi), Chronicles and the other 21 languages.

### Translating a guide page (WP-04, since 2026-12-08)

1. Create `lib/content/hi/<page>.ts` exporting a full `Guide` for the same `path` (start from `{ ...englishGuide }`). Keep the same section ids in the same order, the same block types and list lengths, the same slots, the same links and the same helpline numbers.
2. Register it in `lib/content/guide-i18n.ts` (`translations[path]`, `reviewed: false`).
3. In the page, use `LocalizedGuidePage` and `localizedGuideMetadata` (`components/guide/localized-guide-page.tsx`). Give slots as `slots={(lang) => ({ … })}` so slot components can show their own text in that language (see `app/[lang]/snan-dates/page.tsx`). Related links get Hindi labels from `lib/content/hi/related.ts` (`relatedInHindi`), which fails the build if a link has no Hindi label.
4. `pnpm check:facilities` fails on any structural drift (ids, blocks, links, numbers, FAQ count, English headings left in). The sitemap then lists the Hindi URL with hreflang, and `/hi/<page>` gets its own canonical.
5. After a native-speaker review, set `reviewed: true` and record it in the change log.
- **G-26 🟠** All 22 translations are machine-assisted; native-speaker review needed before they are
  indexed. Lowest confidence: Bodo, Kashmiri, Manipuri, Santali, Sindhi (then Dogri, Konkani).
- **G-03** Legal notices: Hindi needs a translator's review; other languages are not planned
  until a lawyer-approved text exists.
- **G-06** Fonts still come from `next/font/google` (self-hosted at build), not trimmed files.
- Global (non-Indian) languages are not added yet; adding one = a `LOCALES` row + a message file + a font if new script.

## Key files

| Area | Files |
|---|---|
| Language list | `lib/i18n/locales.ts` |
| UI text | `lib/i18n/messages/en.ts` (source) + 22 files, loader `lib/i18n/messages/index.ts` |
| Routing | `proxy.ts`, `lib/i18n/routing.ts`, `lib/i18n/paths.ts` |
| Server access | `lib/i18n/server.ts` (`getI18n()` via `next/root-params`) |
| Client | `components/i18n/locale-provider.tsx`, `components/i18n/link.tsx`, `components/site/language-switcher.tsx`, `lib/i18n/remember-locale.ts` |
| Notes | `components/i18n/translation-notes.tsx` |
| Fonts / CSS | `lib/i18n/fonts.ts`, `app/globals.css` (script rules) |
| Pages | `app/[lang]/**` (root layout, not-found, `[...missing]`) |
| SEO | `lib/seo.ts` (`pageMetadata` `lang` + `translated`), `lib/sitemap.ts` |
| Checks | `pnpm check:i18n` (`scripts/check-i18n.ts`), `scripts/i18n-compare.ts <code>` |
