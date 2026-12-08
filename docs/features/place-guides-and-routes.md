# Long place guides, route maps and the Magh Mela guide

_Last updated: 2026-12-08 · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md) (entry "2026-12-08 — Long guides for Search Console queries") · Related: [mela-map.md](mela-map.md), [seo-and-search-console.md](seo-and-search-console.md), [visitor-guides.md](visitor-guides.md)_

## What it does and why

Google Search Console showed the site appearing for four searches without anyone clicking:

| Search | Page that now answers it |
|---|---|
| alopi mata temple | `/places/alopi-devi-mandir` |
| nagvasuki mandir prayagraj location | `/places/nagvasuki-mandir` |
| sangam mela prayagraj | `/places/triveni-sangam` |
| magh mela in prayagraj | `/discover/magh-mela-prayagraj` (new) |

The old pages were a few lines long. Each now has a full guide of about 2,000–2,900 words. The guide covers:
- the history and legends;
- rituals and festivals;
- timings advice;
- nearby places;
- a key-facts table;
- 11–12 questions and answers, sent to Google as FAQ data.

The three place pages also show **where the place is, directly on the page**. That block has:
- the address and a note on how exact the pin is;
- a **map** with the place's pin and a **route line** from a station, bus stand, airport or the Sangam (pick the start point with the buttons);
- **Show where I am**: the visitor's own dot, with the straight-line distance and direction ("about 1.2 km, to your north-east");
- **written step-by-step directions** for each route, shown on the page without any click;
- the **Directions in Google Maps** button, which opens Google Maps in a new tab.

## Who uses it

- **Pilgrims and visitors**, mostly on phones and often arriving from Google.
- **The editor** keeps the texts and the routes up to date.

## How it works

```mermaid
flowchart LR
  E[Editor runs scripts/map/place-routes.ts] -->|fixed start + end points only| O[OSRM on OpenStreetMap data<br/>routing.openstreetmap.de]
  O --> F[lib/map/place-routes.ts<br/>route lines + km + road names]
  T[lib/content/place-details/*.ts<br/>text, FAQs, written directions] --> P[/places/slug page]
  F --> P
  P --> H[Server HTML: text, address, written routes]
  H -->|map scrolls near the screen| M[MapLibre + our own tiles<br/>pin + route line]
  M -->|Show where I am| G[Browser location, stays on phone]
```

1. **Routes are built once by the editor, not by visitors.**
   - `node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/map/place-routes.ts` asks the free FOSSGIS routing server for each route.
   - It sends only the fixed start and end coordinates in the script. No visitor data is sent.
   - It writes `lib/map/place-routes.ts`, which holds simplified lines, distances in km and the road names used.
2. **The editor writes the step-by-step text** in each place file (`directions`), using the road names the script printed.
3. **The page is server-rendered.** Text, address and written routes arrive as normal HTML, so they work without the map and Google can read them.
4. **The map loads only when it scrolls near the screen.** MapLibre and our self-hosted tiles are the same as on `/map`, so no third party is involved. The page's first load stays light.
5. **Show where I am** uses the browser's location permission. The position is used only on the phone and is never sent to us.
6. **The Magh Mela guide** (`lib/content/magh-mela-guide.ts`):
   - It is a normal guide page. Its dates and snan table are built from `lib/content/edition.ts`, so nothing is typed twice.
   - It says "provisional" while `bathingDatesStatus` is provisional.
   - It is linked from the `/discover` lead and is the first card on `/guides`.

## Switches

None. A place gets the long guide automatically when it has an entry in `lib/content/place-details/index.ts`. Places without one keep the short page.

## Rules and limits

- **Facts:** only from the sources listed on each page. Legends are written as tradition ("devotees believe…").
  - **Contested claims show both sides.** Alopi Devi's Shakti Peeth claim is set against Lalita Devi's, and the two stories of who rebuilt Nagvasuki are both given.
- **Never typed as fact:**
  - opening hours, aarti times and fees (sources disagree, so pages say "check locally");
  - boat fares (no official notice);
  - Mela dates (they come from `edition.ts`).
  - `check:content` fails if a `₹` amount appears in a long place guide.
- **Pins:**
  - Nagvasuki now uses its OpenStreetMap position (node 11694433676).
  - Alopi Devi is not in OpenStreetMap. Its pin comes from a published temple listing and matches kumbh.gov.in ("about 3 km north-west of the Sangam"). It stays `coordsSource: "estimate"` until checked on the ground (G-20).
  - The schema still has no `geo` until a person checks the coordinates.
- **Routes:**
  - They ignore Mela-time diversions and one-way rules. The page says so under the directions.
  - Re-run the script when a pin moves.
- **Stations:** "Prayagraj Sangam" (formerly Prayag Ghat) and "Daraganj" are two different stations. The routes start from Prayagraj Sangam.
- **Checks** (`pnpm check:content`):
  - every long guide is for a real place and has exactly one location slot;
  - every written direction has a matching route, and every route stays inside Prayagraj;
  - all sources are https links.

## Data stored

None on our side, and no cookies or storage. The visitor's location never leaves the phone. Route data is public OpenStreetMap data (ODbL), credited under each map.

## Web vs app vs admin

- **Web:** everything above.
- **App:** not yet. The same content could be served through the content API later.
- **Admin:** none.

## How to test by hand

1. Open `/places/nagvasuki-mandir` on a phone (360 px). The map pin should sit on the Ganga bank at north Daraganj.
2. Tap each route button. The line and the start pin should change, and the map should fit the route.
3. Tap **Show where I am**, allow location, and read the distance/direction line. Then refuse permission and confirm a clear message appears.
4. Turn off JavaScript. The address, written directions and Google Maps button should still be there.
5. Switch dark mode. The map style should follow and the route line should stay visible.
6. `/discover/magh-mela-prayagraj`: the snan table should show "(provisional)" while the dates are provisional.
7. `pnpm check`: all suites should pass.

## Known limits and gaps

- **G-20:** the Alopi Devi pin is an estimate. Check it on the ground.
- **G-35:** written directions are edited by hand from road names. Check them once in person.
- Guides are English only (G-25).

## Key files

- `lib/content/place-details/` (`types.ts`, `index.ts`, `triveni-sangam.ts`, `alopi-devi-mandir.ts`, `nagvasuki-mandir.ts`)
- `lib/content/place-guide.ts`
- `lib/content/magh-mela-guide.ts`
- `app/[lang]/discover/magh-mela-prayagraj/page.tsx`
- `app/[lang]/places/[slug]/page.tsx`
- `components/guide/place-location.tsx`
- `components/map/place-route-map.tsx`
- `scripts/map/place-routes.ts` → `lib/map/place-routes.ts`
- Checks: `scripts/check-content.ts`
