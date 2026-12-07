# Story pages (visual layout for People and Akhara profiles)

_Last updated: 2026-12-07 · History: [changes/CHANGELOG.md](../../changes/CHANGELOG.md) (entries "2026-12-07 — Story layout pilot: People and Akhara pages" and "2026-12-07 — Akharas overview in the story layout")_

## What it does and why

The owner found the People and Akhara pages hard to engage with: they read like a Wikipedia
article or a blog post (title, long paragraphs, a table, more paragraphs). The **story layout**
shows the same facts and the same text in a visual way, so a visitor can take in the page in a few
seconds and then read only what interests them.

It covers every People profile (34), the People hub, the **Akharas overview** and the 13 Akhara
pages. Other guides (Kalpvas, snan days, places, the People glossary) still use the article
layout (G-30).

## Who uses it

- **Visitors** on phone and desktop. Read-only. Nothing is collected.
- **Editors** change nothing in how they write: the content files are the same
  (`lib/content/people-*.ts`, `akharas-*.ts`). The layout is chosen in code.

## What a profile page looks like (top to bottom)

1. **Hero:** a large rounded panel with the name in big letters and the name in the other script
   (Hindi under English, English under Hindi). With a photo (Kalpvasis, Prayagwals) the photo fills
   the panel under a dark scrim; without one, the panel is in the page's colour with the Hindi name
   as a large faint watermark and a sun-and-ripples motif (CSS gradients, no image download).
   Chips: era and "how sure we are" (historical figures), presiding deity (akharas), and a
   "details still being checked" chip that jumps to the sources.
2. **Lead:** the first paragraph, larger, with a saffron bar on the side.
3. **At a glance:** one icon tile per fact (where, when, tradition, deity, seat, founded…). The most
   useful fact for a visitor ("How to recognise them", "Link to Prayag", "At the Kumbh Amrit Snan")
   is a full-width coloured tile. A note under the tiles says when dates are tradition.
4. **Sticky chapter chips:** a row under the header that jumps to each chapter (scrolls sideways
   on a phone). Plain links, no JavaScript.
5. **Numbered chapters (01, 02, …):** every second chapter sits on a sand band so the page has a
   rhythm. Inside a chapter: the first paragraph is larger; numbered steps become a **timeline**
   (dots on a line, each step a card); bullet lists become **cards**; callouts become
   **"Good to know" / "Take care"** highlights; **tables become cards**, one per row (first cell as
   the title, other cells labelled with their column heading; two-column tables as short definition
   cards; a cell starting "Yes" or "No" gets a ✓ or ✗ mark). Paragraphs keep a reading width;
   cards use the full width. In a long chapter (over ~900 characters) the **trailing paragraphs**
   after the last list, table or callout (and after at least two blocks) fold behind **"Read the
   rest"** when they add up to more than ~500 characters. Lists, steps, tables and warnings never
   fold. Folded text is in `<details>`, so it is still in the HTML for search engines and
   find-in-page.
6. **Meeting them respectfully:** numbered courtesy cards (communities and roles only).
7. **Questions people ask:** question cards that open in place (two columns on desktop).
8. **Keep exploring:** next pages as cards; a swipe row on phones.
9. **Sources and corrections:** the corrections/privacy text (or "Visiting an akhara camp"), the
   fact-check note with all sources, and the date.

Colour by group: saints and historical figures and Shaiva akharas = maroon; Sangam keepers, tent
city and Vaishnava akharas = forest; pilgrims and Udasin/Nirmal = sand. Theme tokens only, so all
five palettes and dark mode work.

## The People hub (`/people`)

Hero with the photo → lead → **five big group tiles** (icon, name, number of profiles) → sticky
chips → each group as a numbered chapter with **profile cards** (a monogram tile with the first
Hindi letter, name, other-script name, one line); on phones each group is a **swipe row** →
**timeline** with a centre line, cards alternating left and right on desktop (figures with a page
are solid cards, other events dashed) → **Who's who** as cards with a "look for" box → **Who to
go to** as situation cards (the emergency one highlighted) → glossary banner → sources.

## The Akharas overview (`/discover/akharas`)

Photo hero ("13 recognised orders", "3 traditions", both computed from the akhara records) → lead
→ tiles: how many Shaiva / Vaishnava / Udasin-Nirmal akharas (counted from the records), the joint
council, and a highlighted "At the yearly Magh Mela" tile → nine numbered chapters. "How many
akharas are there?" shows the **13 akharas as cards in three groups** (name links to its page,
presiding deity, main seat); "ranks and offices" is a set of title cards; "Kumbh vs Magh Mela" is a
set of comparison cards with ✓/✗; the Naga initiation and 2025 snan order are step timelines;
"Visiting an akhara camp" keeps its courtesy cards and the "Beware of fakes" warning. Anchors
`#at-the-magh-mela` and `#visiting` still work. English only (G-25).

## Flow

```mermaid
flowchart LR
  H[/people hub/] -->|group tile| G[Group chapter]
  G -->|card| P[Profile story page]
  P -->|chip| C[Chapter]
  P -->|Keep exploring| P2[Next profile / akhara / guide]
  P -->|status chip| S[Sources and corrections]
```

The server builds every page at deploy time (static). Nothing is saved; nobody is notified.

## Motion

CSS only (`app/motion.css`): a reading-progress bar, cards and tiles rise as they enter. With
reduced motion or an older browser everything is simply visible. Only `transform` and `opacity`
animate. The hero photo (LCP) is never faded.

## Switching on/off

No flag (static layout). To go back to the article layout for one route, render `GuideArticle`
with `story.guide` in that page file; metadata and JSON-LD are the same.

## Rules and limits

- The story view must show **every** piece of text the article view showed (lead, all sections,
  etiquette, FAQ, related, corrections, sources). `personStory` / `akharaStory` build it from the
  same `personGuide` / `akharaGuide`, so metadata, JSON-LD and the sitemap do not change.
- No pill shapes (owner decision): chips are `rounded-lg`, cards `rounded-xl`; only icon circles,
  dots and the timeline markers are round (`pnpm check:theme`).
- Icons: Hugeicons free only.
- No new images, packages, cookies or third parties.

## Data stored (DPDP)

None. No forms, trackers or embeds. The notices are unchanged.

## Web vs app vs admin

Web only.

## How to test by hand

- [ ] `/people/kalpvasis`: photo hero, Hindi name under the title, fact tiles, recognise tile in maroon, chips jump to chapters, "A Kalpvasi's day" shows as a timeline, courtesy cards, FAQ opens.
- [ ] `/people/xuanzang`: no photo → maroon panel with the Hindi watermark; chips show the year and "Documented history".
- [ ] `/people/bharadwaj`: the "scripture and tradition" note shows under the tiles.
- [ ] `/discover/akharas/juna-akhara`: deity chip, six tiles, "Read the rest" opens and closes.
- [ ] `/discover/akharas`: tiles show 7 / 3 / 3; all 13 akhara cards link to their pages; ranks and Kumbh-vs-Magh are cards with ✓/✗; `/discover/akharas#visiting` jumps to chapter 09.
- [ ] `/people`: five group tiles jump to their groups; on a phone each group swipes sideways; timeline alternates on desktop.
- [ ] `/hi/people/kalpvasis` and `/hi/people`: every label in Hindi; English name under the title.
- [ ] 320 px and 390 px, light and dark: nothing scrolls sideways.
- [ ] With "reduce motion" on: nothing is hidden.

## Known limits / open gaps

- **G-30**: other guide pages still use the article layout (Kalpvas, snan days, places, the People glossary, getting there, etiquette, help).
- **G-01**: only 2 of 34 profiles and no akhara page have a photo; the rest use the colour panel.
- **G-29 / G-27**: texts not yet fact-checked (the chip says so).

## Key files

- Layout: `components/story/story-article.tsx` (profile page, fact tiles, chapters, blocks), `components/story/story-parts.tsx` (hero, chip nav, chapter title, swipe cards, tones)
- Model and builders: `lib/content/story.ts` (`Story` type), `personStory` in `lib/content/person-guide.ts`, `akharaStory` in `lib/content/akhara-guide.ts`, `akharasStory` in `lib/content/akharas-guide.ts`
- Labels: `lib/i18n/story-labels.ts` (EN + HI)
- CSS: `story-motif` and `scroll-row` utilities in `app/globals.css`; motion in `app/motion.css`
- Pages: `app/[lang]/people/page.tsx`, `app/[lang]/people/[slug]/page.tsx`, `app/[lang]/discover/akharas/page.tsx`, `app/[lang]/discover/akharas/[slug]/page.tsx`
