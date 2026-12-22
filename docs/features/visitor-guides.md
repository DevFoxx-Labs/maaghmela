# Visitor guides (snan dates, Kalpvas, how to reach, places, help, dos & don'ts)

_Last updated: 2026-12-07 · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md) (entry "2026-12-06 — Phase 1 visitor guides") · Planning: [docs/research/maghmela-com-analysis.md](../research/maghmela-com-analysis.md)_

_Snan pages also carry the snan-day crowd and safety plan (WP-06): see [snan-day-plan.md](snan-day-plan.md)._

## What it does and why

These are practical, read-only pages that answer what pilgrims search for before the Mela: **when are the snan days**, **how do I get there**, **what is Kalpvas**, **what should I carry**, and **who do I call in an emergency**. They are built to rank on Google and to help in the crowd. Each page opens with a one-paragraph direct answer, has a FAQ, and shows whether its facts have been checked.

They collect **no personal data**, set **no cookies** and make **no third-party requests**. The only exception is "Share my location", which works entirely on the visitor's phone (see below).

## Who uses it

- **Visitors** (pilgrims, families, Kalpvasis, tourists) on phone or desktop. No account needed.
- **The owner/editor** fills in the official dates and Mela helpline numbers in code (there is no CMS yet).
- There is no admin or app version yet. The same content files can feed a future `/api` for a mobile app.

## Pages

| Page | URL | Main search target |
|---|---|---|
| Snan dates | `/snan-dates` | "Magh Mela 2027 snan dates" |
| One page per snan day (6) | `/snan-dates/makar-sankranti`, `paush-purnima`, `mauni-amavasya`, `basant-panchami`, `maghi-purnima`, `maha-shivratri` | "Mauni Amavasya 2027", etc. |
| Kalpvas guide | `/discover/kalpvas` | "Kalpvas / Kalpavas" |
| How to reach | `/guides/getting-there` | "how to reach Magh Mela" |
| Dos, don'ts and packing list | `/guides/guidelines` | "Magh Mela dos and don'ts" |
| Help & SOS | `/help` | "Magh Mela helpline / emergency number" |
| Places list + "Places near me" | `/places` | "places to visit Magh Mela / Prayagraj" |
| One page per place (8) | `/places/triveni-sangam`, `bade-hanuman-mandir`, `akshayvat-patalpuri`, `saraswati-ghat`, `mankameshwar-mandir`, `shankar-viman-mandapam`, `alopi-devi-mandir`, `nagvasuki-mandir` | "Bade Hanuman Mandir Prayagraj", etc. |
| Guides index | `/guides` | Links to all of the above plus Camps & Stays, On-Ground Essentials, Mela calendar and Living Rituals (2026-12-07, see [discover-and-chronicles.md](discover-and-chronicles.md)) |
| Snan calendar file | `/snan-dates/calendar.ics` | Returns 404 until dates are confirmed |
| `sitemap.xml`, `robots.txt` | | All built pages + legal pages with lastmod; `/api/` is disallowed; whole site blocked off production. See [seo-and-search-console.md](seo-and-search-console.md) |

Links to these pages: the **mobile bottom tab bar** (Home · Snan dates · Map · Guides · Help, below 1024 px; the Map tab also covers the Places pages), the footer "Plan" column on every page, the header "Places" link, and the home page calendar card's "Key Bathing Dates".

## How a visitor uses it

```mermaid
flowchart LR
  G[Google search / footer link] --> P[Guide page]
  P --> L[Lead: direct answer]
  P --> F[Fact-check note: checked on … or still being checked + official sources]
  P --> T[On this page → sections]
  T --> Q[FAQ, opens without JavaScript]
  Q --> R[Keep planning: 3 related guides]
```

**Snan dates page:**
1. The visitor sees the six snan days in a table.
2. The intro says when the Mela runs (**15 Jan – 6 Mar 2027**, from the official Incredible India page, built from `edition.ts`, never typed into text).
3. Each row shows date, weekday and **Add to Google Calendar**. A **countdown** shows "Next main snan: Mauni Amavasya, in 12 days" (worked out in the browser, in Indian time). **Add all dates to your calendar (.ics)** downloads one file for Apple/Outlook/Google.
4. **Provisional snan dates (current state, since 2026-12-06):** the six dates follow the Hindu panchang; the Mela administration has not published its notice yet. While `bathingDatesStatus` is `"provisional"`:
   - each date says **"Provisional"**, and a note above the table and on each snan page explains why;
   - the page FAQ and each snan page's lead say "by the Hindu panchang … provisional";
   - calendar entries carry "Date is provisional; check the official Mela notice before you travel";
   - the fact-check stamp stays "still being checked" (never "checked against official sources");
   - **no snan-day `Event` schema** is sent to search engines. Only the whole-Mela `Event` (official start/end) is.
5. When the official notice is out, set `bathingDatesStatus: "official"` plus `bathingSourceNotice`/`bathingSourceUrl`: the labels disappear, the notice is listed first under Sources, the "Checked on …" stamp and the snan-day Events turn on.
6. If a date is missing (`null`), its row says **"To be confirmed"**.

**Help page:** (in Hindi at `/hi/help` since 2026-12-08: text, helpline list, who-to-call cards and source stamps; numbers always come from the English data)
1. A large **Call 112** button sits near the top (tap to call on phones), then the other national helplines.
2. **Mela helplines** (police control room, lost & found centre, central hospital) say "To be added from the official Mela notice" until filled. Once filled, each number shows its source under it ("Official source · checked 12 Jan 2027 · Mela notice").
3. **Who to call, where to report** (added 2026-12-07; plan item N-1). There is one card per situation. Each card says what to do, gives one-tap buttons to the official service, and ends with a small stamp saying where that fact comes from:

   | Situation | Goes to |
   |---|---|
   | Hurt, danger, fire | 112, 108 |
   | Someone lost | the step-by-step section on the same page, 1098, 112 (Mela Khoya-Paya numbers once official) |
   | Woman harassed or unsafe | 1090, 181, 112 |
   | Tent, power, water, toilet, garbage | **Mela Seva** (link and number once official). Until then: camp operator, Mela help desk or police post |
   | Fake booking or payment | 1930, cybercrime.gov.in |
   | Phone or documents lost | police post, mobile operator, Sanchar Saathi (block the phone) |
   | Train or station | 139, Rail Madad |
   | Blood needed | hospital blood bank, e-RaktKosh |
   | Suspicious object | 112 |

   We never take complaints or missing-person reports ourselves; every card hands over to the official service. Each card has an anchor (`/help#report-camp`, `#report-lost`…) for posters and QR codes.
4. **Share my location:**
   - the visitor taps the button and the browser asks for permission;
   - the phone builds a message with a Google Maps link and opens the phone's share sheet (WhatsApp, SMS…), or shows the message with a **Copy** button.
   - **Nothing is sent to our server.** It works only on our own pages (`Permissions-Policy: geolocation=(self)`).
5. Steps for a lost person, medical help, safe bathing and fraud reporting (1930).

On phones, "On this page" is collapsed so the first section (e.g. Call 112) stays near the top.

**Places:**
1. `/places` lists the Sangam, ghats and temples as cards. On phones the **Places near me** box comes first.
2. **Places near me:**
   - The visitor taps the button and the browser asks for permission.
   - The list is sorted nearest first, with a rough straight-line distance ("under 1 km", "about 2.5 km").
   - More than 25 km from the Sangam, it suggests *How to reach* instead.
   - The position is used only in the browser tab. **Nothing is sent to us.**
3. A link under the intro opens the [Mela map](mela-map.md) with all places as pins.
4. Each place page has About, Visiting during the Mela, FAQs, and **Directions in Google Maps**. That link searches by the place's *name*, never by our approximate coordinates.

**Mobile bottom tab bar** (below 1024 px): Home · Snan dates · Map · Guides · Help.
- **Map** replaced **Places** on 2026-12-06 (owner decision). The Map tab is highlighted on `/map` and on every `/places` page; Places stays reachable from the map page link, each pin card, the header and the footer.
- **Help** is always one tap away and is shown in maroon.
- The current section is highlighted after the page loads; the server-rendered version has no highlight, so nothing shifts.
- The page has bottom padding so the bar never covers the footer.
- The cookie banner sits above the bar.

**Call / WhatsApp us** (on `/help` under the helplines, and in the footer):
- It appears only when the owner sets `SUPPORT_PHONE` and/or `SUPPORT_WHATSAPP`; otherwise nothing renders.
- WhatsApp opens with a fixed greeting only. The page itself sends no visitor data.
- The Help panel always says "In an emergency, call 112 first" and links to how we handle messages.

## Switches and facts the owner controls

| What | Where | Until filled | After |
|---|---|---|---|
| Snan dates, Mela start/end | `lib/content/edition.ts` (`bathingDates`, `startDate`, `endDate`) | "To be confirmed"; no countdown, calendar links or `.ics` | Dates, weekday, countdown, calendar links. **Now filled:** start/end official, snan days provisional |
| Source of start/end | `edition.ts` `sourceNotice`, `sourceUrl`, `checkedOn` | **Required** as soon as any date is set; `pnpm check:content` fails otherwise | Listed under "Sources" as "(Mela start and end dates)"; whole-Mela Event schema. Now: Incredible India page, checked 2026-12-06 |
| Snan-day status | `edition.ts` `bathingDatesStatus`, `bathingSourceNotice`, `bathingSourceUrl` | `"provisional"`: "Provisional" labels, no snan Event schema, no "Checked on" | `"official"` (needs both source fields, checked): labels gone, notice first under Sources, "Checked on …", snan Events |
| Mela helplines | `lib/content/help.ts` `melaHelplines[]`: set `number`, `status: "official"`, `source` (the notice) and `checkedOn` (after a test call). **High risk**: two-person review in the PR | "To be added from the official Mela notice"; `check:content` fails if a number is set without an official source | Tap-to-call number with a source stamp |
| Mela Seva (complaint service) | `lib/content/help.ts` `melaSeva`: `appUrl`, `number`, `status: "official"`, `source` | "Camp problem" card explains the fallback (operator, help desk, police post) | "Call Mela Seva" / "Open Mela Seva" buttons on the card |
| Expiry of Mela facts | `validUntil` on every Mela-specific fact (= Mela end date) | — | After that date the daily CI run fails until an editor updates the facts for the next edition |
| Per-page fact check | each guide's `factCheck.checkedOn` | "We are still checking these details…" | "Checked on <date> against official sources" |
| Site origin for sitemap/canonical | env `SITE_URL` | URLs use `http://localhost:3000` | Real URLs |
| Support contact | env `SUPPORT_PHONE`, `SUPPORT_WHATSAPP`, `SUPPORT_HOURS` | No Call/WhatsApp buttons anywhere | Buttons on `/help` and in the footer. Only `+91` + 10-digit numbers are accepted; anything else counts as unset |
| Place coordinates | `lib/content/places.ts` `coords`, `coordsChecked` | Approximate; used only to sort "near me"; no `geo` in schema | After an editor checks them, set `coordsChecked: true`: the schema then includes `geo` |

Pages are static: **rebuild and redeploy after changing any of these.**

## Rules and limits

- **Facts come only from official sources.** Never copy numbers, fares or distances from other private websites. We publish no distances or fares at all for now.
- **One owner-approved exception (2026-12-06):** the six snan dates follow the Hindu panchang (the same calculation the official notice uses), cross-checked against the moon phases and a private site's list, and are shown **only with the "Provisional" label** until the official notice is published. We cite the panchang, not the private site.
- Text uses the safe inline syntax only (`**bold**`, `[label](/path)` or `https://`), never HTML. Unsafe links render as plain text.
- JSON-LD is escaped so no content can close the `<script>` tag.
- Every internal link in guide content must point to a built page; `pnpm check:content` fails on a dead link.
- Meta titles ≤ 70 characters, descriptions 70–200 (checked).

## Data stored

| Data | Where | How long |
|---|---|---|
| None from visitors | — | — |
| Location (only after tapping Share my location or Places near me) | Visitor's phone, and the message they choose to send | Not stored by us; listed in the Privacy Notice |
| Messages or calls a visitor chooses to send us (when the support number is set) | Our phone / WhatsApp; WhatsApp (Meta) as carrier | Same as emails: until closed, then the correspondence period in `lib/legal/config.ts`. Listed in the Privacy Notice |

## Web vs app vs admin

Web only. Content lives in `lib/content/*.ts` as typed data, so a future app or `/api/guides` can serve the same text.

## Lead photos

Each guide page (Handbook, Sacred Sites, Snan Parva calendar and its 6 days, Kalpvas, Akharas, Journey, Etiquette, Safety Desk) shows a wide photo under its title, with the caption **"Illustrative image."** The photos are AI-generated (G-01). The Handbook's cards show a smaller version of each guide's photo.

- Photo, alt text and caption per page: `lib/content/photos.ts` (keyed by page path or snan/place slug).
- Places: only the Triveni Sangam and Bade Hanuman Mandir have one. Bade Hanuman's says "not a photograph of this temple". The other six show none until a real, licensed photo exists, because an AI picture of a real temple shows the wrong building.
- A new guide must get a photo: `pnpm check:content` fails if a live Handbook card, guide or snan day has none.
- The lead photo loads first (it is usually the largest thing on screen); card photos load lazily.

## How to test it by hand

- [ ] `/snan-dates` shows 6 dated rows each marked "Provisional", the provisional note, the countdown and the `.ics` button; the intro says 15 January to 6 March 2027. View source: one `Event` (the Mela), no snan-day Events. The fact-check stamp says "still being checked".
- [ ] `/snan-dates/mauni-amavasya`: date card shows Saturday, 6 February 2027 with the provisional note; the lead says "(provisional, by the Hindu panchang)".
- [ ] Home calendar card shows "15 Jan – 6 Mar, 2027" and the day count.
- [ ] Temporarily set `bathingDatesStatus: "official"` without `bathingSourceUrl`: `pnpm check:content` fails. Remove the start/end `sourceUrl`: it fails too.
- [ ] `/help` on a phone: tapping **Call 112** opens the dialler; **Share my location** asks permission, then opens the share sheet or shows the message.
- [ ] FAQ items open and close with the keyboard (Enter/Space) and without JavaScript.
- [ ] 320 px wide: no sideways scrolling on any guide page; the "Day" column is hidden on small screens.
- [ ] Dark mode (OS setting): text readable, cards visible.
- [ ] DevTools → Network: no request leaves the site.
- [ ] `/places` on a phone: **Places near me** is above the list; after allowing location the list is sorted with rough distances. Desktop: the box sits on the right.
- [ ] A place page: **Directions in Google Maps** opens Google Maps with the place *name* as destination.
- [ ] Phone width: the bottom bar shows 5 tabs, the current section is highlighted, the footer isn't covered when you scroll to the end, and the bar is hidden at 1024 px and wider.
- [ ] Without `SUPPORT_*` env: no Call/WhatsApp buttons. With `SUPPORT_PHONE=+919876543210` (any test number) and a rebuild: buttons on `/help` and in the footer, WhatsApp opens with the greeting. Remove the test value afterwards.
- [ ] Paste a page into the [Rich Results Test](https://search.google.com/test/rich-results): BreadcrumbList and FAQPage are valid.

## Known limits / open gaps

- G-01 🟠: photos are AI-generated and illustrative; six places have none.

- **G-17** 🟠: Mela start/end are official; the six snan dates are provisional (panchang) until the official notice, and the Mela helpline numbers are still missing.
- **G-18** 🟠: facts on these pages are not yet checked by a person.
- **G-19** 🟠: guide pages are English only.
- **G-04**: the Hindi version of the site is still to come.
- **G-20** 🟠: place coordinates are approximate, and the place texts haven't been checked by a person.
- **G-08** ✅ fixed 2026-12-07: every linked section now exists ([discover-and-chronicles.md](discover-and-chronicles.md), [site-search.md](site-search.md)).

## Key files

- Lead photos: `lib/content/photos.ts`, `LeadPhoto` in `components/guide/guide-article.tsx`, masters in `assets/photos/{guides,snan,places}/`.

| Area | File |
|---|---|
| Dates and snan days (facts) | `lib/content/edition.ts` |
| Page texts | `lib/content/snan.ts`, `snan-day-guide.ts`, `kalpvas.ts`, `getting-there.ts`, `guidelines.ts`, `help.ts` |
| Registry (sitemap, /guides, checks) | `lib/content/guides.ts` |
| Content types | `lib/content/types.ts` |
| Page layout (breadcrumb, fact check, TOC, FAQ, related) | `components/guide/guide-article.tsx`, `components/guide/json-ld.tsx` |
| Snan table, countdown, date card | `components/snan/*` |
| Helplines, Share my location | `components/help/*`, `lib/location-message.ts` |
| Places data and page builder | `lib/content/places.ts`, `lib/content/place-guide.ts` |
| Places routes, near me | `app/places/**`, `components/places/places-near-me.tsx`, `lib/geo.ts` |
| Mobile bottom tab bar | `components/site/bottom-tabs*.tsx`, `lib/nav.ts`; body padding in `app/layout.tsx` |
| Call / WhatsApp us | `lib/support.ts`, `components/site/support-contact.tsx` |
| Calendar (.ics, Google link) | `lib/calendar.ts`, `lib/snan-calendar.ts`, `app/snan-dates/calendar.ics/route.ts` |
| Countdown maths (IST) | `lib/countdown.ts` |
| SEO helpers | `lib/seo.ts` (`guideMetadata`), `lib/sitemap.ts`, `app/robots.ts` — see [seo-and-search-console.md](seo-and-search-console.md) |
| Routes | `app/snan-dates/**`, `app/discover/kalpvas`, `app/guides/**`, `app/help`, `app/places/**` |
| Checks | `scripts/check-content.ts` (`pnpm check:content`) |
