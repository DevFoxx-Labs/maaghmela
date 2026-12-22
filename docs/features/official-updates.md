# Official updates and the urgent banner

_Last updated 2026-12-18 · Plan items WP-07 and N-6 · Change log: [2026-12-18 — Official updates page](../../changes/CHANGELOG.md)_

## What it does and why

During the Mela the administration, the police and the railways keep announcing changes: a pontoon bridge closes, traffic is diverted on a snan day, a cold-wave alert goes out, a helpline number changes. Visitors hear about them late, through rumours or on social media without a source (problems N01, N04, N10, N11, B05, B13, M02, M07, M09, I15, I18, K13).

`/updates` lists these announcements in one place, in **English and Hindi**. Each one shows:
- **who announced it**, with a link to the official notice;
- **where** it applies;
- **from when and until when** it applies.

The newest **urgent** update also shows as a red banner at the top of the Help, "Someone is lost", Map and snan pages.

**What we don't do:** write our own crowd estimates, "quiet now" or "safe time to bathe" claims, or anything without an official source (solution-plan §6). On the ground, police and loudspeaker announcements come first, and the page says so.

## Who uses it

- **Visitors and residents:** read `/updates`, or see the banner on the pages they already use.
- **People who can't hear announcements (N-6):** every update has full text in Hindi and English, and screen readers announce the banner.
- **The mobile app:** reads `GET /api/v1/updates`.
- **Feed readers, newsrooms and volunteers:** the Atom feed `/api/v1/updates/feed` (Hindi: `?lang=hi`).
- **The editor** adds updates to `lib/content/updates.ts`. A second person approves any `urgent` one.

## How it works

```mermaid
flowchart TD
  N[Official notice / post<br/>Mela admin · police · railways · IMD] --> E[Editor adds it to<br/>lib/content/updates.ts<br/>EN + HI, source, until]
  E --> C[pnpm check:updates<br/>+ CI on the pull request]
  C -->|urgent: 2nd person approves| D[Merge → deploy ~3–5 min]
  D --> V[updatesView: cached ~1 min<br/>splits by time]
  V --> P[/updates: In force now · Coming up · Ended/]
  V --> B[Urgent banner on Help, Lost,<br/>Map and snan pages]
  V --> A[/api/v1/updates JSON + Atom feed/]
  V -. validUntil passes .-> X[Moves to Ended by itself<br/>no deploy]
```

**Adding an update:**
1. The editor copies the commented example at the top of `lib/content/updates.ts` and fills it in:
   - `id`, `kind`, `severity`;
   - `publishedAt`, `validUntil` (optional `validFrom`), all in India time with `+05:30`;
   - `areas`, English and Hindi text, and the `source`.
2. They run `pnpm check:updates`, then open a pull request. CI runs every check.
3. **`urgent`** needs a second person to approve the PR, because it shows as a banner on the safety pages.
4. After merge and deploy (about 3–5 minutes), it appears on the page, in the banner (if urgent), in the API and in the feed.

**What the server does:**
- `lib/updates/cached.ts` sorts the list by time: hidden before `publishedAt`, *Coming up* before `validFrom`, *In force now*, then *Ended* after `validUntil`.
- The sorted list is cached with Next's `minutes` profile. It is part of the prerendered page and is rebuilt in the background at most about a minute after a request. So an update **leaves the page and the banner on its own** once `validUntil` passes, with no deploy.
- Nothing is stored about visitors.

**On the phone:** `/updates` is in the offline essential pack.
- A saved copy can be older than the live list. The banner and the "in force" cards check the phone's clock (`UntilGuard`), so an ended alert is hidden or marked *Ended* there too.
- The offline banner still says when the page was saved.

## Switches

| What | Where | Default |
|---|---|---|
| The updates themselves | `lib/content/updates.ts` → `officialUpdates` | Empty: the page says "No official update is in force right now" |
| Official accounts that aren't `.gov.in` / `.nic.in` (e.g. a verified Mela police X account) | `OFFICIAL_ACCOUNT_PREFIXES` in `lib/updates/model.ts` | Empty: only government websites count as a source |
| How quickly ended items disappear | `cacheLife("minutes")` in `lib/updates/cached.ts` | Refreshed in the background ≤ ~1 min after a request |

There is no on/off flag. An empty list shows the honest empty state and no banner.

## Rules and limits (enforced by `pnpm check:updates`)

- **Source:** https only, on a `.gov.in` or `.nic.in` host or in the allow-list. Never a private website. Links inside the text may go only to our own pages or to official sources.
- **Both languages:** English and Hindi title and body are required, and the Hindi must contain Devanagari.
- **Dates:**
  - date-times must carry an offset (`+05:30`);
  - `validUntil` must come after the start;
  - `validFrom` can't be before `publishedAt`.
  - An item with a broken date is **never shown**, so a typo can't leave a banner up.
- **Urgent** lasts at most **72 hours**. Any update lasts at most 120 days.
- **Text:**
  - title up to 120 characters, body up to 1,200;
  - only `**bold**` and `[label](link)` formatting;
  - no control or text-direction characters (they could make a number read differently).
- **Ids:** unique and in kebab-case, never reused (they're used in links like `/updates#id`).
- **Limits on what's shown:** the banner shows only the newest urgent update in force. The ended list shows at most 20.
- The JSON API takes no input. The feed accepts only `lang=hi`; anything else gets English. Both are read-only, public data, `Cache-Control: public, max-age=60`.

## Data stored (DPDP)

None about visitors. The page, the banner, the API and the feed are public data, with no form, cookie, storage or tracker. The offline copy of `/updates` uses the existing service-worker page cache, which is already listed in the cookie registry and Cookie Policy. So the notices are unchanged.

## Web vs app vs admin

| | Web | App | Admin |
|---|---|---|---|
| List | `/updates` (EN, HI; other languages get English with a note) | `GET /api/v1/updates` | — |
| Banner | Help, Lost, Map, snan calendar and the 6 snan pages | Use `banner` (an id) from the API and re-check `validUntil` on the phone | — |
| Editing | — | — | Phases 0–1: a pull request to `lib/content/updates.ts`. Phase 2: the admin panel |

## How to test by hand

- [ ] `/updates` and `/hi/updates` with no updates: the empty-state card, "Other ways to hear official news" and the feed link appear. There is no banner on `/help`.
- [ ] On a branch, add an `urgent` update that is in force now, then run `pnpm dev`:
  - the red banner shows on `/help`, `/help/lost`, `/map`, `/snan-dates` and `/snan-dates/mauni-amavasya`, in Hindi on `/hi/...`;
  - "Details" jumps to the card on `/updates`.
- [ ] Set its `validUntil` 2 minutes ahead and keep the page open. Within about 30 s of that time the banner disappears without a reload. After a reload (≈ 1 min later) the card is under "Ended recently".
- [ ] A screen reader (TalkBack or VoiceOver) announces the banner when the page loads.
- [ ] `/api/v1/updates` returns JSON with `live`, `upcoming`, `ended` and `banner`. `/api/v1/updates/feed?lang=hi` opens in a feed reader with Hindi titles.
- [ ] 320 px, light and dark: a long Hindi title wraps and nothing scrolls sideways.
- [ ] Airplane mode after one online visit: `/updates` opens from the saved copy.

## Known limits / open gaps

- **G-40** 🟠 There are no updates yet, and no editor is named for the Mela. Until then the page is an honest empty state (owner to-do).
- **G-41** 🟡 Publishing needs a deploy (~3–5 min). An update can't be pushed out in seconds, and nobody gets a push notification (opt-in alerts are WP-34, Phase 3). An admin panel editor is Phase 2.
- **G-37** 🟠 The Hindi page texts need a human review. The 21 other languages show the English page with a note (G-25).
- Not tested on real phones yet (G-34).

## Key files

| Part | File |
|---|---|
| The editor's list | `lib/content/updates.ts` |
| Types, rules, time windows, Atom feed | `lib/updates/model.ts` |
| Cached view (≈ 1 min) | `lib/updates/cached.ts` |
| Page and banner texts (EN + HI), India-time dates | `lib/updates/text.ts` |
| Page | `app/[lang]/updates/page.tsx` |
| Card, banner, phone-clock guard | `components/updates/{update-card,urgent-banner,until-guard}.tsx` |
| Banner placement | `GuideArticle` `notice` prop; Help, Lost, Map and snan pages |
| JSON API, Atom feed | `app/api/v1/updates/route.ts`, `app/api/v1/updates/feed/route.ts` |
| Tests | `scripts/check-updates.ts` (`pnpm check:updates`) |
