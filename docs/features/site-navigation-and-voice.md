# Site navigation and our own voice

_Last updated: 2026-12-06_

## What it does and why

Other Magh Mela websites use plain booking-portal labels such as "Stay", "Snan dates", "Mela map",
"How to reach", "Guides" and "Help". We offer the same kind of help, but the site must not look or read
like a copy of any of them. So every section has **our own name**, in a premium, editorial voice:
a "pilgrim's companion", not a shop.

The names are kept in **one file**, `lib/content/sections.ts`. The header, footer, phone menu, bottom
bar, breadcrumbs, the guides index and the "Read next" links all read from it. Change a name there
and it changes everywhere.

## The names

| What it is | Name on the site | Short name (bottom bar) | Address |
|---|---|---|---|
| Places to visit | Sacred Sites | Sites | `/places` |
| Stories | Chronicles | Chronicles | `/stories` (not built yet, G-08) |
| Experiences | Living Rituals | Rituals | `/experiences` (not built yet, G-08) |
| Kalpvas | The Kalpvas Vow | Kalpvas | `/discover/kalpvas` |
| Bathing days | Snan Parva Calendar | Snan Parva | `/snan-dates` |
| Map | Mela Atlas | Atlas | `/map` |
| Travel | Journey to Prayagraj | Journey | `/guides/getting-there` |
| Dos & don'ts | Mela Etiquette & Packing | Etiquette | `/guides/guidelines` |
| All guides | Pilgrim’s Handbook | Handbook | `/guides` |
| Help & emergencies | Safety Desk | Safety | `/help` |
| Stay (coming) | Camps & Stays | Stays | `/guides/stay` |
| Facilities (coming) | On-Ground Essentials | Essentials | `/guides/facilities` |

**Addresses (URLs) did not change**, so shared links and Google rankings keep working. Page titles in
Google also keep the plain words people search for ("Magh Mela 2027 Snan Dates…").

## Who sees what

```mermaid
flowchart LR
  S[lib/content/sections.ts] --> H[Header: Discover ▾ · Sacred Sites · Mela Atlas · People · Chronicles · Living Rituals · Handbook · Snan Parva 2027 pill]
  S --> M[Phone menu: Snan Parva Calendar + Safety Desk cards, then Discover, then the nav]
  S --> B[Bottom bar: Home · Snan Parva · Atlas · Handbook · Safety]
  S --> F[Footer: The Mela · Plan your yatra · Trust & privacy]
  S --> G[Guide pages: breadcrumbs, eyebrows, Read next links, Handbook index]
```

- **Desktop (≥ 1024 px):** the header nav above. From 1280 px a saffron-edged **"Snan Parva 2027"**
  pill appears on the right. It is our one call to action (no "Book a stay" button).
- **Phone and tablet (< 1024 px):** the menu opens with two cards, **Snan Parva Calendar** and
  **Safety Desk**, because those are what a pilgrim needs fastest. The bottom bar always has Safety.
- **Footer (every page):** a short mission line ("A considered companion to Magh Mela at Triveni
  Sangam…"), three columns, Cookie preferences, and "An independent pilgrim’s companion. Official
  notices come only from the Mela administration."
- **Home page:** "Prepare Your Yatra" strip, "Witness the Rituals" and "Prepare Your Yatra" quick
  links, "Open the Mela Atlas" and "Begin your yatra" buttons.

## Switches

None. This is wording only. The Sign In button still appears only when `FEATURE_ACCOUNTS` is on.

## Rules

- Never type a section name inside a component; add or change it in `sections.ts`.
- Never copy another site's sentences, headings, FAQs or menu order (DESIGN.md §1.1 lists words we use
  and avoid).
- Short names must fit a bottom-bar tab (10 characters or fewer).

## Data stored (DPDP)

None. The Privacy Notice and Cookie Policy now call the map "the Mela Atlas (our map page)"; what is
stored and why did not change, so the notice version stays the same.

## Hindi

The header and footer are still English on every page, including `/hi` (gap G-04). Hindi names for
these sections should be written fresh when the Hindi site is built, in the same voice, not translated
from other sites.

## How to test by hand

1. Open `/` at 1440 px: the header shows the six names and the "Snan Parva 2027" pill, with no wrapping.
2. Open at 1024 px: no pill, and the nav still fits on one line next to the logo and search.
3. Open at 360 px: the bottom bar reads Home · Snan Parva · Atlas · Handbook · Safety; the menu
   opens with the two cards.
4. Scroll to the footer: three columns, The Mela / Plan your yatra / Trust & privacy.
5. Open `/guides/getting-there`: the breadcrumb says "Pilgrim’s Handbook"; "Read next" uses the new names.

## Known limits

- Desktop header at 1024–1279 px was sized by calculation; it was **not** checked in a real browser
  in this change (the browser extension was not connected). Check step 2 above.
- G-04 (English chrome on Hindi pages), G-08 (People, Chronicles, Living Rituals pages not built yet).

## Key files

`lib/content/sections.ts`, `lib/content/home.ts` (`mainNav`, `planVisit`, `quickAccess`),
`components/site/site-header.tsx`, `mobile-nav.tsx`, `site-footer.tsx`, `bottom-tabs.tsx`,
`discover-menu.tsx`, `lib/content/guides.ts`, DESIGN.md §1.1.

## History

- [2026-12-06 — Our own voice for navigation, header and footer](../../changes/CHANGELOG.md)
