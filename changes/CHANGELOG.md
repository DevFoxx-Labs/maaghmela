# Change log

## 2026-12-23 — Shops directory: the two failing checks fixed (CI green)

**What:** owner request ("shops वाली checks ठीक करो"). `check:content` and `check:theme` had failed since 2026-12-08 because of the shops-directory work, which kept CI red.

- **Pill shapes → `rounded-lg`** (DESIGN.md: no pill-shaped buttons or links). Changed:
  - the category chips on `/shops`;
  - the verification badge (`components/shops/verification-badge.tsx`);
  - the loading skeleton of the chips, so the placeholders have the same shape as the real chips (no jump).
- **`/shops` registered as a real page outside the sitemap** (`UNLISTED_PAGES` in `scripts/check-content.ts`, like `/search`). The page always exists; with the flag off it says the directory opens soon.
- **Dead link `/vendor` removed.** The vendor pages are planned but not built. "List your shop free" is now a non-linked button that says "Opens soon" / "जल्द शुरू होगा" (`joinSoon` in `lib/shops/labels.ts`), as the engineering rule requires. This was found only after the first fix, because the link test stops at the first dead link.

**Threat model:** no new attack surface; a link was removed. Abuse case covered: *a visitor follows a dead link to a 404 and assumes the directory is fake.* Prevent: no dead links (the content test).

**DPDP:** no change.

**Verified:**
- `pnpm typecheck` and `pnpm lint` clean.
- **`pnpm check`: exit 0, all 170 tests pass**: content 39/39, theme 15/15 and every other suite.
- **Not verified:** the shops pages in a browser (they need the database and the flag); the Hindi "Opens soon" wording (G-37).
- New gap: **G-45** (vendor pages not built; no shops feature doc).

## 2026-12-23 — Live-ops runbook, deploy freeze guard and fallback page (WP-13)

**What:** owner request ("F4 commit करो और WP-13 शुरू करो"). F4 was already committed by the owner (`b18041d`). Feature doc: [live-ops.md](../docs/features/live-ops.md). Runbook: [mela-live-ops.md](../docs/runbooks/mela-live-ops.md).

- **Runbook** `docs/runbooks/mela-live-ops.md`, with these sections:
  - roles;
  - the daily rhythm: source checks at 06:00, 12:00 and 18:00, hourly on snan days, plus a list of official sources;
  - publishing an update (target under 10 minutes on snan days);
  - wrong information (fixed within 1 h on snan days, with a visible correction note);
  - the deploy freeze;
  - the site being down (checks, rollback, fallback, social post with 112);
  - a security incident or breach (DPDP: Board and affected people without delay, detailed report within 72 h);
  - contacts (kept in a private sheet, not in git);
  - the duty log.
- **Deploy freeze guard:** `lib/ops/freeze.ts` + `scripts/freeze-guard.ts` (`pnpm ops:freeze-guard`, new CI job `freeze` on pushes, using the pushed range).
  - Windows (IST): 11–14 Jan, plus the day before and the day of each snan, from `edition.ts`.
  - Content-only changes pass. Code needs `FREEZE-EXCEPTION: <reason>` in a commit message.
  - `--calendar` prints the windows.
- **Fallback page:** `lib/ops/fallback.ts` → `public/fallback.html` (`pnpm ops:fallback`). It is self-contained EN + HI, with 112, 7 national helplines (Mela numbers once official) and lost-person steps. It has no scripts or external files.
- **`pnpm check:ops`** (7 tests, added to `pnpm check`).

**Threat model / abuse cases:**
- *A risky code deploy on a snan morning breaks the site for the biggest crowd.* Prevent: the freeze. Enforce: CI guard. Recover: rollback steps in the runbook.
- *The guard is bypassed* (push without CI, deploy by hand). Not stopped by code. Logged as G-44; branch protection is an owner task.
- *An exception is abused.* An exception needs a written reason and a second person (runbook); it stays visible in git history.
- *The fallback page shows a stale or wrong number.* Enforce: `check:ops` fails when the file differs from the helpline list; only national and official numbers. Mutation-tested: a hand-edited number was caught.
- *An injected script on the fallback page.* It is a static file with escaped text and no script tags (tested), served with CSP and `nosniff`.

**DPDP:** no new data, storage or trackers. The breach procedure is now written down in the runbook §7.

**Verified:**
- `pnpm typecheck` and `pnpm lint` clean; `pnpm build` passes.
- `check:ops` 7/7. Mutation-tested: a hand-edited fallback number and `components/` wrongly counted as content were both caught (1 and 2 failures), then reverted.
- The guard on the real last commit (`b18041d`): blocked with `FREEZE_NOW=2027-02-05T10:00+05:30` (5 code files listed, exit 1); passes today (exit 0).
- Served build: `/fallback.html` returns 200 with CSP and `nosniff`, byte-identical to the file. At 320 px in headless Chrome there is no sideways scroll. A Hindi line in the red 112 box was dark grey; fixed to white.
- Other suites unchanged: legal 11, seo 11, map 8, i18n 12, security 6, offline 10, safety 22, facilities 13, updates 16. Still failing only the two shops checks from before (`check:content` now 38 passing with the owner's edition-API test).
- **Not verified:** the CI job itself on GitHub (it runs on the next push), a real outage drill, and the timed practice run (owner-todo).
- New gap: G-44.

## 2026-12-22 — JavaScript budget measured and gated in CI (F4)

**What:** owner request ("start the next step", "continue and finish F4"). Plan F4 / gap G-24. Doc: [security-and-ci.md → JavaScript budget](../docs/features/security-and-ci.md#javascript-budget-f4).

- **Measured properly.** `next analyze --output` with a JSON export showed what is in each shared chunk.
  - One 38.5 KB chunk is Next's `polyfill-nomodule.js`. It loads as `<script noModule>`, which modern browsers never download. The earlier "184–201 KB" counted it.
  - Real first-load JS (gzip): **155.6–163.8 KB on 11 key pages**, within the 170 KB budget. `/map` is 173.8 KB.
  - Breakdown: ~140 KB is the Next.js/React runtime; ~12 KB is our shared layout code (menus, language and theme switch, consent, offline manager, tab bar).
- **Confirmed in a real browser.** Headless Chrome, cold cache, service worker bypassed: `/places` and `/help` download 9 files (157.6 / 158.7 KB) before the load event. 5–6 prefetch files (27–31 KB) come after.
- **New CI gate `pnpm check:bundle`** (`scripts/check-bundle.ts`, CI step after `pnpm build`): 12 key pages (EN + HI) must stay ≤ 170 KB.
  - Named exceptions: at most 2, each at most 10 KB over the budget, each with a gap number.
  - The only one is `/map`, up to 180 KB (G-24). Its own explorer UI (list, filters, My camp, ~21 KB) loads up front; maplibre already loads after paint.
- **Tried and reverted:** lazy-loading the cookie banner and preferences dialog with `next/dynamic`. Pages got 0.4 KB *bigger*, because the loader code costs more than the ~2–3 KB it moved. The code is unchanged in the end.
- **Not done, owner decision:** trimming `/map` would mean splitting the My-camp panel and icons out of the map explorer (~1 day on a tested feature, with a layout-shift risk). Suggested after the Mela (owner-todo).

**Threat model:** no new attack surface. The check only reads build files. Abuse case covered: *a dependency or component quietly bloats every page* (slow on low-end phones). Enforce: the CI gate. Detect: the per-page table in the CI log.

**DPDP:** no change.

**Verified:**
- `pnpm typecheck` and `pnpm lint` clean; `pnpm build` passes.
- `pnpm check:bundle` 3/3. Mutation test: at a 150 KB budget it fails (2 tests), then it was restored.
- Other suites unchanged: legal 11, seo 11, map 8, i18n 12, security 6, offline 10, safety 22, facilities 13, updates 16. Still failing only the two shops checks from before.
- **Not verified:** Lighthouse on a real phone and the real domain (G-09); TBT/INP on a low-end Android.

## 2026-12-22 — Edition API for partner sites (`GET /api/v1/edition`)

**What:** owner request (TeerthRajPrayag v2 plan, decision E5, "start the next phase"). The partner site TeerthRajPrayag needs this Mela's dates without keeping its own copy. Feature doc: [edition-api.md](../docs/features/edition-api.md).

- **The endpoint:** new read-only route `app/api/v1/edition/route.ts`. It returns:
  - the year;
  - the start and end dates, with the official source and the date they were checked;
  - the snan-day status ("provisional" or "official");
  - the six snan days (EN + HI names, dates, paths);
  - the paths of the main help pages.
- **Caching:** prerendered at build, `Cache-Control: public, max-age=300`.
- **While dates are provisional,** no bathing source is published.
- **Guard:** a new test in `scripts/check-content.ts` fails if the route reads input or adds a write method. It also checks that the facts it serves follow the page rules: an https source and Hindi names.
- **Threat model:**
  - Public data only, and the route takes no input, so there is nothing to inject.
  - The data is the same as on the public pages, so nothing is disclosed that isn't already public.
  - The cache header caps load from partners.
  - **Layer:** prevent.
- **Verified:** `scripts/check-content.ts` — the new test passes. One existing test fails: `app/[lang]/shops/page.tsx` links to `/shops`. That comes from other uncommitted work in the tree and is not touched by this change.
- **Not verified:** `pnpm build` was not run in this repo, because other uncommitted work (CI and package.json changes) is in the tree.

## 2026-12-22 — Printable help card and poster (Wave B, WP-10)

**What:** owner request ("commit this and start WP-10 posters", "continue and finish WP-10"). Feature doc: [printable-help.md](../docs/features/printable-help.md).

- **`/print/help-card`:** 8 identical pocket cards per A4 sheet with dashed cut lines, English + Hindi on every card. Each card has:
  - 112 on a red band;
  - 108, 1098, 1090, 14567 and 1930;
  - blank lines for the Mela control room and lost-and-found numbers;
  - "Lost? Stay where you are" and "Real help is free";
  - the site address.
- **`/print/help-poster`:** one bilingual sheet for camps, stalls, ashrams and help desks, on **A4 or A3**. It has a big "call 112", 8 national numbers, Mela numbers (or blanks), what to do if someone is lost, three safety rules, the address and "independent guide, not an official notice".
- **Printing:** the screen shows an intro, Print buttons and tips, then a true-size preview (it scrolls inside its frame on phones). The print output contains only the sheet: no header, footer, tab bar or language note. **Print (A3)** adds `@page { size: A3 }` and enlarges the poster type by √2. After printing, the preview goes back to A4.
- **Numbers come only from `lib/content/help.ts`.** Mela numbers print only once `status: "official"`; until then they are blanks to fill in from the notice, never guessed.
- **Help page (EN + HI):** a new "Print and carry" section links to both sheets. The sheets are `noindex` and kept out of the sitemap, but the link check knows them (`PRINT_PATHS`).
- **Not built yet:** the per-sector posters (`/print/sector/[n]`). They need the official layout (WP-08) and are logged as G-43. There is no QR code until `qrcode` is approved (G-36).

**Threat model / abuse cases:**
- *A wrong or guessed number on paper*, which can't be corrected once printed. Prevent: numbers only from the national list or official Mela numbers; nothing typed in the page files. Enforce: `check:safety`. Mutation-tested: a typed-in "1920" was caught.
- *A sheet mistaken for an official notice.* Prevent: the poster says "Independent visitor guide, not an official Mela notice" in EN + HI.
- *A fake helper using the card.* Prevent: "Real help is free. Never pay or share an OTP." on every card.
- *Injection.* The pages are static with no input. The A3 style is a fixed string, and the CSP `style-src` already allows inline styles.

**DPDP:** no data, storage, tracker or processor, so the notices are unchanged.

**Verified:**
- `pnpm typecheck` and `pnpm lint` clean.
- Suites: safety **22/22** (4 new), updates 16/16, legal 11/11, seo 11/11, map 8/8, i18n 12/12, security 6/6, offline 10/10, facilities 13/13. Still failing only the two shops checks from before.
- `pnpm build` passes; the 4 print pages are static.
- Served build, headless Chrome `printToPDF` with the CSS page size: **13/13**:
  - card sheet = 1 A4 page with 8 cards, 16 blanks and no clipped card;
  - poster = 1 A4 page, and 1 A3 page (297×420 mm);
  - header, footer and intro are hidden in print;
  - no console or network errors;
  - at 320 px (light EN card, dark HI poster), the page doesn't scroll sideways.
- **Fixed during testing:**
  - the poster spilled onto a second A4 page because the language note was printed (now hidden);
  - A3 didn't change the page size (named `@page` replaced by an injected `@page` rule);
  - the card text was too small (raised from 6.6pt/5.8pt to 7.4pt/6.8pt).
- **Not verified:** printing on a real printer, an Android print service, and a human Hindi review (owner to-do, G-34, G-37). The PDFs were checked by page count and size, not looked at as images (no PDF renderer here); the sheet screenshots were looked at.
- New gap: G-43.

## 2026-12-22 — Snan-day crowd and safety plan (Wave B, WP-06)

**What:** owner request ("continue with WP-06 snan-day crowd plans"). Feature doc: [snan-day-plan.md](../docs/features/snan-day-plan.md).

- **Five new sections on all six snan pages, EN + HI:** *Which ghats are open*, *Traffic and vehicle rules*, *Getting back*, *Cold and water safety*, *For elderly and wheelchair users*. Each has an intro, an **official arrangements** box and general advice. They are listed in "On this page".
- **Official box:** the content comes from `snanDayPlans` in `lib/content/snan-plan.ts`, a `Sourced` fact per day and section with EN + HI items. All 30 boxes say **"Not yet announced"** and link to `/updates`, because no 2027 snan-day plan is published yet and none is invented. When filled, they show the items with a FactStamp source line.
- **General advice:**
  - follow the police to an open ghat;
  - expect a long walk from parking;
  - agree a meeting point and use the family card;
  - check trains with 139 and don't rush the station;
  - never bathe alone, stay inside barricades, keep the dip short and get warm;
  - elders never alone, and call 108/112/14567 for help.
  - There are no times, fares, crowd figures or "safe time" claims (solution-plan §6).
- **"In a cold wave" section on `/guides/guidelines`** (EN + HI): a warning box linking to official alerts on `/updates`, plus signs of cold stress, no fires in closed tents, and food and warm water.
- New shared pieces: `snanPlanSections(lang)` builds the sections for both languages from one source; `components/snan/snan-plan-official.tsx` renders the box and the `plan-*` slots.

**Threat model / abuse cases:**
- *We publish a wrong ghat or route, or one guessed from a private site.* Prevent: items only with `status: "official"` plus a source; `provisional` is refused. Enforce: `check:safety`. Mutation-tested: an unsourced "Ghat 3 open" was caught.
- *Our own timing or crowd claims send people into a crush.* Prevent: banned wording and patterns (EN + HI), with no clock times or figures. Enforce: test. Mutation-tested: "The safe time to bathe…" and "from 5 am" were both caught.
- *English and Hindi drift apart.* Enforce: same links in both languages, Devanagari required, the same section ids on both guideline versions.
- *A wrong helpline appears in the advice.* Enforce: bold numbers must be national helplines.

**DPDP:** static content only. There is no new data, storage, tracker or processor, so the notices are unchanged.

**Verified:**
- `pnpm typecheck` and `pnpm lint` clean.
- Suites: safety **18/18** (6 new), updates 16/16, legal 11/11, seo 11/11, map 8/8, i18n 12/12, security 6/6, offline 10/10, facilities 13/13.
- Still failing only the two shops checks from before (`/shops` link, pill classes), which this change doesn't touch.
- `pnpm build` passes. One Manipuri snan page needed a retry after a 60 s worker timeout under build load; the build finished normally.
- Served build, headless Chrome at 320 px, light + dark: **30/30**. The three snan pages (EN + HI) each have 5 plan sections with 5 "Not yet announced" boxes, the guidelines pages (EN + HI) have the cold-wave section, and nothing scrolls sideways. Screenshots of the Hindi water section and the cold-wave box were checked.
- **Not verified:** a human Hindi review (G-37), real phones (G-34), and a review of the advice by someone who knows the Mela (owner to-do).
- New gap: G-42.

## 2026-12-18 — Official updates page and urgent banner (Wave B, WP-07 + N-6)

**What:** owner request ("start wave B with the updates page"). Plan WP-07 + N-6 ([problem-solution-map.md](../docs/plan/problem-solution-map.md) building block B6). Feature doc: [official-updates.md](../docs/features/official-updates.md).

- **`/updates` (EN + HI):** official closures, diversions, alerts and helpline changes. Each card shows severity, kind, title, text, place, "until" (or "starts" / "ended") in India time, the official source and the issue time. Sections: *In force now* (urgent first), *Coming up*, *Ended recently* (max 20). There is an honest empty state, a "police and loudspeaker come first" note and other ways to get official news. Linked from Help (EN + HI), in the sitemap and in the offline essential pack.
- **Urgent banner:** the newest urgent update in force shows at the top of Help, "Someone is lost", Map, the snan calendar and the 6 snan pages. It uses `role="alert"` (N-6) and is server-rendered (no layout shift). It renders nothing when there is none. A new `notice` prop on `GuideArticle` / `LocalizedGuidePage` places it.
- **Expiry without a deploy:** `updatesView()` uses `"use cache"` + `cacheLife("minutes")`, so items move to *Ended* about a minute after `validUntil`. On the phone, `UntilGuard` checks the phone's clock every 30 s, so an older offline or browser-cached copy also hides the banner and marks the card *Ended*.
- **For the app and feed readers:** `GET /api/v1/updates` (JSON, no input) and `GET /api/v1/updates/feed[?lang=hi]` (Atom, plain-text entries). Both use `Cache-Control: public, max-age=60`.
- **Editor's file** `lib/content/updates.ts`: empty on purpose, since no official 2027 announcement exists yet and none is invented. It has a step-by-step how-to and a commented example. Urgent updates need a second approver.
- **`pnpm check:updates`** (16 tests, added to `pnpm check` and CI).

**Threat model / abuse cases:**
- *A rumour or private site gets published as "official"* (N04). Prevent: the source must be https on `.gov.in` / `.nic.in` or an owner-approved account; links in the text go only to our pages or official sources. Enforce: `check:updates` in CI. Mutation-tested (`evilgov.in`-style host match was caught).
- *A wrong or stale urgent banner stays up.* Prevent: urgent lasts at most 72 h; every item needs `validUntil`; items with broken dates are never shown. Enforce: tests; ≈ 1 min cache; phone-clock guard. Recover: delete the item and redeploy.
- *A scheduled item shows early.* Prevent: hidden before `publishedAt` (mutation-tested: caught after tightening the test).
- *An insider or typo publishes a false urgent alert.* Prevent: two-person PR approval (branch protection is an owner to-do). Detect: the PR history.
- *Injection through text or feed* (XSS, feed reader HTML, Trojan Source). Prevent: React escaping, the safe inline syntax only, XML-escaped plain-text Atom, control/bidi characters refused. Enforce: tests.
- *Abuse of the API or feed.* These are read-only, take no input except `lang=hi` (allow-listed) and are served from cache, so there is no write path to throttle.

**DPDP:** no personal data, form, cookie, storage, tracker or processor. The offline copy uses the existing service-worker page cache, which is already in the cookie registry. Notices are unchanged.

**Verified:**
- `pnpm typecheck` and `pnpm lint` clean.
- Suites: updates 16/16, legal 11/11, seo 11/11, map 8/8, i18n 12/12, security 6/6, offline 10/10, safety 12/12, facilities 13/13.
- **Already failing before this change** (shops work, not touched): `check:content` (`/shops` link) and `check:theme` (pill classes in `app/[lang]/shops/page.tsx`, `verification-badge.tsx`).
- `pnpm build` passes; `/en/updates` and `/hi/updates` are prerendered.
- Served build: `/updates`, `/hi/updates` and `/api/v1/updates` return 200 with the empty state. The Hindi Atom feed is valid.
- Dev server with 4 temporary test updates (removed afterwards):
  - headless Chrome at 320 px, light + dark, EN + HI: **50/50 checks passed**. There was no sideways scroll and no console or CSP errors. The banner appeared on exactly the 7 target pages, and the sections and cards were correct;
  - moving the phone clock forward hid the banner within 32 s, and the urgent card switched to *Ended*;
  - an urgent test item whose time passed while the server compiled had already moved to *Ended* on the server. So expiry without a deploy was seen live.
- **Not verified:** real phones and screen readers (G-34), a human Hindi review (G-37), and a timed PR → live run (owner to-do).
- New gaps: G-40, G-41.

## 2026-12-18 — Sister-site links to AstroGaon

**What:** owner request: build backlinks from this site to AstroGaon (`www.astrogaon.com`). The owner confirmed both sites are theirs. Feature doc: [sister-site-links.md](../docs/features/sister-site-links.md).

- **Analysis:**
  - AstroGaon's sitemap has a Panchang (EN + HI), a festival calendar, festival pages for 2026/2027, and puja/astrology services.
  - It has no pages for Magh Mela, Mauni Amavasya or Maghi Purnima.
  - Paush Purnima and Basant Panchami exist only for 2026.
- **"From our sister site" card** (`components/guide/sister-site-card.tsx`): one disclosed card above "Keep planning" on 5 guide pages, with EN + HI text, from `lib/content/sister-sites.ts`. The pages are `/snan-dates` and `/discover/kalpvas` (Panchang), `/snan-dates/makar-sankranti` (festival 2027), `/calendar` (festivals) and `/discover/magh-mela-prayagraj` (Panchang calendar). Hindi pages link to AstroGaon's `/hi/...` pages where they exist.
- **No footer or sitewide links**, plain anchors, and `rel="noopener"` (the referrer is our origin only, so no UTM tags). Date pages say that dates come only from official notices, not from AstroGaon.
- **Flag `FEATURE_SISTER_LINKS`:** fails closed and is `false` in `.env.example`.
- **Not linked on purpose:** pind daan and Ganga aarti (waiting for the owner to confirm they are offered in Prayagraj), and festivals with no 2027 page on AstroGaon.

**Threat model / abuse cases:**
- *Search engines see a link scheme between one owner's sites.* Prevent: at most 8 pages, contextual and disclosed, never sitewide. Enforce: `check:content` fails on any other file linking to AstroGaon and on more than 8 pages.
- *A stale year (2026 page) stays linked.* Enforce: target year must equal the edition year. Mutation-tested: `makar-sankranti-2026` was caught.
- *Readers take AstroGaon as the source of snan dates* (project rule: dates only from official sources). Prevent: date-page cards say so in EN + HI. Enforce: a test checks the text.
- *A target page disappears (404) or redirects elsewhere.* Detect: `CHECK_LIVE=1 pnpm check:content` checks every target answers 200 (no redirects followed).
- *Reverse tabnabbing.* Prevent: `rel="noopener"`.

DPDP: no new data, storage, tracker, embed or processor. A plain link is not a tracker, so notices and cookie registry are unchanged.

**Verified:**
- `pnpm typecheck` and `pnpm lint` clean.
- `CHECK_LIVE=1 pnpm check:content`: the 3 new tests pass, and all 5 AstroGaon targets answer 200 (checked 2026-12-18).
- The Panchang pages do show tithi, nakshatra and sunrise, as the card says.
- Suites: legal 11/11, seo 11/11, map 8/8, i18n 12/12, security 6/6, offline 10/10, safety 12/12, facilities 13/13.
- **Already failing before this change** (stash test, shops work): content `/shops` has no registered page, and theme flags pill buttons in `app/[lang]/shops/page.tsx` and `verification-badge.tsx`.
- Dev server with the flag on:
  - the cards render on the 5 EN pages and on `/hi/snan-dates`, `/hi/discover/kalpvas` and `/hi/snan-dates/makar-sankranti`, with the right hrefs and `rel="noopener"`;
  - `/help` and `/snan-dates/mauni-amavasya` show no card;
  - at 320 px in light and dark (headless Chrome), there is no sideways scroll.
- **Not verified:**
  - Lighthouse numbers (the card is static server HTML with no JS or images, so we expect no LCP/CLS effect);
  - a human Hindi review (G-39).
## 2026-12-08 — Week 5: every essential page in Hindi, machine test week, family card layout-shift fix

**What:** owner request ("start week 5"), plan week 5 ([problem-solution-map.md](../docs/plan/problem-solution-map.md) §6): finish **WP-04** (Hindi for the P0 pages) and the test week. Real phones and hallway tests need people, so they are written up as a hand-test kit: [docs/runbooks/phase0-hand-tests.md](../docs/runbooks/phase0-hand-tests.md).

- **Hindi for every essential page** (machine-assisted, awaiting review, G-37). 12 guide pages now have a Hindi version:
  - the Snan Parva calendar and the six snan pages (`lib/content/hi/snan.ts`). Dates still come only from `edition.ts`, and the "अस्थायी" (provisional) label is on every Hindi snan page;
  - Essentials, with the facility finder (`hi/facilities.ts`);
  - Etiquette & packing (`hi/guidelines.ts`);
  - Journey, with station codes kept (`hi/getting-there.ts`);
  - Kalpvas (`hi/kalpvas.ts`);
  - Help (week 4).
  
  Related-link labels are shared in `hi/related.ts`; a link with no Hindi label fails the build.
- **Snan components in Hindi:** the table (Devanagari name first, Hindi dates and weekdays), the date card and the countdown (`components/snan/snan-text.ts`). The countdown takes its words as props, since it runs in the browser.
- **One page pattern for translated guides:** `components/guide/localized-guide-page.tsx` (`LocalizedGuidePage`, `localizedGuideMetadata`). Slots receive the content language. Guidelines, Getting there, Kalpvas, Essentials and both snan routes use it. The sitemap lists Hindi versions of the snan pages with hreflang.
- Hindi label consistency: the facility finder now says मेला मानचित्र like the menu.
- **Fixed: family card layout shift (Core Web Vitals).**
  - *Before:* CLS **0.278** (5-run median), because the form only appeared after hydration.
  - *Now:* the empty form is in the server HTML (fixed first-card id `c0`). Saved cards or the My-camp label come from a `useSyncExternalStore` snapshot and swap in once.
  - *After:* CLS **0.000** (EN), **0.027** (HI, font swap), and **0.000** for a returning visitor with a saved card.
  - `cardsFromRaw()` was added to `lib/family-card/card.ts`; `emptyCard()` takes an optional id.
- **Guards:**
  - `check:facilities` now 13 tests:
    - parity for all 12 translations, including snan days;
    - every translated path's page must use the localized helper;
    - the snan component texts match;
    - **Hindi snan pages must say "अस्थायी" while dates are provisional and never show "checked"** (mutation-tested).
  - `check:seo` accepts `localizedGuideMetadata()` and checks that the helper uses `guideMetadata()`.
  - `check:safety` checks "Remember" in the new structure (mutation-tested: switched on by default → caught).

**Test week, by machine (headless Chrome over CDP, production build):**
- **Pages:** 12 P0 pages × EN + HI × 320 px light and dark = **48 page views, 164/164 checks**: renders, no sideways scroll, no console errors, Hindi pages really in Hindi (not wrapped as English). 320 px screenshots saved for review.
- **Offline, Hindi:** the Hindi essential pack saved on the first visit. With the server stopped, all 9 translated Hindi pages opened in Hindi (**10/10**).
- **Core Web Vitals.** Lighthouse-like mobile conditions (412 px, 150 ms RTT, 1.6 Mbps, 4× CPU slowdown), 5 cold runs, median. These are our own CDP measurements, **not Lighthouse scores** (Lighthouse CI needs owner approval, G-09):

  | Page | FCP | LCP | CLS | TBT | JS transferred |
  |---|---|---|---|---|---|
  | `/` | 1184 ms | 1736 ms | 0.000 | 124 ms | 201 KB |
  | `/help` | 1056 ms | 1216 ms | 0.000 | 53 ms | 201 KB |
  | `/hi/help` | 1144 ms | 1144 ms | 0.024 | 100 ms | 201 KB |
  | `/snan-dates` | 1076 ms | 1204 ms | 0.000 | 38 ms | 201 KB |
  | `/guides/facilities` | 1148 ms | 1148 ms | 0.000 | 89 ms | 210 KB |
  | `/family-card` | 1060 ms | 1092 ms | **0.278 → 0.000** | 13 ms | 209 KB |
  | `/map` | 1204 ms | 1556 ms | 0.000 | 216 ms | 506 KB |

  - **Within targets:** LCP ≤ 2.5 s on every page and CLS ≤ 0.1 after the fix.
  - **Over budget:** JS is over the 170 KB budget on all pages (**G-24**, measured as all JS transferred, not first-load only).
  - **Watch:** `/map` TBT 216 ms is the heaviest (maplibre).
  - The local server has no CDN, so real TTFB will differ.
- Week 3's family-card browser test rerun on the reworked form: **37/37**.

**Threat model:**
- *A translation alters a safety fact* (a number, a link, the provisional status): the parity test compares numbers, links and structure, and the provisional label is enforced in Hindi (enforce).
- *Hydration mismatch exposing stored card data in server HTML:* impossible. The server never reads storage; the server form is always empty, and stored data is cleaned again on read (prevent).

DPDP: no new data, storage, tracker or processor; notices unchanged.

**Verified:**
- `pnpm typecheck` and `pnpm lint` clean.
- Suites: legal 11/11, content 36/36, seo 11/11, map 8/8, i18n 12/12, security 6/6, offline 10/10, safety 12/12, facilities 13/13.
- **Two failures from another session's uncommitted shops-directory work, not this change:**
  - theme 14/15: the badge at `components/shops/verification-badge.tsx:14`;
  - content 35/36 at the final run: `app/[lang]/shops/page.tsx` links to `/shops`, which isn't registered as a page yet.
- `pnpm build` exit 0, read directly.
- **Not verified:**
  - real phones, printers, screen readers and hallway tests (kit written; owner);
  - real Lighthouse scores;
  - a human Hindi review (G-37).

## 2026-12-08 — Week 4: Mela facilities pipeline, Hindi Help page, guide translation wiring

**What:** owner request ("start week 4", then "continue and finish week 4"), plan items **WP-05** and **WP-04** wiring ([problem-solution-map.md](../docs/plan/problem-solution-map.md) §6). Feature docs: [mela-facilities.md](../docs/features/mela-facilities.md) (new), [languages.md](../docs/features/languages.md) ("Translating a guide page"), [mela-map.md](../docs/features/mela-map.md), [visitor-guides.md](../docs/features/visitor-guides.md).

- **Facilities (WP-05).** Built end to end, waiting for the official data (G-22):
  - `lib/facilities/kinds.ts` holds 16 kinds in 4 groups, with EN + HI labels.
  - `lib/facilities/data.ts` holds the `Facility` model (sector, position, hours, official phone, wheelchair/women/baby access, plus `Sourced` proof) and a `facilityLayout` record. It is **empty** until the official 2027 layout.
  - `lib/facilities/query.ts`: filters, nearest-first, automatic hiding after `validUntil`, and the rule checker.
  - **"Find the nearest"** on On-Ground Essentials (new `find-nearest` section, `facility-finder` slot):
    - group chips and access chips;
    - near me (position stays on the phone);
    - call buttons and source stamps;
    - "Show on map" → `/map?f=<id>`;
    - EN + HI.
    
    With no data it shows an honest "waiting for the 2027 layout" box with links to Who to call, Someone is lost and the Atlas.
  - **Mela Atlas:** four facility filters with maroon pins and a "Mela facilities" list group. They appear **only when there are facilities**: filter chips are now built from the pins present, so there are no empty "0" chips. `/map?f=<id>` selects and centres a pin after the map loads.
- **Guide translations (WP-04 wiring).**
  - `lib/content/guide-i18n.ts` (`localizedGuide`, `guideLocales`) serves a translated `Guide` per path.
  - The sitemap now gets `translated` for guides (hreflang). The page canonical is its own for translations, and English with a note for others.
- **Help & SOS in Hindi** (`/hi/help`):
  - the page text (`lib/content/hi/help.ts`);
  - the helpline list, the 9 who-to-call cards and their links (`lib/content/hi/help-ui.ts`, keyed by number and card id, so numbers are never retyped);
  - `FactStamp` labels and dates.
  
  `HelplineList`, `ReportRouter` and `FactStamp` take `lang`. The official names of government sources on their links stay as published.
- Hindi "Safety Desk" label aligned to the menu's **सुरक्षा केंद्र** on the lost flow and the family card.
- **Fixed the lint error** in `components/map/mela-map-explorer.tsx:833` (refs read during render). "Show on map" now reads the pin from `data-point-id` in an event handler. `pnpm lint` is clean for the whole repo again.
- **Fixed a build break caught during this week:** `FactStamp` imported `formatLongDate` from the server-only `guide-article.tsx`. Once the client-side finder used `FactStamp`, that pulled `next/root-params` into the browser bundle and the production build failed. `FactStamp` now has its own formatter, and a test keeps it free of server-only imports.
- **Guards:** `pnpm check:facilities` (new, 10 tests, in `pnpm check` and CI):
  - real facilities must be official or field-verified, sourced, unexpired, inside the map, plain text, with unique ids and the layout recorded;
  - the rule checker catches 11 kinds of bad facility;
  - on a 20-item **test-only** sample (`scripts/fixtures/facilities-sample.ts`, never imported by the site): filters, nearest-first, expiry, map pins, links and directions by name;
  - EN/HI parity of the finder texts;
  - **translation parity**: the same section ids, block shapes, slots, links, related links, helpline numbers and FAQ count as English, and no English headings left;
  - Hindi text for every helpline and card, with numbers preserved;
  - `FactStamp` stays client-safe.
  
  Mutation-tested: an English heading, a wrong number and a broken link in the Hindi page, and a missing Hindi card were all caught.

**Threat model:**
- *Unofficial or fake facility data (a fake "lost-and-found" or phone number):* official/field-verified status and a source are required, the layout must be recorded, and phones are digits only (prevent + enforce).
- *Stale facilities after the Mela:* hidden after `validUntil`, and the daily CI run fails (detect).
- *Injected markup or links in facility text:* plain text is enforced and React escapes it (prevent).
- *Location privacy:* near me runs in the browser only (prevent).
- *A translation changing a helpline number:* the parity test compares numbers (enforce).

DPDP: no new personal data, storage, tracker or processor; notices unchanged.

**Verified:**
- `pnpm typecheck` clean; `pnpm lint` clean (whole repo).
- Checks per suite: legal 11/11, content 36/36, seo 11/11, map 8/8, i18n 12/12, security 6/6, offline 10/10, safety 12/12, **facilities 10/10**.
- **theme 14/15:** the failing test is "no pill-shaped buttons" on `components/shops/verification-badge.tsx:14`, the shops-directory work in progress from another session, not this change. `pnpm check` (and CI) stop there until it is fixed.
- One of this week's own guard tests (the FactStamp import guard) first failed because it matched a code comment; it now checks import lines only and was mutation-tested.
- `pnpm build` passes (exit code read directly). The first build attempt failed on the `FactStamp` import; that is fixed above.
- **Headless Chrome over CDP: 18/18 passed:**
  - `/hi/help` has a Hindi title, cards, Call 112 and lost button;
  - no English sentences outside official source names;
  - `lang=hi`, hreflang to English, canonical `/hi/help`;
  - no console errors; no sideways scroll at 320 px light/dark;
  - `/help` unchanged; `/ta/help` shows English with the note;
  - the Essentials empty state with working links;
  - the Atlas shows only the 6 existing filters.
  
  The `/hi/help` screenshot was looked at.
- Note: all pages are `noindex` in local builds (indexing switch off without an https `SITE_URL`), so indexing of `/hi/help` was checked by its canonical, not robots.
- **Not verified:** the finder and Atlas **with data** in a browser (**G-38**); real phones; the Hindi review (G-37).

## 2026-12-08 — Week 3: "Someone is lost" flow and the family card

**What:** owner request ("start week 3"), plan items **WP-02** and **WP-03** ([problem-solution-map.md](../docs/plan/problem-solution-map.md) §6). Problems I01–I07, E09, K01, H10, H14, N12. Feature doc: [lost-person-and-family-card.md](../docs/features/lost-person-and-family-card.md).
- **`/help/lost`** (EN + HI):
  - a Call 112 button and two jump links ("Someone in my group is lost" / "I am lost");
  - 5 steps for the family: meeting point → Khoya-Paya centre or police post → 1098 / 14567 / 112 → announcement → stay reachable;
  - what to tell the centre;
  - a "real help is free" fraud warning (1930);
  - 3 big-text steps for the lost person, with "Share my location";
  - "Before you go into the crowd".
  
  The Khoya-Paya number comes only from `melaHelplines` and shows "not yet published" with its source stamp. No unsourced claims: the lead no longer says how fast people are found.
- **Share my location → SMS fallback:** a new **Send by SMS** button (`sms:?&body=…`, the recipient chosen in the SMS app; SMS needs no mobile data). The component's texts can now be passed in (EN/HI).
- **Help page:** a second big **"Someone is lost?"** button under Call 112. The "lost" who-to-call card links to `/help/lost` in the same tab (internal links in the cards now use the locale-aware `Link`). The lost-person section links to the full flow and the family card.
- **`/family-card`** (EN + HI form; the printed card is always EN + HI):
  - up to 8 cards; "Where you are staying" is pre-filled from **My camp**;
  - live validation of phone numbers, with a preview;
  - **Print cards**: 4 per A4 with dashed cut lines; only the sheet prints (`data-print="cards"` + print CSS);
  - **Save as image**: a PNG drawn on canvas, with a safe file name;
  - **Remember on this phone**: unticked by default; unticking deletes the stored cards;
  - **Delete all** with an in-page confirm (no `confirm()`).
- **Offline:** both pages joined the essential pack.
- **DPDP:** cards are made and kept only on the device, never sent. `mm_family_cards` is added to the cookie registry (strictly necessary, on-device, opt-in) and the Cookie Policy. The **Privacy Notice EN + HI** gets a row for family cards (child's data, health data, never sent to us, retention) and a sentence in *Children*. Notice and policy versions stay **2026-12-08**, because versions are ISO dates and both were already bumped today for the offline copy (Week 2): **one version covers both changes**.
- **Trojan Source hardening:** literal invisible direction-control characters in six source files (`camp-store.ts`, `shops/validation.ts`, `check-map.ts`, `check-shops.ts` and the new files) are replaced with visible `\u` escapes. `check:security` now fails on any literal one (CVE-2021-42574), mutation-tested.
- **Guards:** `pnpm check:safety` (new, 12 tests, in `pnpm check` and CI):
  - EN/HI parity of steps, calls and links;
  - only known helplines, and every bold number must be one;
  - links point to built pages; no typed phone numbers;
  - the Khoya-Paya source;
  - both pages are registered, bilingual and offline;
  - SMS encoding and length cap;
  - the text cleaner (bidi, control characters, ZWJ kept, character caps);
  - phone rules;
  - stored-data re-validation (bad JSON, oversize, duplicates, unsafe ids);
  - opt-in storage and delete;
  - **no network calls in the card code**;
  - registry and Privacy Notice entries;
  - safe download names.
  
  All three mutation tests were caught (a wrong helpline number, "Remember" on by default, bidi stripping removed).

**Threat model:**
- *Children's/health data leaking:* nothing leaves the device; no fetch, beacon, share or server action in the card code (tested; e2e saw 0 requests with the card text). Storage is opt-in and deletable (prevent).
- *Fake "we found your child" fraud:* a warning on the page; we keep no public list of lost people (prevent).
- *Wrong number sends people to a stranger:* numbers are only from the helpline list, and every bold number is checked (enforce).
- *A printed number tampered with by direction characters:* bidi overrides stripped while typing and on reading back (prevent); a source-level guard was added.
- *Injected markup in names:* plain text only and React-escaped; the e2e shows `<img onerror>` rendered as text (prevent).
- *Malicious stored data:* re-validated, capped, ignored if over 50 KB (prevent).
- *Path tricks in the download name:* Latin-only slug (tested).

**Verified:**
- `pnpm typecheck` clean; `pnpm lint` clean for this change. One error remains in `components/map/mela-map-explorer.tsx:833` (another session's uncommitted map work).
- `pnpm check`: legal 11/11, content 36/36, seo 11/11, map 8/8, theme 15/15, i18n 12/12, security 6/6, offline 10/10, **safety 12/12**. `pnpm build` passes.
- **Headless Chrome over CDP: 37/37 passed**:
  - the Help button and card link;
  - `/help/lost` with 5 + 3 steps, call links and the Khoya-Paya note;
  - no sideways scroll at 320 px light/dark and 1280 px;
  - Send by SMS carries the location; Hindi pages render;
  - the card form: "Remember" off by default, nothing stored until ticked, stored and restored after ticking, Add person copies the stay, invalid-phone error, bidi stripped, HTML shown as text;
  - print media shows only the card sheet; A4 PDF printed;
  - Save as image gives a PNG named `family-card-ravi-…png`;
  - **0 network requests carried the card text**; Delete all clears;
  - offline after one visit: both pages open and the maker works.
  
  Screenshots and the printed PDF were looked at: the bilingual labels render correctly.
- **Not verified:** real phones and printers (Android print services vary; G-34), screen readers, the Hindi review (**G-37**), QR code (**G-36**, needs `qrcode` approval).

## 2026-12-08 — Week 2: offline mode (works without signal)

**What:** owner request ("start week 2"), plan item **WP-01** ([problem-solution-map.md](../docs/plan/problem-solution-map.md) §6). Problems D14, D15, I16, N05, N06; closes **G-23**. Feature doc: [offline-mode.md](../docs/features/offline-mode.md).
- **Offline helper** `public/sw.js`, hand-written with no new package. The strategies:
  - pages: network first with a 4 s limit, then the saved copy, then the offline page;
  - Next data requests: when offline, answer 503 so Next falls back to a full page load from the saved copy;
  - fingerprinted files and fonts: cache first;
  - images: cache first, limited to 80;
  - map tiles: cache first, with an empty tile when offline and not saved.
  
  It never handles `/api/*`, other websites, non-GET requests or itself. Messages from pages may name only same-origin, non-API paths. The visitor's language is remembered, so an English start URL opens the Hindi copy for a Hindi reader.
- **Essential pack** (`lib/offline/config.ts`): home, Help, snan dates + 6 snan pages, Atlas, Essentials, Etiquette, Journey, Stays, Kalpvas and `/offline`. It is saved in the visitor's language after `load` + idle, and refreshed every 12 h or on visits.
- **"Save map for offline"** card on the Atlas: shows the size first (8.8 MB, 707 tiles), a progress bar, "Map saved on this phone" and **Remove saved map**. The tile list is generated (`pnpm map:tile-index` → `lib/map/tile-index.ts`) and served with the limits in `/offline-manifest.json`.
- **Offline banner** (fixed overlay, no layout shift): "You're offline. This page was saved on {date}" with a 112 button. **Offline page** `/[lang]/offline` (`noindex`): 112 and links to the saved pages.
- Texts in all **23 languages** (`offline` block). EN/HI written for review; the other 21 machine-assisted like the rest of the menus (G-26).
- `next.config.ts`: `/sw.js` is served `no-cache, no-store` so fixes reach phones on their next visit.
- **DPDP:** Cache Storage holds public content only. It is listed as strictly necessary storage in `cookie-registry.ts` (Cookie Policy version **2026-12-08**) and in the **Privacy Notice EN + HI (version 2026-12-08)**. No new personal data, processor or tracker.
- **Guards:** `pnpm check:offline` (new, 10 tests, added to `pnpm check` and CI). It loads the real `sw.js` in a sandbox and checks:
  - the routing rules: API, other origins and writes are bypassed;
  - message path validation;
  - that cache names match the Cookie Policy;
  - the tile index against `public/map-tiles`, under the 25 MB target;
  - that essential pages exist;
  - the `sw.js` headers and CSP;
  - that client code never imports the tile list (JS budget);
  - that the offline page is `noindex`.

**Threat model:**
- *A poisoned or foreign response cached:* only same-origin `basic` 200 responses are cached; never other sites (prevent, tested).
- *Personal data left on a shared phone:* only public pages are cached; `/api/*` is never cached, which matters once the shops API and accounts exist (prevent, tested + e2e check).
- *A page tells the worker to fetch an arbitrary URL (SSRF-like):* paths are validated to same-origin non-API and capped at 200 per message (prevent, tested).
- *A broken worker stuck on phones:* `sw.js` is never cached; the cache layout is versioned and old caches are deleted (recover).
- *Stale safety facts shown offline:* the banner always shows the saved time; Mela facts carry source stamps (inform).
- *Storage filled up:* size limits with oldest-first trimming; the map is only saved on a tap.

**Verified:**
- `pnpm typecheck` clean; `pnpm lint` clean for every file in this change. One error remains in `components/map/mela-map-explorer.tsx:833` (refs during render), which is in the uncommitted map rework from another session, not this change.
- `pnpm check`: legal 11/11, content 36/36, seo 11/11, map 8/8, theme 15/15, i18n 12/12, security 5/5, **offline 10/10**.
- `pnpm audit --prod`: no known vulnerabilities. `pnpm build` passes.
- **End-to-end in headless Chrome over CDP (390 px):** visit online → **stop the server** → open pages again. **19/19 passed:**
  - the worker is active;
  - 16 pages and 69 files are saved;
  - nothing from `/api`;
  - Save map → 707 tiles;
  - offline, `/help`, `/snan-dates`, `/guides/facilities` and `/` open with the banner;
  - Help keeps its 9 cards;
  - a link click to a saved page works;
  - the map draws with 0 failed tile requests;
  - an unsaved page shows the offline page with 112.
- **Hindi:** 16 `/hi` pages saved; offline `/hi/snan-dates` shows the Hindi banner; an unsaved Hindi page shows the Hindi offline page; the English start URL opens the Hindi home for a Hindi reader.
- The first full e2e run failed one check ("worker active within 20 s") right after a cold server start. With a 45 s wait it passed, so registration can take over 20 s on a cold server.
- **Not verified:** real phones (Android Chrome, iPhone Safari) and slow 3G (**G-34**), installing to the home screen, dark mode of the new card and banner, Lighthouse before/after.

## 2026-12-08 — Long guides for Search Console queries (Alopi Devi, Nagvasuki, Sangam, Magh Mela) with route maps

**What:** The owner asked for detailed pages for four Search Console queries that showed impressions but no clicks: "alopi mata temple", "nagvasuki mandir prayagraj location", "sangam mela prayagraj" and "magh mela in prayagraj". Feature doc: [place-guides-and-routes.md](../docs/features/place-guides-and-routes.md).

- **Research:** four sourced dossiers, written 2026-12-08. Sources include the district site, kumbh.gov.in, UNESCO, All India Radio, Amar Ujala, ETV Bharat, Wikipedia and OpenStreetMap. Blog-only claims were left out or written as tradition. Contested facts appear with both sides: the Shakti Peeth claim (Alopi Devi or Lalita Devi) and the Maratha rebuilder of Nagvasuki. No timings, fees or boat fares are given, because sources conflict or no official notice exists.
- **Long place guides** (`lib/content/place-details/`): Triveni Sangam (~2,900 words), Alopi Devi (~2,050), Nagvasuki (~2,050). Each has a key-facts table, history and legends, rituals, visiting tips, nearby places and 11–12 FAQs (FAQ schema). `placeGuide()` uses a long guide when one exists.
- **Location block on the page** (`components/guide/place-location.tsx`, `components/map/place-route-map.tsx`):
  - address and a note on how exact the pin is;
  - a map that loads lazily, with the route from Prayagraj Junction, Civil Lines bus stand, the airport, Prayagraj Sangam station, Naini or Bade Hanuman;
  - **Show where I am**: distance and direction, kept on the device only;
  - written step-by-step directions, server-rendered;
  - the Google Maps button.
  - Credits appear as text under the map. There is no pill button.
- **Routes:** `scripts/map/place-routes.ts` (run by the editor; OSRM / OpenStreetMap) writes `lib/map/place-routes.ts`. Measured distances: Junction→Sangam 6.5 km, Junction→Alopi 5.1 km, Junction→Nagvasuki 7.3 km, Sangam station→Nagvasuki 1.8 km on foot.
- **Pins:**
  - Nagvasuki moved to its OpenStreetMap position (`osm`, node 11694433676); our old estimate was about 800 m off.
  - Alopi Devi's estimate was replaced with a point from a published listing that agrees with kumbh.gov.in. It stays `estimate` (G-20).
- **New page** `/discover/magh-mela-prayagraj`, "Magh Mela in Prayagraj 2027: the complete guide" (~2,200 words). Its dates and snan table come from `edition.ts` and are labelled provisional. It is linked from the `/discover` lead and the first `/guides` card, and is in the sitemap through the `guides` registry.
- **Checks:** a new `check:content` test covers the long place guides: real place, one location slot, routes match the written directions, routes stay inside Prayagraj, https sources, and no `₹` amounts.
- **Threat model:**
  - There is no new input, endpoint or storage.
  - Location is used in the browser only.
  - The routing server is called only by the editor's script, with fixed coordinates.
  - Outbound links use `noopener noreferrer`.
  - No new tracker or processor, so the legal notices are unchanged.
- **Verified:**
  - `pnpm check`: 8/8 suites pass.
  - `pnpm typecheck`: clean.
  - `pnpm lint`: clean for the new files. One older error remains in `components/map/mela-map-explorer.tsx:833` from earlier uncommitted work.
  - The pages render with status 200, with no horizontal scroll at 360 and 390 px, in light and dark mode (headless Chromium screenshots).
- **Not verified:** a real phone with GPS, and a Lighthouse run.
- **Follow-up:** `/places/[slug]` now exports `instant = false`. This clears the dev-only "Instant" overlay that `await params` caused. Every slug is prerendered by `generateStaticParams`, so the page is already fully static, and unknown slugs still return a real 404. `/snan-dates/[slug]` got the same fix (all six snan days are prerendered).

## 2026-12-08 — Week 1: CI gates, CSP, sourced facts, "Who to call, where to report"

**What:** owner request ("start week 1") from [problem-solution-map.md](../docs/plan/problem-solution-map.md) §6: F1, F2, F3 and N-1. Code landed in commit 47df326; this entry records it. Feature docs: [security-and-ci.md](../docs/features/security-and-ci.md) (new) and [visitor-guides.md](../docs/features/visitor-guides.md) (Help page).
- **F1 CI** (`.github/workflows/ci.yml`): on push, PR, a daily 06:00 IST run and by hand. The jobs:
  - `typecheck`, `lint`, `pnpm check` (all suites), `build` (with `SITE_NOINDEX=true`);
  - `pnpm audit --prod --audit-level high`;
  - gitleaks over the full history;
  - Semgrep (`p/owasp-top-ten`, `p/typescript`, `p/react`).
  
  New scripts: `pnpm typecheck`, `pnpm check` (runs every `check:*`), `pnpm check:security`.
- **F2 CSP** (`lib/security/headers.ts`, applied in `next.config.ts`). Every source is our own origin; `worker-src 'self' blob:` covers the map worker; `object-src`/`frame-src`/`frame-ancestors 'none'`; `upgrade-insecure-requests` in production; `'unsafe-eval'` only in development. `Cross-Origin-Opener-Policy: same-origin` is added. The CSP is static, not nonce-based: Next 16 nonces need per-request rendering, which would end the static pages, CDN caching and the planned offline copy. `'unsafe-inline'` therefore stays in `script-src` and is logged as **G-32**.
- **F3 sourced facts** (`lib/content/sourced.ts`, `components/ui/fact-stamp.tsx`):
  - statuses `unpublished | provisional | official | field-verified`, with `source`, `checkedOn` and `validUntil`;
  - `sourcedProblems()` holds the rules and the FactStamp shows them to visitors;
  - adopted for the Mela helplines, a new `melaSeva` record and every "Who to call" card;
  - Mela facts expire at the Mela end date.
- **N-1 "Who to call, where to report"**: a new `/help#who-to-call` section with nine situation cards, each with tap-to-call/link buttons to the official service and a source stamp. The situations: danger, lost person, women's safety, tent/power/water/toilet/garbage (Mela Seva), fraud (1930 + cybercrime.gov.in), lost phone (Sanchar Saathi), train (139 + Rail Madad), blood (e-RaktKosh), suspicious object. Numbers come only from `nationalHelplines`, so each is typed once. Mela Seva has no link or number until the official notice; its card gives the fallback advice instead. Every card has an anchor (`#report-<id>`) for future posters.
- **Guards:**
  - `check:content` +5 tests:
    - sourced-fact rules, plus a mutation test that they catch bad facts;
    - no expired fact;
    - a Mela number needs an official source;
    - card links only to the official hosts on the cards, anchors exist, a card without buttons must give fallback advice.
  - `check:security` (new, 5 tests):
    - CSP is own-origin only, with no wildcard, `http:` or third-party host;
    - no `'unsafe-eval'` in production;
    - headers applied to `/:path*`;
    - no third-party `<script src>` or remote imports;
    - any `POST/PUT/PATCH/DELETE` route or server action fails without `rateLimit(`.

**Threat model:**
- *Wrong or fake helpline:* numbers live in one file; a Mela number without an official source fails CI; two-person review and a test call are on the owner to-do. Layers: prevent + enforce.
- *Stale facts after the Mela:* `validUntil`, enforced by the daily CI run (detect).
- *Injected third-party script:* CSP allows no other host (prevent); inline injection is limited by React escaping and the JSON-LD test (G-32 open).
- *Clickjacking:* `frame-ancestors 'none'` + `X-Frame-Options: DENY`.
- *Leaked secret / vulnerable dependency / unthrottled write endpoint:* gitleaks, audit, `check:security` (enforce).
- *Sending people to a fake "official" site:* card links must match the cited official sources (enforce).
- **DPDP:** no new data, cookie, tracker or processor. The cards only link out, so the notices and cookie registry are unchanged.

**Verified:**
- `pnpm typecheck`, `pnpm lint` clean.
- `pnpm check`: legal 11/11, content 35/35, seo 11/11, map 8/8, theme 15/15, i18n 12/12, security 5/5.
- `pnpm audit --prod`: no known vulnerabilities.
- `pnpm build`: 2,368 pages.
- Served build, headless Chrome over CDP:
  - a control page with a deliberate violation **was** detected;
  - `/`, `/help`, `/map`, `/places`, `/snan-dates`, `/hi/help` showed **no CSP violations, console errors or failed requests**;
  - the map canvas draws (worker allowed);
  - `/help` shows 9 cards with no sideways scroll at 390 px and 320 px;
  - the response carries the CSP header.
- **Not verified:**
  - the workflow has not run on GitHub yet (first push); gitleaks and Semgrep weren't run locally (not installed; no Docker);
  - real phones and dark mode on the new cards;
  - the Hindi text of the new cards (English for now, G-25).

## 2026-12-08 — Plan: Magh Mela shops directory (marketplace phase D1)

**What:** owner request ("every shop at the Magh Mela on this website… a marketplace"). Plan only, no code: [docs/plan/shops-directory.md](../docs/plan/shops-directory.md). Brings B7 / WP-31 forward.
- Owner decisions recorded: directory first (catalogue and payments later), backend in this Next.js app with PostgreSQL, self sign-up **and** field-team sign-up, free listings at the start, verification from both the official allotment list and the shop owner's own details.
- Plan covers roles, flows, honest verification levels, the data collected and how long it is kept, the first tables (including the append-only `consent_records` that closes G-14), routes, caching, threat model, legal pieces (new Vendor Terms) and a work breakdown of about 20 dev-days.
- Owner decisions still needed (priority vs Wave A, packages, hosting/DB, SMS + DLT, storage, legal facts, categories) are in [owner-todo](../docs/owner-todo.md).

**Verified:** documentation only; nothing to run.

## 2026-12-08 — Countdown redesigned as a slim flip-clock strip

**What:** owner feedback on the countdown band ("doesn't look good, redesign it, take a reference, keep the height to a minimum"). The 21st.dev MCP was not connected in this session, so no catalog component was used; the design follows the common split-flap countdown-strip pattern. [Feature doc](../docs/features/home-page.md) · DESIGN.md §4.3a.
- **Height:** about 470 → about 157 px at 1440 px (one row); at 1024 px about 220 px (two rows); phones stacked and centred.
- Split-flap digit cards (hinge line, darker top half) that flip down when a digit changes; blinking saffron colons; a soft saffron aura behind the clock. The large tiles, sun, sparks, star field and river ripple are gone.
- The six-column snan path became a six-dot rail under the clock (links, name and date in `title` and for screen readers) plus a "next snan day" chip. The provisional note stays.
- One button (Snan Parva Calendar); the Handbook button was dropped. The unused `home.countdown.cta` string was removed from all 23 language files.
- Pause button now small, beside the seconds (hit area enlarged to 52 px).

**Verified:** `tsc --noEmit`, `pnpm lint` clean; `pnpm check` all pass. Headless Chrome on the dev server at 1440, 1024 and 500 px (dark device theme): clock ticks, flip animation caught mid-turn, no overlap after fixing a squeezed title at 1440 px (right column given a fixed 25rem width).

**Not verified:** 320–390 px (headless Chrome on Windows won't go narrower than about 500 px), light theme, RTL, Firefox/Safari, reduced motion in a browser, Lighthouse. Still gap G-33.

## 2026-12-08 — "Explore by Interest" redesigned; header fits 320 px

**What:** owner requests ("redesign explore by interest section of landing page", "header overflow भी fix कर दो"). Design: [DESIGN.md §4.5](../docs/design/DESIGN.md); feature doc: [home-page.md](../docs/features/home-page.md).
- **Interest band:** the 80 px strip of small chips is now a band of six **photo tiles**:
  - each tile has a 4:3 photo with a scrim, a white serif label, a ring arrow and its number 01–06;
  - below 640 px the tiles scroll sideways; 2 columns from 640 px, 3 from 1024 px; from 1280 px the heading sits beside a 3 × 2 grid;
  - only the existing translated labels and title are used, so the change works in all 23 languages with nothing new to translate.
- **Photos:** the six interest masters were re-cut at 720 px wide (they were 400 px) from the same originals (`optimise-photos.py`), each 50–105 KB. They load lazily below the fold as AVIF/WebP at the tile's width.
- **Header at 320 px:** the new theme button made the header 344 px wide on phones. Below 400 px the button now moves into the phone menu as a labelled row ("Dark theme"). From 400 px it stays in the header.
- No new packages, cookies or third parties. Hugeicons free only; theme tokens; CSS-only motion (`mm-rise`, `mm-card-rise`, `mm-rule`), off with reduced motion.

**Threat model / compliance:** static markup, no input, no personal data. The notices and the cookie registry are unchanged (the theme choice was already covered by the theme-switch work).

**Verified:**
- `tsc --noEmit` and `pnpm lint` clean; `check:theme` 15/15, `check:content` 35/35, `check:i18n` 12/12.
- Dev server, headless Chrome with device emulation, on the home page:
  - the page is exactly as wide as the screen at 320 px dark (header fix confirmed), 390 px light, 1024 px dark and 1440 px light;
  - no console errors;
  - the section was checked by screenshot at all four widths.
- **Not verified:** real phones, Lighthouse before/after, opening the theme row inside the phone menu. The header re-check on `/guides` and `/stories` was interrupted; the home page at 320 px passed.

## 2026-12-08 — Animated countdown to the Mela on the home page

**What:** owner request ("add a countdown for maagh mela in landing page… engaging and animated"). A new full-width band "The Sangam is calling" sits under the quick links. [Feature doc](../docs/features/home-page.md) · DESIGN.md §4.3a.
- Counts days, hours, minutes and seconds to **00:00 IST on the official opening day** (`startDate` in `lib/content/edition.ts`, from the Incredible India source). During the Mela: "Day n of N", "Today is …" and a countdown to the next snan day. After it: "has ended". Hidden while the dates are `null`.
- Six snan days on a path (links to their pages): past days filled, the next one pings, the line fills to today. Labelled **provisional** while `bathingDatesStatus` is `provisional` (project rule). No Event schema added.
- Animation (`app/motion.css`, `mm-count*`, `mm-digit*`, `mm-ember`): digits roll in when they change, tiles pop in, the sun glow rises with scroll and breathes, diya sparks drift up, the snan line fills. Transform/opacity only; all motion off with reduced motion. Time loops stop with the band's **pause button** (WCAG 2.2.2) and while the band is off screen.
- `lib/countdown.ts`: new pure `istMidnightMs`, `splitDuration`, `melaCountdown`, `pathProgress`. `components/home/mela-countdown.tsx` (server) + `countdown-board.tsx` (client island; the clock is read only in the browser via `useSyncExternalStore`, because Cache Components prerenders the page). Ticks once a second only while on screen and the tab is visible. Screen readers get one sentence, not the ticking digits.
- `home.countdown` text in all 23 languages (22 machine-assisted, awaiting native review: G-26). The eyebrow and "Days" reuse `home.calendar`.

**Threat model / compliance:** no input, no server endpoint, no storage, no cookies, no third parties. The only risk is showing a wrong date: dates come only from `edition.ts` (the existing `check:content` rules), snan dates are labelled provisional, and the countdown uses IST and not the visitor's time zone (tested). Notices and cookie registry unchanged (nothing new to declare). No new packages. Free Hugeicons only (`Calendar03Icon`, `PauseIcon`, `PlayIcon`, `InformationCircleIcon`).

**Verified:**
- `tsc --noEmit` and `pnpm lint` clean. `pnpm check` all pass; `check:content` has a new test (1 s before IST midnight, opening day = day 1 of 51, next snan sorted by date, last day, ended, unknown, path fill).
- Dev server: `/`, `/hi`, `/ur` server-render the band (heading, 6 snan links, provisional note). Headless Chrome at 1440 px (dark device theme): clock filled in and ticking (38 d 00 h 10 m at 23:50 IST on 7 Dec), lead tile, bars, path and note render as designed.

**Not verified:** narrow phones (headless Chrome on Windows won't make a window narrower than about 500 px, so the 360 px screenshot was unusable), light theme, RTL visuals, Firefox/Safari, reduced motion in a browser, screen reader, Lighthouse before/after numbers (G-28). `pnpm build` not run.

## 2026-12-07 — Light/dark theme switch

**What:** owner request ("add light/dark toggle theme switch"). A sun/moon button in the header switches the look; by default the site still follows the device. [Feature doc](../docs/features/theme-switch.md).

- `lib/theme/color-scheme.ts` (storage key `mm_theme`, head script, `setTheme`/`subscribeTheme`); `components/site/theme-toggle.tsx` (toggle button, `aria-pressed`, free Hugeicons `Moon02Icon`/`Sun03Icon`).
- `app/globals.css`: new `@custom-variant dark` (`data-theme="dark"`, or the device setting unless `data-theme="light"`). All dark token blocks use `@variant dark`, so every existing `dark:` class follows the switch.
- Head script in `app/[lang]/layout.tsx` applies a saved choice before first paint (no flash).
- Header logo now switches by CSS (`dark:`) instead of `<picture media>`. **Bug found and fixed during the change:** the first version kept `<picture media="(prefers-color-scheme: dark)">`, so with the device in dark mode and the switch on light, the white logo showed on the light header.
- Mela map style follows the switch, not only the device.
- `chrome.darkTheme` label in all 23 languages (machine-assisted, awaiting native review like the rest).

**Threat model / compliance:** no server input. The only stored value is read from localStorage and allow-listed to `light`/`dark` before reaching the DOM. The inline script is a static string, covered by the current CSP (`'unsafe-inline'`, G-32). DPDP: `mm_theme` (localStorage, strictly necessary, set only on tap and only when it differs from the device) added to the cookie registry; `COOKIE_POLICY_VERSION` → 2026-12-07 (Cookie Policy table EN + HI regenerated from the registry). No new packages, cookies to servers or third parties.

**Verified:**
- `tsc --noEmit`, `pnpm lint` clean; `pnpm check` all pass (`check:theme` 15/15 with a new switch test, `check:legal` 11/11, `check:i18n` 12/12).
- Headless Chrome on the dev server: device light → colour logo, moon; device dark → reverse logo, sun; device dark + tap → `data-theme="light"`, `mm_theme=light`, colour logo shown and reverse hidden, same after reload.

**Not verified:** `pnpm build` (stopped by the owner mid-run), 320 px header fit, `/map` style switch in a browser, screen reader, Lighthouse.

## 2026-12-07 — Chronicles index redesigned

**What:** owner request ("redesign /stories route"). `/stories` is now a magazine front instead of a card grid. [Feature doc](../docs/features/discover-and-chronicles.md#the-chronicles-index-stories).
- **Masthead:** title, lead, totals (3 long reads · 16 chapters · about 10 minutes), and an "In this issue" box with jump links (≥ 1024 px).
- **Cover:** a full-width photo cover for the featured story, with English and Hindi titles, read time, chapter count and a button.
- **More chronicles:** numbered editorial rows (02, 03) with photos alternating sides; each lists its chapters as deep links into the story.
- **Go deeper:** a band linking to People, Sacred Geography, Rituals & Practices and Living Rituals.
- **Read times** are now counted from the text (`readMinutes` in `lib/content/stories.ts`). The hand-typed "About 6/5/4 min read" badges overstated them; the counted values are 3/4/3. The badges on the story pages update with it.
- Same URL, metadata, BreadcrumbList + ItemList JSON-LD and sitemap entry. No new packages, images, cookies or third parties; free Hugeicons (`Clock01Icon`, `Layers01Icon`, `BookOpen01Icon`); theme tokens only; CSS-only motion (`mm-rise`, `mm-img-parallax`, off with reduced motion).

**Threat model / compliance:** static page, no input, no personal data. Notices and cookie registry unchanged.

**Verified:**
- `tsc --noEmit` and `pnpm lint` clean.
- `check:content` 34/34, `check:seo` 11/11, `check:theme` 14/14 (the counts include tests the parallel session added).
- On the running dev server (port 3000), headless Chrome with device emulation:
  - no console errors and no failed requests at 320 px dark, 390 px light, 1440 px light and dark;
  - full-page screenshots reviewed at 1440 px and 390 px.
- **Found, not caused by this change:** at 320 px the site header is 344 px wide on every page (`/guides`, `/help` too). The uncommitted header change from the parallel session adds a fourth 44 px button; that file was left for that work to fix.
- A separate production build was not usable: the HTML and CSS came from different builds, because other work was running in the same `.next` at the same time.
- **Not verified:** real phones, Lighthouse numbers.

## 2026-12-07 — Problem-by-problem solution plan

- Added `docs/plan/problem-solution-map.md`. It maps all 249 problems in `docs/mela-problems.md` (A01–Q12) to a building block (nine reusable ones, B1–B9), a work package, a status and a phase. Counted from the tables: 24 built, 75 partly built, 110 planned, 17 routed to the official owner, 23 not ours.
- It adds six content-only work packages for problems that had no owner: N-1 "Who to call, where to report" (Mela Seva, CEIR, e-RaktKosh…), N-2 fair prices, N-3 phrase cards, N-4 responsible pilgrim, N-5 family/elderly tags, N-6 text versions of announcements.
- It re-baselines Phase 0. On 7 Dec, F1–F5 and WP-01…WP-05 had not started, and Wave A needs about 35 dev-days against about 28 working days. It recommends committing the current pages, freezing new content pages until 10 Jan, and adding a second developer (or moving F4).
- `solution-plan.md` and `implementation-plan.md` link to it. Owner decisions are in `docs/owner-todo.md`. Documentation only; no code, data, tracker or processor changed.

## 2026-12-07 — All linked pages built (no more 404s)

**What:** owner request ("जो पेजेस अभी नहीं बने हैं … वो सारे पेजेस डिटेल्ड डेटा के साथ क्रिएट कर दो … SEO रेडी … गूगल सर्च कंसोल पर इंडेक्स"). Every page the header, home page and Handbook linked to now exists (G-08 fixed). Feature docs: [discover-and-chronicles.md](../docs/features/discover-and-chronicles.md), [site-search.md](../docs/features/site-search.md).
- **16 new indexable pages:**
  - `/discover` (hub: what is Magh Mela, in brief, worlds, interests, Chronicles, FAQ) and `/discover/mela-city`;
  - `/interests/spiritual-journeys`, `rituals-practices`, `culture-arts`, `sacred-geography`;
  - `/stories` + three Chronicles in the story layout: People of the Mela, History of the Magh Mela, A Day at the Mela;
  - `/experiences` (12 things to witness) and `/calendar` (`#schedule` with the snan table, `#events`);
  - `/guides/stay` and `/guides/facilities`.
- **One page per topic:** "Triveni Sangam" (world) → `/places/triveni-sangam`; "People & Communities" → `/people`; "The Mela City" → `/discover/mela-city`. This avoids duplicate pages competing in Google.
- **`/search`:** static page; the index (86 entries, ~37 KB) is built from the content registry and matched in the browser, including Hindi names. It is `noindex, follow` and not in the sitemap.
- **Handbook:** Stays and Essentials are live; new cards for Mela Calendar and Living Rituals; no "coming soon" left. Kalpvas, Akharas and the 13 akhara pages now have Discover as their breadcrumb parent.
- **SEO:** every new page has its own title, description and canonical, Article + BreadcrumbList + FAQPage JSON-LD (Stories index: ItemList), a `lastmod` in the sitemap (now 134 URLs) and an illustrative lead photo with alt text matched to the image.
- **Guards:**
  - `check:content` now fails on any link in components, routes or home content to a page that doesn't exist (mutation-tested);
  - it fails on calendar dates, phone numbers or ₹ amounts typed into the new texts;
  - it checks that calendar dates come from `edition.ts` and stay "Provisional";
  - it tests the search matching and index.
  - `check:seo` checks uniqueness and sitemap presence of the new pages, and that `/search` stays `noindex`.
- No new packages, cookies, trackers or third parties. Hugeicons free only.

**Threat model / compliance:**
- Content pages are static and take no input. The only input is `?q=` on `/search`, which is read in the browser only:
  - capped at 120 characters and 8 words;
  - rendered as escaped React text.
- So there is no server endpoint to abuse (no rate limit needed) and no SSRF or injection surface.
- The search words were already listed in the Privacy Notice (technical logs), so the notices and the cookie registry are unchanged.
- Texts carry no prices, operators or Mela phone numbers, so a fraudster can't be given a platform through us.
- The stay page explains how to spot booking fraud and says we take no bookings.

**Verified:**
- `tsc --noEmit` and `pnpm lint` clean.
- `check:content` 30/30, `check:seo` 11/11, `check:i18n` 12/12, `check:theme` 14/14, `check:legal` 11/11, `check:map` 8/8.
- `pnpm audit --prod`: no known vulnerabilities.
- `SITE_URL=https://example.org pnpm build`: 2,368 static pages.
- Served build:
  - all 16 pages return 200 with their own canonical and `index, follow`;
  - `/search` is `noindex, follow`; `/hi/discover` is `noindex` with the English canonical; `/interests/nope` returns 404;
  - robots.txt and the sitemap are correct.
- Headless Chrome (CDP):
  - no sideways scroll on 15 pages at 320 px dark, 390 px light and 1440 px light;
  - no console errors and no failed requests (the old prefetch 404s are gone);
  - search results render for "kalpvas", "where to stay" and "मौनी".
- **Not verified:** real phones, screen readers, Lighthouse before/after numbers, the Rich Results Test (needs the live domain).

## 2026-12-07 — Akharas overview in the story layout

**What:** owner request ("akharas overview पेज भी इसी layout में करो"). `/discover/akharas` now uses the story layout. [Feature doc](../docs/features/story-pages.md).
- **Page:** photo hero with "13 recognised orders · 3 traditions"; tiles with the 7 / 3 / 3 split, the joint council and a highlighted "At the yearly Magh Mela" tile (all counts computed from the akhara records, so they can't drift); nine numbered chapters; FAQ cards; sources.
- **Layout gains (all story pages):** tables render as cards (one card per row; two-column tables as definition cards; ✓/✗ for cells starting "Yes"/"No"); only the trailing paragraphs of a long chapter fold, and only if they add up to more than ~500 characters, so lists, steps, tables and warnings always stay visible; cards use the full width while paragraphs keep a reading width; `closing` is optional.
- **Unchanged:** the text (`akharasGuide`), metadata, Article + FAQ + breadcrumb JSON-LD, the sitemap, anchors `#at-the-magh-mela` and `#visiting`. No new packages, images, cookies or third parties.

**Threat model / compliance:** static page; no input or personal data; notices and cookie registry unchanged. Text still goes through `InlineText`.

**Verified:** `tsc --noEmit`, `pnpm lint` clean; `check:content` 24/24, `check:seo` 10/10, `check:i18n` 12/12, `check:theme` 14/14, `check:legal` 11/11, `check:map` 8/8; `pnpm build` OK. Chrome device emulation: no sideways scroll on `/discover/akharas` at 320 px dark, 390 px light, 1440 px light and dark (also re-checked `/discover/akharas/juna-akhara` and `/people/kalpvasis` at 320 px after the fold change). Served HTML has 6 ✓ and 3 ✗ marks on the comparison cards. **Not verified:** real phones, screen readers, Lighthouse before/after.

## 2026-12-07 — Story layout pilot: People and Akhara pages

**What:** owner request: the People and Akhara pages "read like Wikipedia or a blog", so make them engaging without losing information. New **story layout** for every People profile (34, EN + HI), the People hub and the 13 Akhara pages. [Feature doc](../docs/features/story-pages.md).
- **Profile pages:** big hero (photo under a scrim, or a colour panel with the Hindi name as a watermark and a CSS sun/ripple motif); lead with a saffron bar; "At a glance" as icon tiles with one highlighted full-width fact; sticky chapter chips; numbered chapters on alternating sand bands; numbered steps as a timeline, bullet lists as cards, callouts as "Good to know / Take care"; long chapters fold behind "Read the rest" (`<details>`, text stays in the HTML); courtesy cards; question cards; "Keep exploring" swipe row; sources and corrections at the end.
- **People hub:** five group tiles, profile cards with a Hindi-letter monogram (swipe rows on phones), alternating centre-line timeline, "Who's who" and "Who to go to" as cards instead of tables.
- **Same content, same SEO:** `personStory` / `akharaStory` wrap the existing `personGuide` / `akharaGuide`, so text, metadata, JSON-LD (Article, FAQ, breadcrumbs, Person/Organization) and the sitemap are unchanged. The Akharas overview, glossary and other guides keep the article layout (G-30).
- **No new packages, images, cookies or third parties.** Hugeicons free only; theme tokens only (all palettes + dark); no pill shapes.

**Threat model / compliance:** static server-rendered pages; no input, no personal data, no new processors, so notices and the cookie registry are unchanged. All text still goes through `InlineText` (no raw HTML). Motion is CSS only and off with reduced motion.

**Verified:**
- `tsc --noEmit`, `pnpm lint` clean; `check:content` 24/24, `check:seo` 10/10, `check:i18n` 12/12, `check:theme` 14/14 (caught and fixed pill-shaped chips), `check:legal` 11/11, `check:map` 8/8; `pnpm build` OK.
- Dev server, Chrome with device emulation (CDP): no sideways scroll at 320 px (dark) and 390 px (light) on `/people`, `/hi/people`, `/people/kalpvasis`, `/hi/people/kalpvasis`, `/hi/people/xuanzang`, `/discover/akharas/juna-akhara`; 1440 px light and dark checked by screenshot.
- **Not verified:** real phones, screen readers, Lighthouse numbers before/after (not measured).

## 2026-12-07 — Video prompts for a 40-second promo film (Google Flow / Veo)

**What:** owner request. New [docs/design/video-prompts.md](../docs/design/video-prompts.md): five 8-second shots (optional sixth) that animate images already made from `image-prompts.md` (L01, R06, H04, C02, R01, H02/L14) with Flow's Frames to Video, plus the Flow steps, editing notes and a fix table. Docs only; no code, no packages, no site behaviour change.

**Threat model / compliance:** no personal data. Reputational risk of AI footage passing as real is covered by the "AI-generated / illustrative" label and platform disclosure note (G-01). Text and Mela dates are added in the editor from `lib/content/edition.ts`, never generated.

**Verified:** not applicable (no code). Prompts not yet tested in Flow.

## 2026-12-06 — People: the rest of the plan (15 more pages)

**What:** owner request ("build all the remaining pages"). The People plan is now built: 34 profiles in five groups. [Feature doc](../docs/features/people.md).
- **Saints and vow-keepers (+3):** Women Ascetics (Juna's Mai Bada / sanyasini akhara since 2013; 2025 initiation figures), Udasin Sadhus (Sri Chand; Bada Udasin's seat in Kydganj), Kathavachaks (kinds of katha, how to attend).
- **Keepers of the Sangam (+3):** Ghat Barbers (mundan, veni daan), Sangam Traders (what's sold, buying fairly, scam patterns), Daraganj, Jhusi and Arail.
- **Tent city (+3):** The Mela Administration (roles only, land-allotment order, 2026 planned figures), Tent and Bridge Builders (pipa pul, fire risk), Doctors and Volunteers (free care, 112/108, bhandaras, volunteering safely).
- **New group "Pilgrims and visitors" (+2):** Pilgrims and Yatris, Travellers, Photographers and Researchers (photo ethics, drones, research consent).
- **Through history (+4):** Yajnavalkya and Nishadraj Guh (scripture), Adi Shankaracharya (tradition: Kumarila at Prayag; "started the Kumbh" marked unproven), Swami Ramananda (tradition: born at Prayag).
- **Hub:** new rows in "Who's who" and "Who to go to"; "Still to come" now lists only consented individual profiles and oral histories.
- **Deliberately not built:** 20th-century saints such as Devraha Baba (no source found for a Prayag/Magh Mela link); individual profiles (consent process needed first).
- **Sources:** each new page has its own; blocked ANI/Statesman links replaced with Indian Masterminds and The Sentinel (content checked). 2026 figures are labelled "as planned".
- **No new packages, no new images.**

**Threat model:** unchanged from the earlier People entries (static pages, no personal data). New points: the photo-ethics and research-consent advice (protects pilgrims' privacy); no officials named on the administration page; health and emergency numbers only 112/108, which are already in the helpline data.

**Verified:**
- `pnpm check:content` 20/20, `check:seo` 9/9, `check:legal` 11/11, `check:i18n` 12/12, `check:map` 8/8, `check:theme` 14/14; `tsc --noEmit` and `pnpm lint` clean; `pnpm build` OK (1,967 static pages).
- `next start`: `/people` and all 15 new pages → 200; sitemap lists 36 People URLs.
- Chrome (CDP device emulation): no sideways scroll at 320 and 390 px, light and dark, on the hub and the 15 new pages (64 runs).
- **Not verified:** real phones, screen readers, fact accuracy by a knowledgeable reviewer (G-29).

**Docs:** [people.md](../docs/features/people.md) updated in place; feature index; plan status; G-29 updated.

## 2026-12-06 — People: Kinnar Akhara and 8 historical figures

**What:** owner request ("next pages: Kinnar Akhara and the history ones"). [Feature doc](../docs/features/people.md).
- **`/people/kinnar-akhara`**: who kinnars are, the order's history (2015 founding, 2016 Ujjain, 2019 with Juna at Prayagraj), at the Mela, etiquette. Not on the Parishad's list of 13, said plainly. No office-bearers named (founding disputed).
- **"Through history" group, 8 pages:** Rishi Bharadwaj, Harshavardhana, Xuanzang, Chaitanya Mahaprabhu, Goswami Tulsidas, Akbar, Mark Twain, Madan Mohan Malaviya.
  - Data model: `kind: "historical"`, group `history`, and a `history` block (lived, link to Prayag, known from, **certainty**, sort year, reference) instead of `glance`. The template shows "How sure we are", plus a note for scripture/tradition pages, and no etiquette list.
  - Facts checked while writing: 1896 was a Magh Mela year (Prayag Kumbh years 1894 and 1906, Wikipedia), so Twain saw the Magh Mela; Twain quotes checked against the Project Gutenberg text; Chaitanya–Rupa Goswami at Prayag checked against Chaitanya Charitamrita Madhya 19; Birbal's c. 1575 Magh inscription on the Ashoka pillar.
  - **Malaviya 1924:** only what sources confirm (Malaviya Mission chronology; the episode is in Nehru's Autobiography); the usual story about a bathing ban is marked "still being checked".
- **Hub:** a fourth card group, year labels on history cards, and **"The Mela through time"** timeline (historical figures + six dated events, years only). Coming-soon list updated.
- **Schema:** `Person` JSON-LD with `sameAs` for the 7 figures of documented history; none for Bharadwaj (scripture), groups or living people.
- **Checks:** `check:content` now also requires: historical ⇔ group `history` ⇔ `history` block; communities need `glance`; certainty valid; reference https; no etiquette on historical pages; timeline events years only.
- **No new packages, no new images.**

**Threat model:** static pages, no input, no personal data. Main risks are reputational:
- **Presenting legend as history**: certainty label and note on every historical page; enforced by `check:content` (prevent + enforce).
- **Naming living people / disputed office-bearers** (Kinnar Akhara founding dispute): order described, no names (prevent); takedown/correction link on every page (recover).
- **Copyright**: quotations only from public-domain texts (Tulsidas, Twain 1897), kept short (prevent).

**Verified:**
- `pnpm check:content` 20/20, `check:seo` 9/9, `check:legal` 11/11, `check:i18n` 12/12, `check:map` 8/8, `check:theme` 14/14; `tsc --noEmit` and `pnpm lint` clean; `pnpm build` OK (1,622 static pages).
- `next start`: `/people` and all 9 new pages → 200, `/hi/people/tulsidas` → 200; sitemap lists 21 People URLs; `Person` schema on `/people/akbar` and `/people/mark-twain` (with the person's own Wikipedia `sameAs`), none on `/people/bharadwaj`.
- Every source URL on the new pages answers 200 (one dead academic link replaced with CBC News).
- Chrome (CDP device emulation): no sideways scroll at 320 and 390 px, light and dark, on the hub, the 9 new pages and `/ur/people` (44 runs). Timeline and a history page checked visually.
- **Not verified:** real phones, screen readers, the Malaviya and Bharadwaj Ashram details (G-29).

**Docs:** [people.md](../docs/features/people.md) updated in place; feature index; plan status; G-29 updated.

## 2026-12-06 — People section: hub, 10 profiles, glossary

**What:** owner request ("build the People route end to end"), following [the plan](../docs/plan/people-section.md). [Feature doc](../docs/features/people.md).
- **`/people` hub:** intro, lead photo, cards in three groups (saints and vow-keepers; keepers of the Sangam; people who run the tent city), "Who's who at a glance" (how to recognise each group), "Who to go to for what", glossary card, coming-soon list (plain text), corrections/takedown note. `CollectionPage` + `ItemList` JSON-LD.
- **10 profiles at `/people/<slug>`:** Kalpvasis, Dandi Sanyasis, Acharya Bada, Khak Chowk, Naga Sadhus, Shankaracharyas, Prayagwals, Boatmen, Sanitation Workers, Police/Water Police/Rescue. One template (`person-guide.ts`): At a glance → sections → Meeting them respectfully → Corrections and privacy → FAQ → related. Article + FAQ + breadcrumb schema; no `Person` schema.
- **`/people/titles`:** glossary of titles, kinds of ascetics, symbols, greetings, camp words (EN + Hindi terms).
- **Wiring:** `peopleGuides` in `lib/content/guides.ts` → sitemap and dead-link checks; photos for hub, Kalpvasis, Prayagwals (existing illustrative files, no new downloads); header/footer/home links to `/people` now resolve.
- **Shared change:** `BlockView` in `components/guide/guide-article.tsx` is exported (hub tables), and guide H1s get `break-words` so a long single word ("Shankaracharyas") wraps at 320 px instead of widening the page. Pages that fitted before are unaffected (nothing else overflowed).
- **Research sources:** Wikipedia (Magh Mela, Prayag Kumbh Mela, Naga sadhu, Swami Balanand, Jyotir Math, Govardhan Math, Adi Shankara, Ramanandi Sampradaya, Shringverpur, Nishada, Haridwar genealogy registers, NDRF), kumbh.gov.in (Dandi Bada), Amrit Vichar and Swarajya (land allotment order), Organiser (Prayagwal flags), The Wire and Deccan Herald (boatmen), The Tribune and Devdiscourse (2026 sanitation and police figures), India TV, AHYMSIN.
- **No new packages.**

**Threat model:** static pages, no input, no personal data.
- **Publishing personal data about real people** (DPDP): communities and roles only; no living office-bearers named; an `individual` profile fails `check:content` without `consentRecordId` (prevent + enforce); takedown route via `/legal/grievance` on every page (recover).
- **Wrong safety or money facts:** no phone numbers, dates or fares in People text, enforced by `check:content`; numbers stay in the helpline data on `/help` (prevent + enforce).
- **Defamation / sectarian disputes:** disputed successions (Shankaracharya seats) described as an institution only; legend labelled; scams described as patterns (prevent). Editor review pending (G-29, detect).
- **Unsafe links in content:** all hrefs pass `isSafeHref` and the dead-link check, including the hub tables (enforce).

**Verified:**
- `pnpm check:content` 20/20 (2 new People tests), `check:seo` 9/9, `check:legal` 11/11, `check:i18n` 12/12, `check:map` 8/8, `check:theme` 14/14; `tsc --noEmit` and `pnpm lint` clean; `pnpm build` OK (1,415 static pages).
- `next start`: `/people`, `/people/titles`, all 10 profiles, `/hi/people`, `/ur/people` → 200; `/en/people` → 308; sitemap lists 12 People URLs. `/people/nope` → not-found page with `noindex` but HTTP 200, same as every other dynamic route (logged as G-16b).
- Chrome (CDP device emulation, mobile): no sideways scroll at 320 and 390 px, light and dark, on all 12 People pages, `/ur/people`, `/ur/people/boatmen`, and `/discover/akharas`, `/discover/akharas/juna-akhara`, `/places/triveni-sangam`, `/help`.
- **Not verified:** real phones, screen readers, fact accuracy (G-29), Lighthouse numbers.

**Docs:** new [people.md](../docs/features/people.md); feature index; plan status; gaps G-08 (updated), G-16b, G-29 (new); owner-todo section.

## 2026-12-06 — Implementation plan

- Added `docs/plan/implementation-plan.md`: 5 foundation items (CI, CSP, sourced-fact model, JS budget, Lighthouse baseline) and 35 work packages over Phases 0–3, each with problem IDs, routes/files, data, privacy, security, tests and "done when". Phase 0 is split into Wave A (by 10 Jan 2027) and Wave B (by 31 Jan, before Mauni Amavasya), based on the Mela dates in `lib/content/edition.ts`.
- `docs/plan/solution-plan.md` principle 1 now reflects the provisional-snan-dates rule and links the implementation plan.
- Owner decisions added to `docs/owner-todo.md`. Documentation only; no code changed.

## 2026-12-06 — Feature-trio fix + more landing-page motion

**What:** owner report: a black vertical line on the "People of the Mela" card (under "A day at the Mela"), the trio design needed fixing, and the page still felt under-animated.
- **Bug (caused by the previous change):** the portrait's scroll zoom (`mm-settle`, 1.18 → 1) let the photo spill out of its frame past the maroon fade, so the photo's dark edge showed as a vertical line. The photo frames on the story and map cards now clip (`overflow-hidden`).
- **Trio design:** softer, wider fades into the card colour; equal card heights on desktop (`min-h-72`); story and map cards get a shadow; every card lifts 4 px on hover and its photo zooms 5 %.
- **More motion (CSS only, `app/motion.css`):**
  - Hero text arrives once on load, staggered.
  - Section titles (worlds, day story, plan, closing) rise word by word with the new `components/ui/split-words.tsx`.
  - Eyebrow rules draw out from the reading side.
  - Quick-access icons hop in, and bounce on hover.
  - Trio cards tip up out of the page one after another (`perspective` + `rotateX`).
  - Map pins send out a ripple after they land.
  - A light sweeps across the "Open the Pilgrim's Handbook" and "Begin your yatra" buttons.
  - The closing body and button rise after the headline.
  - World cards lift and interest-chip thumbnails zoom on hover.
  - The day story's captions show "01 / 05".
- `ButtonLink` takes an optional `style` (for the `--i` stagger).

**Threat model:** presentation only. No new input, data, package or third party. The same gates as before apply: reduced motion and missing scroll-timeline support give the static page. The only time-based animation added is the one-off hero load-in (0.8 s, under 5 s, so no pause control is needed).

**Verified:**
- `tsc --noEmit` and `pnpm lint` are clean. `check:content`, `check:i18n` and `check:theme` pass.
- Headless Chromium 159 at 1440×900 and 390×844, with screenshots of the trio at five scroll points while it enters. The line is gone, the cards tip in turn, there is no sideways scroll, and the console is clean.

**Not verified:** same as G-28 (Firefox, Safari, a real phone, Lighthouse).

## 2026-12-06 — Animated landing page (CSS scroll-driven) + "A day at the Mela"

**What:** owner request: a properly animated, interactive landing page with scroll animation and parallax for each section. Research covered 21st.dev (scroll/parallax/hero components), CSS scroll-driven animation support (Baseline since Firefox 159, Oct 2026) and Motion/GSAP guidance. Owner chose **CSS only**, the new "A day at the Mela" section, marigold petals over the hero, and the DESIGN.md §7 update. [Feature doc](../docs/features/home-page.md#motion).
- **`app/motion.css`** (imported from `globals.css`), all `mm-*` classes, no JavaScript library:
  - Scroll-progress bar.
  - Hero: depth parallax (copy rises and fades, photo drifts and zooms; the LCP image is transformed, never faded), a slow Ken Burns zoom and **12 CSS marigold petals** (6 on phones). Both stop with the slideshow pause button (`data-playing`).
  - Quick links: staggered rise. World cards: staggered rise, photo parallax inside the frame, and on mobile the middle card in the row is full size while the others recede (`view(inline)`).
  - Interest band: chips slide in (mirrored for RTL) and a river ripple drifts behind them.
  - Story portrait settles, the calendar bells swing, three pins drop onto the map card.
  - Plan items rise and their icons pop. Closing banner: the photo moves slower than the page and the headline rises word by word.
- **New section "A day at the Mela"** (`components/home/day-at-the-mela.tsx`, server component). It is pinned for 460vh and shows five moments from dawn snan to evening aarti, with photos cross-fading, captions in and out, and a sun line filling along the bottom. The stage stops above the mobile bottom tab bar. Without motion it is a card grid, and `sizes` follows the same media query.
- **Text in all 23 languages:** `home.day` in every `lib/i18n/messages/*.ts`. The 22 translations are machine-assisted (G-26).
- **Photos:** 5 new masters (`assets/photos/home/day-*.webp`, 0.9 MB) via `optimise-photos.py`, which now takes an optional target filter (`python -I scripts/images/optimise-photos.py home/day-`).
- DESIGN.md §4.5a, §5 and §7 rewritten for the new motion rules.

**Threat model:** presentational CSS and static server-rendered markup only. No new input, endpoint, package, cookie, storage, tracker or third party, so the notices and cookie registry are unchanged. Risks are accessibility (motion sickness, content hidden by a failed animation) and performance. All hiding or moving rules are gated by `prefers-reduced-motion: no-preference` **and** `@supports (animation-timeline: view())`, the page is complete without them, the only time-based loops have a pause control, and no JavaScript was added.

**Verified:**
- `tsc --noEmit` and `pnpm lint` are clean. `check:content` (18), `check:i18n` (12), `check:theme` (14), `check:seo` (9) and `check:legal` (11) all pass.
- Headless Chromium 159 against the dev server at 1440×900 and 390×844, with screenshots of the hero, the worlds section, the day story at 0/12/30/50/70/90/100 % and the closing banner. Every moment appears in turn and the captions don't overlap. `scrollWidth == innerWidth` (no sideways scroll). Console clean.
- With `prefers-reduced-motion: reduce`: static, everything visible, nothing pinned, the day story is a 3-column grid.

**Not verified:**
- `pnpm build` and Lighthouse (mobile median of 5 runs, before/after LCP/CLS).
- Firefox and Safari by hand, 320 px, dark mode, RTL (Urdu) and a real phone. Logged as G-28.

## 2026-12-06 — Photos: smaller originals, WebP masters

**What:** owner request: shrink the 135 MB of originals and squeeze image delivery; owner confirmed the generated photos may be used commercially.
- **Originals:** new `scripts/images/archive-originals.py` turns `assets/images/*.png` into full-size **WebP q92** with kebab-case names and skips exact duplicates. **138.4 MB → 19.6 MB** (51 images; 2 duplicates dropped). Lowest PSNR 36.4 dB, median ≈ 38.6 dB (visually lossless). The PNGs were **moved, not deleted**, to `F:\DevFoxxLabsProjects20K27\maaghmela-originals-png` (outside the repo).
- **Masters:** `optimise-photos.py` now reads the WebP originals and writes **WebP q85** masters (bells: WebP with alpha). A full run clears stale masters first. Imports in `lib/content/home.ts`, `lib/content/photos.ts` and `feature-trio.tsx` switched to `.webp`. 42 masters, 8.4 MB (includes the five "A day at the Mela" photos from the parallel work on the home page).
- **Delivery:** `qualities: [60, 75]`; the closing banner (under a 55 % dark scrim) is served at q60.
- **Measured** (same pages, same widths, served by `next/image`): AVIF at 828 w **732 → 660 KB (−10 %)**, at 1280 w **1,425 → 1,276 KB (−10 %)**, WebP at 828 w **1,385 → 1,221 KB (−12 %)**; closing banner −42 %. "Before" from the production build, "after" from the dev server (same sharp optimiser), because the production build is currently blocked (below).

**Threat model:** build-time image processing only; no new input, upload or remote URL. No new packages (Pillow + numpy were already installed; `next/image` uses the bundled sharp).

**Verified:** `pnpm lint` clean; `check:content` (18), `check:seo`, `check:map`, `check:legal`, `check:theme` pass; bells served as 1.7 KB transparent AVIF. **Not verified:** `tsc` and `pnpm build` currently fail with 22 errors `Property 'day' is missing` in `lib/i18n/messages/*.ts` — that is the unfinished "A day at the Mela" work happening in parallel, not this change; `check:i18n` not run for the same reason. Lighthouse not run.

## 2026-12-06 — Generated photos across the site

**What:** owner request. The owner's 53 AI-generated photos (`assets/images/`, made from `docs/design/image-prompts.md`; 2 were duplicates) now replace the mockup crops and give the guide pages a lead photo.
- **Pipeline:** new `scripts/images/optimise-photos.py` (Pillow) maps each original to a web master in `assets/photos/<area>/` — JPEG q85 progressive, at most 2× its largest display size (hero 1672 px, cards 1280, thumbnails 400). 135 MB of PNG → 8.8 MB. The bells art gets its magenta background keyed out to a transparent PNG. To swap a picture: change `MAP` and rerun.
- **Home:** all 14 photos + bells replaced. The hero now has **its own wide slides 2–5** (no more re-cropped 4:3 world cards), and slide 1 is **art-directed**: a 4:5 portrait for phones, 16:9 from 768 px, through `<picture>` + `getImageProps`. Each source is preloaded only for its own `media` query, so a phone downloads only the phone picture. Blur placeholders on the world cards, story, map teaser and closing banner. The bells lost `mix-blend-multiply` (real transparency now) and stay hidden in dark mode.
- **Guide pages:** new `LeadPhoto` in `components/guide/guide-article.tsx` (16:9 phone / 21:9 desktop, eager + `fetchPriority="high"` as it is usually the LCP, blur placeholder, "Illustrative image." caption). Shown on the Handbook, Sacred Sites, Snan Parva calendar + 6 snan days, Kalpvas, Akharas, Journey, Etiquette and Safety Desk. Handbook cards got 16:9 thumbnails (decorative `alt=""`, lazy), including the two "Coming soon" cards (muted).
- **Places:** photos only for the Triveni Sangam and Bade Hanuman Mandir; the second is captioned "Illustrative image, not a photograph of this temple." The other six temples show none — an AI picture of a real temple shows the wrong building.
- **Photo data** lives in `lib/content/photos.ts` (kept out of the text modules so the Node checks can still import them).
- `next.config.ts`: `deviceSizes` top size 1920 → 1672, the widest source.
- Removed `assets/placeholder/` (mockup crops).
- New check in `scripts/check-content.ts`: every live Handbook card, guide and snan day has a photo; every photo key matches a page; alt 20–160 characters; every photo captioned as illustrative.

**Threat model:** static images built at compile time; no upload, no user input, no remote URLs, so no SSRF or file-type risk. The images show no real person (AI) and are labelled as illustrative so no visitor takes them for real people or events (DESIGN.md §3.6). No personal data, trackers or third parties: notices and cookie registry unchanged.

**Verified:** `tsc --noEmit` and `pnpm lint` clean; `check:content` (18), `check:seo`, `check:map`, `check:i18n`, `check:legal`, `check:theme` all pass; `pnpm build` OK (1,113 pages). Production server: `/`, `/guides`, `/places`, `/places/triveni-sangam`, `/places/alopi-devi-mandir` (no photo, as intended), `/snan-dates`, `/snan-dates/mauni-amavasya`, `/discover/kalpvas`, `/discover/akharas`, `/help`, `/guides/getting-there`, `/guides/guidelines`, `/hi/guides` all 200 with the expected images. Home HTML has two `<link rel=preload as=image>` with `media="(max-width: 767px)"` / `"(min-width: 768px)"`. Served hero: **82 KB AVIF** at 1672 w, phone **48 KB AVIF** at 828 w. Headless Edge screenshots at 1440 and 500 px look right. **Not measured:** Lighthouse mobile median (run before launch); 320 px and dark mode not checked visually (the browser extension was not connected; headless Edge cannot go below ~500 px wide).

**Docs:** [home-page.md](../docs/features/home-page.md), [visitor-guides.md](../docs/features/visitor-guides.md), DESIGN.md §3.6, [image-prompts.md](../docs/design/image-prompts.md), G-01.

## 2026-12-06 — The Akharas: overview + 13 akhara pages

**What:** owner request: a detailed, documentary-style guide to the akharas, plus a dedicated page for each one. [Feature doc](../docs/features/discover-akharas.md).
- **`/discover/akharas`** (~2,850 words) covers what an akhara is, its history (Adi Shankaracharya → armed ascetics → Vaishnava Anis → Udasin/Nirmal → 1954 Akhara Parishad), the 13 akharas in three linked tables, the three traditions, ranks and offices, Naga sadhus and initiation, Chhavni Pravesh and the Amrit Snan (2025 order), **akharas at the Magh Mela vs the Kumbh** (Dandi Bada, Acharya Bada, Khak Chowk), camp etiquette and a scam warning, and an FAQ.
- **13 pages** at `/discover/akharas/<slug>` (7 Shaiva, 3 Vaishnava, 3 Udasin/Nirmal; ~410–980 words each, ~7,750 in all). Each has an "At a glance" table, history, belief and practice, the akhara at Prayagraj, an FAQ and related akharas. One template (`akhara-guide.ts`), text in `akharas-{shaiva,vaishnava,udasin}.ts`.
- **Research:** web search (Wikipedia: Akhil Bharatiya Akhara Parishad, Akhara, Nirmohi, Mahanirvani, Udasin Bada/Naya, Nirmal, Kinnar Akhara, Swami Balanand, Sri Chand, Bade Hanuman Mandir; Incredible India (Juna); akhara websites (Bada Udasin, Panchagni); news: 2025 Amrit Snan order and renaming, All India Radio on Mauni Amavasya 2026, Amrit Vichar/Patrika on Magh Mela land allotment). Sources disagree on founding years and seats, so the pages give "tradition gives…" with the main accounts. No living office-bearers are named. `checkedOn` is null (G-27).
- **Wiring:** registered in `guides.ts` (sitemap + "The Akharas" card on `/guides`), related link from Kalpvas, Article + FAQ + Organization JSON-LD. Not added to the header/footer (needs a 23-language section name: owner TODO).
- **No new packages. No personal data, trackers or third parties**, so the DPDP notices and cookie registry are unchanged.

**Threat model:** static, read-only content; no input, forms or third parties. Risks: (1) markup injection through content strings → text uses the safe inline syntax only, rendered by React; JSON-LD hex-escaped (prevent, `check:content`). (2) Unsafe or dead links → `check:content` checks every href (enforce). (3) Inaccurate or offensive claims about religious orders → hedged wording, no named living people, sources on every page, "still being checked" stamp, editor review G-27 (prevent + detect). (4) Visitors scammed by fake "akhara stays"/sadhus → warning box with 1930/cybercrime.gov.in.

**Verified:**
- `pnpm check:content` 17/17 (new "akharas" test: 13 = 7/3/3, unique slugs, every page in `publicPaths`, summaries ≤ 150, at-prayagraj section, ≥ 2 FAQs; existing dead-link and SEO-length tests now cover the 14 new pages). `check:seo` 9/9, `check:i18n` 12/12, `check:legal` 11/11. `tsc --noEmit` clean. `pnpm lint`: 0 errors (1 existing warning in `hero-carousel.tsx`). `pnpm build` OK (1,113 pages).
- `next start`: `/discover/akharas`, `/discover/akharas/juna-akhara`, `/nirmal-akhara`, `/bada-udasin-akhara`, `/hi/discover/akharas`, `/guides` → 200. All 14 URLs in `sitemap.xml`. Akhara page has its title and Organization JSON-LD. `/discover/akharas/not-an-akhara` → 404 (the first streamed hit returned 200 + not-found UI + `noindex`, same as G-16).
- **Not verified:** visual check at 320 px / dark mode in a browser, screen reader, Lighthouse. Facts not checked by a subject expert (G-27).

**Docs:** new [discover-akharas.md](../docs/features/discover-akharas.md); index; G-16 widened; new G-27; owner-todo section.

## 2026-12-06 — Plan for the People section (`/people`)

**What:** owner request. Reviewed the app and researched the web to work out what an encyclopedia-style People section should contain. Docs only, no code. [Plan](../docs/plan/people-section.md).
- Five groups: sacred orders (Kalpvasis, Dandibada, Acharyabada, Khak Chowk, Naga sadhus, Shankaracharyas, Kinnar Akhara…), keepers of the Sangam (Prayagwals, Nishad boatmen, barbers, traders), people who run the tent city, pilgrims, and historical figures.
- Routes, a profile template, a `PersonEntry` data model, SEO/schema, DPDP rules (communities first; living individuals only with a consent record) and a 12-page MVP.
- Lists the facts that still need checking (Twain 1896, Malaviya 1924, Dandi rules, 2027 dates come from `edition.ts` only).

## 2026-12-06 — Languages: English + all 22 Eighth-Schedule languages

**What:** owner request. Visitors can read the site in English (default) or any Indian scheduled language, and the site remembers the choice (owner OK'd the cookie). [Feature doc](../docs/features/languages.md).
- **Routing:** all pages moved to `app/[lang]/` (one root layout per language, `<html lang dir>`, fixes G-21). English stays at `/...` via a `proxy.ts` rewrite; other languages at `/<code>/...`; `/en/...` → 308 to `/...`; old `/hi/legal/*` URLs unchanged. Unknown paths give a real 404 in the visitor's language (`[...missing]`).
- **Switcher:** 🌐 in the header opens a dialog with all 23 languages in their own scripts; opens the same page in the new language and sets `mm_lang` (12 months). A remembered language applies only when arriving from outside the site, never on in-site clicks.
- **Translated (phase 1):** header, phone menu, bottom bar, footer, cookie banner + preferences, 404, the whole home page (`homeContent(t)` in `lib/content/home.ts`). Text in `lib/i18n/messages/<code>.ts`; the 22 files are machine-assisted, and each translated page says "awaiting native-speaker review".
- **Not yet translated:** guides, places, snan days, map text → English with a note in the visitor's language and `lang="en"` on the content (G-25).
- **RTL:** Urdu, Kashmiri, Sindhi. Home and chrome switched to logical spacing; arrows flip (`.flip-rtl`).
- **Fonts:** a Noto pair per script, not preloaded, applied only to its languages. English pages still preload only the 5 Latin files.
- **SEO:** `pageMetadata` takes `lang` + `translated`. Only reviewed languages are indexed (`index` in `locales.ts`: English + Hindi). Untranslated versions are `noindex` with the English canonical; the sitemap lists only indexed versions, with hreflang groups.
- **Layout fixes found while testing at 320 px:** logo 36 px below 360 px, quick-link labels and buttons may wrap a long translation, headings break long Indic words, hero location text can shrink, tab labels truncate. English home is pixel-identical before/after at 390 and 1440 px.
- **DPDP:** `mm_lang` added to the cookie registry (strictly necessary → Cookie Policy table) and the Privacy Notice data table (EN + HI), plus a note that untranslated pages show the English version, which applies. Version not bumped: still the unpublished `2026-12-06` draft; lawyer/translator review G-03.
- **No new packages.**

**Threat model:**
- **Open redirect via cookie/URL:** cookie and path prefix are matched against the fixed locale list; anything else is ignored (prevent); `check:i18n` tests `//evil.example`, `../`, empty (enforce).
- **Wrong-language UI / hydration mismatch:** language comes from the route param on the server; tab highlighting strips the prefix (prevent).
- **Mistranslated safety text:** only menus and home are translated; safety/guide content stays English with a note; "awaiting review" on every translated page (prevent + detect, G-26).
- **Duplicate-content penalty:** unreviewed/untranslated versions are `noindex` and out of the sitemap (prevent); `check:seo` asserts it (enforce).
- **Markup injected via translations:** plain strings rendered by React; `i18n-compare` rejects HTML (enforce).

**Verified:**
- `pnpm check:i18n` 12/12 (new), `check:content` 16/16, `check:legal` 11/11, `check:seo` 9/9, `check:map` 8/8; `tsc --noEmit` and `pnpm lint` clean; `pnpm build` OK (766 static pages).
- `next start`: `/`, `/ta`, `/hi`, `/ur`, `/mni`, `/sat`, `/ta/places`, `/hi/legal/privacy`, `/ta/legal/privacy`, `/hi/snan-dates/mauni-amavasya`, `/sitemap.xml`, `/api/legal`, `calendar.ics` → 200. `/en/map` → 308 `/map`. `/nope`, `/ta/nope` → 404. Cookie `ta` arriving at `/map` → 307 `/ta/map`; same-origin click → 200; tampered cookie → 200 English.
- HTML: `/ur` has `lang="ur" dir="rtl"`; `/ta` is `noindex`, canonical `/ta`; `/ta/places` `noindex`, canonical `/places`; `/` and `/hi` have hreflang en/hi/x-default.
- Headless Chrome (CDP): no sideways scroll at 320 and 390 px on the home page in all 23 languages and on `/ta/places`, `/ml/snan-dates`, `/ur/help` (52/52 runs). Tamil quick-link labels now break inside long words; the English quick-link layout is unchanged (same element boxes with and without the fix at 390 and 1440 px).
- **Not verified:** real phones, dark mode in the new languages, screen readers, translation quality (needs native speakers).

**Docs:** new [languages.md](../docs/features/languages.md); index; gaps G-04, G-19, G-21 updated; new G-25, G-26; owner-todo section.

## 2026-12-06 — Saffron colour palettes, switchable with `SITE_PALETTE`

**What:** owner request. The current green and brown colours "look fine but don't match" the Mela.
- **Research:** web research into Magh Mela, Kumbh and Sangam colours. Saffron/bhagwa is the main colour, with marigold, haldi and sindoor. At the Sangam, the Ganga is pale muddy yellow and the Yamuna green/blue. Dark blue and black are seen as inauspicious, so a teal is used instead.
  - Sources: Utsavpedia (Kumbh Mela), Anita's Feast (Kumbh 2019), Jootoor (Kumbh colours), gopigraphy (Kumbh identity proposal), Wikipedia (Triveni Sangam, Saffron, Marigold), Sanskriti Magazine, Prayagraj Portal.
  - There is no official Kumbh/Magh Mela palette or hex codes, and saffron hex values differ between sources.
- **Four new palettes plus the original:**
  - `kesariya` (A): saffron with a geru band
  - `triveni` (B): saffron with Ganga gold and a Yamuna-teal band
  - `geru` (C): ochre, sindoor, marigold and a kumkum band
  - `ujjwal` (D): bright saffron bands
  - `classic` is the original look and stays the default.
- **Choosing a palette:** set `SITE_PALETTE`, then rebuild. The value is allow-listed and anything unknown falls back to `classic`.
- **How it is wired:**
  - `lib/theme/palette.ts` picks the palette.
  - `<html data-palette>` in `app/[lang]/layout.tsx` applies the token blocks in `app/globals.css` (light + dark for each).
  - `theme-color` and the PWA manifest colours follow the palette.
  - The world-card scrim now uses the palette band (`--band-shade`) instead of a fixed green.
- **Components:** none changed. They already use tokens only.
- **Classic `--saffron-text`:** `#A0561C` → `#9C531B`. It was 4.44 : 1 on `sand` (below AA). It is now 4.66 : 1. This colour change is barely visible.
- **New check:** `pnpm check:theme` (`scripts/check-theme.ts`).
  - Every palette has all 14 tokens in light and dark mode.
  - The meta and manifest colours match the CSS.
  - The allow-list works.
  - 22 text/background pairs pass WCAG AA in each palette and mode.

**Threat model:** the env value is the only input. It is build-time and owner-controlled, and it is allow-listed before reaching HTML. A bad value can only fall back to `classic`; it cannot inject markup (tested). No personal data, trackers or third parties, so the DPDP notices are unchanged.

**Verified:**
- `tsc --noEmit`: passes.
- ESLint on the changed files: passes.
- `pnpm check:theme`: 13/13 pass.
- `SITE_PALETTE=kesariya next build`: passes.
- With `next start`, `/` and `/hi` have `data-palette="kesariya"` and the theme-color is `#fff8ee`/`#16100c`. The manifest has `background_color` `#fff8ee` and `theme_color` `#7a2e0e`.

**Not verified:** the visual check of each palette at 360 / 1440 px and in dark mode, because the browser extension was not connected.

**Gaps:** G-12 updated; G-25 added (dark-mode "My camp" pin icon contrast).

**Docs:** [colour-palettes.md](../docs/features/colour-palettes.md), DESIGN.md §3.2.

## 2026-12-06 — Image plan and AI prompts

**What:** owner request. New [docs/design/image-prompts.md](../docs/design/image-prompts.md): how many images the site needs (14 photos + 1 illustration on the landing page; ≈ 51 across the site), the size to generate each one at, a shared style suffix and negative prompt, and a photorealistic prompt per image, based on web photo research of Magh Mela. Revised the same day at the owner's request: every prompt is now one self-contained block (scene + style + what to avoid + size) with the target file name above it, so nothing has to be combined by hand (55 blocks). Docs only, no code change. AI images stay placeholders under G-01 (real licensed photos and consent records before launch).

## 2026-12-06 — Our own voice for navigation, header and footer

**What:** owner request. The site must not read like other Magh Mela websites; same kind of help, our own premium wording.
- **One source of names:** new `lib/content/sections.ts`. Header, footer, phone menu, bottom bar, breadcrumbs, guide eyebrows, the Handbook index and "Read next" links read from it.
- **New names:** Sacred Sites, Chronicles, Living Rituals, The Kalpvas Vow, Snan Parva Calendar, Mela Atlas, Journey to Prayagraj, Mela Etiquette & Packing, Pilgrim’s Handbook, Safety Desk, Camps & Stays, On-Ground Essentials. URLs and search titles unchanged.
- **Header:** new names; a "Snan Parva 2027" pill from 1280 px (our one call to action); slightly tighter spacing at 1024–1279 px so the longer names fit.
- **Phone menu:** opens with Snan Parva Calendar and Safety Desk cards. **Bottom bar:** Home · Snan Parva · Atlas · Handbook · Safety.
- **Footer:** columns The Mela / Plan your yatra / Trust & privacy; new mission line; disclaimer "An independent pilgrim’s companion…".
- **Home:** "Prepare Your Yatra" strip with rewritten items, "Witness the Rituals" quick link, "Open the Mela Atlas", "Begin your yatra". Page H1s: "Sacred sites of the Sangam", "The Snan Parva calendar, Magh Mela 2027", "Mela etiquette, safety and what to pack".
- **Legal:** Privacy Notice (EN) and the cookie registry call the map "the Mela Atlas (our map page)". Wording only; data and purposes unchanged, so `version` not bumped (same unpublished draft, G-03).
- DESIGN.md §1.1 records the names, words we use and avoid, and the "never copy" rule.

**Threat model:** wording and links only; no data, inputs or endpoints. Nothing to defend.

**Verified:** `tsc --noEmit`, `pnpm lint`, `check:content`, `check:legal`, `check:seo`, `check:map` all pass. Dev server: `/`, `/guides`, `/map`, `/places`, `/snan-dates`, `/help` return 200; the home HTML has the new names and no "Mela map", "How to reach" or "Help & SOS". **Not verified:** visual check at 1024 / 1440 / 360 px (browser extension not connected).

**Docs:** [site-navigation-and-voice.md](../docs/features/site-navigation-and-voice.md), [home-page.md](../docs/features/home-page.md), DESIGN.md §1.1, §4.1, §4.9.

## 2026-12-06 — Bottom tab bar: Map replaces Places

**What:** owner decision. The phone bottom bar is now Home · Snan dates · **Map** · Guides · Help.
- The Map tab (`MapsLocation01Icon`) links to `/map` and is also highlighted on `/places` and every place page. Tabs got an optional `also` list for that, used by `activeTabHref` in `lib/nav.ts` (longest matching prefix wins, still on a path boundary).
- `/map` now links to `/places` under its intro, so Places stays one tap from the map. It is also linked from the header, footer and every pin card.

**Threat model:** navigation only, no data, no new inputs. Nothing to defend.

**Files:** `components/site/bottom-tabs.tsx`, `components/site/bottom-tabs-view.tsx`, `lib/nav.ts`, `app/map/page.tsx`, `scripts/check-content.ts` (Map tab exists, covers `/places`, `/placesx` does not match).

**Docs:** [visitor-guides.md](../docs/features/visitor-guides.md), [mela-map.md](../docs/features/mela-map.md), owner-todo item ticked with the owner's confirmation.

## 2026-12-06 — Mela map (`/map`): self-hosted OSM map, "where am I", My camp

**What:**
- **New page `/map`** ([feature doc](../docs/features/mela-map.md)):
  - Interactive MapLibre map of the Mela area with pins for the Sangam, ghats, temples, 3 railway stations, 2 bus stations and the airport.
  - Filter buttons that work without a reload, a details card over the map (Directions by name, link to our page, where the position came from), and river names.
  - The same places as a server-rendered list that works without the map.
- **Where am I:** a blue dot from the browser's location, kept on the device only. It stops on leaving or on tap, and says so when you're far from Prayagraj.
- **My camp:**
  - Pick on the map, or "I'm at my camp now", with an optional label (≤ 80 chars, plain text).
  - Saved in `localStorage` (`mm_map_camp`) only. The camp card shows the straight-line distance and an 8-point direction (EN + HI) with an arrow.
  - **Share with family** (share sheet / Copy), **Move**, and **Remove**, which asks for confirmation in the page (no `confirm()`).
- **Self-hosted map data:**
  - `pnpm map:tiles <build>` extracts the Prayagraj area from the Protomaps OpenStreetMap build `20261205` with HTTP range requests: 707 vector tiles, z10–15, 8.8 MB, in `public/map-tiles/20261205/`.
  - The maplibre worker is copied to `public/map-assets/` (`pnpm map:worker`). Both are served with `Cache-Control: immutable`.
  - No map company, font host or sprite server is contacted. The browser check showed **zero external requests**.
  - The style uses the site's tokens (light + dark) and has no text layers, so no glyph files are needed.
- **Places:** positions for the Sangam nose, Bade Hanuman, Akshayvat and Shankar Viman Mandapam now come from OSM (`coordsSource: "osm"`; they were 100–450 m off). The four others stay estimates. `/places` links to the map.
- **Nav:** "Mela map" is added to the header and the footer Plan column. The home map card text no longer promises sectors and facilities. `/map` is in the sitemap.
- **Legal (DPDP):**
  - Privacy Notice EN + HI: the location row covers the map, and a new row covers "My camp" (device only, never sent to us, kept until removed).
  - Cookie registry: `mm_map_camp` is listed as strictly necessary device storage (set only on the user's tap). It shows in the Cookie Policy table automatically.
  - Versions stay `2026-12-06`: the notices are an unpublished draft created today (same reasoning as the earlier entry). Needs the lawyer/translator review (G-03).
- **New packages (owner OK'd):**
  - `maplibre-gl` 6.21.0 (BSD-3): about 297 KB gz plus a 147 KB gz worker, loaded only on `/map` after paint. The page's first-load JS grows by about 10 KB.
  - `pmtiles` 4.5.0 (dev only, for the extraction script).
  - `pnpm audit --prod`: no known vulnerabilities.
- **Checks:** new `pnpm check:map` (8 tests):
  - tiles self-hosted, complete and uncompressed; worker version matches the package;
  - the style has no third-party sources, fonts or sprites; map files reference only allow-listed hosts;
  - pins are inside the area, link to real pages, and use directions by name;
  - camp storage is validated, label cleaning works, and blocked or corrupt storage is handled;
  - the camp key is in the Cookie Policy and the Privacy Notice (EN + HI);
  - bearing, compass words, distance text and share text.

**Threat model:**
- **Assets:** the visitor's location and camp position (personal data, safety-relevant in a crowd).
- **Actors:** other sites/trackers, anyone with the phone, a tampered `localStorage`.
- **Leak to third parties:** prevented by self-hosted tiles and worker, and no fonts or sprites (prevent). Enforced by `check:map`'s host allow-list and style test (enforce). The browser check confirmed zero external requests (detect).
- **Location sent to our server:** there is no endpoint; everything stays in the browser.
- **Tampered storage:** values are re-validated (inside bounds, finite numbers), and the label is plain text rendered by React (no XSS).
- **Geolocation:** asked only after a tap, with Permissions-Policy `geolocation=(self)`.
- **Wrong pin leading someone astray:** "approximate" labels; directions search by name; Mela facilities are not guessed (G-22).

**Verified:**
- `pnpm check:map` 8/8, `check:content` 16/16, `check:seo` 8/8, `check:legal` 11/11. `tsc --noEmit` and `pnpm lint` clean (the vendored worker is excluded from lint). `pnpm build` OK.
- Served by `next start`: `/map` 200, tiles `application/x-protobuf` + immutable, worker immutable.
- Headless Chrome (CDP) screenshots:
  - 1440 px light: map, pins, scale and attribution render.
  - 390 px dark, with emulated location: blue dot; camp card "about 2.1 km to the south-east (दक्षिण-पूर्व)" with the arrow.
  - 390 px: tapping a pin opens the card over the map.
  - 320 px: no sideways scroll.
- Not tested on a real phone or with real GPS.
- **Bug found and fixed while testing:** MapLibre's CSS sets `position: relative` on the container, so `absolute inset-0` collapsed the map to zero height.

**Docs:** new [mela-map.md](../docs/features/mela-map.md), index updated; [visitor-guides.md](../docs/features/visitor-guides.md) and [legal-and-consent.md](../docs/features/legal-and-consent.md) updated. Gaps: G-08 (`/map` now exists), G-20 and G-07 (CSP needs for the map) updated; new G-22 (Mela facilities), G-23 (offline), G-24 (shared JS above budget). Owner to-do section added.

## 2026-12-06 — Magh Mela 2027 dates: official start/end, provisional snan days

**What:**
- **Mela start/end: 15 Jan – 6 Mar 2027.** Taken from the official Incredible India (Ministry of Tourism) Magh Mela 2027 page (its HTML and JSON-LD give `2027-01-15` / `2027-03-06`, source "Uttarpradesh Tourism"). Checked 2026-12-06. The home calendar card now shows the range and day count, the snan page intro states it, and the whole-Mela `Event` schema turns on.
- **Six snan days, provisional:** Makar Sankranti 15 Jan, Paush Purnima 22 Jan, Mauni Amavasya 6 Feb, Basant Panchami 11 Feb, Maghi Purnima 20 Feb, Maha Shivratri 6 Mar 2027.
  - Owner decision: use the panchang dates now, because the official notice follows the same calculation. The dates match the list on maghmela.com and the 2027 moon phases (full moon 22 Jan / 20 Feb, new moon 6 Feb, Shivratri on Phalguna Krishna Chaturdashi before the 8 Mar new moon). We cite the panchang, not the private site.
  - New `edition.ts` fields: `bathingDatesStatus` (`"provisional"` | `"official"`), `bathingSourceNotice`, `bathingSourceUrl`, and the helper `bathingDatesOfficial()`.
  - While provisional: a "Provisional" label under every date, a note above the table and on each snan page, the lead and FAQ say "by the Hindu panchang … provisional", and calendar entries (Google + `.ics`) carry "check the official notice before you travel". No snan-day `Event` schema. The fact-check stamp stays "still being checked".
  - The countdown, Google Calendar links and `.ics` download are now live.
- **Checks:** `pnpm check:content` gained a test: "official" needs an https notice; provisional dates never get a "checked" stamp and every dated snan page says "provisional"; snan days are in their traditional order; start ≤ end.
- **Rules:** AGENTS.md and the `edition.ts` header now describe the provisional exception.

**Threat model (content integrity):** asset = visitors' travel plans on a crowd-risk day. Abuse/failure = a wrong date presented as official → prevented by the label + no "checked" stamp + no Event schema (layer: prevent), enforced by `check:content` (enforce). Residual: the administration may announce a different day; owner watches for the notice (owner-todo).

**Verified:** `pnpm check:content` 16/16, `pnpm check:seo` 8/8, `pnpm check:legal` 11/11, `tsc --noEmit` clean, `pnpm lint` clean, `pnpm build` OK. Built `/snan-dates` HTML: 6 "Provisional" labels, exactly one `Event` (the Mela); `calendar.ics` has the provisional note. Not checked in a real browser (320 px / dark mode) this time.

**No DPDP impact:** no personal data, tracker or processor added; notices unchanged.

**Docs:** [visitor-guides.md](../docs/features/visitor-guides.md) updated; gap G-17 lowered to 🟠 (official snan notice + helplines still open); owner-todo section added.

## 2026-12-06 — Phase 1 completed: places, places near me, mobile bottom tab bar, Call/WhatsApp (env-gated)

**What:**
- **Places (B2):**
  - `/places`, grouped as Sangam / Ghats / Temples, plus 8 place pages: Triveni Sangam, Bade Hanuman Mandir, Akshayvat & Patalpuri, Saraswati Ghat, Mankameshwar, Shankar Viman Mandapam, Alopi Devi, Nagvasuki.
  - Built with the same `GuideArticle` layout: fact-check note, FAQ, BreadcrumbList / FAQPage / `HinduTemple` or `TouristAttraction` schema.
  - **Directions in Google Maps** searches by place *name*.
  - Fixes the header "Places" link (part of G-08).
- **Places near me (B3):**
  - The position is read only after a tap and used only in the browser.
  - Places are sorted by haversine distance and shown rounded ("under 1 km", "about 2.5 km") as approximate straight-line distances.
  - More than 25 km away, it points to *How to reach*.
  - On phones the box comes before the list.
- **Mobile bottom tab bar (F3):**
  - Home · Snan dates · Places · Guides · Help, below 1024 px. Help is emphasised.
  - The static shell has no highlight; the active tab fills in via `usePathname` inside `<Suspense>` (Cache Components rule), so there's no layout shift.
  - Body bottom padding stops the bar covering the footer; the cookie banner is lifted above the bar.
  - The mobile ☰ menu stays.
- **Call / WhatsApp us (D1):**
  - Built but **hidden until the owner sets** `SUPPORT_PHONE` / `SUPPORT_WHATSAPP` / `SUPPORT_HOURS` (added to `.env.example`). It fails closed: only `+91` + 10-digit numbers count.
  - Shown on `/help` under the helplines (with "call 112 first") and in the footer.
  - The wa.me link carries a fixed greeting only.
- **Privacy Notice (EN + HI):**
  - The location row now also covers "Places near me".
  - Emails, calls and WhatsApp messages are covered by one row.
  - WhatsApp (Meta) is listed as a provider, only if the visitor chooses to message us.
  - Version left at `2026-12-06`: the notice is still an unpublished draft created today, so there is no earlier published version to supersede.
  - No cookie-registry change: WhatsApp and Google Maps are plain links, not embeds, and set nothing on our site.
- **Checks:** `pnpm check:content` grows to 15 tests:
  - place slugs and coordinates inside Prayagraj, with directions by name only;
  - distance maths and rounding;
  - support contact fails closed and rejects bad numbers and markup in hours;
  - tabs point to built pages, active-tab matching stops at path boundaries, Help is present.

**Decisions:**
- No opening hours, fees or founding years on place pages: none verified.
- Coordinates are approximate (G-20), so they are never used for directions or in schema `geo` until checked.
- No map embed or tiles: that would be a third-party processor needing consent (G-14).

**Threat model:**
- **Assets:** visitor location privacy, visitors' safety (wrong directions), the support channel.
- **Abuse cases and the layer that stops each:**
  - Location leaks → Prevent: read on tap only, used in-tab only, no network call; `geolocation=(self)`.
  - Wrong place order or distance misleads in a crowd → Prevent: rounding, "approximate" label, directions by name; Recover: G-20 check.
  - A bad env value turns into a link (e.g. `javascript:`) → Prevent: strict `+91` regex; anything else hides the buttons (tested).
  - Visitor data in the wa.me URL → Prevent: fixed greeting only (tested).
  - WhatsApp-impersonation fraud → Detect/recover: fraud guidance (1930) on Help and Guidelines; owner to enable 2-step verification on WhatsApp Business (owner-todo).

**Verified:**
- `npx tsc --noEmit` passes; `pnpm lint` is clean.
- `pnpm check:content` 15/15; `pnpm check:legal` 11/11.
- `pnpm build`: 52 static routes. `pnpm audit --prod`: no known vulnerabilities.
- Headless Chrome, 44 page views (11 pages × 320/390/1440 light + 390 dark):
  - no overflow, no third-party requests, valid JSON-LD, one H1 each, no JS errors;
  - the tab bar appears only below 1024 px and highlights the right section;
  - the footer is never covered at the end of the page;
  - no support buttons without env.
- **Build with a test support number** (`+919999999999`, env only, never committed): Call/WhatsApp render on `/help` and in the footer, and the wa.me URL carries only the greeting. Then rebuilt without it and confirmed the number is absent from `.next`.
- **Fixed during the check:** footer covered by the bar (padding 4 → 4.25 rem); "Places near me" buried under the list on phones (now first); the banner offset at 640–1023 px.

**Not verified:**
- "Places near me" and "Share my location" with real GPS on a phone.
- Place facts and coordinates (G-20).
- A screen-reader pass.
- Lighthouse (G-09).

**Docs:** [docs/features/visitor-guides.md](../docs/features/visitor-guides.md) updated; G-08 updated and G-20 added; owner-todo updated (support number, place check).

## 2026-12-06 — SEO and Search Console readiness

**Why:** make the site ready to verify in Google Search Console and Bing on launch day, and fix SEO bugs that would have cost rankings and link previews.

**Bugs fixed:**
- Guide, place and snan pages had **no `og:image`**. Next merges metadata shallowly, so a page-level `openGraph` dropped the inherited share image, site name and locale.
- Legal pages had **no canonical**, and their hreflang had no `x-default`.
- The home page had **no canonical** and a weak title ("Discover Magh Mela — Prayagraj"). It is now "Magh Mela 2027 Prayagraj: Snan Dates, Places & Visitor Guide".
- Local, staging and preview builds were **indexable**: robots.txt allowed everything on `http://localhost:3000`.

**What:**
- `lib/seo.ts`:
  - `pageMetadata()` / `guideMetadata()`: canonical, hreflang with x-default, full Open Graph/Twitter with the 1200×630 image, `article` type and `modifiedTime` for guides. Every `page.tsx` now uses them.
  - `robotsMetadata()`: `max-image-preview:large` for Discover.
  - `verificationMetadata()`: Google + Bing tokens from env, allow-listed.
  - JSON-LD for `WebSite`, `Organization` (only once `SITE_ORG_NAME` is set) and `Article` on every guide page.
- `lib/seo-env.ts`: `isIndexable()` fails closed (needs an https `SITE_URL`; off with `SITE_NOINDEX=true` or on a Vercel preview). Also `canonicalRedirectHost()`.
- `app/robots.ts`: `Disallow: /` when not indexable.
- `app/not-found.tsx`: one clear `noindex`.
- `lib/sitemap.ts`: real `lastmod` from guide `updated` / notice `lastUpdated`, hreflang alternates for the EN/HI legal pairs. `publicPages()` was added to `lib/content/guides.ts`.
- `lib/snan-calendar.ts`: `melaEventJsonLd()` for the whole Mela, emitted only when official start/end dates exist (home + `/snan-dates`).
- `next.config.ts`:
  - `X-Robots-Tag: noindex` on `/api/*`;
  - opt-in 308 canonical-host redirect (`SITE_CANONICAL_REDIRECT=true`).
- `.env.example`: `SITE_NOINDEX`, `SITE_CANONICAL_REDIRECT`, `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, `SITE_SOCIAL_PROFILES`.
- `scripts/check-seo.ts` (`pnpm check:seo`, 8 tests): indexing switch, redirect switch, token allow-list (rejects markup), metadata shape, every page uses the helper, no root canonical, unique titles/descriptions, and sitemap only real pages with absolute URLs and hreflang. It also checks structured data never uses placeholders.

**Threat model (short):**
- Assets: search reputation, the canonical host.
- Abuse cases and the layer that stops each:
  - Env token used to inject markup into `<head>` → regex allow-list (prevent, tested).
  - Staging copy indexed and outranking live → fail-closed `isIndexable` (prevent, tested).
  - Host redirect abused as an open redirect → fixed destination, anchored host match (prevent).
  - `sameAs` with a `javascript:` URL → https-only filter (prevent).
  - JSON-LD breaking out of `<script>` → `serializeJsonLd` escaping (prevent, tested).

**Verified:**
- `pnpm check:seo` 8/8, `check:content` 15/15, `check:legal` 11/11.
- `npx tsc --noEmit` pass; `pnpm lint` pass; `pnpm audit --prod`: no known vulnerabilities.
- Production build with `SITE_URL=https://example.org` + test tokens, checked with `curl`:
  - robots.txt allows crawling and has the Sitemap line; the sitemap has 32 https URLs with lastmod and hreflang.
  - Each of 11 pages has exactly one canonical, `og:image`, `og:site_name`, twitter image and both verification tags.
  - `/hi/legal/privacy` has `hi_IN` and en/hi/x-default.
  - Home has `WebSite` JSON-LD; guide pages have `Article`; the place page has `TouristAttraction`.
  - The 404 returns HTTP 404 with only `noindex`; `/api/legal` sends `X-Robots-Tag`.
- Default build (no env): robots.txt `Disallow: /` and `noindex, nofollow`.

**Not verified:**
- Google Rich Results Test and real Search Console (no public domain yet).
- The canonical-host redirect at runtime (flag off in the test build).
- Lighthouse SEO score (G-09).

**Docs:** [docs/features/seo-and-search-console.md](../docs/features/seo-and-search-console.md); gap G-21 added; owner-todo "2026-12-06 — SEO & Search Console".

## 2026-12-06 — Solution plan from the problem research

- Added `docs/plan/solution-plan.md`: turns `docs/mela-problems.md` (problem IDs A01–Q12) into 12 systems on one shared knowledge model, an offline-first architecture, phases 0–4 tied to Magh Mela 2027 and 2028, a research plan (problem database, scoring, field work during the Mela), DPDP and threat-model notes per phase, a list of things we won't build, metrics, and the decisions the owner needs to make.
- Documentation only. No code, data, tracker or processor changed.

## 2026-12-06 — Phase 1 visitor guides: snan dates, Kalpvas, how to reach, help, dos & don'ts

**Why:** the first phase of the plan in `docs/research/maghmela-com-analysis.md` (also `.docx`): static, no-personal-data pages that can rank for "snan dates", "how to reach" and "Kalpvas" before 15 Jan.

**What:**
- **Pages:**
  - `/snan-dates` and six snan-day pages (`/snan-dates/{makar-sankranti,…}`)
  - `/discover/kalpvas`
  - `/guides/getting-there` (how to reach)
  - `/guides/guidelines` (dos, don'ts, packing list, crowd safety, fraud)
  - `/help` (Call 112, national helplines, Mela helplines, Share my location, lost-person steps)
  - `/guides` index ("Stay" and "Facilities" shown as *Coming soon*, not links)
  - `sitemap.xml` and `robots.txt`
- **One page layout** (`components/guide/guide-article.tsx`):
  - breadcrumb, direct-answer lead, "Updated" date;
  - a **fact-check note**: "still being checked + official sources", or "Checked on …" once an editor sets `checkedOn`;
  - table of contents (collapsed on mobile), sections, a no-JS FAQ, related links;
  - BreadcrumbList + FAQPage JSON-LD, plus Event JSON-LD for dated snan days.
- **Dates and facts:**
  - Moved the edition data to `lib/content/edition.ts`, re-exported from `home.ts`; AGENTS.md now points there.
  - Added `bathingDates`, `sourceUrl` and `checkedOn`. **All dates stay `null`** until the official notice arrives; the pages say "To be confirmed".
  - The home calendar card's "Key Bathing Dates" now opens `/snan-dates`.
- **When dates exist:**
  - a client countdown in IST (`useSyncExternalStore`, so it doesn't read the clock during prerendering and reserves its height);
  - Google Calendar links;
  - `/snan-dates/calendar.ics` (RFC 5545; returns 404 until dates are confirmed).
- **Share my location:**
  - The position is read only after a tap and goes to the share sheet or clipboard. **It is never sent to us.**
  - `Permissions-Policy` changed from `geolocation=()` to `geolocation=(self)`.
  - Privacy Notice (EN + HI) gained a row saying so. The version stays `2026-12-06`: the notice was drafted today and hasn't been published yet.
- **Footer:** the "Plan" column now links to the built guides. Dead links to `/plan`, `/calendar` and `/map` removed.
- **Refactor:** the legal page's inline-text renderer moved to `components/ui/inline-text.tsx` and is shared, with no behaviour change.
- **Checks:** `pnpm check:content` (Node test runner, no new package), 11 tests:
  - dates require a recorded official source;
  - Mela helplines have the right format;
  - no dead internal links, and every slot is wired;
  - SEO lengths;
  - JSON-LD can't break out of its script tag;
  - `.ics` format (CRLF, escaping, folding, exclusive end);
  - countdown uses IST;
  - location message validation.

**Decisions:**
- **No facts from maghmela.com or other private sites.** No distances, fares or timings are published, because we haven't verified any.
- Kalpvas and snan texts describe tradition in general terms and say practices vary.
- No support Call/WhatsApp button yet: there is no number.
- English only for now (G-19).
- Kept the Kalpvas URL as `/discover/kalpvas` (the existing world-card link). Its breadcrumb parent is Guides until `/discover` exists.

**Threat model:**
- **Assets:** visitors' safety (wrong emergency info), location privacy, trust in the facts.
- **Entry points:** content files (editor-controlled), the browser geolocation API.
- **Abuse cases and the layer that stops each:**
  - Wrong or unsourced dates published → Enforce: `check:content` fails when a date has no notice, URL or `checkedOn`. Proven by a mutation run that failed as expected.
  - Script injection through content → Prevent: allow-listed inline links, no HTML, JSON-LD escaped `<`, `>`, `&`, U+2028/9 (tested).
  - Location leaking to us or to a third party without action → Prevent: read only on tap, built on device, no network call; `geolocation=(self)` blocks iframes.
  - Fraud victims → Detect/recover: the 1930 / cybercrime.gov.in guidance on 4 pages.
  - Dead links eroding trust → Enforce: dead-link test.
- **Open:** CSP (G-07).

**Verified:**
- `npx tsc --noEmit` passes; `pnpm lint` is clean.
- `pnpm check:content` 11/11; `pnpm check:legal` 11/11.
- `pnpm build` passes with 42 static routes. Every new page is prerendered.
- `pnpm audit --prod`: no known vulnerabilities.
- Headless Chrome (DevTools protocol), 36 page views (9 pages × 320/390/1440 light + 390 dark):
  - no horizontal overflow, no third-party requests;
  - valid JSON-LD, one H1 each, no JS errors.
  - The only 404s are link prefetches for pages that don't exist yet (G-08).
- `Permissions-Policy: geolocation=(self)` is served; `/snan-dates/calendar.ics` returns 404 with no dates.
- Screenshots reviewed: snan dates and how-to-reach at 1440, help and snan dates at 390, snan dates in dark mode.
- **Fixed during the check:** the mobile TOC pushed Call 112 down (now collapsed); the snan table scrolled sideways on phones (Day column now hidden < 640 px); the Kalpvas breadcrumb linked to the missing `/discover`.

**Not verified:**
- Share my location on a real phone (headless Chrome has no GPS).
- Factual accuracy of station codes, helplines and tradition text (G-18).
- A screen-reader pass.
- Lighthouse (G-09).

**Docs:** [docs/features/visitor-guides.md](../docs/features/visitor-guides.md); home-page.md updated; gaps G-17 to G-19 added and G-08 updated; owner-todo "2026-12-06 — Phase 1 visitor guides".

## 2026-12-06 — DPDP legal pages and cookie consent

**What:**
- **Four versioned notices** in English and Hindi: Privacy Notice, Terms of Service, Cookie Policy, and Your rights & grievances.
  - The text lives once in `lib/legal/notices/*`; legal facts come from env vars, with visible placeholders until supplied.
  - Pages: `/legal`, `/legal/[slug]`, `/hi/legal`, `/hi/legal/[slug]`. Devanagari fonts load only under `/hi`.
  - JSON for future apps: `GET /api/legal` and `/api/legal/[slug]`.
- **Cookie consent**, driven by one registry (`lib/consent/cookie-registry.ts`) that feeds both the Cookie Policy table and the banner:
  - The banner shows only when an optional category has items. Reject all looks exactly like Accept all; Customize opens the switches; ✕ counts as reject; optional switches start off.
  - Choices are stored in the `mm_consent` cookie with policy version and time. Withdrawal deletes the category's cookies and reloads the page.
  - "Cookie preferences" is in the footer on every page. `useConsent().granted()` is the gate for future scripts.
- **Footer:** legal links now point to real pages, plus a Hindi link and Cookie preferences.
- **Tooling:** `pnpm check:legal`, which uses Node's built-in test runner, so no new package. Added `allowImportingTsExtensions` to tsconfig so it can run the TypeScript sources directly. `.env.example` is now committed (names only).

**Decisions:**
- **No banner today.** The site uses no optional cookies, and asking consent for cookies that don't exist would be inaccurate. The banner appears automatically when the first tracker, embed or map is registered.
- **No server ledger yet (G-14),** because there's no database. `check:legal` fails if an optional category is enabled before the ledger exists.
- **Requests go by email** until a form and backend exist (G-15).
- **Unknown slugs** return 200 + `noindex` with the not-found UI. This is Cache Components' documented behaviour (G-16).
- Renumbered my new gaps to G-14 to G-16, because G-12 and G-13 were taken by the brand-kit change made in parallel.

**Threat model:**
- **Assets:** visitors' trust and consent state; legal accuracy.
- **Entry points:** the `mm_consent` cookie (attacker-controlled), notice markup, env values.
- **Abuse cases and the layer that stops each:**
  - Tampered cookie that pre-grants consent → strict parser drops unknown keys and non-booleans, and old versions are re-asked. Prevent: `consent.ts`, tested.
  - `javascript:` or protocol-relative links in notice text → href allow-list, no raw HTML. Prevent: `inline.ts`, tested.
  - A placeholder email becoming a broken mailto → rendered as text. Tested.
  - A tracker added without consent or ledger → blocked by `check:legal`. Enforce: guard proven by a mutation run, which failed as expected.
  - Notice text bundled to the client → client imports only `paths.ts`.
- **Open:** CSP (G-07) and CI wiring of `check:legal` (G-09).

**Verified:**
- `npx tsc --noEmit` passes; `pnpm lint` passes; `pnpm build` passes with 26 static pages (every legal page and API prerendered); `pnpm audit --prod` finds no vulnerabilities.
- `pnpm check:legal`: 11/11 checks pass.
- Headless Chrome (DevTools protocol), 27/27 checks:
  - home page: no banner, no cookie, no third-party requests;
  - footer Cookie preferences opens the dialog;
  - all 7 legal pages render in EN and HI with no third-party requests;
  - Hindi uses `lang=hi` and Mukta;
  - Cookie Policy lists `mm_consent`; placeholder emails aren't links;
  - no overflow at 390 px; API EN + HI; `/api/legal/nope` returns 404.
- Banner run on a **temporary** build with a fake analytics cookie (registry restored afterwards), 14/14 checks:
  - Reject and Accept have identical computed styles;
  - no cookie before a choice; reject persists; ✕ = reject;
  - Customize starts off; Save stores the choice;
  - withdrawal deletes the cookie and reloads;
  - Hindi banner on `/hi`; no overflow at 390 px.
- Screenshots reviewed: privacy page at 390 and 1440 px, Hindi privacy page, dialog, banner in EN and HI, grievance page in dark mode.
- Fixed during the check: Devanagari eyebrows had letter-spacing, which breaks conjuncts.

**Not verified:** legal correctness (needs a lawyer); Hindi quality (needs a translator); screen-reader pass; Lighthouse (G-09).

**Docs:** [docs/features/legal-and-consent.md](../docs/features/legal-and-consent.md); gaps G-03 and G-04 updated, G-14 to G-16 added; owner-todo "2026-12-06 — Legal pages and cookie banner".

## 2026-12-06 — Brand identity kit (logo + favicon)

**What:** Made the full brand kit from the owner's supplied logo (lockup + symbol, kept in `docs/brand/source/`) with the brand-identity-kit. Every file uses the logo's own pixels: re-coloured or resized only, never redrawn. Colours detected: forest `#093923`, saffron `#F78D15`.
- Logo versions: colour, reverse, mono white/dark/black, wordmark, stacked, 1200/600/300 px widths, and symbol versions (`public/brand/logo/`, `public/brand/mark/`).
- Favicon `app/favicon.ico` (16/32/48, replaces the create-next-app icon), `app/icon.png`, `app/apple-icon.png`, PWA icons (any/maskable/monochrome) and the new `app/manifest.ts`.
- Link preview: `app/opengraph-image.png` and `app/twitter-image.png` (1200×630, with alt text). Added `metadataBase` from the new `SITE_URL` env, plus siteName, locale and the twitter card.
- SEO, social, app-store and trademark files; `docs/brand/BRAND.md`, `docs/brand/preview.png`, `public/brand/brand.json`.
- `components/site/logo.tsx` now shows the real lockup through a `<picture>`: colour, reverse in OS dark mode, reverse always in the footer. Removed the mockup crop `assets/placeholder/logo-mark.png`.
- DESIGN.md §3.8 updated.

**Threat model (low risk):** static images and metadata only. No new data, processor, tracker or endpoint. `SITE_URL` is a server env var (not `NEXT_PUBLIC_`) and is only used to build URLs.

**Verified:** `npx tsc --noEmit` pass; `pnpm lint` pass (0 warnings); `pnpm build` pass (`/manifest.webmanifest`, `/icon.png`, `/apple-icon.png`, `/opengraph-image.png`, `/twitter-image.png` static). `curl /` shows icon (48×48 ico, 192 png), apple-touch-icon 180, manifest, and og:image / twitter:image 1200×630 with alt. Headless Chrome screenshots: header at 360 px and 1440 px (light), 1440 px (dark), and footer. Logo correct, no horizontal overflow.

**Not verified:** real link-preview debuggers (no public URL yet); Lighthouse (G-09); brand-file unit test (G-13, no test runner).

**Docs:** [docs/features/brand-identity.md](../docs/features/brand-identity.md), [docs/brand/BRAND.md](../docs/brand/BRAND.md), gaps G-02 (now 🟡, raster master), G-12, G-13; owner-todo "2026-12-06 — Brand identity kit".

## 2026-12-06 — Home page built from DESIGN.md

**What:** First real page. Built the home page in DESIGN.md §4 order: header (Discover menu and mobile menu), hero slideshow with search, quick links, the four worlds, interest band, story/calendar/map cards, Plan Your Visit, closing banner and footer. Also added the design tokens (light and dark), the shared components (`ButtonLink`, `Icon`, `Eyebrow`, `Logo`), the not-found page, security headers and the image config.

**Decisions:**
- Placeholder images are crops of the mockup (`assets/placeholder/`) until real photos arrive (G-01 🔴).
- The calendar shows "Dates to be announced" because no verified dates exist yet. Day counts are calculated, never typed in.
- Sign In is hidden behind `FEATURE_ACCOUNTS` (fails closed). The language label is static until Hindi ships.
- Story card says "Read the story" until a real video exists.
- Removed the unused create-next-app SVGs from `public/`.
- Added `@hugeicons/react` 1.1.10 and `@hugeicons/core-free-icons` 4.4.0, as the global icon rule requires (tree-shaken named imports).

**Threat model (low risk, read-only page):** assets = none (no personal data, no writes). Entry points = the search query string (goes to `/search`, which isn't built; it must validate and rate-limit there) and env-configured text (rendered escaped by React). Defences: `maxLength` on search, no `dangerouslySetInnerHTML`, security headers (nosniff, frame DENY, HSTS, referrer, permissions), `images.qualities` allow-list, no third-party requests. Open: CSP (G-07).

**Verified:**
- `npx tsc --noEmit`: pass. `pnpm lint`: pass. `pnpm build`: pass; `/` prerendered static.
- Date helper checks (Node): 6/6 pass, including "13 Jan–12 Feb = 31 days", which confirms the mockup's "30 days" was wrong.
- Headless Chrome with device emulation at 320 / 390 / 768 / 1536 px: no horizontal overflow, 549 DOM nodes, every request same-origin (no trackers). Light and dark screenshots reviewed.
- `pnpm audit --prod`: no known vulnerabilities.

**Not verified:** Lighthouse scores and LCP/INP numbers (no Lighthouse CI yet, G-09); real-device testing; screen-reader pass.

**Docs:** [docs/features/home-page.md](../docs/features/home-page.md), [docs/known-gaps.md](../docs/known-gaps.md) G-01…G-11, [docs/owner-todo.md](../docs/owner-todo.md).

## 2026-12-06 — Design document v1 (home page)

- Added `docs/design/DESIGN.md`. It covers the brand look, colour, font and spacing tokens, each home-page section, the components, mobile layout, motion, accessibility, the DPDP pieces the design needs (footer, cookie banner, legal pages), the performance budget and the content model.
- Saved the reference mockup as `docs/design/reference/home-desktop-v1.jpg`.
- Problems found in the mockup and the decisions taken are in §13. Things only the owner can supply are in §14.
- No code changed.
