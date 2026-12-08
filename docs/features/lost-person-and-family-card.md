# "Someone is lost" and the family card

_Last updated 2026-12-08 (form in the page HTML, Hindi Safety Desk label) · Plan items WP-02 and WP-03 · Change log: [2026-12-08 — Week 3](../../changes/CHANGELOG.md)_

## What it does and why

Families get separated in the Mela crowd every snan day (problems I01–I07, E09, K01, H10, H14). Two pieces help:

1. **"Someone is lost?"** (`/help/lost`): what to do, step by step.
   - **For the family:** go to the meeting point → go to the lost-and-found (Khoya-Paya) centre or a police post → call 1098 (child), 14567 (elder) or 112 → ask for an announcement (with what to tell them) → stay reachable.
   - **For the person who is lost ("I am lost"):** stay put → go to a police officer, volunteer or centre and show the family card → call family or 112. They can also send their location **by SMS**, which works without mobile data.
   - A warning that **real help is free**: fake "we found your child" callers ask for money or OTPs.
2. **Family card** (`/family-card`): a small card for every child and elder to keep in a pocket.
   - It holds the name, family phone numbers, where they are staying, a meeting point, languages and an optional medical note.
   - It is made **on the phone**, then printed (4 per A4 sheet, with cut lines) or saved as an image.
   - The printed card is always in **English and Hindi**, so anyone who finds the person can read it.

**We don't run a missing-person database or take reports.** We send people to the official lost-and-found system faster (solution-plan §6). A public list of lost children's details would invite trafficking and fake-finder fraud, and it is children's data.

## Who uses it

- **Families** before the trip (cards) and during it (lost flow).
- **A lost child or elder**: "I am lost" uses big text to show to a police officer.
- **Police and volunteers** read the card.
- **The owner/editor** adds the official Khoya-Paya number to `lib/content/help.ts` when the notice is out; it then appears on the lost page and the Help page automatically.

## How it works

```mermaid
flowchart TD
  H[Help page] -->|"Someone is lost?" button<br/>or the 'lost' who-to-call card| L[/help/lost]
  L --> S1[For the family: 5 steps<br/>call 1098 · 14567 · 112]
  L --> S2[I am lost: 3 steps<br/>Share my location → share sheet / SMS / copy]
  L --> F[/family-card]
  F --> T[Type details on the phone]
  T --> P[Print: 4 cards per A4<br/>EN + HI labels]
  T --> I[Save as image: PNG made on the phone]
  T -. only if 'Remember on this phone' is ticked .-> LS[(This browser's storage)]
```

**Family card, step by step:**
1. The visitor opens `/family-card`. If they saved a **My camp** label on the map, "Where you are staying" is already filled in.
2. They type a name and a family phone number. The card appears in the preview as soon as both are valid. A bad number shows "Check this number".
3. **Add another person** (up to 8) copies the place of stay.
4. **Print cards**: the browser's print dialog shows only the cards. **Save as image**: a PNG card is saved to the phone.
5. **Remember on this phone** (off by default): keeps the cards in this browser so they can print again. Unticking it or **Delete all** (with a confirm step) removes them.

The empty form is part of the page HTML (since 2026-12-08), so nothing jumps while the page loads (layout shift 0). Saved cards or the My camp label are filled in by the browser right after; a returning visitor's saved cards replace the empty form.

**What the server does:** nothing. Both pages are static. The form never sends anything; there is no form submit, no API and no analytics.

## Switches

| What | Where | Until filled | After |
|---|---|---|---|
| Khoya-Paya number | `lib/content/help.ts` `melaHelplines[1]` (`number`, `status: "official"`, `source`, `checkedOn`; two-person review + test call) | "Its number will be added here from the official Mela notice" | A call button on `/help/lost` and in the Help list |
| URL printed on the card | `SITE_URL` (env) | `localhost:3000/help/lost` | Real host + `/help/lost` (Hindi: `/hi/help/lost`) |
| Max cards at a time | `CARD_LIMITS.cards` in `lib/family-card/card.ts` | 8 | — |

## Rules and limits

- Phone numbers on cards: digits, spaces, `-` and one leading `+`, with 6–15 digits. Others don't print.
- Every field is plain text, length-capped, and stripped of control characters and **bidirectional overrides** (which could make a printed number read differently). Indian-script joiners (ZWJ/ZWNJ) are kept. Stored cards are cleaned again when read back.
- The download name is Latin letters only (`family-card-ravi-kumar.png`); names in other scripts become `family-card-card-1.png`.
- Helpline numbers in the lost flow come only from the national helpline list; a test fails on any other number.
- No QR code yet: it needs a small build-time package (`qrcode`, owner approval pending). The card prints the help page address instead.

## Data stored (DPDP)

| Data | Where | Sent to us? | How long |
|---|---|---|---|
| Card details incl. a child's name and a health note | The page's memory | Never | Gone when the page closes |
| Same, if "Remember on this phone" is ticked | `localStorage` `mm_family_cards` | Never | Until unticked, "Delete all" or clearing browser data |
| Location for "Share my location" | Only in the message the visitor sends | Never | Not stored |

- Listed as strictly necessary, on-device storage in `lib/consent/cookie-registry.ts` and the Cookie Policy.
- Explained in the **Privacy Notice (EN + HI)**: a new row for family cards (child's data, health data, never sent to us), and a sentence in the *Children* section.
- Optional storage is **off by default**; nothing is pre-ticked.

## Web vs app vs admin

Web only (installable; both pages are in the offline essential pack, so they work without signal). No admin side.

## How to test by hand

- [ ] `/help`: the "Someone is lost?" button under Call 112 opens `/help/lost`. The "lost" card in "Who to call" opens it in the same tab.
- [ ] `/help/lost` on a phone: call buttons open the dialler. In "I am lost", tap **Share my location** → allow → the share sheet opens; close it → **Send by SMS** opens the SMS app with the message.
- [ ] `/family-card`: type a name and a number → the preview card appears. **Print cards** → only cards in the print preview, 4 per A4. **Save as image** → a PNG downloads and the text reads well.
- [ ] Reload: the form is empty (nothing kept). Tick **Remember on this phone**, reload: the cards come back. **Delete all** → Yes: everything is gone.
- [ ] DevTools → Network while typing and printing: **no request** contains the card details.
- [ ] Airplane mode after one online visit: both pages open; the card maker works.
- [ ] `/hi/help/lost`, `/hi/family-card`: Hindi text; the printed card is English + Hindi.

## Known limits / open gaps

- **G-36** 🟠 No QR code on the card yet (needs owner OK for `qrcode`).
- **G-37** 🟠 The Hindi texts of these pages, and the bilingual card labels, need a human Hindi review. The other 21 languages show the English page with a note (G-25).
- Lost-and-found centres by sector come with the official 2027 layout (WP-05/WP-08, G-22).
- Not yet tested on real phones and printers (G-34). Printing from Android depends on the phone's print service; "Save as image" is the fallback.

## Key files

| Part | File |
|---|---|
| Lost flow text (EN + HI) | `lib/content/lost.ts` |
| Lost flow page | `app/[lang]/help/lost/page.tsx` |
| Share location with SMS | `components/help/share-location-button.tsx`, `lib/location-message.ts` (`smsHref`) |
| Help entry points | `components/help/helpline-list.tsx` (button), `lib/content/help.ts` (card link + text) |
| Family card rules + storage | `lib/family-card/card.ts` |
| Texts (EN + HI) and printed labels | `lib/family-card/text.ts` |
| Image drawing | `lib/family-card/draw.ts` |
| Maker UI + print sheet | `components/family-card/family-card-maker.tsx`, print CSS at the end of `app/globals.css` |
| Page | `app/[lang]/family-card/page.tsx` |
| Tests | `scripts/check-safety.ts` (`pnpm check:safety`) |
