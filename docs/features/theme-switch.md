# Light / dark theme switch

**Last updated:** 2026-12-07 · History: [change log 2026-12-07 "Light/dark theme switch"](../../changes/CHANGELOG.md)

## What it does and why

The site has a light look and a dark look ("night at the ghats", DESIGN.md §3.3). By default it
follows the visitor's phone or computer setting. A sun/moon button in the header lets the visitor
pick the other look, for example to read at night on a phone that is set to light.

## Who uses it

Every visitor, on every page and in every language. No sign-in is needed.

## Flow

```
Page loads → tiny script in <head> reads localStorage "mm_theme"
   ├─ "light" / "dark" → <html data-theme="…">  (before first paint, no flash)
   └─ nothing          → follow the device setting (prefers-color-scheme)

Visitor taps the button → the other theme
   ├─ same as the device setting → remove "mm_theme", remove data-theme (follow the device again)
   └─ different                  → save "mm_theme", set data-theme
   → colours, logo, browser bar colour and the map style switch at once (no reload)
```

- **Moon icon** in light mode (tap = go dark), **sun icon** in dark mode (tap = go light).
- Screen readers hear "Dark theme, toggle button, pressed / not pressed" (in the page language).
- Without JavaScript the site still follows the device setting; the button does nothing.

## On / off

Always on. There is no flag: it changes only colours and stores nothing on our server.

## Rules and limits

- Only the values `light` and `dark` are accepted from storage; anything else is ignored.
- All colours come from the existing tokens. Every palette has light and dark values, and
  `pnpm check:theme` checks contrast in both.
- The header logo switches by CSS (colour logo in light, white "reverse" logo in dark). The footer
  always uses the reverse logo (it sits on the dark brand band).

## Data stored (DPDP)

| Key | Where | When set | How long |
|---|---|---|---|
| `mm_theme` | Browser localStorage, this device only | Only when the visitor taps the button **and** the choice differs from the device setting | Until they switch back to the device's look or clear browser data |

Strictly necessary (the visitor asked for it), never sent to us. Listed in the Cookie Policy
through `lib/consent/cookie-registry.ts` (policy version 2026-12-07).

## Web vs app

Website only. A future app should use the OS setting plus its own in-app switch.

## How to test by hand

1. Device in light mode: the site is light; the header shows a moon and the dark-green logo.
2. Tap the moon: the site turns dark at once, the logo turns white, the icon becomes a sun.
3. Reload: it stays dark with no white flash. DevTools → Application → localStorage has `mm_theme = dark`.
4. Tap the sun: back to light; `mm_theme` is removed.
5. Device in dark mode, tap the sun: the site is light **and the logo is the coloured one** (not white).
6. Open `/map` and switch: the map style changes too.
7. Check 320 px: the header icons still fit.

## Known limits

- The browser bar colour (`theme-color`) is updated by script after load; before that it follows the device.
- The inline head script relies on the CSP allowing `'unsafe-inline'` scripts (gap G-32). When
  the CSP moves to hashes, add this script's hash.

## Key files

- `lib/theme/color-scheme.ts`: storage key, head script, `setTheme`, `subscribeTheme`
- `components/site/theme-toggle.tsx`: the button
- `app/globals.css`: `@custom-variant dark` and the `@variant dark` token blocks
- `app/[lang]/layout.tsx`: head script
- `components/site/logo.tsx`: logo switch
- `components/map/mela-map-explorer.tsx`: map style follows the theme
- `lib/i18n/messages/*.ts`: `chrome.darkTheme` label (23 languages)
- `scripts/check-theme.ts`: guard test
