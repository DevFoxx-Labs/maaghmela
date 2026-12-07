# The Akharas (overview + one page per akhara)

_Last updated: 2026-12-07 · Layout of the overview and the 13 akhara pages: [Story pages](story-pages.md) · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md) (entry "2026-12-06 — The Akharas: overview + 13 akhara pages")_

## What it does and why

A long, documentary-style guide to the **akharas**, the monastic orders of Hindu ascetics. It covers what an akhara is, its history, how many there are, how they are organised, Naga sadhus, the Amrit Snan, and how the akharas show up at the **yearly Magh Mela** compared with the Kumbh. Then there is **one dedicated page for each of the 13 akharas** recognised by the Akhil Bharatiya Akhara Parishad.

Why: pilgrims and visitors constantly ask "which akhara is this?", "what is a Naga sadhu?" and "is there a Shahi Snan at the Magh Mela?". Other Mela sites answer in a line or two, or not correctly (many call every Magh Mela bath a "Shahi Snan"). These pages give a careful, sourced answer.

## Who uses it

- **Visitors** (pilgrims, Kalpvasis, tourists, students) on phone or desktop. Read-only, no account, no personal data.
- **The owner/editor** edits the text in code (no CMS yet).
- No admin or app version. The same content files can feed a future `/api` for the app.

## Pages

| Page | URL | Main search target |
|---|---|---|
| Overview (~2,850 words) | `/discover/akharas` | "akhara kya hai", "13 akhara", "akharas at Magh Mela / Kumbh" |
| Shaiva (7) | `/discover/akharas/juna-akhara`, `niranjani-akhara`, `mahanirvani-akhara`, `atal-akhara`, `avahan-akhara`, `anand-akhara`, `panchagni-akhara` | "Juna Akhara", etc. |
| Vaishnava (3) | `/discover/akharas/nirmohi-ani-akhara`, `digambar-ani-akhara`, `nirvani-ani-akhara` | "Nirmohi Akhara", etc. |
| Udasin & Nirmal (3) | `/discover/akharas/bada-udasin-akhara`, `naya-udasin-akhara`, `nirmal-akhara` | "Bada Udasin Akhara", etc. |

**Overview sections** (story layout since 2026-12-07: photo hero, count tiles, numbered chapters, tables shown as cards): What is an akhara? → A short history → How many akharas? (three tables linking every akhara page) → The three traditions → Ranks and offices → Naga sadhus and initiation → Chhavni Pravesh and the Amrit Snan (2025 order) → **Akharas at the Magh Mela** (Kumbh vs Magh Mela comparison; Dandi Bada, Acharya Bada, Khak Chowk) → Visiting an akhara camp (etiquette, fake-sadhu/scam warning) → FAQ.

**Each akhara page** (story layout since 2026-12-07; the overview is still an article): hero (name, Hindi name, deity chip, colour by tradition) → lead → "At a glance" tiles (formal name, also known as, presiding deity, main seat, traditional founding, and a highlighted Kumbh snan group) → History → Belief and practice → (Organisation, where known) → "<Akhara> at Prayagraj" (Kumbh and Magh Mela), as numbered chapters with long text folded behind "Read the rest" → FAQ cards → related: overview + three akharas of the same tradition → Sources, with "Visiting an akhara camp" (links to the overview etiquette).

## Flow

```mermaid
flowchart LR
  S[Search / Pilgrim's Handbook card / Kalpvas page] --> O[/discover/akharas]
  O -->|tables + snan order links| A[/discover/akharas/&lt;slug&gt;]
  A -->|breadcrumb + related| O
  A -->|related| B[Other akharas of the same tradition]
  O --> K[Kalpvas, Snan Parva Calendar, Safety Desk]
```

What the server does: the pages are static (built at deploy). Nothing is saved, nobody is notified.

## Switches

None. The pages are always on. There is no feature flag because there is no data, form or third party.

## Rules for the text (accuracy)

Written in `lib/content/akharas.ts` (header comment). In short:

- **Founding years are tradition, not fact.** Sources disagree (Juna 1145/1146/1259; Avahan 547/646; Vaishnava Anis c. 1720 or 1749…). Pages say "tradition gives …" and show the main accounts. The "At a glance" table carries a note saying so.
- **No current office-bearers by name** (posts change and are sometimes disputed). Historical figures only.
- **No Mela dates.** The Mela year in titles comes from `edition.ts`. Past events (2025 Maha Kumbh snan order, 2026 Mauni Amavasya report) are named as past events with their year.
- **Magh Mela ≠ Kumbh.** The formal Amrit Snan of all 13 akharas, Chhavni Pravesh and Naga initiation are Kumbh / Ardh Kumbh traditions. The pages never call a Magh Mela bath a "Shahi/Amrit Snan".
- **The fact-check stamp stays "still being checked"** (`checkedOn: null`) until an editor has checked the text (owner TODO).
- Respectful tone: no sensational claims, no photos of Naga sadhus.

## Data stored (DPDP)

None. No forms, cookies, trackers, embeds or third parties. The privacy notices are unchanged.

## Web vs app vs admin

Web only. English text (like every guide, G-25); other languages show the English page with a note and `noindex`.

## How to test by hand

- [ ] `/discover/akharas` opens; the chapter chips list 9 chapters + FAQ + sources; the tiles say 7 / 3 / 3; the 13 akhara cards link to all 13 pages.
- [ ] Each of the 13 akhara pages opens, with the hero, the "At a glance" tiles, the breadcrumb (Home › Pilgrim's Handbook › The Akharas › …) and related links.
- [ ] `/guides` shows "The Akharas" card.
- [ ] Links to `#at-the-magh-mela` and `#visiting` jump to the right section.
- [ ] At 320 px: no sideways page scroll (tables are cards on this page).
- [ ] `/discover/akharas/nope` shows the not-found page (`noindex`).
- [ ] `pnpm check:content` passes (dead links, 13 akharas 7/3/3, SEO lengths).

## Known limits / open gaps

- **G-27** 🟠 facts not yet checked by a knowledgeable editor; sources are mostly secondary.
- **G-25** English only.
- **G-16** unknown slugs can return a "soft 404" (200 + not-found UI + `noindex`) on the first streamed hit.
- Not in the header Discover menu or footer yet (needs a section name in all 23 message files). Reachable from the Pilgrim's Handbook, Kalpvas and search.
- No photos (G-01: we only have mockup images).

## Key files

- `lib/content/akharas.ts`: types, the 13-akhara registry, paths, fact-check sources, accuracy rules.
- `lib/content/akharas-shaiva.ts`, `akharas-vaishnava.ts`, `akharas-udasin.ts`: the text of each akhara.
- `lib/content/akhara-guide.ts`: builds one akhara page (`akharaGuide` for metadata/schema, `akharaStory` for the story layout in `components/story/`).
- `lib/content/akharas-guide.ts`: the overview article.
- `lib/content/guides.ts`: registers the pages (sitemap, `/guides` card).
- `app/[lang]/discover/akharas/page.tsx`, `app/[lang]/discover/akharas/[slug]/page.tsx`: routes (Article + FAQ + Organization JSON-LD).
- `scripts/check-content.ts`: "akharas" test + all guide checks.

## Change log

- [2026-12-07 — Akharas overview in the story layout](../../changes/CHANGELOG.md)
- [2026-12-07 — Story layout pilot: People and Akhara pages](../../changes/CHANGELOG.md)
- [2026-12-06 — The Akharas: overview + 13 akhara pages](../../changes/CHANGELOG.md)
