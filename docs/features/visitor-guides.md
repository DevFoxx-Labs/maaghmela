# Visitor guides (snan dates, Kalpvas, how to reach, help, dos & don'ts)

_Last updated: 2026-12-06 · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md) (entry "2026-12-06 — Phase 1 visitor guides") · Planning: [docs/research/maghmela-com-analysis.md](../research/maghmela-com-analysis.md)_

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
| Guides index | `/guides` | Links to all of the above; "Stay" and "Facilities" show as *Coming soon* (not links) |
| Snan calendar file | `/snan-dates/calendar.ics` | Returns 404 until dates are confirmed |
| `sitemap.xml`, `robots.txt` | | All built pages + legal pages; `/api/` is disallowed |

Links to these pages: footer "Plan" column on every page, and the home page calendar card's "Key Bathing Dates".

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
2. While dates are missing, each row says **"To be confirmed"** and a note explains that dates come from the official notice.
3. Once dates are filled in:
   - each row shows date, weekday and **Add to Google Calendar**;
   - a **countdown** shows "Next main snan: Mauni Amavasya, in 12 days" (worked out in the browser, in Indian time);
   - **Add all dates to your calendar (.ics)** downloads one file for Apple/Outlook/Google;
   - each snan becomes a schema.org `Event` for search engines.

**Help page:**
1. A large **Call 112** button sits near the top (tap to call on phones), then the other national helplines.
2. **Mela helplines** (police control room, lost & found centre, central hospital) say "To be added from the official Mela notice" until filled.
3. **Share my location:**
   - the visitor taps the button and the browser asks for permission;
   - the phone builds a message with a Google Maps link and opens the phone's share sheet (WhatsApp, SMS…), or shows the message with a **Copy** button.
   - **Nothing is sent to our server.** It works only on our own pages (`Permissions-Policy: geolocation=(self)`).
4. Steps for a lost person, medical help, safe bathing and fraud reporting (1930).

On phones, "On this page" is collapsed so the first section (e.g. Call 112) stays near the top.

## Switches and facts the owner controls

| What | Where | Until filled | After |
|---|---|---|---|
| Snan dates, Mela start/end | `lib/content/edition.ts` (`bathingDates`, `startDate`, `endDate`) | "To be confirmed" everywhere; no countdown, calendar links or `.ics` | Dates, weekday, countdown, calendar links, Event schema |
| Official notice | `edition.ts` `sourceNotice`, `sourceUrl`, `checkedOn` | **Required** as soon as any date is set; `pnpm check:content` fails otherwise | Notice listed first under "Sources"; snan pages show "Checked on …" |
| Mela helplines | `lib/content/help.ts` `melaHelplines[].number` | "To be added from the official Mela notice" | Tap-to-call number |
| Per-page fact check | each guide's `factCheck.checkedOn` | "We are still checking these details…" | "Checked on <date> against official sources" |
| Site origin for sitemap/canonical | env `SITE_URL` | URLs use `http://localhost:3000` | Real URLs |

Pages are static: **rebuild and redeploy after changing any of these.**

## Rules and limits

- **Facts come only from official sources.** Never copy dates, numbers, fares or distances from other private websites. We publish no distances or fares at all for now.
- Text uses the safe inline syntax only (`**bold**`, `[label](/path)` or `https://`), never HTML. Unsafe links render as plain text.
- JSON-LD is escaped so no content can close the `<script>` tag.
- Every internal link in guide content must point to a built page; `pnpm check:content` fails on a dead link.
- Meta titles ≤ 70 characters, descriptions 70–200 (checked).

## Data stored

| Data | Where | How long |
|---|---|---|
| None from visitors | — | — |
| Location (only after tapping Share my location) | Visitor's phone and the message they choose to send | Not stored by us; listed in the Privacy Notice |

## Web vs app vs admin

Web only. Content lives in `lib/content/*.ts` as typed data, so a future app or `/api/guides` can serve the same text.

## How to test it by hand

- [ ] `/snan-dates` shows 6 rows marked "To be confirmed", no countdown and no `.ics` button; `/snan-dates/calendar.ics` returns 404.
- [ ] Temporarily set one date in `edition.ts` without a source: `pnpm check:content` fails. Add `sourceNotice`, `sourceUrl` and `checkedOn`, rebuild: the date, weekday, countdown, Google Calendar link and `.ics` download appear.
- [ ] `/help` on a phone: tapping **Call 112** opens the dialler; **Share my location** asks permission, then opens the share sheet or shows the message.
- [ ] FAQ items open and close with the keyboard (Enter/Space) and without JavaScript.
- [ ] 320 px wide: no sideways scrolling on any guide page; the "Day" column is hidden on small screens.
- [ ] Dark mode (OS setting): text readable, cards visible.
- [ ] DevTools → Network: no request leaves the site.
- [ ] Paste a page into the [Rich Results Test](https://search.google.com/test/rich-results): BreadcrumbList and FAQPage are valid.

## Known limits / open gaps

- **G-17** 🔴: official 2027 dates and Mela helpline numbers not yet supplied.
- **G-18** 🟠: facts on these pages are not yet checked by a person.
- **G-19** 🟠: guide pages are English only.
- **G-04**: the Hindi version of the site is still to come.
- **G-08**: `/search`, `/discover`, `/places` and others still don't exist. The header links to them, so the browser's prefetch logs 404s.

## Key files

| Area | File |
|---|---|
| Dates and snan days (facts) | `lib/content/edition.ts` |
| Page texts | `lib/content/snan.ts`, `snan-day-guide.ts`, `kalpvas.ts`, `getting-there.ts`, `guidelines.ts`, `help.ts` |
| Registry (sitemap, /guides, checks) | `lib/content/guides.ts` |
| Content types | `lib/content/types.ts` |
| Page layout (breadcrumb, fact check, TOC, FAQ, related) | `components/guide/guide-article.tsx`, `components/guide/json-ld.tsx` |
| Snan table, countdown, date card | `components/snan/*` |
| Helplines, Share my location | `components/help/*`, `lib/location-message.ts` |
| Calendar (.ics, Google link) | `lib/calendar.ts`, `lib/snan-calendar.ts`, `app/snan-dates/calendar.ics/route.ts` |
| Countdown maths (IST) | `lib/countdown.ts` |
| SEO helpers | `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts` |
| Routes | `app/snan-dates/**`, `app/discover/kalpvas`, `app/guides/**`, `app/help` |
| Checks | `scripts/check-content.ts` (`pnpm check:content`) |
