# Live operations: deploy freeze, fallback page and runbook

_Last updated 2026-12-23 · Plan item WP-13 · Change log: [2026-12-23 — Live-ops runbook, deploy freeze guard and fallback page](../../changes/CHANGELOG.md)_

## What it does and why

During the Mela (15 Jan – 6 Mar 2027), the site must stay up and correct when crowds are biggest. A bad deploy on the morning of Mauni Amavasya, or a wrong number left up for hours, can send people the wrong way. WP-13 adds three things:

1. **The runbook** ([docs/runbooks/mela-live-ops.md](../runbooks/mela-live-ops.md)): who does what, the daily checks of official sources, how to publish and correct an update, fix-time targets, the deploy freeze, what to do if the site is down, and the data-breach steps.
2. **The deploy freeze guard** (CI): during the launch freeze (11–14 Jan) and from the day before through each snan day, a push to `master` that changes **code** fails. Content and fact fixes (updates, helplines, snan plans, guides, docs) always pass.
3. **The static fallback page** (`public/fallback.html`): one self-contained HTML file in English and Hindi. It has 112, the national helplines and what to do if someone is lost, with no scripts and no external files. The owner also puts a copy on a separate host or sets it as the CDN error page, so it still works when the app is down.

## Who uses it

- **The owner, updates editor, reviewer and on-call developer** follow the runbook.
- **CI** runs the freeze guard on every push to `master`.
- **Visitors** see the fallback page only during an outage.

## How it works

```mermaid
flowchart TD
  P[Push to master] --> G{Freeze window today?<br/>lib/ops/freeze.ts}
  G -- no --> OK[Pass]
  G -- yes --> C{Only content files?}
  C -- yes --> OK
  C -- no --> E{FREEZE-EXCEPTION: reason<br/>in a commit message?}
  E -- yes --> OK
  E -- no --> X[CI fails: wait or get a 2nd person's OK]
  H[help.ts numbers change] --> F[pnpm ops:fallback → public/fallback.html]
  F --> K[pnpm check:ops fails if out of date]
```

**Freeze windows** (India time; `pnpm ops:freeze-guard --calendar` prints them):
- 11–14 Jan: the launch freeze;
- the day before and the day of each snan, by the dates in `lib/content/edition.ts`: 14–15 Jan, 21–22 Jan, 5–6 Feb, 10–11 Feb, 19–20 Feb, 5–6 Mar.
- The snan dates are provisional until the official notice. If the official date differs, update `edition.ts` and the windows move with it.

**Content files** (allowed during a freeze): `lib/content/**`, `lib/facilities/data.ts`, `lib/legal/notices/**`, `lib/i18n/messages/**`, `docs/**`, `changes/**` and `README.md`. Everything else counts as code.

## Switches

| What | Where |
|---|---|
| Launch freeze dates | `LAUNCH_FREEZE` in `lib/ops/freeze.ts` (11–14 Jan, from the plan) |
| Snan freeze dates | Follow `bathingDates` in `lib/content/edition.ts` |
| Which files count as content | `CONTENT_PATHS` in `lib/ops/freeze.ts` |
| Exception | `FREEZE-EXCEPTION: <what, why, who approved>` in a commit message: security or outage fixes only, agreed by a second person |
| Fallback page text and numbers | `lib/ops/fallback.ts` + `lib/content/help.ts`; regenerate with `pnpm ops:fallback` |

## Rules and limits (`pnpm check:ops`)

- Every dated snan day has a window that starts the day before; the windows use India time (checked at 23:59 and 00:00 IST).
- During a window, content-only changes pass and code changes fail. An exception needs a reason, not just the word.
- The fallback page is up to date with the helpline list:
  - no scripts, links to other files, images or frames;
  - every number is a national or official Mela number;
  - it has Hindi text.
- The runbook has all its sections.
- CI runs the guard on pushes, with the pushed range.

**Limits:** the guard checks pushes to `master`, not the hosting deploy itself. If the host deploys from another branch or by hand, the freeze is only a rule on paper; this is an owner setting. It also can't stop a content edit that is wrong, which is what the reviewer and the runbook's §4 are for.

## Data stored (DPDP)

None. The fallback page is static and has no forms, storage or trackers. The runbook's §7 covers what to do in a data breach (the shops directory and accounts store personal data).

## Web vs app vs admin

The web site and CI. The mobile app should show its own offline help screen when the API is unreachable (logged for the app team in owner-todo). There is no admin side.

## How to test by hand

- [ ] `pnpm ops:freeze-guard --calendar` prints 7 windows.
- [ ] `FREEZE_NOW=2027-02-05T10:00:00+05:30 pnpm ops:freeze-guard` on a commit that changes a component fails; on a commit that changes only `lib/content/updates.ts` it passes.
- [ ] Open `/fallback.html` on a phone, in airplane mode after one visit too: 112 is big and red, and tapping a number opens the dialler.
- [ ] Before 11 Jan: a practice run of one update and one rollback, timed (owner-todo).

## Known limits / open gaps

- **G-44** 🟠 Roles are not named yet (editor, reviewer, on-call). The fallback page is not yet on a separate host or set as the CDN error page. Branch protection is not on, so the freeze is only enforced if pushes go through CI (owner-todo).
- **G-40** 🟠 Official social accounts are not allow-listed as sources yet.

## Key files

| Part | File |
|---|---|
| Runbook | `docs/runbooks/mela-live-ops.md` |
| Freeze windows and rules | `lib/ops/freeze.ts` |
| CI guard | `scripts/freeze-guard.ts` (`pnpm ops:freeze-guard`), job `freeze` in `.github/workflows/ci.yml` |
| Fallback page | `lib/ops/fallback.ts` → `public/fallback.html` (`pnpm ops:fallback`) |
| Tests | `scripts/check-ops.ts` (`pnpm check:ops`, part of `pnpm check`) |
