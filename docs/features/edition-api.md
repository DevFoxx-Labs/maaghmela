# Edition API for partner sites

_Last updated 2026-12-22 · Change log: [2026-12-22 — Edition API](../../changes/CHANGELOG.md)_

## What it does and why

`GET /api/v1/edition` publishes the current Mela edition as JSON:
- the start and end dates, with their official source;
- the six snan days, with their dates and status ("provisional" or "official");
- the paths of the main help pages.

**Who uses it:** our partner site **TeerthRajPrayag** (same owner and team) shows a live Magh Mela panel from it, and the mobile app can use it too.

**Why one API:** the dates live in exactly **one place**, `lib/content/edition.ts`. Partners never keep their own copy, so a date can't be wrong on one site and right on the other. It also fixes the old mockup dates on TeerthRajPrayag.

## Flow

```
Editor updates lib/content/edition.ts  →  pnpm check:content  →  deploy
   → /api/v1/edition (prerendered JSON, Cache-Control: public, max-age=300)
   → TeerthRajPrayag server fetches it (≤ every few minutes, 3 s timeout, 64 KB cap, schema check)
   → shows dates + "provisional" label + links back to our snan, updates, map and help pages
```

## Response

```json
{
  "year": 2027,
  "startDate": "2027-01-15",
  "endDate": "2027-03-06",
  "source": { "title": "…", "url": "https://…gov.in/…", "checkedOn": "2026-12-06" },
  "bathingDatesStatus": "provisional",
  "bathingSource": null,
  "snanDays": [{ "slug": "makar-sankranti", "name": "Makar Sankranti", "nameHi": "मकर संक्रांति", "date": "2027-01-15", "path": "/snan-dates/makar-sankranti" }],
  "paths": { "snanDates": "/snan-dates", "updates": "/updates", "map": "/map", "help": "/help", "lost": "/help/lost" }
}
```

## Rules

- **Read-only.** No parameters, no cookies, public data only. Built at deploy time. `pnpm check:content` fails if the route ever reads input or adds a write method.
- **Provisional dates are always labelled.** While `bathingDatesStatus` is `"provisional"`:
  - `bathingSource` is `null`;
  - partners must show the provisional label next to every snan date;
  - partners must not send snan-day Event schema.
- **Urgent alerts come from a separate endpoint.** Partners read them from `GET /api/v1/updates` (see [official-updates.md](official-updates.md)).

## Data stored (DPDP)

None. The endpoint receives no visitor data and sets no cookies. A partner fetches it from its own server, so readers' browsers never call this site until they click a link.

## How to test

- [ ] Open `/api/v1/edition`. The dates match `/snan-dates`, and the status is `provisional`.
- [ ] Change a date in `edition.ts`. After a rebuild, the API shows the new date.

## Key files

`app/api/v1/edition/route.ts` · `lib/content/edition.ts` · `lib/content/snan.ts` · test in `scripts/check-content.ts`
