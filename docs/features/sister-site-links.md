# Sister-site links (AstroGaon)

_Last updated: 2026-12-18._ Change log: [2026-12-18 — Sister-site links to AstroGaon](../../changes/CHANGELOG.md).

## What it does and why

AstroGaon (`https://www.astrogaon.com`) is our sister site. It has the same owner and the same team as this one, and offers a daily Panchang, a festival calendar, puja services and astrology services.

On a few guide pages where a pilgrim really needs it, we show one small card headed **"From our sister site"** that links to the matching AstroGaon page. The cards have two goals:

1. **Readers:** someone planning a snan or Kalpvas can check the day's tithi.
2. **AstroGaon:** it gets relevant, honest links (backlinks) and referral visits.

## Rules (why the card looks the way it does)

Google treats heavy cross-linking between sites with the same owner as link spam. These rules keep the links useful and safe:

- **Only a few pages get a card.** The list lives in `lib/content/sister-sites.ts`, and there is a hard cap of 8 pages.
- **Never sitewide.** No sister-site links in the header, footer, menu or layout. A test fails if any file other than the card links to AstroGaon.
- **Always disclosed.** Each card carries a "From our sister site" heading and says "AstroGaon is run by the same team as this site."
- **Plain, helpful anchor text** such as "Open today's Panchang", never keyword stuffing.
- **Dates are never sourced from AstroGaon.** Mela and snan dates come only from official notices (`lib/content/edition.ts`). Every card on a date page says this.
- **No stale years.** A year in a target path (for example `makar-sankranti-2027`) must equal the Mela edition year. When the edition moves to 2028, the test fails until the link is updated or removed.
- **`rel="noopener"`** without `noreferrer`. Our `Referrer-Policy` (`strict-origin-when-cross-origin`) then passes only our origin, so AstroGaon's analytics can count these visits without UTM tags. We use no `nofollow`/`sponsored`, because no money changes hands and the links are editorial and disclosed.
- **Links, not embeds.** We do not iframe AstroGaon widgets. An embed would be a third-party tracker (needing consent and notice updates) and would hurt Core Web Vitals.

## Which pages link where

| Our page | AstroGaon page (EN / HI) |
|---|---|
| `/snan-dates` | `/panchang` / `/hi/panchang` |
| `/snan-dates/makar-sankranti` | `/festivals/makar-sankranti-2027` (no Hindi version on AstroGaon) |
| `/calendar` | `/festivals` / `/hi/festivals` |
| `/discover/kalpvas` | `/panchang` / `/hi/panchang` |
| `/discover/magh-mela-prayagraj` | `/panchang/calendar` |

**Not linked yet, and why:**

- **Paush Purnima and Basant Panchami:** AstroGaon only has 2026 pages.
- **Mauni Amavasya, Maghi Purnima and Maha Shivratri:** AstroGaon has no pages for them.
- **Pind daan, Ganga aarti (`/experiences`):** waiting for the owner to confirm these are offered in Prayagraj.

To add any of these, see the owner to-do.

## Flow

```
Reader opens a guide page (e.g. /hi/discover/kalpvas)
  → server renders GuideArticle
  → SisterSiteCard: FEATURE_SISTER_LINKS == "true"?  no → nothing rendered
                    yes → sisterLinkFor(page path, "en" | "hi")  none → nothing
                                                                  found → card above "Keep planning"
  → reader taps the link → AstroGaon opens in a new tab (Referer: our origin only)
```

Nothing is saved and no request is made to AstroGaon until the reader clicks.

## Switch on/off

- **Env flag `FEATURE_SISTER_LINKS`:** cards show only when it is exactly `true`. Default and `.env.example` are `false`, so it fails closed. It is read at build/render time, so a redeploy is needed after changing it.
- **Off:** no card, no link and no trace on any page.

## Data and privacy (DPDP)

- We store nothing.
- A link is not a tracker, so no cookie or notice change is needed.
- After a click, AstroGaon's own privacy notice applies.

## Web vs app vs admin

- **Web:** the guide pages above, in English and Hindi. Other languages show the English guide, so they get the English card.
- **Flutter app:** not wired yet. If added later, use `url_launcher` to open in the external browser and allow `https` only. App links give no SEO value, only referral visits.
- **Admin:** nothing.

## How to test by hand

1. Set `FEATURE_SISTER_LINKS=true` and run `pnpm dev`.
2. Open each page in the table above, plus `/hi/snan-dates` and `/hi/discover/kalpvas`. One card should appear above "Keep planning", and Hindi pages should show Hindi text with `/hi/...` links where AstroGaon has them.
3. Open `/help` or `/snan-dates/mauni-amavasya`. There should be no card.
4. Check the cards at 320 px in light and dark mode: no sideways scroll.
5. Turn the flag off. No card should appear anywhere.
6. Run `CHECK_LIVE=1 pnpm check:content` to check that every AstroGaon target still answers 200.

## Guards (`pnpm check:content`)

- **Few links on real pages:** at most 8 pages, each one a real page; plain paths with no query or UTM; years equal the edition year; disclosure and "official notices" text present in both languages.
- **No other file links to AstroGaon:** only the card and `GuideArticle` may. The card keeps its flag check and `rel="noopener"`, and the flag is on only when set to exactly `"true"`. Mutation-tested by adding an AstroGaon link to the footer, which the test caught.
- **Live:** every target answers 200. This runs only with `CHECK_LIVE=1`, because the normal CI must not depend on another site.

## Known limits

- **AstroGaon-side work isn't in this repo:**
  - 2027 pages for the missing festivals;
  - links back from AstroGaon to this site;
  - Hindi versions of its festival pages.

  See the owner to-do.
- **G-39:** the Hindi card text is machine-written and needs review together with the other Hindi pages (G-37).

## Key files

- `lib/content/sister-sites.ts`: the page-to-target list, the texts (EN + HI) and `sisterLinkFor()`.
- `components/guide/sister-site-card.tsx`: the card.
- `components/guide/guide-article.tsx`: places the card above the related links.
- `lib/site-config.ts` (`features.sisterLinks`) and `.env.example`.
- `scripts/check-content.ts`: the guard tests listed above.
