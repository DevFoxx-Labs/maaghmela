# People of the Magh Mela (`/people`)

_Last updated: 2026-12-07 · Layout: [Story pages](story-pages.md) · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md) (entries "People section: hub, 10 profiles, glossary", "People: Kinnar Akhara and 8 historical figures" and "People: the rest of the plan" and "People in Hindi") · Plan: [docs/plan/people-section.md](../plan/people-section.md)_

## What it does and why

The People section is the "who's who" of the Magh Mela, part of making the site an encyclopedia
of the Mela. It answers: **who are all these people at the Sangam, what do they do, how do I
recognise them, and how do I treat them with respect?**

It describes **communities and roles** (Kalpvasis, Dandi Swamis, Prayagwals, boatmen, sanitation
workers, pilgrims…) and **figures of the past** who shaped or described the Mela (from Bharadwaj
and Nishadraj Guh to Akbar, Mark Twain and Malaviya). It never profiles living individuals.
That keeps the text true year after year and avoids publishing personal data (DPDP).

## Who uses it

- **Pilgrims and first-time visitors**: who to go to for rites, boats, help; what to look for.
- **Cultural travellers, students, media**: background on each tradition, with sources.
- **Owner / editors**: edit the text in `lib/content/people-*.ts`. There is no admin panel.

## Pages

| Route | What is on it |
|---|---|
| `/people` | Hub: intro, lead photo, cards in five groups, **The Mela through time** (timeline: the historical figures plus dated events such as Birbal's inscription, 1765, c. 1870, 1942, 1954, 2018), **Who's who at a glance**, **Who to go to for what**, link to the glossary, "coming to this section" list, corrections/takedown note |
| `/people/<slug>` | One page per community, role or historical figure (34 today, list below) |
| `/people/titles` | Glossary: kinds of holy people, titles and offices, people who serve pilgrims, symbols, how to greet, camps and gatherings |

Profiles today:

| Group | Pages |
|---|---|
| Saints, ascetics and vow-keepers | `kalpvasis`, `dandi-sanyasis`, `acharya-bada`, `khak-chowk`, `naga-sadhus`, `kinnar-akhara`, `women-ascetics`, `udasins`, `kathavachaks`, `shankaracharyas` |
| Keepers of the Sangam | `prayagwals`, `boatmen`, `ghat-barbers`, `sangam-traders`, `riverside-neighbourhoods` (Daraganj, Jhusi, Arail) |
| The people who run the tent city | `sanitation-workers`, `police-and-rescue`, `mela-administration`, `tent-and-bridge-builders`, `doctors-and-volunteers` |
| Pilgrims and visitors | `pilgrims-and-yatris`, `travellers-and-photographers` |
| Through history (oldest first) | `bharadwaj`, `yajnavalkya`, `nishadraj-guh`, `harshavardhana`, `xuanzang`, `adi-shankaracharya`, `ramananda`, `chaitanya-mahaprabhu`, `tulsidas`, `akbar`, `mark-twain`, `madan-mohan-malaviya` |

Every profile has the same structure, shown in the visual **story layout** (2026-12-07, see
[story-pages.md](story-pages.md)): hero with both names → lead (direct answer to "who are they?") →
**At a glance** as icon tiles (also known as, tradition, where at the Mela, when there, and a
highlighted "how to recognise them") → its own sections as numbered chapters → **Meeting them
respectfully** as cards → FAQ cards → "Keep exploring" → **Sources and corrections** (corrections
and privacy text with the link to `/legal/grievance`, the "still being checked" note and sources).

A **historical** page uses the same template with a different At a glance table (Hindi name, also
known as, lived, known from, **how sure we are**, and a highlighted "link to Prayag") and no etiquette list. "How sure
we are" is one of *Documented history*, *Scripture and tradition* or *Tradition*; for the last two
a note under the tiles says the page describes what the texts say, not historical fact.

## Flow

```mermaid
flowchart LR
  H[Header / footer / home "Meet People"] --> P[/people hub/]
  P --> C[Profile /people/slug]
  P --> T[/people/titles glossary/]
  C --> A[Akhara pages, Kalpvas, places, Safety Desk]
  C --> G[/legal/grievance: correction or takedown/]
```

Visitor: taps **People** → sees the groups and the "who's who" table → opens a profile → reads
and follows a link (akhara page, Kalpvas vow, Sangam, Safety Desk). Nothing is sent to the
server; the pages are static (built at deploy time). Nothing is saved, no one is notified.

## Switching on/off

No flag: it is static content. To hide a profile, remove its record from `lib/content/people-*.ts`
(the sitemap, hub and checks follow automatically).

## Rules and limits

- **No living individuals by name**, including Shankaracharyas, mahants, officials and purohits.
  A future `kind: "individual"` profile needs the person's written consent; `pnpm check:content`
  fails if `consentRecordId` is missing.
- **No dates, phone numbers or fares typed into People text** (the check fails on them). Dates come
  from `edition.ts`, numbers from the helpline data on `/help`, fares from the administration's charts.
- Legend and disputed history are labelled ("tradition holds", "sources differ").
- Scams are described as patterns, never by naming anyone.
- Coming-soon topics are plain text, never links.
- Historical pages: only people who have died; every one has a certainty level, a reference page
  and at least one source of its own; timeline events use years only.
- Quotations only from public-domain texts (Tulsidas, Twain), kept short.
- Text format: only `**bold**` and `[link](/path)`. A single `*` would show on the page; the check fails on it.

## Data stored (DPDP)

None. The pages collect nothing and add no cookie, tracker or third party. Photos are AI-generated
and captioned "Illustrative image" (G-01). The takedown route is the existing grievance page.

## Languages

Every People page exists in **English** (`/people/…`) and **Hindi** (`/hi/people/…`): the hub,
all 34 profiles, the timeline and the glossary.

- **How it works:** the English records (`lib/content/people-*.ts`) hold the facts (slug, certainty,
  years, sources, links). The Hindi files (`lib/content/hi/people-*.ts`) hold only the words for the
  same slugs, and `lib/content/people-i18n.ts` joins them. A Hindi page can never show a different
  fact from the English one. Sources stay in English (they are English websites).
- **Page labels** ("इस पृष्ठ पर", "लोग अक्सर पूछते हैं", the fact-check note, breadcrumb, photo
  caption, dates) come from `lib/i18n/article-labels.ts`, passed to `StoryArticle` as
  `contentLocale`; layout words ("एक नज़र में", "आगे पढ़ें"…) from `lib/i18n/story-labels.ts`. Other guides are unchanged (English default).
- **On a Hindi card** the English name shows under the Hindi one, and the hero shows the English
  name under the Hindi title, so readers can match names across languages.
- **SEO:** both versions are indexable, each is its own canonical, with `hreflang` en/hi/x-default
  in the page and the sitemap; Article schema says `hi-IN`. The other 21 languages show the English
  text with the "content in English" note and stay `noindex` (G-25).
- **Quality:** the Hindi is machine-assisted and shows the "awaiting native-speaker review" bar
  until `reviewed: true` for Hindi in `lib/i18n/locales.ts` (G-26, G-29).
- **Adding a page:** add the English record AND its Hindi text; `pnpm check:content` fails if the
  Hindi is missing, its section ids, FAQ or etiquette counts or related links differ, a link is dead,
  or the title/description is too long.

## Web vs app vs admin

Web only (there is no app or admin yet).

## How to test by hand

- [ ] `/people` shows five group tiles, the groups of cards (swipe rows on a phone), the timeline, Who's who and Who to go to cards, and the glossary banner; links work.
- [ ] Each community/role profile opens, shows At a glance, Meeting them respectfully, Corrections and privacy, FAQ.
- [ ] Each historical page shows "How sure we are"; Bharadwaj also shows the scripture note.
- [ ] The timeline on `/people` runs oldest first and its names link to their pages.
- [ ] `/people/titles` opens; the tables scroll sideways on a phone.
- [ ] At 320 px nothing scrolls sideways (long headings such as "Shankaracharyas" wrap).
- [ ] Dark mode reads well.
- [ ] `/hi/people` and any `/hi/people/<slug>` are fully in Hindi (headings, tables, FAQ, labels), with the review bar at the top and the English name under each card.
- [ ] The 🌐 switcher moves between `/people/x` and `/hi/people/x` on the same page.
- [ ] `/ta/people` shows the English-content note; `/en/people` redirects to `/people`.
- [ ] `pnpm check:content` passes.

## Known limits / open gaps

- **G-29**: texts not yet checked by a knowledgeable editor; English only; Malaviya's 1924 satyagraha details not yet confirmed (the page says so).
- **G-16**: unknown slugs (`/people/nope`) show the not-found page with `noindex` but HTTP 200.
- **G-01**: illustrative AI photos only (hub, Kalpvasis, Prayagwals); other profiles use the colour hero.
- **G-30**: the glossary `/people/titles` still uses the article layout.

## Key files

- Hindi: `lib/content/hi/people-*.ts`, `hi/people-hub.ts`, `hi/people-titles.ts`; joined by `lib/content/people-i18n.ts`; labels `lib/i18n/article-labels.ts`
- Content: `lib/content/people.ts` (types, groups, certainty labels, rules), `people-orders.ts`, `people-sangam.ts`,
  `people-mela-city.ts`, `people-pilgrims.ts`, `people-history.ts`, `people-hub.ts` (incl. timeline events), `people-titles.ts`, `person-guide.ts` (profile template: `personGuide` for metadata/schema, `personStory` for the page)
- Layout: `components/story/*` (see [story-pages.md](story-pages.md))
- Pages: `app/[lang]/people/page.tsx`, `app/[lang]/people/[slug]/page.tsx`, `app/[lang]/people/titles/page.tsx`
- Registry/sitemap: `lib/content/guides.ts` (`peopleGuides`, `publicPages`)
- Photos: `lib/content/photos.ts` (`/people`, `/people/kalpvasis`, `/people/prayagwals`)
- Checks: `scripts/check-content.ts` ("people:" tests)
- Structured data: hub `CollectionPage` + `ItemList`; profiles `Article` + `FAQPage` + breadcrumbs. `Person` schema (with `sameAs` to the figure's own reference page) only for historical figures of documented history; never for groups, living people or Bharadwaj (scripture).
