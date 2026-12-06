# People of the Magh Mela (`/people`)

_Last updated: 2026-12-06 · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md) (entry "2026-12-06 — People section: hub, 10 profiles, glossary") · Plan: [docs/plan/people-section.md](../plan/people-section.md)_

## What it does and why

The People section is the "who's who" of the Magh Mela, part of making the site an encyclopedia
of the Mela. It answers: **who are all these people at the Sangam, what do they do, how do I
recognise them, and how do I treat them with respect?**

It describes **communities and roles** (Kalpvasis, Dandi Swamis, Prayagwals, boatmen, sanitation
workers…), not individual living people. That keeps the text true year after year and avoids
publishing personal data (DPDP).

## Who uses it

- **Pilgrims and first-time visitors**: who to go to for rites, boats, help; what to look for.
- **Cultural travellers, students, media**: background on each tradition, with sources.
- **Owner / editors**: edit the text in `lib/content/people-*.ts`. There is no admin panel.

## Pages

| Route | What is on it |
|---|---|
| `/people` | Hub: intro, lead photo, cards in three groups, **Who's who at a glance** (how to recognise each group), **Who to go to for what**, link to the glossary, "coming to this section" list, corrections/takedown note |
| `/people/<slug>` | One page per community or role (10 today, list below) |
| `/people/titles` | Glossary: kinds of holy people, titles and offices, people who serve pilgrims, symbols, how to greet, camps and gatherings |

Profiles today:

| Group | Pages |
|---|---|
| Saints, ascetics and vow-keepers | `kalpvasis`, `dandi-sanyasis`, `acharya-bada`, `khak-chowk`, `naga-sadhus`, `shankaracharyas` |
| Keepers of the Sangam | `prayagwals`, `boatmen` |
| The people who run the tent city | `sanitation-workers`, `police-and-rescue` |

Every profile has the same structure: lead (direct answer to "who are they?") → **At a glance**
table (Hindi name, also known as, tradition, where at the Mela, when there, how to recognise) →
its own sections → **Meeting them respectfully** → **Corrections and privacy** (link to
`/legal/grievance`) → FAQ → related links. Sources and the "still being checked" note sit under
the title.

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

## Data stored (DPDP)

None. The pages collect nothing and add no cookie, tracker or third party. Photos are AI-generated
and captioned "Illustrative image" (G-01). The takedown route is the existing grievance page.

## Web vs app vs admin

Web only (there is no app or admin yet). All 23 languages show the English text with the "content
in English" note and are `noindex` (G-25); English is in the sitemap.

## How to test by hand

- [ ] `/people` shows three groups of cards, the two tables and the glossary card; links work.
- [ ] Each of the 10 profiles opens, shows At a glance, Meeting them respectfully, Corrections and privacy, FAQ.
- [ ] `/people/titles` opens; the tables scroll sideways on a phone.
- [ ] At 320 px nothing scrolls sideways (long headings such as "Shankaracharyas" wrap).
- [ ] Dark mode reads well.
- [ ] `/ta/people` shows the English-content note; `/en/people` redirects to `/people`.
- [ ] `pnpm check:content` passes.

## Known limits / open gaps

- **G-29**: texts not yet checked by a knowledgeable editor; English only; only 10 profiles.
- **G-16**: unknown slugs (`/people/nope`) show the not-found page with `noindex` but HTTP 200.
- **G-01**: illustrative AI photos only (hub, Kalpvasis, Prayagwals).

## Key files

- Content: `lib/content/people.ts` (types, groups, rules), `people-orders.ts`, `people-sangam.ts`,
  `people-mela-city.ts`, `people-hub.ts`, `people-titles.ts`, `person-guide.ts` (profile template)
- Pages: `app/[lang]/people/page.tsx`, `app/[lang]/people/[slug]/page.tsx`, `app/[lang]/people/titles/page.tsx`
- Registry/sitemap: `lib/content/guides.ts` (`peopleGuides`, `publicPages`)
- Photos: `lib/content/photos.ts` (`/people`, `/people/kalpvasis`, `/people/prayagwals`)
- Checks: `scripts/check-content.ts` ("people:" tests)
- Structured data: hub `CollectionPage` + `ItemList`; profiles `Article` + `FAQPage` + breadcrumbs. No `Person` schema.
