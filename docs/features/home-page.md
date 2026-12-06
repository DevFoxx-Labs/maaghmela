# Home page

_Last updated: 2026-12-06 · Design: [docs/design/DESIGN.md](../design/DESIGN.md) §4 · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md)_

## What it does and why

The home page is the front door of the Magh Mela guide. In a few seconds a visitor should see what the Mela is,
be able to search, and pick a path: explore the places and traditions, read stories, check dates, open the map,
or plan a visit. It is a read-only page. It collects no personal data and sets no cookies.

## Who uses it

- **Visitors** (pilgrims, tourists, researchers) on phone or desktop, with or without signing in. There are no accounts yet.
- There is **no admin or app** version yet. Content is edited in code (`lib/content/home.ts`) until a CMS exists.

## What the visitor sees, top to bottom

```mermaid
flowchart TD
  H[Header: logo · Discover menu · Sacred Sites · Mela Atlas · People · Chronicles · Living Rituals · Handbook · search · EN · Snan Parva pill] --> Hero
  Hero[Hero slideshow: title, search box, location, slide controls] --> Q[6 quick links]
  Q --> W[The many worlds: intro + 4 cards]
  W --> I[Explore by Interest: green band, 6 chips]
  I --> T[Story card · Calendar card · Map card]
  T --> P[Plan Your Visit: 4 guides + button]
  P --> B[Closing banner: Experience. Understand. Participate.]
  B --> F[Footer: links, legal, independent-guide note]
```

1. **Search:** the visitor types in the hero box and presses Enter. The browser opens `/search?q=…` with a plain form, so it works without JavaScript. The `/search` page is not built yet (G-08).
2. **Slideshow:** 5 photos cross-fade every 7 s. It pauses while the pointer is over it or a control has focus, and has a pause/play button and previous/next arrows. With "reduce motion" on, it doesn't autoplay. Only the first photo loads at first; the others load after the page has finished loading.
3. **Discover menu (desktop):** opens a panel with the 4 worlds and 6 interests. Esc or a click outside closes it.
4. **Menu (mobile, under 1024 px):** the ☰ button opens a full-height side panel. Esc, ✕ or a tap outside closes it.
5. **Calendar card:** shows the Mela year from data (`lib/content/edition.ts`). If start and end dates are set, it shows the date range and works out the day count itself. Until then it shows **"Dates to be announced"**. "Key Bathing Dates" opens `/snan-dates` (see [visitor-guides.md](visitor-guides.md)).
6. **Story card:** shows "Read the story". When a video is added to the data it will show "Watch Story (m:ss)" (G-05).

## Switches

| Switch | Where | Off (default) | On |
|---|---|---|---|
| `FEATURE_ACCOUNTS` | env | No Sign In button | Sign In button in the header (only when exactly `true`) |
| `SITE_IS_OFFICIAL` | env | Footer says "An independent visitor guide…" | Note hidden |
| `SITE_ORG_NAME` | env | Footer shows "[Organisation name — to be confirmed]" | Real name |
| `locales[].available` | `lib/site-config.ts` | Static "EN" label | Language menu once 2+ locales are available |

## Rules and limits

- Mela dates are facts. Never type them in without the official notice; leave `startDate`/`endDate` as `null` until you have it.
- The search box accepts at most 120 characters (`maxLength`). The server-side validation and rate limit belong to `/search` when it is built.
- Bright saffron `#D98A2B` is decorative only. Text uses `saffron-text`, icons use `saffron-icon` (contrast rule).
- Icons: Hugeicons free set only, through `components/ui/icon.tsx`.

## Data stored

None. The page doesn't use cookies, localStorage, analytics or third-party requests (checked: every request goes to the site's own host). Fonts are self-hosted by `next/font`.

## Web vs app vs admin

Web only for now. The same `lib/content/home.ts` data can feed a future `/api` for a mobile app.

## How to test by hand

- [ ] `pnpm build && pnpm start`, open `/`. The page loads, and the hero title and search show without waiting.
- [ ] Type in search and press Enter: the URL becomes `/search?q=…`.
- [ ] Slideshow: wait 7 s and it advances. Hover and it stops. Press pause and it stays. Use the arrows and the counter changes (01/05 → 02/05).
- [ ] Turn on "reduce motion" in the OS and reload: no autoplay.
- [ ] Desktop: Discover opens the panel; Esc closes it and focus returns to "Discover".
- [ ] At 390 px: ☰ opens the menu; Tab stays inside it; Esc closes it.
- [ ] Widths 320 / 390 / 768 / 1536: no sideways page scroll. The world cards and interest chips scroll sideways inside their own rows on mobile.
- [ ] Dark mode (OS setting): colours switch and text stays readable.
- [ ] Keyboard only: "Skip to content" appears on the first Tab, and every link and button shows a focus ring.

## Known limits / open gaps

G-01 placeholder images 🔴 · G-02 logo · G-03 DPDP legal pages and cookie banner · G-04 Hindi · G-05 story video ·
G-06 font subsetting · G-07 CSP · G-08 linked sections not built · G-09 test/CI gates. See [known-gaps.md](../known-gaps.md).

## Key files

| What | File |
|---|---|
| Page (section order) | `app/page.tsx` |
| Layout, fonts, skip link | `app/layout.tsx` |
| Design tokens, dark mode | `app/globals.css` |
| All home content and links | `lib/content/home.ts` |
| Site facts, flags, locales | `lib/site-config.ts` |
| Date range / day count | `lib/dates.ts` |
| Sections | `components/home/*` |
| Header, footer, menus, logo | `components/site/*` |
| Button, icon, eyebrow | `components/ui/*` |
| Image config, security headers | `next.config.ts` |
| Not-found page | `app/not-found.tsx` |
