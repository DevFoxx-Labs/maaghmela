# Mela facilities: "Find the nearest"

_Last updated 2026-12-08 · Plan item WP-05 (data layer), ready for WP-08 (official layout) and WP-12 (field checks) · Change log: [2026-12-08 — Week 4](../../changes/CHANGELOG.md)_

## What it does and why

Visitors need the nearest **lost-and-found centre, police post, medical camp, drinking water, toilet, changing room, cloakroom, baby-care room, food court, parking or pontoon bridge**, quickly, often with weak signal (problems D01, D05–D07, D09, G01, H01–H03, F05–F06, K04–K06, E04–E06, B06, I04–I05). These change every year with the Mela layout, so they can only come from the **official 2027 layout** (gap G-22). We never copy them from other websites.

This feature is the **whole pipeline, ready for that data**:
- **One data file** of facilities. Each one has a kind, sector, position, hours, an official phone number, access flags (wheelchair, women, baby care) and its proof (official source or our field check, checked-on date, valid until the Mela ends).
- **"Find the nearest"** on On-Ground Essentials: filter by group (Help & lost and found · Medical · Water, toilets & more · Parking & bridges) and by need (wheelchair access, for women, baby care). **Show the nearest to me** sorts by distance on the phone. Each item has its source stamp, a call button (official numbers only) and **Show on map**.
- **The Mela Atlas** gets four facility filters and maroon pins. A "Mela facilities" group heads the list. A link from the finder (`/map?f=<id>`) opens the Atlas on that pin.
- **Until the layout exists**, the finder shows an honest empty state: what is coming, that it comes only from the official layout, and links to Who to call, Someone is lost and the Atlas. The Atlas shows **no** empty facility filters.

## Who uses it

- **Visitors**: on Essentials and the Atlas, in English or Hindi.
- **Editor/owner**: loads the official layout into `lib/facilities/data.ts` (WP-08), and later the field team's checks (WP-12).

## How it works

```mermaid
flowchart LR
  L[Official 2027 layout<br/>notice / map] -->|editor, WP-08| D[lib/facilities/data.ts<br/>status official + source + validUntil]
  F[Field team GPS check<br/>WP-12] -->|status field-verified + checkedOn| D
  D --> T{pnpm check:facilities}
  T -->|rules pass| E[Essentials: Find the nearest<br/>filters · near me · call · stamp]
  T -->|rules pass| M[Mela Atlas: 4 filters, maroon pins,<br/>/map?f=id opens a pin]
  D -->|after validUntil| H[Hidden automatically]
```

**Step by step for a visitor (once there is data):**
1. They open Essentials and see "Find the nearest" with the group and need filters.
2. They tap "Show the nearest to me". The phone asks for location permission. The list sorts nearest first ("under 1 km", "about 2.5 km"). The position never leaves the phone.
3. Each row shows the name, kind, sector, hours, and "Official source · checked … · <source>". Tapping **Call** opens the dialler; **Show on map** opens the Atlas on that pin.
4. After the Mela ends (`validUntil`), items disappear on their own.

## Switches

| What | Where | Until filled | After |
|---|---|---|---|
| Facilities | `lib/facilities/data.ts` `facilities[]` | Empty state on Essentials; no facility filters on the Atlas | List, filters, near me, map pins |
| Official layout record | `facilityLayout` (`published`, `source`, `loadedOn`) | — | **Required** before any facility is added (`check:facilities`) |

There is no feature flag: the data decides. Pages are static, so **rebuild and redeploy** after changing the data file. The plan's live-update path is the editor desk (WP-07/WP-13).

## Rules and limits

Checked by `pnpm check:facilities`:
- Every facility is `official` (from the layout) or `field-verified` (our team saw it), with an https **source**, a `validUntil`, and is not expired.
- Its position is inside the Mela map area.
- Its id is lowercase-safe, its kind is known, and it has names in English **and** Hindi.
- Phone numbers are digits only. Names, notes, hours and sector are plain text: no `<`, `>` or links.
- Ids are unique; facilities need the layout recorded in `facilityLayout`.
- Directions search by **name**, never by our coordinates.

The finder shows at most 40 rows at a time (use the filters). Distances are straight-line, not walking routes (routes come in WP-27).

## Data stored (DPDP)

None about visitors. "Show the nearest to me" uses the position only in the browser tab to sort the list; it is not stored or sent. The Privacy Notice already covers this (the "near me" location row). No new storage key, tracker or processor.

## Web vs app vs admin

Web (both pages are in the offline essential pack). The read-only API (WP-14) and the admin editor (Phase 2) will use the same data model.

## How to test by hand

- [ ] `/guides/facilities` now: "Find the nearest" shows the **waiting for the 2027 layout** box with three working links.
- [ ] `/map` now: filters are only Sangam, Ghats, Temples, Railway stations, Bus stations, Airport (no empty facility chips).
- [ ] With data (editor, on a branch): copy two items from `scripts/fixtures/facilities-sample.ts` into `facilities`, set `facilityLayout`, run `pnpm check:facilities` and `pnpm dev`. Check that the filters, near me, Call, Show on map (`/map?f=<id>` opens the pin), the maroon pins and the "Mela facilities" list group all work. **Never commit sample data.**

## Known limits / open gaps

- **G-22** 🟠 (still open, now only *data*): waits for the official 2027 layout (WP-08).
- **G-38** 🟠 The finder and Atlas **with data** are covered by unit tests on a 20-item sample, but have not yet been seen in a browser with real or sample data (that needs a data load, WP-08).
- Hindi names for every facility are required by the checks; the Hindi texts of the Essentials guide itself are not translated yet (WP-04).

## Key files

| Part | File |
|---|---|
| Kinds and groups (EN + HI) | `lib/facilities/kinds.ts` |
| Data + layout record | `lib/facilities/data.ts` |
| Filters, near me, rules | `lib/facilities/query.ts` |
| Finder texts (EN + HI) | `lib/facilities/text.ts` |
| Finder UI | `components/facilities/facility-finder.tsx` (slot `facility-finder` on `app/[lang]/guides/facilities/page.tsx`) |
| Map pins | `lib/map/points.ts` (`facilityPoint`, `mapPoints(list)`), `components/map/mela-map-explorer.tsx` |
| Tests + sample | `scripts/check-facilities.ts`, `scripts/fixtures/facilities-sample.ts` (test only) |
