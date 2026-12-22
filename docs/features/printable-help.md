# Printable help card and poster

_Last updated 2026-12-22 · Plan item WP-10 · Change log: [2026-12-22 — Printable help card and poster](../../changes/CHANGELOG.md)_

## What it does and why

At the Mela, phones run out of battery and signal. Many pilgrims, especially elders, don't use smartphones at all. Help desks, camps and stalls need the numbers on paper (problems D12, D15, N07, K12, K13, I10).

There are two print-ready sheets. Each has **English and Hindi on the same sheet**, so anyone who finds it can read it:

1. **Pocket help card** (`/print/help-card`): 8 identical cards on one A4 sheet, with dashed cut lines. Each card has:
   - **112** on a red band;
   - 108, 1098, 1090, 14567 and 1930;
   - blank lines for the Mela control room and lost-and-found numbers;
   - "Lost? Stay where you are…" and "Real help is free…";
   - the site address.
2. **Help poster** (`/print/help-poster`): one sheet for camps, stalls, ashrams and help desks, printed on **A4, or A3 for a wall**. It has:
   - a big "Any emergency: call 112";
   - 8 national numbers;
   - the Mela numbers (or blanks to write in);
   - three steps if someone is lost;
   - three safety rules;
   - the site address;
   - a line saying this is an independent guide, not an official notice.

## Who uses it

- **Families:** print the card before the trip, cut it, and give one to everyone (pairs with the [family card](lost-person-and-family-card.md)).
- **Camp operators, ashrams, stall owners and our field team:** put up the poster.
- **The owner:** prints a stack of cards and posters for distribution.

## How it works

```mermaid
flowchart LR
  H[Help page → 'Print and carry'] --> C[/print/help-card/]
  H --> P[/print/help-poster/]
  C --> B1[Print button → browser print window<br/>A4, only the sheet]
  P --> B2[Print A4 / Print A3]
  N[lib/content/help.ts numbers] --> C & P
```

1. On `/help` (or `/hi/help`), the **Print and carry** section links to both sheets.
2. Each page shows a short intro, the **Print** buttons, tips ("turn off headers and footers, scale 100%"), and a true-size preview. On a phone, the preview scrolls sideways inside its frame; the page itself doesn't.
3. **Print** opens the browser's print window. Only the sheet is printed: no header, footer, tab bar or language note. **Print (A3)** sets the page size to A3 and enlarges the poster to fill it. After printing, the preview goes back to A4.

**What the server does:** nothing. Both pages are static, with no form and no data. No information leaves the device.

## Switches

| What | Where | Until filled | After |
|---|---|---|---|
| Mela control room and lost-and-found numbers | `melaHelplines[0]` and `[1]` in `lib/content/help.ts` (`status: "official"`, `source`, `checkedOn`) | A blank line labelled "write in from the official notice" | The number is printed |
| The printed web address | `SITE_URL` (env) | `localhost:3000/help` | Real host + `/help` |
| QR code | not built (needs the `qrcode` package, G-36) | The address in large type | — |

## Rules and limits (`pnpm check:safety`)

- Every number on the sheets comes from the national helpline list, or is an official Mela number. 112 comes first. There are no duplicates.
- Mela numbers print only when `status: "official"`; otherwise they print as a blank.
- No phone number is typed into the page files.
- Every text exists in both English and Hindi, and the Hindi is in Devanagari.
- Both pages are `noindex`, stay out of the sitemap, and are linked from Help in both languages. The print CSS hides everything except the sheet.

## Data stored (DPDP)

None. There is no storage, tracker or processor, so the notices are unchanged.

## Web vs app vs admin

Web only. The app can open these URLs in the browser to print.

## How to test by hand

- [ ] `/help`: the "Print and carry" section links to both sheets. `/hi/help` has the same in Hindi.
- [ ] `/print/help-card` → **Print**. The preview shows one A4 page with 8 cards and no site header or footer. Print on real paper and cut one card: is the text readable at arm's length?
- [ ] `/print/help-poster` → **Print (A4)** gives one page. **Print (A3)** gives one A3 page with larger type.
- [ ] On an Android phone (Chrome → Print → Save as PDF), check the same.
- [ ] At 320 px in light and dark, the page doesn't scroll sideways (the preview scrolls in its frame).

## Known limits / open gaps

- **G-36** 🟠 No QR code yet. The sheets print the address instead.
- **G-43** 🟡 No per-sector posters yet (the plan's `/print/sector/[n]` with the nearest help desk, lost-and-found, medical, water and toilets). These need the official 2027 layout (WP-08). Until then, the sheets list only numbers and general advice.
- Mela numbers print as blanks until the official notice (G-17).
- Not yet printed on a real printer (G-34 / owner to-do).
- The Hindi texts need a human review (G-37).

## Key files

| Part | File |
|---|---|
| Numbers, texts (EN + HI), address | `lib/print/content.ts` |
| Page frame, print buttons (A4/A3) | `components/print/print-page.tsx`, `components/print/print-controls.tsx` |
| Pages | `app/[lang]/print/help-card/page.tsx`, `app/[lang]/print/help-poster/page.tsx` |
| Print CSS (`.mm-sheet`, `.mm-card`, `.mm-poster`) | end of `app/globals.css` |
| Help links | `lib/content/help.ts`, `lib/content/hi/help.ts` (section `print`) |
| Tests | `scripts/check-safety.ts` (`pnpm check:safety`) |
