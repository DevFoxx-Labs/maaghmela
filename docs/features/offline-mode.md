# Offline mode (works without signal)

_Last updated 2026-12-08 · Plan item WP-01 · Change log: [2026-12-08 — Week 2](../../changes/CHANGELOG.md)_

## What it does and why

Mobile networks in the Mela area fail exactly when people need help most: on snan days, in the crowd, by the river (problems D15, I16, N05, N06). This feature saves the most important pages **on the visitor's phone**. They keep opening with **no signal at all**:

- **The essential pack** is saved automatically on the first visit, in the visitor's language: Help & SOS (with the "Who to call" cards), snan dates and the six snan-day pages, the Mela Atlas page, On-Ground Essentials, Etiquette & Packing, Journey to Prayagraj, Camps & Stays, Kalpvas, the home page and an "offline" page.
- **"Save map for offline"** on the Mela Atlas downloads the whole Mela-area map (about 8.8 MB, size shown first). The map then draws without signal.
- **Every other page the visitor opens** is also kept (up to 120 pages), so what they read last night still opens today.
- **An honest banner** says so when a page comes from the phone's copy: "You're offline. This page was saved on 14 Jan, 9:20 am." It has a **112** button.
- A page that was never saved shows the **offline page**: a big 112 button and links to the pages that work offline.

The site can also be **installed** to the home screen (it already had a web app manifest), and opens like an app.

## Who uses it

- **Pilgrims and visitors:** nothing to do. Open the site once with signal; tap "Save map for offline" before a snan day.
- **The owner and editors:** nothing day-to-day. Pages refresh themselves on the next visit with signal.
- **Developers:** see "Rules" and "Key files" below.

## How it works

```mermaid
flowchart TD
  V[Visitor opens any page with signal] --> R[Page loads normally]
  R --> I[After load, when the phone is idle:<br/>register the offline helper sw.js]
  I --> P[Helper saves the essential pack<br/>in this language + the files they need]
  P --> N[Next visits]
  N --> Q{Network answers<br/>within 4 s?}
  Q -- yes --> F[Fresh page, and the saved copy is updated]
  Q -- no / no signal --> S{Saved copy?}
  S -- yes --> C[Saved page + banner 'saved on …' + 112]
  S -- no --> O[Offline page: 112 + links to saved pages]
  M[Tap 'Save map for offline' on the Atlas] --> T[Helper downloads all map tiles<br/>progress bar, 'Map saved on this phone']
```

**Step by step for a visitor:**
1. They open the site with signal. Nothing visible happens. After the page has loaded and the phone is idle, the browser's offline helper (a "service worker") starts and quietly saves the essential pages (about 1–3 MB).
2. On the Mela Atlas they see "Use the map without signal" with the size. They tap **Save map for offline**, a progress bar runs, and it ends with "Map saved on this phone". **Remove saved map** frees the space.
3. In the crowd with no signal they open the site or the home-screen icon. Saved pages open after at most 4 seconds of waiting for the network, with the banner. Links between saved pages work. Phone numbers are normal `tel:` links, which work without data.
4. When the signal is back, the next visit shows fresh pages and updates the copy.

**What the server does:** nothing new. The helper and its list (`/offline-manifest.json`: map tile list and size, limits, languages) are static files. No visitor data is sent or stored.

## Switches

| What | Where | Effect |
|---|---|---|
| Pages in the essential pack | `lib/offline/config.ts` `essentialPaths()` | Add the lost-person page and family card here when WP-02/WP-03 ship |
| Wait for network before showing the copy | `PAGE_NETWORK_TIMEOUT_MS` (4 s) | Lower = faster offline fallback, but on very slow networks older copies show more often |
| Re-download the essential pack | `ESSENTIALS_REFRESH_HOURS` (12 h) | Pages also refresh on every visit |
| Size limits | `CACHE_LIMITS` (120 pages, 600 files, 80 images) | Oldest items are removed first |
| New map build | `pnpm map:tiles <build>`, then `pnpm map:tile-index`, update `MAP_TILES` | The old saved map is deleted on the next visit; visitors tap Save again |
| Change the cache layout | bump `OFFLINE_SCHEMA` **and** `SCHEMA` in `public/sw.js` | Old caches are deleted (`check:offline` keeps the two equal) |

There is no on/off flag: if the browser can't run the helper (very old browsers, some in-app browsers), the site simply works online as before and the "Save map" card doesn't appear.

## Rules and limits

- **Only our own public pages and files** are saved. The helper never touches `/api/*`, other websites or any request that is not a GET (tested).
- Messages from our pages to the helper can only name same-origin, non-API paths (tested).
- `sw.js` is served with `Cache-Control: no-cache, no-store`, so a fix reaches every phone on its next visit.
- The helper is hand-written (no package). Client code imports only `lib/offline/paths.ts`, so the tile list never enters the page JavaScript (tested).
- Registration waits for `load` + idle, so it doesn't slow the first paint or taps.
- Facts on saved pages can be old. The banner always says when the page was saved. Mela facts carry their own "checked on" stamps (sourced facts, F3).

## Data stored (DPDP)

- **On the phone (Cache Storage):** `mm-pages-v1`, `mm-static-v1`, `mm-images-v1`, `mm-meta-v1` (pages, files, the visitor's site language and when the pack was saved), and `mm-tiles-<build>` (the map, only after "Save map"). It holds **public content only, no personal data**, and nothing in it is sent to us.
- It is listed as **strictly necessary** storage in the cookie registry (`lib/consent/cookie-registry.ts`, policy version 2026-12-08), in the Cookie Policy table and in the Privacy Notice (EN + HI, version 2026-12-08).
- **On our server:** nothing new.
- Retention: pages refresh on visits and the oldest are trimmed by the limits above. Old cache versions and old map builds are deleted automatically. The saved map stays until "Remove saved map" or clearing browser data.

## Web vs app vs admin

Web only (the website is the app: installable PWA). A future Flutter app (WP-35) would use its own offline storage with the same `/offline-manifest.json` data.

## How to test by hand

- [ ] On a phone with signal, open the site once and wait ~30 s.
- [ ] Open the Atlas → "Save map for offline" → wait for "Map saved on this phone".
- [ ] Turn on **airplane mode**. Open the site (or its home-screen icon): Help, snan dates, Essentials and the Atlas open; the banner shows "saved on …"; the map draws; the 112 button opens the dialler.
- [ ] Open a page you never visited (e.g. a People profile): the offline page with 112 shows.
- [ ] Airplane mode off → reload: no banner, fresh page.
- [ ] Atlas → "Remove saved map" → the button returns.
- [ ] Chrome DevTools → Application → Cache Storage: only `mm-*` caches, no `/api/` entries.

## Known limits / open gaps

- **G-23** ✅ fixed (offline map). **G-34** 🟠 not yet tested on real phones: Android Chrome, iPhone Safari (iOS can evict website storage after weeks without a visit) or a mid-range Android on a slow network.
- Hindi and the other languages: the essential pack is saved in the language the visitor uses. A visitor who switches language needs one online visit in the new language.
- The page texts are only as fresh as the last online visit. Mela-specific facts show their own source stamps.
- A Mela-period "Saved on" check of the facility list arrives with WP-05.

## Key files

| Part | File |
|---|---|
| Offline helper (service worker) | `public/sw.js` |
| What gets saved | `lib/offline/config.ts`, `lib/offline/paths.ts`, `app/offline-manifest.json/route.ts` |
| Map tile list | `lib/map/tile-index.ts` (generated by `pnpm map:tile-index` from `scripts/map/tile-index.ts`) |
| Registration + banner | `components/offline/offline-manager.tsx` (in `app/[lang]/layout.tsx`), `components/offline/sw-client.ts` |
| Save map card | `components/offline/save-map-offline.tsx` (on `app/[lang]/map/page.tsx`) |
| Offline page | `app/[lang]/offline/page.tsx` (`noindex`) |
| Texts (23 languages) | `lib/i18n/messages/*.ts` → `offline` |
| Headers | `next.config.ts` (`/sw.js` no-cache), CSP `worker-src 'self'` |
| Tests | `scripts/check-offline.ts` (`pnpm check:offline`) |
