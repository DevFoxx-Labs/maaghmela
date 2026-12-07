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
  I --> D[A day at the Mela: pinned scroll story, 5 moments]
  D --> T[Story card · Calendar card · Map card]
  T --> P[Plan Your Visit: 4 guides + button]
  P --> B[Closing banner: Experience. Understand. Participate.]
  B --> F[Footer: links, legal, independent-guide note]
```

1. **Search:** the visitor types in the hero box and presses Enter. The browser opens `/search?q=…` with a plain form, so it works without JavaScript. It finds pages in the browser; see [site-search.md](site-search.md).
2. **Slideshow:** 5 photos cross-fade every 7 s. It pauses while the pointer is over it or a control has focus, and has a pause/play button and previous/next arrows. With "reduce motion" on, it doesn't autoplay. Only the first photo loads at first; the others load after the page has finished loading. The first photo has two versions: a tall (4:5) one for phones and a wide (16:9) one from 768 px; each device downloads only its own.

**Photos:** all home photos are AI-generated and illustrative (G-01). Masters (WebP) are in `assets/photos/home/`, built from the WebP originals in `assets/images/` by `python -I scripts/images/optimise-photos.py`; visitors get AVIF or WebP. The closing banner is served at quality 60 because it sits under a dark scrim. To change a picture, change its line in that script's `MAP`, rerun it, and update the alt text in `lib/i18n/messages/*.ts` if the picture now shows something else. Cards show a soft blurred preview while the photo loads.
3. **Discover menu (desktop):** opens a panel with the 4 worlds and 6 interests. Esc or a click outside closes it.
4. **Menu (mobile, under 1024 px):** the ☰ button opens a full-height side panel. Esc, ✕ or a tap outside closes it.
5. **Calendar card:** shows the Mela year from data (`lib/content/edition.ts`). If start and end dates are set, it shows the date range and works out the day count itself. Until then it shows **"Dates to be announced"**. "Key Bathing Dates" opens `/snan-dates` (see [visitor-guides.md](visitor-guides.md)).
6. **Story card:** shows "Read the story". When a video is added to the data it will show "Watch Story (m:ss)" (G-05).
7. **A day at the Mela:** as the visitor scrolls, the screen holds still while five moments of one winter day pass by: the first dip before sunrise, boats among the gulls, katha in the camps, crowds on the pontoon bridges at sunset, and evening aarti with floating lamps. A saffron "sun" line fills along the bottom. When they keep scrolling, the page moves on. With "reduce motion" on (or in an older browser) the same five moments are a simple grid of photo cards.

## Motion

The page is animated with **CSS only** (scroll-driven animations; no JavaScript library). Everything is in `app/motion.css`, and the rules are in DESIGN.md §7.

| Section | What moves as you scroll |
|---|---|
| Whole page | A thin saffron bar along the top fills as you scroll |
| Hero | Eyebrow, title, text and search arrive one after another on load; then, as you scroll, title and search rise and fade, the photo drifts slower and zooms a little; the active photo slowly zooms (Ken Burns); marigold petals drift down (half as many on phones) |
| Quick links | Items rise in one after another and their icons hop in; icons bounce on hover |
| Many worlds | Intro rises, the title appears word by word, cards rise in turn (and lift on hover), photos drift inside their frames; on phones the card in the middle of the row is full size and the others shrink back |
| Interest band | Chips slide in one by one (from the other side in Urdu/Kashmiri/Sindhi); a faint river ripple drifts behind |
| A day at the Mela | Pinned story (above) |
| Story / calendar / map | Cards tip up out of the page one after another; the portrait settles; the bells swing; three pins drop onto the map and send out a ripple; cards lift and photos zoom on hover |
| Plan your yatra | Title word by word, items rise, icons pop, a light sweeps across the Handbook button |
| Closing banner | Photo moves slower than the page; the headline rises word by word, then the line and button; a light sweeps across the button |

- **Pause:** the slideshow's pause button also stops the petals and the Ken Burns zoom. They are the only animations that run on their own; everything else follows the scrollbar.
- **Reduce motion / older browsers:** nothing is hidden, moved or pinned, there are no petals, and the page looks like the plain design.
- **All eyebrow rules** (the short line after a small heading) draw out as they come into view.
- **Changing it:** a heading animates word by word with `<SplitWords text={…} />`; a section opts in by adding a class (`mm-rise`, `mm-slide`, `mm-pop`, `mm-tilt`, `mm-shine`, plus `style={{ "--i": n }}` for the stagger). To add a moment to the day story, add an entry to `dayAtTheMela.moments` and `home.day.moments` in **every** language file, then change the `460vh` height and the `20%` step in `motion.css` (each moment = 100 % ÷ count).

## Switches

| Switch | Where | Off (default) | On |
|---|---|---|---|
| `FEATURE_ACCOUNTS` | env | No Sign In button | Sign In button in the header (only when exactly `true`) |
| `SITE_IS_OFFICIAL` | env | Footer says "An independent visitor guide…" | Note hidden |
| `SITE_ORG_NAME` | env | Footer shows "[Organisation name — to be confirmed]" | Real name |
| `locales[].available` | `lib/site-config.ts` | Static "EN" label | Language menu once 2+ locales are available |

## Rules and limits

- Mela dates are facts. Never type them in without the official notice; leave `startDate`/`endDate` as `null` until you have it.
- The search box accepts at most 120 characters (`maxLength`). `/search` is a static page that matches the query in the browser (capped at 120 characters and 8 words), so there is no server endpoint to rate-limit ([site-search.md](site-search.md)).
- Bright saffron `#D98A2B` is decorative only. Text uses `saffron-text`, icons use `saffron-icon` (contrast rule).
- Icons: Hugeicons free set only, through `components/ui/icon.tsx`.

## Data stored

None. The page doesn't use cookies, localStorage, analytics or third-party requests (checked: every request goes to the site's own host). Fonts are self-hosted by `next/font`.

## Web vs app vs admin

Web only for now. The same `lib/content/home.ts` data can feed a future `/api` for a mobile app.

## How to test by hand

- [ ] `pnpm build && pnpm start`, open `/`. The page loads, and the hero title and search show without waiting.
- [ ] Type in search and press Enter: the URL becomes `/search?q=…`.
- [ ] Phone (< 768 px): the first slide is the tall sadhu picture; desktop shows the wide Sangam sunrise. In DevTools → Network → Img, a phone loads only `hero-sangam-mobile`.
- [ ] Slideshow: wait 7 s and it advances. Hover and it stops. Press pause and it stays. Use the arrows and the counter changes (01/05 → 02/05).
- [ ] Turn on "reduce motion" in the OS and reload: no autoplay, no petals, nothing slides in, and "A day at the Mela" is a grid of cards.
- [ ] Scroll slowly from top to bottom: the progress bar fills; each section animates once as it enters; in "A day at the Mela" the screen holds while all five moments appear in order, then the page moves on.
- [ ] Press the slideshow pause button: the petals and the slow zoom stop too.
- [ ] Phone (390 px): the day captions and sun line sit above the bottom tab bar; the world-card row grows the middle card.
- [ ] Urdu (`/ur`): chips slide in from the left, the progress bar and sun line fill from the right.
- [ ] Desktop: Discover opens the panel; Esc closes it and focus returns to "Discover".
- [ ] At 390 px: ☰ opens the menu; Tab stays inside it; Esc closes it.
- [ ] Widths 320 / 390 / 768 / 1536: no sideways page scroll. The world cards and interest chips scroll sideways inside their own rows on mobile.
- [ ] Dark mode (OS setting): colours switch and text stays readable.
- [ ] Keyboard only: "Skip to content" appears on the first Tab, and every link and button shows a focus ring.

## Known limits / open gaps

G-01 AI-generated illustrative photos, no real photos yet 🟠 · G-02 logo · G-03 DPDP legal pages and cookie banner · G-04 Hindi · G-05 story video ·
G-06 font subsetting · G-07 CSP · G-09 test/CI gates · G-26 machine translations (incl. the day story) ·
G-28 motion not yet checked in Firefox/Safari, on a real phone or with Lighthouse. See [known-gaps.md](../known-gaps.md).

## Key files

| What | File |
|---|---|
| Page (section order) | `app/page.tsx` |
| Layout, fonts, skip link | `app/layout.tsx` |
| Design tokens, dark mode | `app/globals.css` |
| All landing-page animation | `app/motion.css` |
| Day story / petals | `components/home/day-at-the-mela.tsx`, `components/home/marigold-petals.tsx` |
| Day story text (23 languages) | `lib/i18n/messages/*.ts` → `home.day` |
| All home content and links | `lib/content/home.ts` |
| Site facts, flags, locales | `lib/site-config.ts` |
| Date range / day count | `lib/dates.ts` |
| Sections | `components/home/*` |
| Header, footer, menus, logo | `components/site/*` |
| Button, icon, eyebrow | `components/ui/*` |
| Image config, security headers | `next.config.ts` |
| Photos (masters, build script) | `assets/photos/home/`, `scripts/images/optimise-photos.py` |
| Hero art direction (phone/desktop picture) | `components/home/hero-carousel.tsx` (`ArtDirectedImage`) |
| Not-found page | `app/not-found.tsx` |
