# Colour palettes (switch with one env variable)

_Last updated: 2026-12-06_

## What it does and why

The site can be shown in one of five colour palettes. The owner picks one by setting
**`SITE_PALETTE`** and rebuilding. No code change is needed.

There are four saffron palettes based on web research into Magh Mela and Sangam colours,
plus the original green-and-brown look:

- saffron / bhagwa robes and flags
- marigold, haldi and sindoor
- the pale-gold Ganga meeting the green-blue Yamuna

The research and its sources are in the [2026-12-06 change log entry](../../changes/CHANGELOG.md).

| `SITE_PALETTE` | Name | Look | Brand band (footer, interest band) | Buttons |
|---|---|---|---|---|
| _(unset)_ or `classic` | Classic | Forest green and brown (original) | `#17402D` | `#1F4D36` |
| `kesariya` | **A. Kesariya Sandhya** | Almost all saffron; evening aarti light | Geru `#7A2E0E` | `#B4470C` |
| `triveni` | **B. Triveni** | Saffron land, Ganga gold, Yamuna teal water | Yamuna teal `#0F4C5C` | `#136072` |
| `geru` | **C. Geru & Sindoor** | Ochre, vermilion, marigold; deep festive feel | Kumkum maroon `#5A1A0E` | `#A53A14` |
| `ujjwal` | **D. Ujjwal Bhagwa** | Brightest; saffron bands and buttons | `#A8430A` | `#C2510A` |

Every palette has a light theme and a dark "night at the ghats" theme. Dark mode follows the
phone or computer setting.

## Who uses it

- **The owner or a developer** chooses the palette, once per deployment.
- **Visitors** just see the result. They cannot switch palettes, and nothing is stored about them.

## How it works

```
.env / hosting settings:  SITE_PALETTE=kesariya
        │  (read at build time)
        ▼
lib/theme/palette.ts  sitePaletteId(): allow-list → "kesariya"  (unknown → "classic")
        │
        ├─► app/[lang]/layout.tsx   <html data-palette="kesariya">  +  <meta name="theme-color">
        ├─► app/manifest.ts         background_color / theme_color of the installed app
        ▼
app/globals.css   html[data-palette="kesariya"] { --paper … --maroon }   (+ dark-mode block)
        │
        ▼
Every component already uses the tokens (bg-forest, text-saffron-text, bg-sand …),
so the whole site changes colour. No component knows which palette is on.
```

Step by step:

1. Set `SITE_PALETTE` in `.env.local` (local) or in the hosting dashboard (production).
2. Rebuild and redeploy (`pnpm build`). Pages are prerendered, so a running server keeps the
   old palette until it is rebuilt.
3. Open the site and check that `<html>` has `data-palette="<your choice>"`.

The token names (`forest`, `forest-deep`, `maroon`) are kept from the original design so that no
component had to change. In the saffron palettes:

- `forest` means "primary button colour"
- `forest-deep` means "brand band"
- `maroon` means "featured / emergency card"

## Switches

| Switch | Values | Off / unset |
|---|---|---|
| `SITE_PALETTE` (env, build-time) | `classic`, `kesariya`, `triveni`, `geru`, `ujjwal` (case and spaces ignored) | `classic` |

An invalid value such as a typo also falls back to `classic`. The value is never written into
the page as-is.

## Rules and limits

- **Contrast:** every text/background pair the components use passes WCAG 2.2 AA in light and
  dark mode for all five palettes (text 4.5 : 1, icons 3 : 1). `pnpm check:theme` fails the
  build check if a palette breaks this.
- **Bright saffron is decoration only.** Text uses `saffron-text` and icons use `saffron-icon`.
- **The logo does not change colour.** It is a fixed image (green and saffron). The green logo
  next to a saffron palette is a known look trade-off (G-12).
- **Photos do not change.** Hero, closing banner and story card scrims stay dark brown. The
  "many worlds" card scrim follows the palette band (`--band-shade`).
- **Map colours** come from their own style (`lib/map/style.ts`) and stay the same in every palette.
- **Adding a palette:**
  1. Add its id and meta to `lib/theme/palette.ts`.
  2. Add a light block and a dark block in `app/globals.css` with all 14 tokens.
  3. Run `pnpm check:theme`.

## Data stored (DPDP)

None. This is a build setting. No cookie, no storage, no personal data, no third party, so
there is nothing to add to the notices.

## Web vs app vs admin

- **Website:** all pages, light and dark mode.
- **Installed web app:** the manifest colours follow the palette. Classic keeps the logo green
  as the theme colour.
- **Mobile apps and admin panels:** none exist yet.

## How to test by hand

- [ ] `SITE_PALETTE=kesariya pnpm build && pnpm start`, then open `/`. The footer and interest
      band are geru brown-red and the buttons are saffron-orange.
- [ ] View source: `<html … data-palette="kesariya">`, and the `theme-color` meta is `#fff8ee`.
- [ ] `/manifest.webmanifest` shows `theme_color` `#7a2e0e`.
- [ ] Switch the OS to dark mode: the page turns warm dark and the text is still easy to read.
- [ ] Repeat with `triveni`, `geru` and `ujjwal`, then with the variable unset: the original
      green look.
- [ ] Check at 360 px width that buttons, the bottom bar and the cookie banner are readable.
- [ ] `pnpm check:theme` passes.

## Known limits / open gaps

- **G-12:** the UI palette and the logo colours are not matched yet. The owner picks a palette.
- **G-25:** in dark mode, the white icon on the saffron "My camp" pin is below 3 : 1.
- **G-10:** no manual dark-mode toggle.

## Key files

- `lib/theme/palette.ts`: ids, allow-list and meta colours
- `app/globals.css`: token blocks per palette
- `app/[lang]/layout.tsx`: `data-palette` attribute and theme-color
- `app/manifest.ts`: PWA colours
- `scripts/check-theme.ts`: `pnpm check:theme`
- `.env.example`: `SITE_PALETTE`

## Change log

- [2026-12-06: Saffron colour palettes, switchable with `SITE_PALETTE`](../../changes/CHANGELOG.md)
