# Magh Mela — implementation plan

_Written 2026-12-06 · Turns [solution-plan.md](solution-plan.md) (the "what and why") into work packages: what to build, in which files, with what data, tests and acceptance checks, in what order. Problem IDs (A01, I06, …) refer to [docs/mela-problems.md](../mela-problems.md)._

> **2026-12-07:** re-baselined in [problem-solution-map.md](problem-solution-map.md) §6. F1–F5 and WP-01…WP-05 hadn't started on 7 Dec, and Wave A needs about 35 dev-days against about 28 working days. That document also adds work packages N-1 … N-6 and maps every problem ID to a work package and status.

**Who this is for:** the owner (to approve order and decisions) and the developers and editors who will build it.

---

## 0. Summary

- **The clock:** Magh Mela 2027 runs **15 Jan – 6 Mar 2027** (`lib/content/edition.ts`). Today is 6 Dec 2026, so there are **about 5½ weeks** to the opening. The biggest crowd day is **Mauni Amavasya (6 Feb, provisional)**. The plan therefore has two Phase 0 deadlines:
  - **Wave A, by 10 Jan:** what a visitor needs on day one (offline, help, lost person, family card, Hindi, facilities shell).
  - **Wave B, by 31 Jan:** what matters most before Mauni Amavasya (official facility data, crowd plans, printed posters, updates page).
- **No database until Phase 2.** Phases 0–1 stay a static/edge site with content in typed files, which is faster, cheaper and harder to break during the Mela. Personal data (family card, my camp, my plan) stays on the visitor's phone.
- **Every work package (WP)** below lists: problems solved · routes and files · data · privacy · security · tests · "done when". Each one also gets its own `docs/features/<name>.md`, a change-log entry and gap updates when built (project rules).
- **35 work packages** in 5 phases. Effort is in developer-days (d) for one experienced developer; editor and field work is listed separately.

```mermaid
gantt
  dateFormat YYYY-MM-DD
  title Delivery timeline
  section Phase 0
  Foundation (F1–F5)        :f, 2026-12-07, 9d
  Wave A (day-one safety)   :a, 2026-12-10, 31d
  Wave B (before Mauni Amavasya) :b, 2027-01-05, 26d
  section Phase 1 (Mela live)
  Live ops + research       :p1, 2027-01-15, 50d
  section Phase 2
  Platform + directories    :p2, 2027-03-08, 170d
  section Phase 3
  Community + partners      :p3, 2027-09-01, 120d
```

---

## 1. Where we start (built as of 2026-12-06)

| Area | Built | Relevant open gaps |
|---|---|---|
| Content & guides | Snan dates (provisional), 6 snan pages, `.ics`, Kalpvas, getting there, guidelines, help & SOS, places + near me, akharas (13), people section in progress | G-17 (official snan/helplines), G-18, G-20, G-27 (fact checks) |
| Map | `/map`: self-hosted OSM tiles, filters, "where am I", **My camp** saved on the phone + share | G-22 (no Mela facilities), G-23 (no offline map) |
| Languages | `[lang]` routes; menus/home/cookie texts in 23 languages | G-25 (guide texts English only), G-26 (machine translations) |
| Legal & consent | EN + HI notices, `/api/legal`, cookie registry + banner | G-14 (no ledger), G-15 (no rights form), G-03 (drafts) |
| Quality gates | `check:legal/content/seo/map/theme/i18n` (node:test), lint, build | G-07 (no CSP), G-09 (no CI), G-24 (JS 184 KB > 170 KB budget) |

So **visitor information (A), places (D, J), and the map base are well along**. The big missing pieces are **offline, Mela facilities, the lost-person flow, the family card, guide translations, live updates and every server-side feature**.

---

## 2. Rules every work package follows

1. **Facts carry their proof.** Every edition-scoped fact uses the shared `Sourced` fields (WP F3): `source`, `checkedOn`, `validUntil`, `status` (`provisional` | `official` | `field-verified`). The UI shows them; expired items are hidden; `check:content` fails on missing sources. Snan days may be shown from the panchang only as `provisional` (AGENTS.md).
2. **On-phone first.** If a feature can work without our server, it does. New `localStorage`/Cache Storage keys go into `lib/consent/cookie-registry.ts` and the notices (EN + HI, bump `version`), then `pnpm check:legal`.
3. **Hindi ships with English** for every P0 page. Other languages follow, `noindex` until reviewed (existing i18n rule).
4. **Feature flags fail closed** for anything server-side (`FEATURE_X === "true"`); on-phone static features don't need one.
5. **Performance:** P0 pages server-rendered, no new JS on the critical path, ≤ 170 KB initial JS (fix G-24 in F4), work at 320 px and in dark mode.
6. **Icons:** Hugeicons free only. **No new npm package without the owner's OK**; each WP names any package it needs (§9).
7. **Security:** threat model in the change-log entry; negative tests for each abuse case; public write endpoints rate-limited (there are none until Phase 2).

---

## 3. Foundation (do first, 7–10 Dec) — 9 d

| WP | What | Files | Done when |
|---|---|---|---|
| **F1** CI gates (G-09) | GitHub Actions: `pnpm install --frozen-lockfile`, `tsc --noEmit`, `lint`, all `check:*`, `build`, `pnpm audit --prod`, gitleaks. Branch protection on `master`. | `.github/workflows/ci.yml` | A PR with a type error, a failing check or a leaked test secret is blocked. **2 d** |
| **F2** CSP (G-07) | Nonce-based CSP in `proxy.ts` per `node_modules/next/dist/docs/app/guides/content-security-policy.md`; `worker-src 'self' blob:` for maplibre and the service worker. | `proxy.ts`, `next.config.ts` | No CSP violations on all routes (headless Chrome console), header present; `check:seo`-style test asserts the header. **2 d** |
| **F3** Sourced-fact model | Shared type + helpers: `Sourced`, `isExpired()`, `freshnessLabel()`; `<FactStamp>` component ("Official · checked 12 Jan" / "Provisional" / "Not yet published"). Adopt in help, snan, places. | `lib/content/types.ts`, `lib/content/sourced.ts`, `components/ui/fact-stamp.tsx`, `scripts/check-content.ts` | `check:content` fails on a fact with no source or an expired `validUntil`. **2 d** |
| **F4** JS budget (G-24) | Find what puts shared JS at 184 KB (bundle analyzer output of `next build`), move client-only bits behind dynamic imports; add a size check to CI. | `scripts/check-bundle.ts` | Shared first-load JS ≤ 170 KB gzip on `/places`, `/help`, `/snan-dates`; CI fails above. **2 d** |
| **F5** Lighthouse baseline | Lighthouse mobile, median of 5 runs, on `/`, `/help`, `/snan-dates`, `/map`; numbers in the change log. (Lighthouse CI in F1 once the owner OKs `@lhci/cli`.) | — | Baseline recorded. **1 d** |

---

## 4. Phase 0 — Wave A: day-one safety (by 10 Jan 2027)

### WP-01 Offline mode / installable app (PWA) — **P0** · 6 d
**Problems:** D15, I16, N05, N06, D14, G-23.
**Build:**
- Hand-written service worker `public/sw.js` (no package; Next 16 PWA guide `node_modules/next/dist/docs/app/guides/progressive-web-apps.md`), registered by a small client component after `load`.
- **Essential pack** (pre-cached on first visit, per active language, target ≤ 3 MB): Help & SOS, lost-person page, family card page, snan dates, facilities list, `/map` page shell, fonts, icons.
- Strategies: HTML = network-first with cache fallback; static assets = cache-first (they are fingerprinted); `/map-tiles/<build>/*` = cache-first.
- **"Save map for offline"** button on `/map`: downloads the Mela-area tile set (~9 MB, size shown before download), progress bar, "Saved on 14 Jan" label, "Remove" button.
- **Offline banner:** "You're offline. Showing information saved on 14 Jan, 09:20." (`navigator.onLine` + failed fetch).
- `app/manifest.ts` already exists — add `start_url` per language, shortcuts (Help, Map, Family card).
**Privacy:** Cache Storage holds only public pages; register it in the cookie registry as strictly necessary storage; notices EN + HI updated, `check:legal`.
**Security:** the SW only caches same-origin GETs, never `/api/*` responses with personal data (there are none yet); SW file served `Cache-Control: no-cache`; versioned cache names, old ones deleted on activate.
**Tests:** unit test for the route→strategy matcher (node:test); Playwright-style manual run in headless Chrome: load once → go offline → Help, family card, snan, map with saved tiles all render.
**Done when:** all P0 pages open in airplane mode on a mid-range Android (Chrome) and iPhone (Safari) after one online visit.

### WP-02 Safety Desk v2 + "Someone is lost" flow — **P0** · 4 d
**Problems:** I01–I07, I10, K01, E09, N12.
**Build:**
- New page `/[lang]/help/lost`: 4 big steps with icons — *Stay where you are / go to your meeting point* → *Find the nearest Lost & Found centre* (link to map filter, list by sector) → *Call the Mela control room / 112* → *Ask for a public announcement*. A second tab: "**I am lost**" (for the person who is lost: stay put, show this screen to a police officer, call the number on your family card).
- Mela helplines (police control room, Khoya-Paya kendras, hospital, women 1090/181, child 1098) from the official notice into `lib/content/help.ts` `melaHelplines` with `Sourced` fields (closes G-17 helpline half once the notice is out).
- "Share my location" gets an **SMS fallback** (`sms:?body=` with coordinates and a map link) for when there's no data; WhatsApp stays the primary choice.
- Help page top: one-tap **Call 112** stays; add "Someone is lost" as the second big button.
**Security / risk tier: High.** A wrong number is a safety incident. Numbers live only in `help.ts`; changes need two-person review in the PR (CODEOWNERS), a source document, and a test call noted in the change log. `check:content` validates number format and that every Mela number has a source.
**Done when:** a first-time user reaches the nearest Lost & Found info in ≤ 30 s (hallway test, 5 people, 2 of them 60+); page works offline; Hindi version reviewed by a human.

### WP-03 Family card (on the phone, printable) — **P0** · 5 d
**Problems:** I01–I03, I07, K01, H10, H14, E09.
**Build:** `/[lang]/family-card`.
- Form (one card per person): name, "my family's phone", camp/sector/tent (pre-filled from **My camp** if saved), meeting point, languages spoken, optional medical note (allergies, medicines, blood group).
- **Nothing is sent to our server.** Rendered on the phone into: a print layout (A6, 4 per A4 page, CSS `@page`) and a downloadable PNG (canvas, no package). "Remember on this phone" is an **opt-in** checkbox (default off) → `localStorage` key `mm_family_cards`, with a "Delete all" button.
- A QR code on each card that opens **`/help/lost`** (a fixed URL, never personal data). The QR SVG is generated once at build time by a script (needs a small QR dev dependency, owner OK — see §9; fallback: no QR, short URL printed instead).
- Guidance on the page: "Put one in each child's and elderly person's pocket."
**Privacy (DPDP):** children's data and health data never leave the device. Privacy notice gets a plain sentence: "The family card is made on your phone. We don't receive it." Storage key in the cookie registry. Notices EN + HI, bump version, `check:legal`.
**Security:** all fields plain text, length-capped, control/bidi characters stripped (reuse `cleanCampLabel` pattern from `lib/map/camp-store.ts`); stored JSON re-validated on read.
**Tests:** node:test for the sanitiser and parser (bidi characters, 10 000-char input, bad JSON); manual print check in Chrome and Safari; card readable at 320 px.
**Done when:** a parent can make and print cards for 4 people in ≤ 3 minutes, online or offline.

### WP-04 Hindi for every P0 page (G-19 / G-25, part) — **P0** · 6 d dev + translator
**Problems:** A09, N08, K14, D13.
**Build:** extend the guide content type so each `Guide` has per-locale text (`lib/content/i18n/<locale>/*.ts` or a `text: Partial<Record<Locale, …>>` field — follow the pattern used for `lib/legal/notices`). Translate, in this order: Help & SOS, lost flow, family card, snan dates + 6 snan pages, facilities, guidelines, getting there, Kalpvas. `check:i18n` compares structure (same sections, FAQ count, links).
**Process:** machine-assisted draft → **human Hindi reviewer** → `reviewed: true` per page → Hindi pages become indexable. Other 21 languages: Help + lost flow only in Phase 0, `noindex`, flagged as unreviewed (G-26).
**Done when:** every P0 page has reviewed Hindi; `check:i18n` passes; no English text left on `/hi/help*` (automated scan for Latin-only paragraphs).

### WP-05 Facilities: data layer + list + map layers — **P0** · 5 d (data later)
**Problems:** D01, D05–D07, D09, G01, H01–H03, F05–F06, K04–K06, E04–E06, B06, I04–I05.
**Build now (empty-data ready):**
- `lib/content/facilities.ts`: `Facility { id, kind, name (per locale), sector, coords, coordsSource, hours, access: { wheelchair, women, baby }, edition: 2027, …Sourced }`. Kinds: `sector`, `pontoon-bridge`, `toilet`, `water`, `medical`, `hospital`, `ambulance`, `police`, `lost-found`, `parking`, `changing-room`, `cloakroom`, `help-desk`, `food-court`.
- New page `/[lang]/facilities` (Hugeicons per kind, filters, **near me** using `lib/geo.ts`, accessibility filters), and the same items as **map layers** in `lib/map/points.ts` / the explorer.
- Empty state while no official data: "The Mela administration hasn't published the 2027 layout yet. Until then: …" with the official sources to check (closes the G-22 "Not on map yet" honestly).
- `check:map` extended: every facility inside `MAP_BOUNDS`, has a source, kind is known, no duplicate IDs.
**Data (Wave B, WP-08):** from the official 2027 layout/notice, then field-verified in Phase 1 (WP-12).
**Done when:** with a 20-item sample file, list + map + near me + filters + offline all work; with an empty file, the honest empty state shows.

---

## 5. Phase 0 — Wave B: before Mauni Amavasya (by 31 Jan 2027)

### WP-06 Snan-day crowd and safety plan — **P0** · 3 d + editor
**Problems:** E01–E03, E08, E10–E11, A12, H04–H05, B05, B15, I15, I18.
**Build:** new sections in `lib/content/snan-day-guide.ts` for each snan page: *Which ghats are open* · *Traffic and vehicle rules (no-vehicle zones, diversions)* · *Getting back (stations, departure tips)* · *Cold and water safety (water police, depth markers, don't bathe alone)* · *For elderly and wheelchair users*. Every item `Sourced`; sections show "Not yet announced" until the administration publishes the plan. A reusable "Cold wave" box on the guidelines page.
**Rule:** no "safe time to bathe" or "quiet now" claims of our own (solution-plan §6).
**Done when:** each snan page has the five sections in EN + HI, with sources or an honest "not yet announced".

### WP-07 Official updates page — **P0** · 3 d
**Problems:** N01, N04, N10–N11, B05, B13, M07, M09, I18.
**Build:** `/[lang]/updates`: a reverse-chronological list of official announcements (closures, diversions, alerts, helpline changes) from `lib/content/updates.ts` (`{ id, publishedAt, validUntil, severity: info|important|urgent, title, body, source }`). The newest `urgent` item shows as a banner on Help, Map and snan pages until `validUntil`. JSON at `/api/v1/updates` (WP-14) and an Atom feed.
**Publishing during the Mela:** editors edit the file in a PR → CI → deploy (~3–5 min). Two-person rule for `urgent`. This is the Phase 0–1 "CMS"; the admin panel replaces it in Phase 2.
**Done when:** an update goes from PR to live in under 10 minutes; expired items disappear without a deploy (rendered with `validUntil` check at request/revalidate time — confirm caching per `node_modules/next/dist/docs/app/guides/how-revalidation-works.md`).

### WP-08 Load the official 2027 layout — **P0** · 2 d dev + editor (blocked on owner)
Import facilities, sectors, bridges and parking from the administration's published map/notice into `facilities.ts` with `status: "official"`. If only a PDF/image map is published: show it (with permission and source) on `/facilities` and key our list to sector numbers. **Never** from private sites.
**Done when:** `check:map` passes; editor spot-checks 20 random items against the source.

### WP-09 "Before you pay" stay guide — **P0** · 2 d + editor
**Problems:** C01–C05, C15, C17, L14.
**Build:** `/[lang]/guides/stay` (closes part of G-08): types of stay (Kalpvas camps, ashrams, dharamshalas, hotels, tent cities), what to ask, **red flags** (advance payment to personal UPI, no written cancellation terms, "official" claims without proof), how to check an operator, where to complain (official channels + cyber crime 1930), cold-proofing checklist. No listings yet.
**Done when:** published EN + HI with sources; linked from guides, Kalpvas and help.

### WP-10 Printable posters and pocket cards — **P0** · 3 d + printing
**Problems:** D12, D15, N07, K12–K13, I10.
**Build:** print-only routes `/[lang]/print/help-card` (pocket card: 112, Mela control room, lost & found, the site QR) and `/[lang]/print/sector/[sector]` (A4/A3: nearest help desk, lost & found, medical, water, toilets for that sector + QR to `/facilities?sector=`). Large type, high contrast, icons + words, EN + HI on one sheet. `noindex`.
**Done when:** PDFs print correctly from Chrome at A4 and A3; owner has a print-ready set per sector.

### WP-11 Fact-check sprint (G-18, G-20, G-27) — editor + owner · ongoing to 10 Jan
Checklist per page: every station code, bus stand, helpline, coordinate, tradition description checked against an official or primary source; `checkedOn` filled; place coordinates `coordsChecked: true` only after an on-ground or official check. Help and snan pages first.

---

## 6. Phase 1 — During the Mela (15 Jan – 6 Mar 2027)

### WP-12 Field verification workflow — **P0/P1** · 3 d dev + field team
**Problems:** O11, N03, N11, C18, G-20, G-22.
- Field team (3–6 people) walks sectors with phones and records facilities: kind, GPS, photo (**no faces**), working/not working, time. Tool: an offline form app (recommend **KoboToolbox / ODK Collect**, free, works without signal — processor holds only staff data and facility photos; owner OK needed, §9).
- `scripts/import-field-survey.ts`: CSV export → validated diff against `facilities.ts` → editor reviews the PR → `status: "field-verified"`, `checkedOn`.
- Photos: re-encoded, EXIF stripped, stored in `public/facilities/<edition>/` only after a face check.
**Done when:** ≥ 80 % of listed facilities field-verified during the Mela; each shows "Verified on …".

### WP-13 Live operations runbook — ops
`docs/runbooks/mela-live-ops.md`: daily official-update checks (06:00, 12:00, 18:00; hourly on snan days), on-call rota, wrong-information fix target (≤ 1 h on snan days, visible correction note), deploy freeze rules (no feature deploys 24 h before a main snan; content only), what to do if the site is down (static fallback page, social posts with the 112 number).

### WP-14 Read-only public API v1 — **P1** · 3 d
**Problems:** N16, N01 (lets partners and a future app reuse the data).
`/api/v1/{places,facilities,snan,helplines,updates}` → JSON with `version`, `generatedAt`, `Sourced` fields; ETag + `Cache-Control: public, max-age=300, stale-while-revalidate`; `X-Robots-Tag: noindex` (already set for `/api/*`); CORS allow-list (none by default). Rate limiting at the CDN/WAF (no server state yet). Schema documented in `docs/api/v1.md`.
**Done when:** responses match the pages; contract tests (node:test) on shape; 404 for unknown resources.

### WP-15 Plan my visit (on the phone) — **P1** · 6 d
**Problems:** A10–A11, A14, B01–B03, B08–B11, K02, K09, N09, Q05.
`/[lang]/plan`: 4-step wizard (when → who → how → how long), each step one question with big buttons. Output: a **personal plan** (arrival station/bus stand/parking, snan days in range with links, packing list from guidelines, cold-weather tips, return tips for big snan days, meeting point) + print view + "Add snan days to calendar". Saved on the phone only if the user opts in (`mm_plan`, registry + notices). No server.
**Done when:** a first-timer makes a plan in ≤ 2 minutes; works offline; EN + HI.

### WP-16 Know your ghat — **P1** · 3 d + editor
**Problems:** E01–E02, E04–E07, E10, E17–E18.
Extend `places` with kind `ghat` details: facilities nearby (from `facilities.ts` by distance), changing rooms, cloakrooms, accessibility, water-safety notes, link to the official water-quality bulletin if published. Ghat pages link to the map with that ghat selected.

### WP-17 Food, water and bhandara basics — **P1** · 2 d + editor
**Problems:** F01–F08, F10–F11.
Official food courts, government kitchens and water points as facility kinds; a `/[lang]/guides/food` page (hygiene tips, dietary needs, late-night options, how bhandaras work). The live bhandara finder waits for Phase 2 (needs verified organisers).

### WP-18 Field research kit — research · 2 d prep
**Problems:** all (validation).
- `docs/research/problems.csv` seeded from `mela-problems.md` with the scoring columns from solution-plan §8.
- Interview guide (Hindi first), observation sheet, **research consent form** (purpose, retention, withdrawal; participant codes, no names; recordings deleted after transcription).
- Hallway usability tests of WP-01/02/03/15 with elderly visitors, first-timers, women, families.
**Done when:** 115 interviews coded; top 50 problems scored with evidence; findings re-rank Phase 2 (§7).

### WP-19 Privacy-friendly numbers — **P1** · 1 d
Aggregate page counts from the host/CDN logs only (no client script, no cookies, no IP stored by us). Counts per page and language; family-card "printed" can't be measured and won't be.

---

## 7. Phase 2 — Platform (Mar – Aug 2027)

Starts with a **re-prioritisation workshop** using WP-18 findings. The order below is the default.

### WP-20 Backend foundation — 12 d
- **Stack (owner OK, §9):** Postgres 16 + PostGIS (managed, India region, encrypted at rest, PITR backups + weekly off-site copy, restore tested), one ORM with migrations (Drizzle or Prisma), environments local / staging / production with separate databases and secrets.
- `lib/data/*` repositories as the only DB access (one service per business rule); pages read through them with `'use cache'` + `revalidateTag` on publish (check current API in `node_modules/next/dist/docs/` before coding).
- Database-safety guards: production refuses destructive commands; migrations only via the deploy pipeline; `migrate deploy` only.
- Rate limiter backed by Postgres or Redis (per IP + per user, daily caps) — a CI test fails if any public write route has no limiter.

### WP-21 Staff accounts + admin panel shell — 10 d
- Auth for staff only at first: email OTP + **mandatory TOTP MFA**; roles `admin`, `editor`, `verifier`, `field`, `moderator`, `partner-manager`; sessions revoked on role change; access log.
- `/admin` per the admin-panel-design standard (shadcn + Radix + Tailwind, dark sidebar, `NAV_CONFIG` by role, bottom tab bar on mobile), `noindex`, rate-limited, every route role- and scope-checked on the server.
- `audit_log` (append-only) for every create/update/publish/delete.

### WP-22 DPDP server pieces (G-14, G-15) — 6 d — **before any visitor account or form**
- `consent_records` append-only ledger (`visitor_id`, `user_id`, `purpose`, `status`, `method`, `source`, `notice_version`, `ip_address`, `user_agent`, `created_at`); cookie banner decisions POST to `/api/consent` (rate-limited).
- `/[lang]/legal/rights/request` form → `privacy_requests` + acknowledgement email + admin inbox with SLA timers (48 h ack, 30 days resolve).
- Retention jobs per the retention schedule; breach runbook in `docs/runbooks/`.
- Tests: ledger rows for each path with version + time; optional purposes off by default; withdrawal recorded and effective.

### WP-23 Move content to the database — 8 d
Tables: `editions`, `sources`, `places`, `facilities`, `facility_status`, `institutions`, `persons`, `events`, `services`, `routes`, `updates`, `media`, `verifications`. Every row carries the `Sourced` fields; `UNIQUE`/`CHECK`/FK constraints; PostGIS `geography(Point)` with GiST index for "nearest". One-time importer from `lib/content/*.ts` (idempotent, dry-run mode). Editorial guides can stay as files.
Editors get CRUD + **draft → review → published** workflow; helplines and `urgent` updates need a second approver (two-person rule in the service, not the UI).

### WP-24 Search (`/search`, G-08) — 5 d
Postgres full-text + trigram across places, facilities, akharas, people, events, guides; Hindi and English (Devanagari and romanised: "sangam" ↔ "संगम" alias table). Input validated and length-capped, rate-limited, no query logging with personal data.

### WP-25 Stay directory + enquiries — 12 d · **High risk tier**
**Problems:** C01–C05, C11–C15, L14.
- Partner Terms + Refund/Cancellation notice (lawyer), partner onboarding by partner-manager (documents checked offline; KYC files on a private disk, signed URLs, deleted after the retention period).
- Listings with facilities, price range, cancellation policy shown up front, **verification level** (`listed` → `documents-checked` → `visited-this-edition`).
- Enquiry form (visitor → provider): explicit consent to share name and phone with that provider only; ledger row; rate limits per IP/phone/day; provider notified by email (processor listed in the notice).
- **No payments.** Report-listing button → moderation queue; 3 confirmed reports → badge removed.
- Negative tests: other partner can't edit a listing (403); tampered verification flag ignored; enquiry without consent → 422; over limit → 429.

### WP-26 Events, institutions and bhandara finder — 10 d
**Problems:** J01–J07, J11–J12, E16, A05, F02–F03.
- `/[lang]/events`: pravachan, satsang, aarti, cultural programmes, bhandaras — by date, sector, language, interest; "add to my plan" (on the phone); schema.org `Event` only for `official`/verified items.
- Events entered by editors from institutions' announcements; bhandaras only from **verified organisers**, auto-expire at end time, report button.
- Saint/person profiles **only with consent** of the person or institution (recorded in `verifications`).

### WP-27 Routes and "find my camp" — 8 d
**Problems:** B07–B08, B10, B12, C16, D02, D08–D09, K09–K10, Q01.
Walking routes (station → ghat, parking → sector) with distance, time, steps/slopes, accessible variant; drawn on the map; offline with the saved tiles. "Find my camp": sector + block + camp name → location from the official layout. Bridge open/closed comes from `facility_status`.

### WP-28 Visitor feedback — 3 d
Anonymous post-visit survey (no account), optional, rate-limited, no free-text personal data requested; results feed `problems.csv` and an annual summary for the administration (O10, Q12).

---

## 8. Phase 3 — Community and partners (Sep – Dec 2027, ready for Mela 2028)

| WP | What | Problems | Key safeguards |
|---|---|---|---|
| **WP-29** Facility status reports | Field volunteers first, then any visitor: "toilet closed / no water / bridge closed" → moderated → shown with age; repeat reports aggregated per sector. Deep link to **Mela Seva** with category for fixing. | C06–C09, G03–G04, G12, N11, O03, O07 | Rate limits, expiry (status ≤ 6 h), volunteer confirmation before "verified", anomaly alerts |
| **WP-30** Institution self-service | Akharas, ashrams, camps claim their profile and post events | J02–J07, J11, L11 | Claim verification, editor approval, audit log |
| **WP-31** Local Commerce Network | Vendors, artisans, boatmen, licensed guides; onboarded by field volunteers; year-round profiles | L01–L15, Q11 | "Authorised" badge only from licence evidence; "Sponsored" always labelled |
| **WP-32** Seva Finder | Verified volunteer opportunities | community | Organisation verification |
| **WP-33** Family group (opt-in) | Share meeting point and last-shared location within a family; all members opt in; auto-delete after the edition | I01–I03, K01, K15 | Separate consent purpose, minors' data excluded, deletion job, pentest before launch |
| **WP-34** WhatsApp/SMS info line | Opt-in snan reminders and urgent official alerts | N10, I18 | New processor in notice, separate consent, cost cap, STOP keyword |
| **WP-35** Flutter app (if research supports it) | Same API; offline maps; hugeicons; flutter-production standard | D14–D15 | Owner decision after WP-18 findings |

**Phase 4 (2028+):** living archive (oral histories, media with consent and licence per person), annual comparisons, research access, and reuse of the knowledge layer for other gatherings.

---

## 9. Packages and services that need the owner's OK

| Need | Recommendation | Size / cost | For |
|---|---|---|---|
| QR code at build time | `qrcode` (dev dependency, build-time only, 0 KB shipped) | dev only | WP-03, WP-10 |
| Browser tests | Playwright (dev) | dev only | WP-01, WP-02, WP-03, consent tests |
| Lighthouse CI | `@lhci/cli` (dev) | dev only | F1, F5 |
| Field forms | KoboToolbox or ODK Collect | free tier | WP-12 |
| Database | Managed Postgres + PostGIS, India region | ~₹2–6k/month | Phase 2 |
| ORM | Drizzle **or** Prisma (pick one) | dev + small runtime | Phase 2 |
| Admin UI | shadcn/ui + Radix (owner standard) | admin routes only | WP-21 |
| Email (OTP, acknowledgements) | One transactional email provider | small | WP-21, WP-22, WP-25 |
| Hosting | India region + CDN/WAF with rate limiting | — | now |

Offline (service worker), print layouts, the family card PNG and the updates page need **no new package**.

---

## 10. Problem coverage

| Category | Work packages | Covered by end of |
|---|---|---|
| A Awareness & preparation | built guides, WP-04, WP-06, WP-15 | Phase 0–1 |
| B Travel & transport | WP-06, WP-07, WP-15, WP-27 | Phase 0–2 |
| C Accommodation & Kalpvas | WP-09, WP-25, WP-29 | Phase 0 (guide), 2 (directory) |
| D Navigation | built map, WP-01, WP-05, WP-08, WP-10, WP-27 | Phase 0–2 |
| E Bathing & religious | WP-06, WP-16, WP-26 | Phase 0–2 |
| F Food & water | WP-05, WP-17, WP-26 | Phase 1–2 |
| G Toilets & hygiene | WP-05, WP-12, WP-29 (via Mela Seva) | Phase 0, 3 |
| H Health | WP-03 (medical note), WP-05, WP-06 | Phase 0 |
| I Safety & missing persons | WP-02, WP-03, WP-07, WP-10, WP-33 | Phase 0 (core), 3 |
| J Spiritual discovery | built akharas/people, WP-26, WP-30 | Phase 2–3 |
| K Family, women, accessibility | WP-02, WP-03, WP-05 filters, WP-15, WP-27 | Phase 0–2 |
| L Local commerce | WP-25, WP-31 | Phase 2–3 |
| M Residents & city | WP-07 (diversions) | Phase 0 |
| N Information & digital | F3, WP-01, WP-04, WP-07, WP-14, WP-24 | Phase 0–2 |
| O Administration | WP-14 (open data), WP-28, WP-29 aggregates | Phase 2–3 (mostly not ours) |
| P Environment | WP-17 guide section, WP-29 reports | Phase 1, 3 |
| Q Departure & after | WP-06 (return), WP-15, WP-28, Phase 4 archive | Phase 0–4 |

Deliberately **not built** (solution-plan §6): our own missing-person database, our own complaint desk, payments in year one, live crowd-density guesses, an AI chatbot for safety facts.

---

## 11. Phase 0 checklist ("ready for 15 Jan")

- [ ] F1–F4 merged; CI green; CSP live; JS ≤ 170 KB
- [ ] WP-01 offline works in airplane mode (Android + iPhone)
- [ ] WP-02 lost flow + Mela helplines (official, two-person reviewed, test-called)
- [ ] WP-03 family card prints; nothing sent to the server (network panel checked)
- [ ] WP-04 Hindi reviewed for all P0 pages
- [ ] WP-05 facilities list + layers live (official data or honest empty state)
- [ ] Notices EN + HI updated for new on-phone storage keys; `pnpm check:legal` passes
- [ ] Lighthouse mobile ≥ 90 on `/help`, `/snan-dates`, `/facilities` (median of 5)
- [ ] Wave B (by 31 Jan): WP-06, WP-07, WP-08, WP-09, WP-10 live; posters printed and handed to the field team

---

## 12. What the owner needs to do now

1. **Official 2027 sources:** the administration's notice with helplines, the sector/facility layout, the bathing-day traffic plan. Ask for permission to reuse the sector map. (Blocks WP-02 numbers, WP-06, WP-08.)
2. **Approve** the §9 items needed for Phase 0: `qrcode`, Playwright, `@lhci/cli`, hosting region.
3. **People:** a Hindi reviewer (WP-04), an editor for the updates desk (WP-07/13), a field team of 3–6 for the Mela (WP-12, WP-18), a second reviewer for helpline changes.
4. **Printing budget** for posters and pocket cards (WP-10).
5. **Lawyer** review of the notice changes for the family card and research consent (Phase 0–1) and Partner Terms (Phase 2).
