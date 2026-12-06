# Legal pages & cookie consent

_Last updated: 2026-12-06 · Rule: India DPDP Act 2023 / DPDP Rules 2025 (`dpdp-compliance` skill) · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md)_

## What it does and why

Indian law (the DPDP Act) requires a website to tell people, in plain language, what personal data it handles
and why, how to use their rights, and who to complain to. Optional cookies may only be used after a clear
"yes" that is as easy to take back as to give. This feature provides:

- **Four notices** in English and Hindi: Privacy Notice, Terms of Service, Cookie Policy, and Your rights & grievances.
- **One source for the texts.** Each notice is written once, with a version and a date. The website pages and a JSON API (for future apps) read the same text.
- **Cookie consent.** "Cookie preferences" is in the footer on every page. The cookie banner appears **only when the site actually uses an optional cookie**.

> The texts are **drafts**. They need the owner's real details, a lawyer's review and a Hindi translator's review.
> Until then each page shows a "draft awaiting legal review" note, and missing facts show as
> "[… — to be confirmed]". This is not legal advice.

## Who uses it

- **Visitors**, without signing in: they read the notices and change cookie choices.
- **The owner**: supplies the legal facts (env vars), gets the texts reviewed, and approves any new tracker.
- **Future mobile app**: reads `GET /api/legal` and `GET /api/legal/{slug}`.

## How it works

```mermaid
flowchart LR
  N[lib/legal/notices/*.ts<br/>EN + HI, version, date] --> R[resolveNotice<br/>fill placeholders from env]
  C[lib/consent/cookie-registry.ts<br/>every cookie + category] --> R
  R --> P[/legal/... and /hi/legal/... pages/]
  R --> A[/api/legal JSON/]
  C --> B{any optional category<br/>with items?}
  B -- no (today) --> X[No banner. Cookie preferences says<br/>there are no optional cookies]
  B -- yes --> Y[Banner: Reject all = Accept all + Customize]
  Y --> K[mm_consent cookie<br/>version + time + choices]
```

### A visitor reading a notice
1. Footer → **Legal & privacy** → e.g. *Privacy Notice* (`/legal/privacy`), or *कानूनी सूचनाएँ (हिन्दी)*.
2. The page shows the title, a short summary, the version, the last-updated date, a link to the other language, the draft note, an "On this page" list (sticky on desktop) and the sections.
3. Missing owner facts show as "[… — to be confirmed]". A placeholder email or phone number is never turned into a clickable link.

### A visitor and cookies (today: no optional cookies)
1. **No banner appears**, and no cookie is set.
2. **Cookie preferences** (footer, or the button inside the notices) opens a dialog. It says the site uses no optional cookies and lists the strictly necessary storage: the `mm_consent` cookie, and `mm_map_camp` (device storage set only when a visitor saves "My camp" on the [Mela map](mela-map.md)).

### A visitor and cookies (once an optional tracker, video or map is added)
1. On first visit a banner appears at the bottom, as an overlay so the page doesn't jump. **Reject all** and **Accept all** look exactly the same. **Customize** opens the switches. **✕** counts as reject.
2. Optional switches start **off**. Nothing optional loads before an explicit "yes". Code must check `useConsent().granted("analytics")` before loading anything.
3. The choice is saved in `mm_consent` (12 months) with the policy version and time. If the policy version changes, or a new category is added, the visitor is asked again.
4. **Withdrawal:** switching a category off deletes that category's cookies and storage (from the registry) and reloads the page, so its scripts are gone.
5. The banner and dialog are in the page language (all 23 languages, [languages.md](languages.md)); the notices themselves are English + Hindi, and other languages show the English notice with a note.

## Switches and settings

| Setting | Where | Effect |
|---|---|---|
| Legal facts (`SITE_ORG_NAME`, `LEGAL_*`, `GRIEVANCE_OFFICER_*`) | env, see `.env.example` | Filled into all notices and the API. Unset = visible placeholder. Pages are static, so **rebuild after changing**. |
| Timelines and retention (48 h / 30 days / 90 days / 3 years) | `lib/legal/config.ts` | Proposed commitments the owner must confirm. |
| `status: "draft" \| "final"` | each notice file | `draft` shows the review note. |
| `version` / `lastUpdated` | each notice file | Shown on the page and in the API; part of `noticeVersionString()` for the future ledger. |
| Cookie categories and items | `lib/consent/cookie-registry.ts` | Drives the Cookie Policy table **and** the banner. |
| `COOKIE_POLICY_VERSION` | same file | Bump it when the registry changes; visitors are then asked again. |
| `CONSENT_LEDGER_READY` | same file | Must stay `false` until the server ledger exists (G-14). `pnpm check:legal` blocks optional cookies until then. |

## Rules (how to change things safely)

- **Adding a tracker, embed or SDK:** add its items to the registry (category, purpose, lifetime, EN + HI), bump `COOKIE_POLICY_VERSION`, add the provider to the Privacy Notice "Who we share it with" table, bump the privacy `version`, build the consent ledger first (G-14), and load the script only when `granted(...)` is true. Do all of this in the same change.
- **Changing notice text:** edit EN and HI together (`pnpm check:legal` fails if their section structure differs) and bump `version` and `lastUpdated`.
- Never type legal facts into the texts; use `{{placeholders}}` from `legalVars()`.
- Text markup is only `**bold**` and `[label](href)`. Links are allow-listed (internal path, `#`, `mailto:`, `https:`). No raw HTML.

## Data stored

| What | Where | How long |
|---|---|---|
| `mm_consent`: policy version, time, and choices per optional category | Visitor's browser (first-party cookie, `SameSite=Lax`, `Secure` on https) | 12 months |
| `mm_map_camp` (localStorage): the "My camp" position + optional label, only after the visitor taps Save on `/map` | Visitor's browser only; never sent to us | Until the visitor removes it or clears browser data |
| Nothing on the server yet | — | The ledger is G-14 |

## Web vs app vs admin

- **Web:** `/legal`, `/legal/{privacy,terms,cookies,grievance}`, `/hi/legal`, `/hi/legal/{…}`.
- **App:** `GET /api/legal` (index plus `versions` string) and `GET /api/legal/{slug}` (`{ en, hi }`, placeholders filled, cookie table and contact card expanded). Both are static.
- **Admin:** none yet.

## How to test by hand

- [ ] `pnpm check:legal`: 11 checks pass.
- [ ] Open `/`: no banner. DevTools → Application → Cookies is empty. Network shows only your own site.
- [ ] Footer → **Cookie preferences**: the dialog says there are no optional cookies; Esc and ✕ close it.
- [ ] `/legal/privacy`: version, date and draft note show. "हिन्दी में पढ़ें" switches to `/hi/legal/privacy` in Devanagari.
- [ ] `/legal/cookies`: the table lists `mm_consent` and `mm_map_camp`.
- [ ] `/api/legal` and `/api/legal/privacy` return JSON; `/api/legal/nope` returns 404.
- [ ] Banner flow: temporarily add an item to the `analytics` category and set `CONSENT_LEDGER_READY = true` on a local branch only. Check the banner shows, Reject/Accept look equal, ✕ rejects, Customize starts off, and switching off later deletes the cookie and reloads. Revert before committing; `check:legal` fails otherwise.

## Known limits / open gaps

G-03 (drafts, placeholders, reviews) · G-04 (Hindi beyond legal pages) · **G-14** consent ledger ·
**G-15** request form · G-16 soft-404 for unknown slugs · G-09 CI gates. See [known-gaps.md](../known-gaps.md).

## Key files

| What | File |
|---|---|
| Notice model | `lib/legal/types.ts` |
| Notice texts (EN + HI) | `lib/legal/notices/{privacy,terms,cookies,grievance}.ts` |
| Registry, placeholder fill, version string | `lib/legal/index.ts` |
| Legal facts from env | `lib/legal/config.ts`, `.env.example` |
| Safe inline markup | `lib/legal/inline.ts` |
| Cookie registry | `lib/consent/cookie-registry.ts` |
| Consent logic (pure) | `lib/consent/consent.ts` |
| Browser cookie store and withdrawal | `lib/consent/client-store.ts` |
| Provider, `useConsent()`, banner, dialog, footer button | `components/consent/*` |
| Notice page renderer and index | `components/legal/*` |
| Routes | `app/[lang]/legal/**` (served at `/legal/**`, `/hi/legal/**`, …), `app/api/legal/**` |
| Checks | `scripts/check-legal.ts` (`pnpm check:legal`) |
