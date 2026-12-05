# Brand identity: logo, favicon, app and social images

_Last updated: 2026-12-06_

## What it does and why
Every place the brand shows up uses the **owner's own logo**, never a redrawn copy. That includes the site header and footer, the browser tab icon (favicon), the home-screen icon when someone installs the site, link previews on WhatsApp/X/Facebook, and the files for social profiles, app stores and trademark filing.

## Who uses it
- **Visitors** see the logo in the header/footer, the favicon in the tab, and the preview card when someone shares a link.
- **The owner** uploads the social, store and trademark files by hand (see `docs/owner-todo.md`).

## How it works
```
docs/brand/source/logo.png  (owner's master lockup)
docs/brand/source/mark.png  (owner's symbol)
        │  brand-identity-kit script (re-colours / resizes only, never redraws)
        ▼
public/brand/{logo,mark,icons,seo,social,store}/*   docs/brand/trademark/*
app/favicon.ico · app/icon.png · app/apple-icon.png · app/opengraph-image.png · app/twitter-image.png
        │  Next.js file conventions + app/manifest.ts
        ▼
<link rel="icon">, apple-touch-icon, /manifest.webmanifest, og:image / twitter:image (1200×630 + alt)
```
- **Header logo** (`components/site/logo.tsx`): a `<picture>` that shows the colour lockup in light mode and the reverse (white lettering) version in dark mode. The browser downloads only one of them. Size 156 × 44 px, through the Next image optimiser. The link's accessible name is "Magh Mela Prayagraj — home" (screen-reader text). The image itself is decorative.
- **Footer logo:** always the reverse version (the footer is dark green).
- **Favicon:** `app/favicon.ico` (16/32/48) plus `app/icon.png` (192) and `app/apple-icon.png` (180). Next adds the tags.
- **Install / PWA:** `app/manifest.ts` lists the any / maskable / monochrome icons. Theme colour is the logo green `#093923`.
- **Link previews:** `app/opengraph-image.png` and `twitter-image.png` with `.alt.txt`. URLs become absolute through `metadataBase` = `SITE_URL` (falls back to `http://localhost:3000` until the owner sets it).

## Switches
None. `SITE_URL` (env) must be set in production, or the preview image URLs point at localhost.

## Rules
- Never edit the generated PNGs, and never redraw the logo. To change anything, replace the master in `docs/brand/source/` and re-run:
  `node ~/.claude/skills/brand-identity-kit/scripts/generate.mjs` (settings in `docs/brand/brand.config.json`).
- Colour logo on light backgrounds only. Use reverse on dark backgrounds.
- Full lockup no smaller than 40 px tall. Use the symbol alone below that.

## Data stored
None. These are static images only, with no personal data, trackers or third parties (DPDP: nothing to add to the notices).

## Web vs app vs admin
Web only for now. The `public/brand/store/` files are ready for a future Android/iOS app (Flutter wiring is in `docs/brand/BRAND.md`).

## Test by hand
- [ ] The browser tab shows the sun-over-waves icon.
- [ ] Header: colour logo in light mode, white-lettered logo in dark mode, no overflow at 360 px.
- [ ] Footer: white-lettered logo on green.
- [ ] `/manifest.webmanifest` lists 5 icons, and every icon URL opens.
- [ ] Paste the live URL into a link-preview debugger: the 1200×630 card and its alt text appear.

## Known limits
- G-02: the master is a raster PNG, not a vector.
- G-12: the UI saffron/forest tokens differ slightly from the logo colours.
- G-13: no automated brand-file test yet.

## Key files
`docs/brand/BRAND.md`, `docs/brand/brand.config.json`, `public/brand/brand.json`, `components/site/logo.tsx`, `app/manifest.ts`, `app/layout.tsx` (metadata), `lib/site-config.ts` (`url`, `brandColors`).

## Change log
- [2026-12-06 — Brand identity kit](../../changes/CHANGELOG.md)
