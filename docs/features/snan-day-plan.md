# Snan-day crowd and safety plan

_Last updated 2026-12-22 · Plan item WP-06 · Change log: [2026-12-22 — Snan-day crowd and safety plan](../../changes/CHANGELOG.md)_

## What it does and why

On the six big snan days, crowds of pilgrims come to the Sangam in a few hours. Visitors don't know:
- which ghats are open;
- where vehicles are stopped;
- how to get back to the station;
- how to stay safe in cold water;
- how an elder or a wheelchair user can manage.

These are problems E01–E03, E08, E10–E11, A12, H04–H05, B05, B15, I15 and I18.

Every snan page (`/snan-dates/<day>`, English and Hindi) now has five sections:

1. **Which ghats are open**
2. **Traffic and vehicle rules**
3. **Getting back**
4. **Cold and water safety**
5. **For elderly and wheelchair users**

Each section has two parts:
- **Official arrangements for this day.** This shows what the Mela administration and the police announce: open ghats, no-vehicle zones, diversions, parking, return routes, water police points and accessible routes, with the source. Until they publish their plan it says **"Not yet announced"**. We never guess, and we never copy a private site.
- **General advice.** This is safety advice that holds on any snan day. It has no times, numbers, fares or crowd claims of our own. We never say "safe time to bathe" or "less crowded now" (solution-plan §6).

The guidelines page (`/guides/guidelines`) also has a reusable **"In a cold wave"** section, with a warning box that links to official cold-wave alerts on `/updates`.

## Who uses it

- **Pilgrims and families** read it before a snan day. It is in the offline pack, so it also works at the ghat.
- **Residents** use the traffic section and its link to official diversions.
- **The editor** fills in the official part when the administration publishes the snan-day plans.

## How it works

```mermaid
flowchart TD
  O[Official snan-day plan<br/>Mela admin / police notice] --> E[Editor fills snanDayPlans in<br/>lib/content/snan-plan.ts<br/>items EN + HI, source, checkedOn]
  E --> C[pnpm check:safety + CI]
  C --> P[Snan page: 'Official arrangements for this day'<br/>with FactStamp]
  N[No plan yet] --> P2[Snan page: 'Not yet announced'<br/>+ link to Official updates]
  D[Changes on the day] --> U[/updates + urgent banner<br/>on the snan pages/]
```

**For the visitor:** open a snan page and scroll past the date, meaning, customs and tips. The five plan sections follow. Each one has a short intro, the official box and the general advice.

**What the server does:** nothing at request time. The pages are static, built from `lib/content/snan-plan.ts`, and nothing is stored about visitors.

## Switches

| What | Where | Until filled | After |
|---|---|---|---|
| Official arrangements per day and section | `snanDayPlans[<slug>].<ghats\|traffic\|return\|water\|access>` in `lib/content/snan-plan.ts`: set `items` (EN + HI), `status: "official"`, `source`, `checkedOn` | "Not yet announced" box | A list with an "Official source" stamp |
| General advice and headings | `PLAN_TEXT` in the same file | — | — |
| Changes on the day itself | `lib/content/updates.ts` ([official-updates.md](official-updates.md)) | — | Card on `/updates`; urgent ones as a banner on the snan pages |

There is no feature flag. The sections are always shown, and the official part is honest about what is still missing.

## Rules and limits (`pnpm check:safety`)

- **Official part:**
  - every day has all five parts;
  - items need `status: "official"` (or field-verified) with a source;
  - `unpublished` must have no items;
  - `provisional` is refused;
  - every item needs English and Devanagari Hindi.
- **Advice text:**
  - English and Hindi have the same links, and every link goes to a real page;
  - no clock times, fares or crowd figures (lakh/crore);
  - no "safe time", "best time", "less crowd" or "quiet now" wording, in either language;
  - any helpline in bold must be a national helpline.
- **Pages:** both snan-page languages contain the five sections and their slots, and the guidelines page has the cold-wave section in both languages.

## Data stored (DPDP)

None. These are static content pages with no new storage, tracker or processor, so the notices are unchanged.

## Web vs app vs admin

Web only for now (the snan pages, EN + HI; other languages show English with a note). The app can link to the snan pages. Editing is a pull request until the Phase 2 admin panel.

## How to test by hand

- [ ] `/snan-dates/mauni-amavasya`: after "Tips for the day" come five sections. Each has an intro, a dashed "Not yet announced" box that links to Official updates, and the advice list. They also appear in "On this page".
- [ ] `/hi/snan-dates/mauni-amavasya`: the same, in Hindi.
- [ ] `/guides/guidelines` and `/hi/guides/guidelines`: an "In a cold wave" section with a warning box.
- [ ] On a branch, fill `snanDayPlans["mauni-amavasya"].ghats` with an official item and source. The box turns into "Official arrangements for this day" with the source stamp.
- [ ] 320 px, light and dark: nothing scrolls sideways.

## Known limits / open gaps

- **G-42** 🟠 The official snan-day plans for 2027 have not been published, so all 30 official parts say "Not yet announced" (owner to-do).
- **G-37** 🟠 The Hindi texts need a human review.
- The advice is general. Ghat names, sectors and parking come with the official layout (WP-08).

## Key files

| Part | File |
|---|---|
| Plans, texts, rules, section builder | `lib/content/snan-plan.ts` |
| Official box + slots | `components/snan/snan-plan-official.tsx` |
| Snan pages EN / HI | `lib/content/snan-day-guide.ts`, `lib/content/hi/snan.ts`, `app/[lang]/snan-dates/[slug]/page.tsx` |
| Cold-wave section | `lib/content/guidelines.ts`, `lib/content/hi/guidelines.ts` |
| Tests | `scripts/check-safety.ts` (`pnpm check:safety`) |
