# Discover, interests, Chronicles, Living Rituals, calendar, stays and essentials

_Last updated: 2026-12-07 · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md) (entries "2026-12-07 — All linked pages built (no more 404s)" and "2026-12-07 — Chronicles index redesigned") · Related: [visitor-guides.md](visitor-guides.md), [story-pages.md](story-pages.md), [site-search.md](site-search.md), [seo-and-search-console.md](seo-and-search-console.md)_

## What it does and why

Until 2026-12-07 the header, the home page and the Handbook linked to sections that didn't exist yet. Visitors landed on a "page not found", and the browser logged 404s while prefetching those links (gap G-08). This change builds every one of them as a full content page, written so Google can index and rank it:
- each page has one main topic and a direct answer at the top;
- each has its own title, description and canonical URL;
- each has structured data (breadcrumbs, article, FAQ) and an entry in the sitemap with the date it last changed.

They collect **no personal data**, set **no cookies** and make **no third-party requests**.

## Who uses it

- **Visitors** (pilgrims, families, travellers) on phone or desktop, no account.
- **Search engines**, through the sitemap and the links in the header, footer and home page.
- **The owner/editor**, who edits the text in `lib/content/*.ts` (no CMS yet).

## Pages

| Page | URL | Main search target | Layout |
|---|---|---|---|
| Discover hub | `/discover` | "what is Magh Mela", "Magh Mela vs Kumbh" | Hub: overview, "in brief" cards, worlds, interests, Chronicles, FAQ |
| The Mela City | `/discover/mela-city` | "Magh Mela tent city", "sectors", "pontoon bridge" | Article |
| Spiritual Journeys | `/interests/spiritual-journeys` | "Magh Mela pilgrimage" | Article |
| Rituals & Practices | `/interests/rituals-practices` | "Magh Mela rituals", "pind daan Prayag", "veni daan" | Article |
| Culture & Arts | `/interests/culture-arts` | "Magh Mela culture", "katha", "food" | Article |
| Sacred Geography | `/interests/sacred-geography` | "Triveni Sangam", "temples near Sangam" | Article |
| Chronicles index | `/stories` | "Magh Mela stories" | Magazine front: masthead + "In this issue", photo cover, numbered rows with chapter deep links, "Go deeper" band |
| People of the Mela | `/stories/people-of-the-mela` | "people of Magh Mela" | Story |
| History of the Magh Mela | `/stories/history-of-magh-mela` | "history of Magh Mela" | Story (timeline) |
| A Day at the Mela | `/stories/a-day-at-the-mela` | "Magh Mela experience" | Story |
| Living Rituals | `/experiences` | "things to do at Magh Mela" | Article (12 experiences) |
| Mela calendar | `/calendar` (anchors `#schedule`, `#events`) | "Magh Mela 2027 calendar / schedule" | Article with the snan table |
| Camps & Stays | `/guides/stay` | "where to stay Magh Mela", "tent booking" | Article |
| On-Ground Essentials | `/guides/facilities` | "Magh Mela facilities", "medical", "toilets" | Article |
| Search | `/search` | not indexed | See [site-search.md](site-search.md) |

### One page per topic

Two home-page interests and one "world" already had a page that covers them. A second page would compete with the first in Google, so these links now open the existing page instead:

| Link | Opens |
|---|---|
| World "Triveni Sangam" | `/places/triveni-sangam` |
| Interest "People & Communities" | `/people` |
| Interest "The Mela City" | `/discover/mela-city` |

The targets are set by `href` on `worlds` and `interests` in `lib/content/home.ts`.

Not built, on purpose:
- `/sign-in`: the link only shows when `FEATURE_ACCOUNTS=true`, which stays off until accounts exist;
- `/interests` (no index page): the interests are listed on `/discover`;
- `/plan`: nothing links to it any more.

## How a visitor uses it

```mermaid
flowchart LR
  H[Header / home / footer link] --> D[/discover/]
  D --> W[World page: Sangam, Kalpvas, Akharas, Mela City]
  D --> I[Interest page]
  D --> S[/stories/ → a Chronicle]
  I --> G[Linked guides, places, people]
  HB[Pilgrim’s Handbook] --> ST[Camps & Stays] & FA[On-Ground Essentials] & C[Mela calendar] & E[Living Rituals]
```

1. Each article page opens with a one-paragraph direct answer.
2. Next comes the fact-check note: "still being checked", plus the sources.
3. Then an illustrative lead photo, "On this page", the sections, the FAQ and "Keep planning" links.
4. **Chronicles** use the story layout: hero, fact tiles, chapter chips, numbered chapters, question cards and a swipe row.
5. **The calendar** builds every date from `lib/content/edition.ts`:
   - the official start and end dates;
   - the six snan days (each marked **Provisional** until the official notice);
   - the Kalpvas month, from Paush Purnima to Maghi Purnima.

   It reuses the snan table, the countdown and the `.ics` download. The "Events and discourses" section says plainly that we list only events their organisers have announced in public.

### The Chronicles index (`/stories`)

A magazine front, built from `stories` in `lib/content/stories.ts` (nothing typed on the page):
1. **Masthead:** title, lead and totals (long reads, chapters, minutes). From 1024 px, an "In this issue" box lists the stories as jump links.
2. **Cover:** the featured story fills the width:
   - photo with a dark scrim (white text in both themes), title in English and Hindi, summary;
   - read time and chapter count, and a "Read the story" button.

   Its photo is the page's LCP and loads first.
3. **More chronicles:** one numbered row per story (02, 03…), photo alternating left and right, with:
   - the summary, read time and chapter count;
   - **"Inside this story"**: every chapter as a link to its anchor in the story (`/stories/<slug>#<chapter-id>`).
4. **Go deeper:** a brand band linking to People, Sacred Geography, Rituals & Practices and Living Rituals.

**Read times** are counted from the story text at 200 words a minute (`readMinutes`), so they can't drift from the content. Adding a story to `storyList` adds it to every part of the page.

## Rules and limits

- **No invented facts.**
  - Figures (sectors, bridges, toilets, hospitals, police) are the administration's **2026 plan** as reported in the press, always labelled as such, with the same sources as the People pages.
  - No prices, operators, booking links or Mela phone numbers. Only the national 112, 108 and 1930 appear; the other numbers are on `/help`.
- **No typed calendar dates** in these texts. `pnpm check:content` fails on a "15 January" style date, an ISO date, a phone number or a ₹ amount.
- Tradition is described in general terms and says where practice varies (veni daan, pind daan, Panchkoshi parikrama). It never states as fact what is tradition.
- Every internal link must point to a built page. A new check covers **all components, routes and home content**: a link to a missing page fails `pnpm check:content`.
- Meta titles ≤ 70 characters, descriptions 70–200, unique across the site (`check:content` + `check:seo`).

## Switches

None of its own. The facts come from `edition.ts` (dates, `bathingDatesStatus`). Pages are static: **rebuild and redeploy** after editing.

## Data stored

None. No cookies, no requests to third parties.

## Web vs app vs admin

Web only, English content. Other languages show the page with translated menus and a note, and are `noindex` with the English canonical (G-25). The text is typed data in `lib/content/*.ts`, ready for a future `/api`.

## How to test it by hand

- [ ] Every header item (Discover menu, Sacred Sites, Mela Atlas, People, Chronicles, Living Rituals, Handbook), every home quick link, world card, interest chip, the calendar card's three links and "View full calendar" open a real page.
- [ ] `/guides`: all cards are links; none says "Coming soon".
- [ ] `/calendar`: the intro states the official start and end dates; the table marks each snan day "Provisional"; `#events` and `#schedule` scroll to their sections.
- [ ] `/stories/history-of-magh-mela`: the timeline shows as steps; FAQ cards open.
- [ ] 320 px dark and 390 px light: no sideways scroll; 1440 px light.
- [ ] View source: one canonical, `index, follow` (with an https `SITE_URL`), JSON-LD BreadcrumbList + Article + FAQPage (Discover: BreadcrumbList + FAQPage; Stories index: ItemList).
- [ ] `/interests/nope` returns 404.

## Known limits / open gaps

- **G-31** 🟠: these pages haven't been checked by a person; all show "still being checked".
- **G-25** 🟠: English only.
- **G-01** 🟠: lead photos are reused AI images, captioned "Illustrative image".
- **G-17** 🟠: snan dates stay provisional until the official notice.

## Key files

| Area | File |
|---|---|
| Texts | `lib/content/discover.ts`, `mela-city.ts`, `interests.ts`, `stories.ts`, `experiences.ts`, `mela-calendar.ts`, `stay.ts`, `facilities.ts` |
| Registry (sitemap, Handbook, checks) | `lib/content/guides.ts` |
| Photos | `lib/content/photos.ts` |
| Link targets of worlds and interests | `lib/content/home.ts` (`href`) |
| Routes | `app/[lang]/discover/page.tsx`, `discover/mela-city`, `interests/[slug]`, `stories/page.tsx`, `stories/[slug]`, `experiences`, `calendar`, `guides/stay`, `guides/facilities` |
| Checks | `scripts/check-content.ts`, `scripts/check-seo.ts` |
