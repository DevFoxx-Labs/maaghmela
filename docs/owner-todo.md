# Owner to-do

Items only the owner can do. Never ticked off without the owner's confirmation.
## 2026-12-23 — Live operations (WP-13)

See [mela-live-ops.md](runbooks/mela-live-ops.md) and [live-ops.md](features/live-ops.md).

- [ ] **Name the roles** in the runbook §1: updates editor, reviewer (second person), on-call developer. Snan days need the editor and reviewer from 04:00 to 22:00 IST.
- [ ] Make the **private contact sheet** (§8): hosting support, domain/DNS account, on-call phones. Keep it out of git.
- [ ] Turn on **branch protection** for `master` (CI checks required, 1 approval), so the deploy freeze and the reviewer rule are enforced. Make sure the host deploys only from `master`.
- [ ] Put a copy of **`public/fallback.html`** on a separate static host or set it as the CDN/hosting error page, so it shows when the app is down. Re-upload whenever a helpline changes.
- [ ] Confirm the **official sources** the editor may use (§2.1), including any official social accounts, so we can allow-list them (G-40).
- [ ] Before **10 Jan**: a timed practice run. Publish one test update and roll back one deploy, then write down the minutes taken.
- [ ] Ask the app team for an offline help screen (112, helplines) when the API can't be reached.

## 2026-12-22 — JavaScript budget (F4)

See [security-and-ci.md](features/security-and-ci.md#javascript-budget-f4).

- [ ] **Decide on `/map`** (G-24): its first-load JavaScript is ~174 KB, 4 KB over the 170 KB budget, because of the map's own list, filters and "My camp" panel. Either **accept** it (CI allows /map up to 180 KB as a named exception), or ask us to **split the My-camp panel out** of the map (about a day of work on a tested feature; we suggest after the Mela). Every other key page is 156–165 KB.

## 2026-12-22 — Printable help card and poster (WP-10)

See [printable-help.md](features/printable-help.md).

- [ ] Print one **help card sheet** and one **poster (A4 and A3)** on a real printer from Chrome. Check the cards cut cleanly and are readable at arm's length, then tell us what to change.
- [ ] Decide how many to print and who hands them out (camps, ashrams, help desks, field team), and arrange printing before **10 Jan**. Ideally print after the official Mela numbers are published, so they are on the paper instead of blank lines.
- [ ] Approve the `qrcode` dev package (G-36) if you want a QR code on the sheets.

## 2026-12-22 — Snan-day crowd and safety plan (WP-06)

See [snan-day-plan.md](features/snan-day-plan.md).

- [ ] When the Mela administration or police publish the **snan-day traffic and bathing plans** (usually a few days before each snan), send us the notice link (or tell the updates editor). We fill the five official boxes per day from it (G-42).
- [ ] Have someone who knows the Mela read the general advice on one snan page (EN + HI), especially the ghats, getting-back and elderly sections.

## 2026-12-18 — Official updates page (WP-07)

See [official-updates.md](features/official-updates.md).

- [ ] Name the **updates editor** for the Mela (adds announcements in English + Hindi) and a **second reviewer** who approves every `urgent` update. Both need GitHub access to open/approve pull requests.
- [ ] Turn on GitHub branch protection for `master` with **1 required approval** (a repository setting only you can change), so the two-person rule for urgent updates is enforced, not just written down.
- [ ] Tell us which **official accounts** may count as a source besides `.gov.in` / `.nic.in` sites (e.g. the verified Prayagraj police or Mela administration accounts). Send the exact profile links; we add them to `OFFICIAL_ACCOUNT_PREFIXES`.
- [ ] Before 11 Jan: one practice run — editor adds a test update on a branch, reviewer approves, check the time from merge to live (target under 10 minutes).

## 2026-12-18 — Sister-site links to AstroGaon

See [sister-site-links.md](features/sister-site-links.md).

- [ ] Switch it on: set `FEATURE_SISTER_LINKS=true` in production env and redeploy.
- [ ] Confirm whether AstroGaon's **pind daan** and **Ganga aarti** services are offered **in Prayagraj** (at the Sangam). If yes, we add a card on `/experiences`.
- [ ] On AstroGaon: create 2027 pages for **Paush Purnima** and **Basant Panchami**, and new pages for **Mauni Amavasya 2027**, **Maghi Purnima 2027** and a **Magh Mela 2027** guide or blog post. Then tell us so we can link them.
- [ ] On AstroGaon: link back to this site from the Makar Sankranti 2027 page and the new Magh Mela pages (a few contextual links, no footer link).
- [ ] After launch, watch AstroGaon analytics for referrals from this site, and Search Console → Links for the new links.

## 2026-12-08 — Long guides for the Search Console queries

See [place-guides-and-routes.md](features/place-guides-and-routes.md).

- [ ] In Search Console → URL Inspection, **Request indexing** for `/places/alopi-devi-mandir`, `/places/nagvasuki-mandir`, `/places/triveni-sangam` and `/discover/magh-mela-prayagraj` once deployed. Watch clicks for these four queries over 2–4 weeks.
- [ ] Check the **Alopi Devi pin** on the ground (or with a local): stand at the temple gate, note the coordinates from the phone, and send them to us. Then we set `coordsSource`/`coordsChecked` (G-20).
- [ ] Optional: add the temple to OpenStreetMap yourself (free account), so future map builds include it.
- [ ] Have someone who knows the temples read the three guides, especially the legends, the Shakti Peeth section, the Maratha history and the Nag Panchami text. Ask the temples for their current opening and aarti times; we will add them with a source and date.
- [ ] Walk or drive the written routes once (G-35).
- [ ] Real photos of Alopi Devi and Nagvasuki are still missing (see the 2026-12-06 photos list).

## 2026-12-08 — Week 5: Hindi pages and the test week

Full kit: [docs/runbooks/phase0-hand-tests.md](runbooks/phase0-hand-tests.md).

- [ ] Run the **hand tests** before 10 Jan 2027: airplane mode on 3 phones (cheap Android, mid-range Android, iPhone), family-card printing, and **hallway tests with 5 people (at least 2 aged 60+)**. Send the results so they go into the change log.
- [ ] The Hindi reviewer's list now has **12 more pages**: `/hi/snan-dates` and the six snan pages, `/hi/guides/facilities`, `/hi/guides/guidelines`, `/hi/guides/getting-there`, `/hi/discover/kalpvas` (G-37).
- [ ] Approve `@lhci/cli` (dev only) for real Lighthouse scores in CI. Until then we measure Core Web Vitals ourselves (numbers in the change log).
- [ ] Decide on the JS budget work (G-24, plan item F4): all pages are around 200 KB against a 170 KB budget.

## 2026-12-08 — Week 4: facilities and Hindi Help

Full details: [docs/features/mela-facilities.md](features/mela-facilities.md), [docs/features/languages.md](features/languages.md).

- [ ] When the Mela administration publishes the **2027 layout** (sectors, lost-and-found centres, police posts, medical camps, water, toilets, parking, bridges), send the link or PDF. Loading it is WP-08: every item gets the official source and the Mela end date.
- [ ] Ask the Hindi reviewer to also read **`/hi/help`** (page, helpline names, the 9 cards) together with the lost flow and family card (G-37).
- [ ] Decide whether official government source names (e.g. "National Cyber Crime Reporting Portal") should be shown in Hindi on Hindi pages, or kept as published (current choice).

## 2026-12-08 — Week 3: "Someone is lost" and the family card

Full details: [docs/features/lost-person-and-family-card.md](features/lost-person-and-family-card.md).

- [ ] Ask the Hindi reviewer to read `/hi/help/lost`, `/hi/family-card` and **one printed card** (the labels are English + Hindi) (G-37).
- [ ] Approve `qrcode` (dev only, build time, 0 KB shipped) so each card gets a QR code to the help page (G-36).
- [ ] Print a sheet of cards on a real printer and from an Android phone, and check they are readable and cut cleanly.
- [ ] When the official notice is out, the **Khoya-Paya number** goes into `lib/content/help.ts` with a second reviewer and a test call; it then appears on the lost page automatically.

## 2026-12-08 — Week 2: offline mode

Full details: [docs/features/offline-mode.md](features/offline-mode.md) ("How to test by hand").

- [ ] Test offline mode on **two Android phones (one cheap) and one iPhone** before 10 Jan 2027: open the site with signal, "Save map for offline", airplane mode, then open Help, snan dates and the map (G-34).
- [ ] Decide whether posters/QR cards (WP-10) should say "Open this site once before the snan day so it works without signal".

## 2026-12-08 — Week 1: CI gates, CSP, sourced facts, "Who to call"

Full details: [docs/features/security-and-ci.md](features/security-and-ci.md).

- [ ] Push to GitHub, then check the first **CI** run (Actions tab) is green. Then turn on **branch protection** for `master` (Settings → Branches): require the four jobs *Types, lint, checks, build* · *Dependency audit* · *Secret scan (gitleaks)* · *SAST (Semgrep OWASP)*.
- [ ] Watch the daily 06:00 IST CI e-mails: a red run means a fact's "valid until" date has passed and needs an editor.
- [ ] When the official notice is out: send the Mela control-room, Khoya-Paya and hospital numbers and the **Mela Seva** link/number. Each number needs a second reviewer and a test call before it goes live.
- [ ] Approve `@lhci/cli` and Playwright (dev only) so Lighthouse and browser tests can join CI (rest of G-09).

## 2026-12-08 — Shops directory

Full plan: [docs/plan/shops-directory.md](plan/shops-directory.md) §11.

- [ ] Choose the priority: shops first, Wave A first, or a second developer.
- [ ] Approve the packages: `postgres`, `zod`, `sharp`, an S3 client, and shadcn/Radix for the admin panel.
- [ ] Pick hosting and managed PostgreSQL, in an Indian region, with encrypted off-site backups.
- [ ] Pick an SMS OTP provider and **start DLT registration** of the sender ID and OTP template (this takes days). WhatsApp OTP is an alternative.
- [ ] Pick photo storage (an S3-compatible bucket, Indian region if possible).
- [ ] Send the company/organisation name, address and Grievance Officer details (G-03). Arrange a lawyer to review the Vendor Terms and the Privacy update.
- [ ] Ask the Mela administration for the 2027 allotment list (plots and trades per sector) and in what format it comes.
- [ ] Confirm the starting shop categories (plan §11.8).
- [ ] Field team: the number of agents and their phones.

## 2026-12-07 — Problem-by-problem solution plan

Full plan: [docs/plan/problem-solution-map.md](plan/problem-solution-map.md) §8.

- [ ] Approve the re-baseline: commit today's pages, then no new content pages until 10 Jan 2027; focus on offline, lost person, family card, facilities, Hindi.
- [ ] Capacity: a second developer for Hindi (WP-04) and facilities (WP-05), **or** accept moving the JS-budget work (F4) to Phase 1 and shipping facilities as a shell only.
- [ ] Send the official **Mela Seva** app link and helpline number (for the new "Who to call, where to report" section, N-1).
- [ ] Approve the six new work packages N-1 … N-6.
- [ ] Decide whether to generate `docs/research/problems.csv` now from the plan's problem map, for the field team to score.

## 2026-12-07 — New pages (Discover, Chronicles, Stays, Essentials, calendar, search)

Full details: [docs/features/discover-and-chronicles.md](features/discover-and-chronicles.md).

- [ ] After the site is live: Search Console → Sitemaps → resubmit `sitemap.xml` (now about 134 URLs). URL Inspection → "Request indexing" for `/discover`, `/calendar`, `/guides/stay`, `/experiences` and `/stories/history-of-magh-mela`.
- [ ] Ask a knowledgeable reviewer to read the 14 new pages (G-31), especially Rituals & Practices and the history Chronicle.
- [ ] When the Mela administration publishes the 2027 figures (sectors, bridges, hospitals) or an official event programme, send them so the Mela City, Essentials and calendar pages can be updated.

## 2026-12-06 — People section

Full details: [docs/features/people.md](features/people.md).

- [ ] Ask a knowledgeable reviewer (a teerth purohit, and someone from the Dandi, Vaishnava and akhara traditions) to read the 10 People pages and the glossary (G-29).
- [ ] Decide whether the site will ever show **individual** saint or purohit profiles. If yes, a consent/release form and its retention entry in the Privacy Notice come first.
- [ ] Real, licensed photos with a release per identifiable person for the People pages (G-01).

## 2026-12-06 — Colour palettes

- [ ] Pick the site palette: set `SITE_PALETTE` to `kesariya`, `triveni`, `geru` or `ujjwal` (or leave it unset for the original green), in `.env.local` and in the production hosting settings, then rebuild. See `docs/features/colour-palettes.md`.
- [ ] Decide whether the logo should get a saffron-friendly version to match (G-12).

## 2026-12-06 — SEO & Search Console

Full steps: [docs/features/seo-and-search-console.md](features/seo-and-search-console.md#search-console-setup-owner-once-the-domain-is-live).

- [ ] Choose the final domain and **www or no-www**. Set production `SITE_URL=https://<that host>` and rebuild. Indexing stays **off** until `SITE_URL` is https.
- [ ] Staging/preview server: set `SITE_NOINDEX=true`.
- [ ] Redirect the other host (www ↔ apex) to the chosen one, either in the hosting/DNS dashboard or by setting `SITE_CANONICAL_REDIRECT=true`.
- [ ] Google Search Console:
  - add a **Domain property** and verify with the **DNS TXT record** (preferred; no code);
  - or a URL-prefix property: put the token in `GOOGLE_SITE_VERIFICATION` and rebuild;
  - turn on 2-step verification on that Google account and add a second owner so access isn't lost.
- [ ] Search Console → Sitemaps → submit `sitemap.xml`. URL Inspection → "Request indexing" for `/`, `/snan-dates` and `/guides`.
- [ ] Bing Webmaster Tools → "Import from Google Search Console" (or `BING_SITE_VERIFICATION`), then submit the sitemap.
- [ ] Optional: set `SITE_ORG_NAME` (also needed for legal pages) and `SITE_SOCIAL_PROFILES` (your official Instagram/YouTube/X/Facebook URLs). This turns on the Organization schema used for Google's knowledge panel.
- [ ] After 1 week: check the Pages, Enhancements (Breadcrumbs, FAQ, Events), Core Web Vitals and HTTPS reports, and send me any errors.
- [ ] Decide on the home-page H1. It reads "Discover Magh Mela". **"Discover Magh Mela, Prayagraj"** or **"Magh Mela 2027 at Prayagraj"** would match searches better. It's design copy, so I haven't changed it.

## 2026-12-06 — Mela map

Full details: [docs/features/mela-map.md](features/mela-map.md).

- [ ] When the Mela administration publishes the **2027 layout map** (sectors, pontoon bridges, toilets, medical camps, police posts, Khoya-Paya kendra, parking), send me the link or PDF. I'll add those layers from it (G-22).
- [ ] Ask someone in Prayagraj to check the 14 pins on the ground or against an official map, especially the four marked "our estimate" (Saraswati Ghat, Mankameshwar, Alopi Devi, Nagvasuki). Then tell me which to mark as checked (G-20).
- [x] Decide: should the phone bottom bar show **Map** instead of **Places**? _Owner said yes on 2026-12-06; done the same day._
- [ ] Lawyer/translator review now also covers the new Privacy Notice row and Cookie Policy item for "My camp" (part of G-03).
- [ ] Hosting: the map tiles add about 9 MB / ~700 files under `public/map-tiles/`. Make sure your host serves them with the `Cache-Control: immutable` header from `next.config.ts` (or via a CDN).

## 2026-12-06 — Snan dates 2027 added (provisional)

- [ ] Watch for the Prayagraj Mela Pradhikaran / district notice with the 2027 snan days (usually December–early January). Send me the link or PDF: I compare the six dates, switch them to "official", and the "Provisional" labels and the search-engine Events turn on/off accordingly.
- [ ] Mela helplines (police control room, Khoya-Paya kendra, central hospital) from the same notice (still G-17).

## 2026-12-06 — Phase 1 visitor guides (snan dates, Kalpvas, how to reach, help)

- [ ] **Most urgent (G-17):** send the official Magh Mela 2027 notice (link or PDF). It should give the start/end dates, the six snan dates, and the Mela helplines: police control room, lost & found (Khoya-Paya) centre, central hospital. They go into `lib/content/edition.ts` and `lib/content/help.ts`, then rebuild. The pages target "snan dates" searches, so the sooner the dates are in, the better they rank before 15 Jan. _Note: maghmela.com lists dates, but it is a private company, so we must not copy them; see `docs/research/maghmela-com-analysis.md`._ _2026-12-06: start/end in from Incredible India; snan days in as provisional (panchang) by owner decision. Official snan notice + helplines still needed (see the section above)._
- [ ] Check the guide facts (G-18): station names/codes, airports, bus stations (Civil Lines, Zero Road), and the national helplines (112, 108, 102, 101, 1090, 181, 1098, 14567, 139, 1930). Then tell me which pages to mark "Checked on …".
- [ ] Ask someone who knows the tradition (e.g. a teerth purohit) to read the Kalpvas page and the six snan-day pages.
- [ ] Set `SITE_URL` in production. Until then `sitemap.xml`, `robots.txt` and the canonical links point to `http://localhost:3000`. _2026-12-06: now also the indexing switch; see "SEO & Search Console" above._
- [ ] After launch: submit `https://<your-domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools. _Detailed in "SEO & Search Console" above._
- [ ] Support phone/WhatsApp: the button is **built and hidden**. To switch it on, set `SUPPORT_PHONE`, `SUPPORT_WHATSAPP` (+91 and 10 digits) and `SUPPORT_HOURS` in production, then rebuild. Weekend and early-morning cover matters, because 3 of 6 snan days fall on weekends. Keep the WhatsApp Business account protected with two-step verification.
- [ ] Check the 8 place pages and their map positions (G-20). Ideally someone walks or checks them on an official map. Then tell me which to mark as checked.
- [ ] Decide: should guide pages also be in Hindi now (G-19)? This doubles the text work but serves the main audience.

## 2026-12-06 — Home page

- [ ] Logo as SVG: colour, reverse (white) and mono versions (G-02). _2026-12-06: PNG logo received and brand kit made. A vector master is still wanted for print._
- [ ] Real, licensed photographs, at least 1920 px wide for the hero, with consent/release for every identifiable person (G-01).
- [ ] Official Magh Mela 2027 dates and main bathing days, plus the official notice they come from. Until then the calendar card shows "Dates to be announced". _2026-12-06: card now shows 15 Jan – 6 Mar 2027 (official); snan notice still pending._
- [ ] Organisation name (`SITE_ORG_NAME`), address, Grievance Officer name/email/phone and support email. Needed for the footer and the legal pages (G-03).
- [ ] Is this an **official** Mela site? If yes, set `SITE_IS_OFFICIAL=true`; otherwise the footer says "independent visitor guide".
- [ ] Is Sign In in v1, and what is it for? It stays hidden (`FEATURE_ACCOUNTS` unset) until decided.
- [ ] Approve dev packages for the quality gates: Vitest and Lighthouse CI (G-09).
- [ ] Legal texts: lawyer review once drafted (this is not legal advice).

## 2026-12-06 — Legal pages and cookie banner

- [ ] Fill the legal env values in production (names in `.env.example`): `SITE_ORG_NAME`, `LEGAL_ORG_ADDRESS`, `LEGAL_CONTACT_EMAIL`, `GRIEVANCE_OFFICER_NAME` / `_EMAIL` / `_PHONE`, `LEGAL_HOSTING_PROVIDER`, `LEGAL_HOSTING_REGION`, `LEGAL_EMAIL_PROVIDER`, `LEGAL_JURISDICTION_CITY`. The pages are static, so **rebuild after changing them**.
- [ ] Confirm or change the proposed commitments in `lib/legal/config.ts`: acknowledge within **48 h**, resolve within **30 days**, server logs kept **90 days**, emails kept **3 years** after closure.
- [ ] Lawyer review of all four notices (Privacy, Terms, Cookies, Rights & grievances), especially the legal basis wording, the liability clause and the courts city. This is not legal advice.
- [ ] Translator review of the Hindi texts (`/hi/legal/*`).
- [ ] After both reviews: set `status: "final"` and bump `version` in each notice (the "draft" note then disappears).
- [ ] Make sure the Grievance Officer inbox is monitored, so the 48 h acknowledgement promise can be kept.
- [ ] Before adding any analytics, video embed or map tiles: pick a database for the consent ledger (G-14).

## 2026-12-06 — Brand identity kit

- [ ] Set `SITE_URL` (real https origin) in production, so link-preview images use absolute URLs.
- [ ] Upload social files from `public/brand/social/`: avatar-800 for profile pictures, and the X / Facebook / YouTube / LinkedIn covers.
- [ ] Google Publisher Center / search: the organisation logo is `public/brand/seo/organization-logo-512.png`.
- [ ] If a mobile app ships: use the Play / App Store icons and the feature graphic in `public/brand/store/`.
- [ ] Trademark: run a search on IP India first, then file using `docs/brand/trademark/` (see TRADEMARK.md). Check the office's current upload rules on the day you file, and don't use ® before registration.
- [ ] Decide whether the UI saffron/green should match the logo exactly (G-12).

## 2026-12-06 — Languages (English + 22 Indian languages)

- [ ] Arrange a native-speaker review of the UI text for each language (`lib/i18n/messages/<code>.ts`), Hindi first. Bodo, Kashmiri, Manipuri, Santali and Sindhi need it most (G-26).
- [ ] After each review, tell us to set `reviewed: true` (and `index: true` if it should appear in Google) in `lib/i18n/locales.ts`.
- [ ] Decide the order for translating guide pages (phase 2, G-25). Suggested: Safety Desk and Snan Parva Calendar in Hindi first.
- [ ] Hindi is indexed in Google before its review (main audience). Confirm, or we set Hindi to `index: false` until reviewed.
- [ ] Later: which non-Indian languages to add.

## 2026-12-06 Generated photos

See the change log entry "Generated photos across the site" and G-01.

- [x] Commercial use of the generated photos: **owner confirmed on 2026-12-06 that they may be used commercially.** (Optional: tell us the AI tool's name so we can note it with the images.)
- [ ] Real photos of the six temples/ghats that have none (Akshayvat, Saraswati Ghat, Mankameshwar, Shankar Viman Mandapam, Alopi Devi, Nagvasuki), and of Bade Hanuman Mandir: own shoot, or Wikimedia Commons with the licence noted. Put the file in `assets/images/` and tell us.
- [ ] Originals are now 19.6 MB of WebP in `assets/images/` (was 138 MB of PNG). Our suggestion: commit them with `assets/photos/` (8.4 MB). The untouched PNGs were moved, not deleted, to `F:\DevFoxxLabsProjects20K27\maaghmela-originals-png` (outside the repo): copy them to Drive or another backup, then delete that folder yourself when you are happy.
- [ ] Before launch, plan real photography of the Mela (with written consent for identifiable people) to replace the AI images over time.

## 2026-12-06 The Akharas pages

See `docs/features/discover-akharas.md`.

- [ ] Have someone who knows the akharas (or the akharas' own offices) check the 14 pages, especially founding years, main seats and presiding deities (G-27). Once checked, `checkedOn` is set to that date in `lib/content/akharas.ts`.
- [ ] Decide where "The Akharas" appears in the menus (header Discover menu and/or footer). This needs its name in all 23 languages; until then it is linked from the Pilgrim's Handbook and the Kalpvas page.
- [ ] Optional: photos for the akhara pages. They need consent/licences for anyone identifiable; never photos of Naga sadhus without consent (G-01).

## 2026-12-06 — Implementation plan

Full plan: [docs/plan/implementation-plan.md](plan/implementation-plan.md) §12.

- [ ] Get the official 2027 Mela notice: helplines, sector/facility layout, bathing-day traffic plan. Ask the administration for permission to reuse the sector map.
- [ ] Approve Phase 0 dev packages: `qrcode` (build-time only), Playwright, `@lhci/cli`; pick the hosting region (India).
- [ ] Find a Hindi reviewer, an updates-desk editor, a second reviewer for helpline changes, and a field team of 3–6 for the Mela period.
- [ ] Budget for printing posters and pocket cards (before 31 Jan 2027).
- [ ] Lawyer review: notice changes for the family card and research consent; later the Partner Terms.
