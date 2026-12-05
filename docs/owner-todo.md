# Owner to-do

Items only the owner can do. Never ticked off without the owner's confirmation.

## 2026-12-06 — Phase 1 visitor guides (snan dates, Kalpvas, how to reach, help)

- [ ] **Most urgent (G-17):** send the official Magh Mela 2027 notice (link or PDF). It should give the start/end dates, the six snan dates, and the Mela helplines: police control room, lost & found (Khoya-Paya) centre, central hospital. They go into `lib/content/edition.ts` and `lib/content/help.ts`, then rebuild. The pages target "snan dates" searches, so the sooner the dates are in, the better they rank before 15 Jan. _Note: maghmela.com lists dates, but it is a private company, so we must not copy them; see `docs/research/maghmela-com-analysis.md`._
- [ ] Check the guide facts (G-18): station names/codes, airports, bus stations (Civil Lines, Zero Road), and the national helplines (112, 108, 102, 101, 1090, 181, 1098, 14567, 139, 1930). Then tell me which pages to mark "Checked on …".
- [ ] Ask someone who knows the tradition (e.g. a teerth purohit) to read the Kalpvas page and the six snan-day pages.
- [ ] Set `SITE_URL` in production. Until then `sitemap.xml`, `robots.txt` and the canonical links point to `http://localhost:3000`.
- [ ] After launch: submit `https://<your-domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- [ ] Decide on a support phone/WhatsApp number and its hours, for a "Call / WhatsApp us" button (not built: no number yet). Weekend and early-morning cover matters, because 3 of 6 snan days fall on weekends.
- [ ] Decide: should guide pages also be in Hindi now (G-19)? This doubles the text work but serves the main audience.

## 2026-12-06 — Home page

- [ ] Logo as SVG: colour, reverse (white) and mono versions (G-02). _2026-12-06: PNG logo received and brand kit made. A vector master is still wanted for print._
- [ ] Real, licensed photographs, at least 1920 px wide for the hero, with consent/release for every identifiable person (G-01).
- [ ] Official Magh Mela 2027 dates and main bathing days, plus the official notice they come from. Until then the calendar card shows "Dates to be announced".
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
