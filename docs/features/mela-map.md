# Mela map

_Last updated: 2026-12-06 · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md) (entry "2026-12-06 — Mela map") · Planning: [docs/research/maghmela-com-analysis.md](../research/maghmela-com-analysis.md) (B1, B4)_

## What it does and why

`/map` is an interactive map of the Magh Mela area: the Sangam, ghats, temples, railway and bus stations, and the airport. It solves three problems pilgrims have in the crowd:

1. **"Where is it?"**: pins for each place, a details card, and **Directions** in Google Maps.
2. **"Where am I?"**: a blue dot for your own position (it stays on your phone).
3. **"How do I get back to my tent?"**: save **My camp** once (with a label such as "Sector 4, Block C, Tent 17"). From then on the map says how far it is and which way to walk ("about 2.1 km to the south-east"), with an arrow. You can **share the camp with family** through WhatsApp/SMS from your phone's share sheet.

The map uses **our own copy of OpenStreetMap data**, served from our website. No map company sees our visitors, no cookie is set, and no consent banner is needed.

**How visitors reach it:** the **Map** tab in the phone bottom bar (it replaced Places on 2026-12-06 and is also highlighted on `/places` pages), "Mela map" in the header and footer, and the link on `/places`. The map page links back to `/places` under its intro.

## Who uses it

- **Pilgrims and visitors** on phones (main case), before and during the Mela.
- **The owner/editor** updates the map data once a year and adds the official Mela layout when it is published.

## Flow

```mermaid
flowchart TD
  V[Visitor opens /map] --> H[Server HTML: title, filters, list of places]
  H --> L[After paint: browser loads the map library + our tiles]
  L --> M[Map with pins]
  M -->|tap pin / Show on map| D[Details card: Directions, About]
  M -->|Show where I am| G[Browser asks permission → blue dot, on the phone only]
  M -->|Pick on the map / I'm at my camp now| C[Label → Save → localStorage on the phone]
  G & C --> A[Camp card: distance + direction arrow]
  C -->|Share with family| S[Phone share sheet or Copy message]
```

Step by step:

1. **Open the page.** The title, filter buttons and the full list of places arrive as normal HTML, so they show at once and work without the map (on old phones, weak networks or for screen readers). The map shows "Loading the map…" until it is ready.
2. **The map loads after the page is visible.** The browser downloads the map library (about 300 KB) and the map pieces ("tiles") for the area in view, all from our own site.
3. **Filters** (Sangam, Ghats, Temples, Railway stations, Bus stations, Airport) switch pins and list items on and off without reloading.
4. **Tap a pin** (or "Show on map" in the list). A card opens over the map with the name in English and Hindi, a one-line description, **Directions** (Google Maps, searching by the place *name*), and a link to our page about it. It also says where the pin's position comes from.
5. **Show where I am.** The browser asks for permission. The map follows you as a blue dot with its accuracy. If you are far from Prayagraj, it says so instead. **Nothing is sent to us.** Tap again to stop.
6. **My camp.**
   - Save it by tapping **Pick on the map** and then the spot, or, if your location is on, with **I'm at my camp now**.
   - Add an optional label and tap **Save as my camp**.
   - The camp is kept only in this browser on this phone (`localStorage` key `mm_map_camp`).
   - With your location on, the card shows the distance and direction with an arrow (north is up; the map doesn't rotate).
   - **Share with family** opens the phone's share sheet, or shows the message with **Copy**.
   - **Move** places it again; **Remove my camp** asks "Remove the saved camp?" and deletes it.
7. **Not on the map yet** box: sectors, pontoon bridges, toilets, medical camps, police posts, lost & found centres and parking. These come only from the official 2027 layout (G-22).
8. **Before a snan day** tips, and a line to **112 / Help & SOS**.

## Where it is switched on/off

There is no flag. The page is public, has no personal data on our side, and no third party. To change the map data, see "Updating the map data" below.

## Rules and limits

- **Pins are approximate.**
  - Positions marked `osm` come from OpenStreetMap: Sangam nose, Bade Hanuman, Akshayvat, Shankar Viman Mandapam, the stations, the bus stands and the airport.
  - Positions marked `estimate` are ours: Saraswati Ghat, Mankameshwar, Alopi Devi and Nagvasuki.
  - None has been checked on the ground yet (G-20).
  - Directions never use our coordinates; they search Google Maps by name.
- **No Mela facilities from other websites.** Sectors, bridges, toilets and the like are added only from the official Mela layout.
- The map covers 81.72–81.98 °E, 25.34–25.53 °N, from Phaphamau to Chheoki and from the airport to Jhusi. You can't pan outside it.
- Tiles exist for zoom 10–15. Closer zoom (up to 18) enlarges the zoom-15 tiles.
- The map has no text labels of its own (that would need font files). Every name a visitor needs is one of our pins or a river label.
- Distances are straight-line ("about 450 m", "about 1.3 km"). On snan days routes are longer and some bridges are one-way; the page says so.
- The camp label is plain text, at most 80 characters. Control and direction-override characters are removed, and React renders it as text.
- Anything read back from storage is checked again: it must be a real position inside the map area, or it is ignored.

## Data stored (DPDP)

| Data | Where | How long |
|---|---|---|
| Your position (only after "Show where I am") | Only in the browser tab | Not stored; gone when you stop or leave the page |
| My camp (position + optional label) | Only this browser's `localStorage` (`mm_map_camp`) | Until you remove it or clear browser data. We never receive a copy |
| Technical request logs for page and tile files | Our host | As in the Privacy Notice (`logRetentionDays`) |

- The Privacy Notice (EN + HI) row for location now covers the map, and a new row covers "My camp".
- The Cookie Policy table lists `mm_map_camp` as strictly necessary device storage. It is set only when the visitor taps Save, for a feature they asked for, so no consent banner is needed.
- The notice version stays `2026-12-06` because the notice is still an unpublished draft created today (same reasoning as the earlier change).

## Web vs app vs admin

Web only. The pins (`lib/map/points.ts`) and the camp rules (`lib/map/camp-store.ts`) are plain TypeScript, so a future app or `/api/map` can reuse them.

## Updating the map data (once a year, or when OSM improves)

1. Pick a build date from `https://build-metadata.protomaps.dev/builds.json` (the `key` without `.pmtiles`).
2. `pnpm map:tiles <yyyymmdd>`. This downloads only the Prayagraj area (about 700 tiles, about 9 MB) into `public/map-tiles/<yyyymmdd>/`. It also writes a report of the OSM positions of temples, stations and ghats to `scripts/map/out/` (not committed), which helps check the pins.
3. Set `MAP_TILES.build` and `dataDate` in `lib/map/config.ts`, then delete the old `public/map-tiles/<old>/` folder.
4. After upgrading `maplibre-gl`, run `pnpm map:worker` and set `MAPLIBRE_VERSION`.
5. Run `pnpm check:map`.

## How to test it by hand

- [ ] `/map` on a phone (or 390 px): the title and filters appear at once, then the map. Pins show; names appear when zoomed in.
- [ ] Tap a pin: the card opens over the map. **Directions** opens Google Maps with the place name. **About this place** opens our page. ✕ closes the card.
- [ ] Switch off "Temples": temple pins and list items disappear. Switch it on again.
- [ ] **Show where I am**: the permission prompt appears. Allow it: a blue dot and "Accurate to about … m". Refuse: a clear message.
- [ ] **Pick on the map** → tap a spot → label "Tent 12" → **Save as my camp**: the tent pin appears. Reload: it is still there. With location on: distance, direction and arrow.
- [ ] **Share with family**: share sheet on phones; on desktop the message with **Copy**.
- [ ] **Remove my camp** → **Yes, remove**: the pin and card are gone. DevTools → Application → Local Storage: `mm_map_camp` is gone.
- [ ] DevTools → Network: every request goes to our own site. Nothing goes to any map company, font host or analytics service. (The Google Maps link is only a link.)
- [ ] Turn off WebGL (or use a very old browser): the message "The map could not load…" appears and the list still works.
- [ ] Dark mode: dark map colours, readable river names and pins.
- [ ] 320 px wide: no sideways scrolling.
- [ ] Keyboard: Tab reaches the filters, the map (arrow keys pan, +/- zoom), the pins and the list.

## Known limits / open gaps

- **G-22** 🟠: no Mela facilities yet; they wait for the official 2027 layout. Since 2026-12-08 the Atlas is ready for them: four facility filters (Help & lost and found, Medical, Water & toilets, Parking & bridges) with maroon pins and a "Mela facilities" list group appear as soon as `lib/facilities/data.ts` has items, and `/map?f=<id>` opens a facility's pin. See [mela-facilities.md](mela-facilities.md).
- **G-20** 🟠: pin positions are not yet checked on the ground. Four are our own estimates.
- **G-23** 🟡: no offline mode. The browser cache keeps tiles that were viewed, but there is no service worker to save the whole area in advance.
- **G-24** 🟡: the site's shared initial JS (about 184 KB gz) is above the 170 KB budget before any map code. The map adds about 10 KB to the first load; maplibre (about 300 KB) loads afterwards.
- **G-07** 🟠: when the CSP is added, the map needs `worker-src 'self' blob:`, `img-src 'self' data: blob:` and `connect-src 'self'`.

## Key files

| What | Where |
|---|---|
| Page | `app/map/page.tsx` |
| Map, filters, camp, list | `components/map/mela-map-explorer.tsx` |
| Pins + categories | `lib/map/points.ts` (places come from `lib/content/places.ts`) |
| Map area, zooms | `lib/map/bounds.ts` |
| Tile build, worker, attribution, SEO text | `lib/map/config.ts` |
| Map colours (light/dark) | `lib/map/style.ts` |
| My camp storage | `lib/map/camp-store.ts` (key in `lib/consent/cookie-registry.ts`) |
| Direction helpers | `lib/geo.ts` (`bearingDeg`, `compassWord`, `walkDistance`, `insideBounds`) |
| Share text | `lib/location-message.ts` (`campMessage`) |
| Tile + worker scripts | `scripts/map/extract-tiles.ts`, `scripts/map/mvt-points.ts`, `scripts/map/copy-worker.ts` |
| Checks | `scripts/check-map.ts` (`pnpm check:map`) |
| Cache headers | `next.config.ts` (`/map-tiles/*`, `/map-assets/*` immutable) |
