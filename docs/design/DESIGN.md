# Magh Mela Prayagraj — Design Document (v1)

| | |
|---|---|
| **Status** | Draft v1 — derived from the home-page mockup |
| **Reference** | [reference/home-desktop-v1.jpg](reference/home-desktop-v1.jpg) (desktop, 1536 × 1024) |
| **Stack** | Next.js 16.5 (App Router) · React 19.3 · Tailwind CSS 4.3 · TypeScript |
| **Icons** | Hugeicons free set only (`@hugeicons/react` + `@hugeicons/core-free-icons`) |
| **Last updated** | 2026-12-08 |

This document turns the mockup into a buildable spec: brand feel, design tokens, layout grid,
every home-page section, the shared components, responsive behaviour, accessibility,
performance, and the compliance pieces the mockup doesn't show (footer, cookie banner, legal pages).
Where the mockup is unclear or has an error, this doc says so and makes a decision (marked **Decision**).

---

## 1. Product & audience

**What it is:** A visitor guide and cultural explorer for Magh Mela at Triveni Sangam, Prayagraj.
It covers places, people, traditions, stories, experiences, and practical visit planning.

**Who uses it:**
- **Pilgrims and Kalpvasis** planning a stay. They need dates, bathing days, accommodation, transport and safety.
- **Cultural travellers / tourists** (Indian and international). They want to understand the Mela: Akharas, Kalpvas, the Sangam.
- **Researchers, students, media.** They read the stories, people profiles and history.

**Tone:** reverent, warm, editorial. The site should feel like a heritage magazine, not a ticketing portal.
Mood words: *sunrise, saffron, river, canvas tents, devotion, scale.*

**Mockup voice:** "Experience. Understand. Participate." These three verbs organise the site:
- *Experience*: Experiences, Map, Calendar
- *Understand*: Places, Traditions, People, Stories
- *Participate*: Plan Your Visit, Guides

### 1.1 Our own voice (owner decision 2026-12-06)

The site must never read like other Magh Mela websites (booking portals with labels such as
"Stay", "Snan dates", "Mela map", "How to reach", "Guides", "Help", "Book a stay"). Same kind of
facilities, our own names, written as a premium editorial companion, not a shop.

- **Section names live in one file:** `lib/content/sections.ts`. Header, footer, mobile menu, bottom
  bar, breadcrumbs and "related" links all read from it. Never type a section name in a component.

  | Section | Our name | Short (tabs) | Route |
  |---|---|---|---|
  | Places | Sacred Sites | Sites | `/places` |
  | Stories | Chronicles | Chronicles | `/stories` |
  | Experiences | Living Rituals | Rituals | `/experiences` |
  | Kalpvas | The Kalpvas Vow | Kalpvas | `/discover/kalpvas` |
  | Snan dates | Snan Parva Calendar | Snan Parva | `/snan-dates` |
  | Map | Mela Atlas | Atlas | `/map` |
  | How to reach | Journey to Prayagraj | Journey | `/guides/getting-there` |
  | Dos & don'ts | Mela Etiquette & Packing | Etiquette | `/guides/guidelines` |
  | Guides | Pilgrim’s Handbook | Handbook | `/guides` |
  | Help | Safety Desk | Safety | `/help` |
  | Stay | Camps & Stays | Stays | `/guides/stay` |
  | Facilities | On-Ground Essentials | Essentials | `/guides/facilities` |

- **Words we use:** yatra, pilgrim, companion, considered, sacred, parva, atlas, chronicle.
  **Words we avoid in chrome:** "Book a stay", "Shop", "Help is one tap away", "Plan your Mela visit",
  "trusted local team", "Questions pilgrims ask", "Today at the Mela".
- **URLs and meta titles stay plain** (`/snan-dates`, "Magh Mela 2027 Snan Dates…"), because that is
  what people search for. Only the visible names change.
- **Never copy** another site's sentences, headings, FAQs or menu order. Write from our own sources.

---

## 2. Information architecture

### 2.1 Primary navigation (from the mockup)

| Nav item | Route | Contents |
|---|---|---|
| Discover ▾ | mega-menu | Short links into the "worlds" (Triveni Sangam, Kalpvas, Akharas, Mela City) and the 6 interests |
| Places | `/places`, `/places/[slug]` | Sangam, ghats, sectors, temples, pontoon bridges |
| People | `/people`, `/people/[slug]` | Saints, Kalpvasis, volunteers, craftspeople (profiles and stories) |
| Stories | `/stories`, `/stories/[slug]` | Editorial articles and video stories |
| Experiences | `/experiences`, `/experiences/[slug]` | Snan, aarti, discourses, cultural programmes |
| Guides | `/guides`, `/guides/[slug]` | Practical guides (stay, transport, facilities, do's and don'ts) |

### 2.2 Other routes the home page links to

| Route | From section |
|---|---|
| `/discover` | "Explore the Mela" button, Quick-access "Explore the Mela" |
| `/discover/[world]` (`triveni-sangam`, `kalpvas`, `akharas`, `mela-city`) | World cards |
| `/interests/[slug]` | Explore-by-Interest chips |
| `/calendar` | Calendar card, Quick-access "Find Experiences" (filtered by date) |
| `/map` | Map card |
| `/plan` | "Plan Your Visit" and "Complete Visitor Guide" |
| `/search?q=` | Hero search, header search |
| `/legal`, `/legal/[slug]` | Footer (privacy, terms, cookies) — see §9 |
| `/privacy-request`, `/grievance` | Footer — see §9 |

Languages: English at `/...`; Hindi and the other 21 Eighth-Schedule languages at `/<code>/...` (`app/[lang]`, see docs/features/languages.md). The 🌐 switcher opens a dialog listing every language in its own script and keeps the path. Slugs stay in English so URLs are stable.

> **Open question (owner):** What is **Sign In** for in v1 (saved places, itinerary, bookings)?
> If v1 has no signed-in feature, **Decision:** hide the button until there is one. Signing in brings
> accounts, a consent ledger and the rights screens (DPDP), and we should not collect data without a purpose.

---

## 3. Visual language

### 3.1 Mood
- **Warm ivory paper** as the page background. This gives the editorial, heritage feel.
- **Deep forest green** for structure and actions: buttons, the interest band, the map card.
- **Saffron / marigold** as the accent: eyebrows, icons, the sun in the logo. Use it sparingly.
- **Earth browns** for text, with a maroon-brown for the featured-story card.
- **Golden-hour photography** fills the rest: sunsets, flags, boats, tents, crowds seen from above.
- Faint **line-art illustrations** of tents and flags (behind the "many worlds" intro) as quiet texture.

### 3.2 Colour tokens

Values were sampled from the mockup and adjusted to pass WCAG AA. Contrast ratios were measured, not estimated.

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--paper` | `#FAF4EA` | Page background | — |
| `--paper-raised` | `#FFFBF4` | Search pill, white-ish surfaces | — |
| `--sand` | `#F3E6D3` | Calendar card, soft panels | — |
| `--line` | `#E3D5C1` | Dividers, card borders | — |
| `--ink` | `#2B1A12` | Headings, primary text | 15.2 : 1 on paper |
| `--ink-muted` | `#5C4535` | Body text | 8.1 : 1 on paper, 7.2 on sand |
| `--ink-subtle` | `#7A6352` | Captions, meta | 5.1 : 1 on paper |
| `--forest` | `#1F4D36` | Primary buttons, interest band, map card | white on it 9.7 : 1 |
| `--forest-deep` | `#17402D` | Hover/pressed, footer | white on it 11.6 : 1 |
| `--forest-ink` | `#E8DCC8` | Secondary text on forest | 7.1 : 1 |
| `--saffron` | `#D98A2B` | Logo sun, decorative fills **only** (not text, not icons) | 2.5 : 1 ✗ for text |
| `--saffron-icon` | `#B8692A` | Outline icons on paper | 3.8 : 1 (≥ 3 : 1 for graphics ✓) |
| `--saffron-text` | `#9C531B` | Eyebrow text ("EXPLORE MAGH MELA") | 5.2 : 1 on paper, 4.7 on sand ✓ |
| `--maroon` | `#4A2A1E` | Featured-story card | white on it 12.8 : 1 |
| `--overlay` | `rgb(20 12 6 / .0 → .75)` | Photo scrims (gradients) | — |

**Rule:** the bright saffron from the mockup fails contrast on ivory. Eyebrow text uses `--saffron-text` and icons use `--saffron-icon`. The bright saffron stays for the logo and decorative art only.

**Palettes (2026-12-06):** the values above are the `classic` palette and the default. Four saffron palettes (`kesariya`, `triveni`, `geru`, `ujjwal`) redefine the same tokens. Pick one with `SITE_PALETTE`. Values, meanings and rules are in [docs/features/colour-palettes.md](../features/colour-palettes.md). In those palettes, `--forest` means "primary button", `--forest-deep` means "brand band" and `--maroon` means "featured card".

### 3.3 Dark mode
The mockup is light-only. **Decision:** ship a "night at the ghats" dark theme, following `prefers-color-scheme`, with a sun/moon toggle in the header (2026-12-07, [theme-switch.md](../features/theme-switch.md)). Use the `dark:` variant; it covers both the device setting and the toggle. Never write `@media (prefers-color-scheme: dark)` directly.

| Token | Dark value | Check |
|---|---|---|
| `--paper` | `#14110F` | — |
| `--paper-raised` | `#1E1916` | — |
| `--sand` | `#2A221C` | — |
| `--line` | `#3A2F27` | — |
| `--ink` | `#F2EADF` | 15.8 : 1 |
| `--ink-muted` | `#B7A898` | 8.1 : 1 |
| `--saffron-text` | `#E9A54A` | 8.9 : 1 |
| `--forest` | `#2F6B4C` (buttons), band stays `#17402D` | — |

Photo cards, the hero and the closing banner look the same in both themes because they sit on images.

### 3.4 Typography

The mockup pairs an **editorial serif** for headings and nav labels with a **humanist sans** for body and UI.
Because Hindi is required, both families need matching Devanagari partners.

| Role | Latin | Devanagari (`/hi`) | Notes |
|---|---|---|---|
| Display / headings | **Libre Caslon Text** 400/700 | **Tiro Devanagari Hindi** | Classic, sturdy serif close to the mockup |
| Body / UI | **Mukta** 400/500/600 | **Mukta** (same family covers Devanagari) | One family for both scripts |

Self-host trimmed WOFF2 with `next/font/local` and `font-display: swap`, and ship only the unicode
ranges each locale renders. Devanagari files load only on `/hi`. `₹`, `–`, `→` and `’` must be in the
Latin subset; a build check should fail on any uncovered character (web-performance rule).

**Type scale** (fluid with `clamp`, mobile → desktop):

| Token | Size | Line height | Family / weight | Example in mockup |
|---|---|---|---|---|
| `display` | `clamp(2.5rem, 5vw, 3.75rem)` | 1.05 | Serif 700 | "Discover Magh Mela" |
| `h1` | `clamp(2.25rem, 4vw, 3rem)` | 1.1 | Serif 700 | "Experience. Understand. Participate." |
| `h2` | `clamp(1.875rem, 3vw, 2.5rem)` | 1.1 | Serif 700 | "The many worlds of Magh Mela" |
| `h3` | `clamp(1.375rem, 2vw, 1.75rem)` | 1.2 | Serif 700 | Card titles, "People of the Mela" |
| `h4` | `1.125rem` | 1.25 | Serif 600 | Quick-access labels |
| `eyebrow` | `0.75rem`, tracking `0.25em`, uppercase | 1.2 | Sans 600 | "EXPLORE MAGH MELA" |
| `body-lg` | `1.0625rem` | 1.55 | Sans 400 | Hero subtitle |
| `body` | `0.9375rem` | 1.55 | Sans 400 | Section text |
| `small` | `0.8125rem` | 1.45 | Sans 400 | Card descriptions, Plan-visit subtitles |
| `label` | `0.875rem` | 1.2 | Sans 500 | Buttons, nav |

The Hindi line height is +0.1 on every role because Devanagari matras need the room.

### 3.5 Spacing, grid, radius, elevation

- **Container:** `max-width: 1400px`, side padding `20px` (mobile) / `32px` (tablet) / `56px` (desktop).
- **Grid:** 12 columns, 24 px gutter on desktop. 4 columns on mobile.
- **Section rhythm:** `56px` vertical on desktop, `40px` on mobile. Bands (interest band, closing banner) are full-bleed.
- **Spacing scale:** Tailwind default (4 px base).
- **Radius:** cards `12px` (`rounded-xl`); chips, buttons, text links styled as buttons and the search box `8px` (`rounded-lg`). **No pill-shaped buttons or links** (owner decision 2026-12-06). Square icon-only buttons (`size-11`), avatars, map pins, dots and the toggle switch stay circular (`50%`).
- **Elevation:** almost flat. Image cards use `shadow-[0_8px_24px_-12px_rgb(43_26_18/.35)]`. Paper panels use a 1 px `--line` border instead of a shadow.
- **Dividers:** 1 px `--line` verticals between quick-access items, calendar stats and plan-visit items. On the green band they are `white/30`.

### 3.6 Imagery
- Golden-hour, warm-graded photos. Wide shots for places, close portraits for people.
- Every photo card has a **bottom scrim** (`linear-gradient(to top, rgb(20 12 6/.8), transparent 60%)`). The mockup tints it green on the world cards; this tint is optional.
- The hero has a **left-side scrim** so the white text passes contrast on any slide.
- **Aspect ratios:** hero 16:5 desktop / 4:5 mobile; world cards 4:3 (landscape, as in the mockup); interest thumbnails 4:3; story portrait 4:5; closing banner 16:4 desktop / 4:3 mobile.
- **People photos are personal data.** Identifiable portraits (saints, Kalpvasis, volunteers) need written consent or a model release, stored with the asset record. No minors' faces without parental consent. See §9.
- If AI-generated images are used as placeholders, replace them with real, licensed photographs before launch. Never present AI-generated images as real people.
- **Where photos live:** originals as full-size WebP q92 in `assets/images/` (`scripts/images/archive-originals.py` turns new PNGs into these); web masters as WebP q85 in `assets/photos/<area>/`, built by `scripts/images/optimise-photos.py` (≤ 2× display size). `next/image` serves AVIF, else WebP, at q75 (q60 only under a dark scrim, e.g. the closing banner). Guide/place/snan lead photos and their alt + caption: `lib/content/photos.ts`. Lead photo: 16:9 phone / 21:9 desktop, eager, captioned "Illustrative image." while AI-made.

### 3.7 Iconography (Hugeicons free, Stroke Rounded)

Icons are 1.5 px outline. Quick-access icons are 32 px in `--saffron-icon`; UI icons are 20 px in `currentColor`.
Check every name against `@hugeicons/core-free-icons` when building. If one doesn't exist, choose the closest free icon. Never draw an inline SVG.

| Use | Proposed icon |
|---|---|
| Search | `Search01Icon` |
| Language | `GlobeIcon` / `Globe02Icon` |
| Dropdown chevron | `ArrowDown01Icon` |
| Slider prev / next, button arrows | `ArrowLeft02Icon` / `ArrowRight02Icon` |
| Card circular arrow | `ArrowRight01Icon` inside a 32 px ring |
| Location | `Location01Icon` |
| Explore the Mela | `Compass01Icon` |
| Meet People | `UserGroupIcon` |
| Discover Traditions (lotus) | `FlowerIcon` (closest; no lotus in the free set, so check this) |
| Read Stories | `BookOpen01Icon` |
| Find Experiences | `Calendar03Icon` |
| Plan Your Visit | `Layers01Icon` |
| Stay & Accommodation | `BedIcon` |
| Getting There | `Bus01Icon` |
| Facilities & Services | `SecurityCheckIcon` / `Shield01Icon` |
| Guidelines & Tips | `InformationCircleIcon` |
| Watch story | `PlayIcon` |
| Map pins | `MapPinIcon` / `Location01Icon` |

The **hanging bells** on the calendar card, the **tent line-art** and the **logo** are illustrations (assets), not icons.

### 3.8 Logo
The owner's logo: a rising sun (saffron `#F78D15`) over three waves (forest `#093923`), next to
"माघ मेला / MAAGHMELA" with "प्रयागराज | PRAYAGRAJ" below. All versions (colour, reverse, mono, stacked,
symbol) and the favicon/app/social files are in `public/brand/` and documented in
[docs/brand/BRAND.md](../brand/BRAND.md). Never redraw or recolour it by hand: re-run the brand kit.
- Header: the colour lockup, 44 px tall (reverse when the OS is in dark mode). Footer: reverse.
- Minimum height 40 px for the full lockup (the Devanagari line gets too small below that). Below that size, use the symbol alone.

---

## 4. Home page — section by section

Order from top to bottom, with the mockup's approximate desktop height.

### 4.1 Header (64 px; the mockup shows 48 px, raised for touch)
- **Layout:** logo left · nav centre · actions right. The background is `--paper`. It is sticky, and gets a 1 px bottom border plus `backdrop-blur` after scrolling.
- **Nav (§1.1 names):** Discover ▾ (mega-menu), Sacred Sites, Mela Atlas, People, Chronicles, Living Rituals, Handbook. Labels use sans 500 in `--ink`, `text-sm` at `lg` and `0.9375rem` from `xl`, never wrapping. The active page gets a 2 px saffron underline.
- **Signature pill (≥ 1280 px):** "Snan Parva 2027" (`Calendar03Icon`, saffron hairline border on `--paper-raised`) links to `/snan-dates`. It is our one header call to action; there is no "Book" button.
- **Actions:** search icon button (opens a full-width search overlay), language switcher (`GlobeIcon` + `EN` + chevron, a menu with English / हिन्दी), and **Sign In** (forest pill, `h-9 px-5`; see the open question in §2.2).
- **Discover mega-menu:** two columns. "Worlds" has the 4 world cards as small thumbnails; "Interests" has the 6 interest links. Built on Radix NavigationMenu, so it is keyboard and screen-reader accessible.
- **Mobile (< 1024 px):** logo + search + menu button. The menu opens a full-height sheet: two pinned cards (Snan Parva Calendar, Safety Desk), then Discover, then the nav, the language choice and Sign In. The bottom bar reads Home · Snan Parva · Atlas · Handbook · Safety.

### 4.2 Hero carousel (desktop ~ 240 px tall in the mockup)
**Decision:** the mockup hero is very short. Use `min-height: clamp(420px, 42vw, 560px)` on desktop and `78svh` on mobile, so the subject and the search box both have room.

- **Content (left, max-width 560 px):**
  - Eyebrow "THE LIVING GATHERING AT PRAYAGRAJ" (white, tracking 0.3em)
  - Display heading "Discover Magh Mela" (white)
  - Subtitle "An extraordinary confluence of faith, tradition, people and a temporary living city."
  - **Search pill**: `h-12`, `--paper-raised` background, `Search01Icon`, placeholder "Search places, traditions, experiences, people…". It is a GET form to `/search`, so it works without JavaScript.
- **Bottom right:** a location tag (`Location01Icon` + "Triveni Sangam, Prayagraj", which changes per slide) and the slider control: ← `01 / 05` → with a 2 px progress bar under the counter.
- **Slides:** 5 slides. Each slide is an image + alt text + location label. The text block stays the same on every slide. Only the image and location change.
- **Behaviour:**
  - Slide 1's image is server-rendered as the **LCP element** (`preload` + `loading="eager"`, never lazy; `priority` is deprecated in Next 16). Slides 2–5 load after `load`, lazily.
  - **Decision:** autoplay every 7 s, with pause on hover/focus and a visible pause button (WCAG 2.2.2). There is no autoplay when `prefers-reduced-motion` is set. Slides cross-fade (opacity only).
  - The arrows are buttons labelled "Previous slide" / "Next slide". The region has `aria-roledescription="carousel"`, and each slide has "Slide n of 5".
- **Scrim:** `linear-gradient(90deg, rgb(20 12 6/.7) 0%, rgb(20 12 6/.35) 45%, transparent 70%)`.

### 4.3 Quick-access strip (~ 90 px)
- There are six equal columns on `--paper` with 1 px vertical dividers.
- Each item has a 32 px saffron outline icon and a two-line serif label (`h4`, `--ink`), centred. The whole cell is a link.
- Items and targets:
  - Explore the Mela → `/discover`
  - Meet People → `/people`
  - Discover Traditions → `/interests/rituals-practices`
  - Read Stories → `/stories`
  - Find Experiences → `/experiences`
  - Plan Your Visit → `/plan`
- **Hover:** the icon lifts 2 px and the label gets a saffron underline.
- **Mobile:** a 3 × 2 grid with no vertical dividers and a hairline grid instead. Tap targets are at least 48 px.

### 4.3a Countdown strip "The Sangam is calling" (added 2026-12-07, slimmed 2026-12-08)
- **One slim strip, not a section** (owner: "minimum height"): about 160 px on desktop, about 300 px on phones. Night band (`--forest-deep` mixed 38 % with black), hairline borders top and bottom, a soft saffron aura behind the clock.
- **≥ 1280 px, one row:** title block (saffron eyebrow "MAGH MELA {year}" with rule, serif h3-size H2, one status line) · split-flap clock · next snan chip + "Snan Parva Calendar" button (`inverse`, `sm`) with the provisional note under them (25rem column). **768–1279 px:** title + clock, then a row with the note, chip and button. **< 768 px:** everything centred and stacked.
- **Clock:** one split-flap card per digit (darker top half, hinge line), saffron colons, small uppercase unit labels; `dir="ltr"` in RTL languages. A small round pause button sits after the seconds (44 px hit area).
- **Snan rail:** six 8 px dots on a hairline under the clock (links with name + date in `title` and for screen readers); past dots saffron, the next one pings; the line fills up to today. The chip names the next snan day.
- **Data:** opening date and snan days only from `lib/content/edition.ts`; the countdown targets 00:00 IST. Strip hidden while the dates are `null`.
- **Motion** (§7): a changed digit flips down from the hinge; colons blink; aura breathes; next dot pings; rail fills on scroll. Loops stop with the pause button and while off screen; none with reduced motion.

### 4.4 "The many worlds of Magh Mela" (~ 200 px)
- **Desktop:** the intro column takes 3 of 12 columns and the 4 world cards take 9.
- **Intro:** the eyebrow "EXPLORE MAGH MELA" followed by a 40 px saffron rule, the H2, body text ("From the sacred Sangam to the vibrant Mela City…"), and a **primary pill** "Explore the Mela →". Faint tent and flag line-art sits behind the bottom-left at 10–15 % opacity (decorative, `aria-hidden`).
- **World card** (`WorldCard`):
  - 4:3 image with `rounded-xl`, a bottom scrim, a serif `h3` title in white, a 2–3 line description in `white/85`, and a 32 px circular arrow button at the bottom right.
  - Cards: Triveni Sangam, Kalpvas, Akharas, Mela City.
  - The whole card is one link, so the arrow is part of it and not a separate tab stop.
  - Hover: the image scales to 1.04 with `transform` and the arrow ring fills white.
- **Tablet:** the intro sits above a 2 × 2 grid. **Mobile:** the intro is followed by a horizontal scroll-snap row (cards 78 % wide, with the next one peeking in).

### 4.5 Explore by Interest band (redesigned 2026-12-08)
- Full-bleed brand band (`--forest-deep`, "brand band" in the saffron palettes) with the faint river ripple (`mm-waves`).
- **Heading:** the serif "Explore by / Interest" in white (first line `white/80`), with a short `white/50` rule under it.
- **Six photo tiles** (`InterestBand`), each a link:
  - 4:3 photo (16:10 at 640–1023 px), `rounded-xl`, `ring-white/15`;
  - bottom scrim (`rgb(20 12 6 / .85 → 0)`) under a white serif label and a 32 px ring arrow;
  - the number 01–06 on a small dark chip at the top, so it reads on any photo.
- The photos are decorative (`alt=""`): the label names the link.
- **Hover:** the tile lifts 4 px and the photo zooms 6 % inside its frame. The focus outline is white.
- **Layout:**
  - below 640 px, the tiles scroll sideways with snap (78 % wide);
  - 2 columns from 640 px, 3 from 1024 px;
  - from 1280 px, the heading takes 3 of 12 columns beside a 3 × 2 grid.
- Labels come from `home.interests` in every language file: no other text, so nothing new to translate.
- Photo masters are 720 px wide (`scripts/images/optimise-photos.py`) and load lazily (below the fold).
- Links:
  - Spiritual Journeys, Rituals & Practices, Culture & Arts and Sacred Geography → `/interests/<slug>`;
  - People & Communities → `/people`;
  - The Mela City → `/discover/mela-city`.

### 4.5a A day at the Mela (pinned scroll story; added 2026-12-06)
- A dark band (`maroon` mixed 45 % with black) with an eyebrow, the H2 "From the first dip to the last lamp" and one intro line. It is followed by **five moments**: before sunrise (first dip), morning (boats among the gulls), midday (katha in the camps), sunset (pontoon bridges) and evening (aarti and floating lamps). Each moment has a time label, an `h3` and one sentence. The photos are decorative (`alt=""`), because the caption describes the scene.
- **With motion:** a 460vh tall section whose stage sticks to the screen (`100dvh`, minus the bottom tab bar below `lg`). Each moment gets 20 % of the scroll. Its photo fades in over the previous one and settles from a 1.12 zoom, its caption rises in and out, and a saffron "sun" line fills along the bottom from dawn to dusk.
- **Without motion** (reduced motion or no scroll timelines): the same markup is a 1 / 2 / 3-column grid of 16:10 photo cards with captions below. `sizes` follows the same media query.
- Placed after the interest band, before the feature trio. Text lives in `home.day` in every language file.

### 4.6 Feature trio (~ 150 px)
Three cards in a 5 / 4 / 5 column split, all `rounded-xl`.

**a) Featured Story** (`FeaturedStoryCard`, `--maroon`):
- Eyebrow "FEATURED STORY". The mockup says "FEATUORED"; **fix the typo**.
- H3 "People of the Mela", 3 lines of text, and a 40 px white circular play button with "Watch Story (5:24)".
- A portrait photo fills the right 50 % and fades into the maroon on its left edge.
- **Video:** use a click-to-load facade. The video loads only after the user presses play, in a dialog with captions (subtitles) and a transcript link. If the video is hosted by a third party (YouTube etc.), that counts as a tracker: use the privacy-enhanced embed and load it only after the click, as stated in the Cookie Policy.

**b) Calendar** (`MelaCalendarCard`, `--sand`):
- `Calendar03Icon`, the eyebrow "MAGH MELA 2026", the date range as serif `h3`, and a 4-stat row with dividers: Days · Key Bathing Dates · Events & Discourses · Mela Schedule. Each stat links to the matching calendar view.
- Decorative bells hang at the top right (an asset, `aria-hidden`).
- An outline pill "View Full Calendar →" links to `/calendar`.
- ⚠️ **Dates are facts, not design.** The mockup shows "13 Jan – 12 Feb, 2026" and "30 Days", which don't agree with each other (that range is 31 days counted inclusively). Do not ship these numbers. Load the dates and bathing days from content data, verified against the official Mela authority notice, and compute the day count from the dates. **Owner to supply or confirm.**
- Because the 2026 Mela will be over at launch time, the card should show the **next** Mela year from data, or a "This year's Mela has ended — see 2027 dates" state.

**c) Mela City Map** (`MapTeaserCard`, `--forest`):
- An aerial photo fills the right 60 % (pontoon bridges, sectors) with 2–3 decorative pins and a dashed route drawn over it (an asset/illustration, not interactive).
- Serif `h3` "Explore the Mela City", text "Interactive map, sectors, key places and facilities.", and a white pill "Open Map →" linking to `/map`.
- The real interactive map is code-split and loads only on `/map` (budget rule). Its map tiles come from a third-party processor, which must be listed in the Privacy Notice.

**Tablet:** story full width, then calendar + map side by side. **Mobile:** all three stacked.

### 4.7 Plan Your Visit strip (~ 80 px)
- Left: the serif `h3` "Plan Your Visit" with the small text "Everything you need for a meaningful and safe experience at Magh Mela."
- Then 4 items with vertical dividers. Each has a 28 px saffron icon, a sans 600 title and a `small` subtitle:
  - Stay & Accommodation → `/guides/stay`
  - Getting There → `/guides/getting-there`
  - Facilities & Services → `/guides/facilities`
  - Guidelines & Tips → `/guides/guidelines`
- Right: a forest pill "Complete Visitor Guide →" linking to `/plan`.
- **Mobile:** the heading on top, a 2 × 2 grid of items, then a full-width button.

### 4.8 Closing banner (~ 100 px; **Decision:** 240–320 px)
- A full-bleed photo of tents at dusk with flags, under a 55 % dark scrim.
- Centred: the serif `h1` "Experience. Understand. Participate." in white, and the subtitle "Be part of one of the world's most remarkable living gatherings."
- **Decision:** add an optional secondary CTA (outline-white pill "Start planning →" to `/plan`), so the banner leads somewhere.

### 4.9 Footer (not in the mockup; required)
On `--forest-deep`, with text in `--forest-ink`.
- **Row 1:** reverse logo and the line "A considered companion to Magh Mela at Triveni Sangam…" · link columns: **The Mela** (Sacred Sites, People, Chronicles, Living Rituals, The Kalpvas Vow), **Plan your yatra** (Snan Parva Calendar, Mela Atlas, Journey to Prayagraj, Mela Etiquette & Packing, Pilgrim’s Handbook, Safety Desk), **Trust & privacy** (Privacy Notice, Terms of Service, Cookie Policy, rights & grievances, Hindi notices). About (About us, Contact, Press) joins when those pages exist.
- **Row 2:** **Cookie preferences** (button; reopens the banner) · **Make a privacy request** · **Grievance Officer** (name and email from config) · language switcher · theme toggle.
- **Row 3:** © year, organisation name (from config), and the notice versions.
- Any credit or disclaimer about the official Mela authority goes here as well. Unless the owner confirms the site is official, say plainly that it is an **independent guide**.

---

## 5. Component inventory

| Component | Kind | Notes |
|---|---|---|
| `SiteHeader`, `MainNav`, `DiscoverMegaMenu`, `MobileNavSheet` | Server + small client island | Radix NavigationMenu / Dialog |
| `LanguageSwitcher` | Client | Dialog of all 23 languages; keeps the path; remembers the choice in `mm_lang` |
| `SearchPill`, `SearchOverlay` | Server form + client overlay | GET `/search` |
| `HeroCarousel` | Client island around a server-rendered first slide | The LCP image comes from the server |
| `QuickAccessGrid` / `QuickAccessItem` | Server | |
| `SectionIntro` | Server | eyebrow + h2 + body + CTA |
| `Eyebrow` | Server | Optional trailing rule |
| `WorldCard` | Server | Image card with scrim and arrow ring |
| `InterestBand` / `InterestChip` | Server | |
| `DayAtTheMela` | Server | Pinned scroll story (§4.5a); CSS only, static grid fallback |
| `MelaCountdown` + `CountdownBoard` | Server + client island | Countdown strip (§4.3a); the clock runs only in the browser, on screen, unpaused |
| `MarigoldPetals` | Server markup in the hero | Decorative CSS petals; hidden with reduced motion; pause with the slideshow |
| `FeaturedStoryCard` + `VideoFacade` | Server + client facade | Video loads on click |
| `MelaCalendarCard` / `StatItem` | Server | Data-driven dates |
| `MapTeaserCard` | Server | |
| `PlanVisitStrip` / `PlanVisitItem` | Server | |
| `ClosingBanner` | Server | |
| `SiteFooter` | Server | Legal links and the cookie-preferences trigger |
| `CookieBanner` | Client | §9 |
| `Button` | Server | Variants: `primary` (forest), `secondary` (outline ink), `inverse` (white on dark), `ghost-inverse` (outline white); sizes `sm`/`md`/`lg`; optional trailing arrow |
| `IconButton` | Server | Round; `aria-label` required |
| `Section`, `Container` | Server | Spacing and container tokens |
| `SisterSiteCard` | Server | "From our sister site" card at the end of a guide article (AstroGaon); disclosed, one per page, off unless `FEATURE_SISTER_LINKS=true`. See `docs/features/sister-site-links.md` |
| `StoryArticle`, `StoryHero`, `FactTiles`, `ChipNav`, `ChapterTitle`, `SwipeCards` | Server | Profile "story" layout (People, Akharas): photo or colour hero, icon fact tiles, sticky chapter chips, numbered chapters, swipe rows. See `docs/features/story-pages.md` |

**Button spec:** rounded rectangle, `rounded-lg` (8 px), never a pill. `md` is `h-10 px-5`, `label` type and an 8 px icon gap. The focus ring is a 2 px offset in `--saffron-icon`. Disabled is 50 % opacity with no pointer events. The trailing arrow moves 2 px right on hover.

Default to Server Components. Only the carousel, menus, search overlay, video facade, language/theme switches and cookie banner ship JavaScript.

---

## 6. Responsive behaviour

| Breakpoint | Width | Key changes |
|---|---|---|
| `base` | 320–639 | Mobile nav sheet; hero 78svh with portrait crop; quick-access 3 × 2; worlds and interests scroll horizontally; trio stacked; plan items 2 × 2 |
| `sm` | ≥ 640 | Same layout with wider gutters |
| `md` | ≥ 768 | Worlds 2 × 2; trio becomes story + (calendar \| map) |
| `lg` | ≥ 1024 | Full header nav; intro + 4 world cards; interest band in one row |
| `xl` | ≥ 1280 | The mockup layout |
| `2xl` | ≥ 1536 | Content capped at 1400 px; bands and photos stay full-bleed |

It must work at **320 px** with no horizontal scroll on the page. Horizontal rows scroll inside themselves and show a visible scrollbar on focus.

---

## 7. Motion

**Decision (owner, 2026-12-06):** the landing page is an *animated* page — scroll reveals, parallax and one pinned scroll story — built with **CSS only** (scroll-driven animations, no JS animation library). All of it lives in `app/motion.css` (`mm-*` classes).

- **Allowed:**
  - Cross-fades, 2–4 % image scale on hover, 2 px arrow nudges.
  - **Scroll reveals** (rise / slide-in / pop, staggered with `--i`), tied to scroll position.
  - **Parallax:** hero depth layers (copy rises and fades, photo drifts and zooms slower); photos drifting inside card frames; the closing-banner photo moving slower than the page.
  - **Pinned scroll story:** "A day at the Mela" (§4.5a), at most one per page.
  - **Scroll-linked details:** page progress bar, bells swinging, map pins dropping and rippling, section titles rising word by word (`SplitWords`), eyebrow rules drawing out, trio cards tipping up (`rotateX` with perspective), icons hopping in, a light sweep across key buttons.
  - **Hero load-in:** eyebrow, title, text and search arrive once, staggered (0.8 s).
  - **Hover:** cards lift 4 px; photos zoom 4–10 % inside a clipping frame (a zooming photo must always sit in an `overflow-hidden` frame).
  - **Countdown strip (§4.3a):** split-flap digits flip on change, colons blink, the aura behind the clock breathes and the next snan dot pings. Its loops stop with the strip's own pause button and while it is off screen.
  - **Hero ambience:** a slow Ken Burns zoom (1 → 1.06) and drifting marigold petals. These are the only time-based loops and both stop with the slideshow's pause button (WCAG 2.2.2).
- Only `transform` and `opacity` are animated (hover utilities use the separate `translate`/`scale` properties, so they combine).
- **Durations:** 150 ms for hovers and 400–700 ms for the slide fade, with `cubic-bezier(.2,.7,.2,1)`. Scroll effects follow the scroll, so they have no duration.
- **Progressive enhancement:** everything that hides or moves content sits inside `@media (prefers-reduced-motion: no-preference)` **and** `@supports (animation-timeline: view())`. Without them, the page is complete and static: nothing is hidden, the day story is a card grid, and there are no petals.
- **`prefers-reduced-motion`:** no autoplay, no reveal, no parallax, no pinning, no petals and no image scaling.
- Never animate `filter: blur()` on large elements, never take over scrolling (no smooth-scroll libraries), and never hide content again once it has been revealed.
- Never put the hero's LCP image behind opacity: the depth layer transforms it only.

---

## 8. Accessibility (WCAG 2.2 AA)

- Use the contrast pairs in §3.2 only. Text over photos always has a scrim. Check every hero slide, because the scrim must work on the brightest one.
- **Landmarks:** `header`, `nav`, `main`, `footer`. There is one `h1` per page: on the home page it is the hero "Discover Magh Mela", and the closing banner heading becomes an `h2` styled as `h1`.
- Every interactive item can be reached by keyboard and shows a visible focus ring. Tap targets are at least 44 × 44.
- **Images:** meaningful images get alt text from CMS data; decorative art gets `alt=""` and `aria-hidden`.
- Icon-only buttons (search, arrows, play, pause, language) have `aria-label`. Decorative icons get `aria-hidden`.
- Videos have captions and a transcript. The carousel pauses on focus.
- `lang="hi"` on the Hindi pages, and `lang` on mixed-language snippets.

---

## 9. Compliance pieces the design must include (DPDP Act 2023 / Rules 2025)

The mockup leaves these out, but the project's global rules make them part of the foundation. Design them **before** feature pages.

1. **Cookie banner** (fixed bottom overlay, so it causes no layout shift):
   - The body text says which cookie categories are used.
   - **Reject all** and **Accept all** buttons have the same size and weight. **Customize** opens per-category switches, and optional categories are off by default.
   - Closing the banner counts as reject.
   - It uses the site's tokens (`--paper-raised` card, forest primary, outline secondary).
2. The **Cookie preferences** link in the footer on every page reopens the banner.
3. **Legal pages** (`/legal/privacy`, `/legal/terms`, `/legal/cookies`) use an editorial reading layout: a 68-character measure, a sticky table of contents on desktop, and the version and last-updated date at the top. They come in English and Hindi.
4. **Privacy request** and **Grievance** forms are simple single-column forms with server validation, plus a confirmation screen that gives the acknowledgement timeline.
5. **If Sign In ships:** the sign-up screen has an unticked consent checkbox with links to the Terms and Privacy Notice; one-tap sign-in shows "By continuing you agree to…". The account area has a "Your consents" screen with switches and history, plus account deletion.
6. **People content:** a consent or release record for each identifiable person shown, and a takedown request link on every People and Story page.
7. **No tracker before consent:** analytics, video embeds, map tiles and chat widgets load only after the matching category is accepted, or after the user clicks (the video facade).

> The legal texts need a lawyer's review. This document is not legal advice. Company name, address
> and Grievance Officer details come from config; the owner must supply them.

---

## 10. Performance budget (home page)

| Metric (p75, mobile 4G) | Target |
|---|---|
| LCP (hero slide 1) | ≤ 2.5 s (aim for 2.0 s) |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |
| Initial JS | ≤ 170 KB compressed |
| First-render DOM | ≤ ~1,000 nodes |

- **Images:** AVIF/WebP through `next/image`, with `sizes` set per component. Source images are at most 2× the largest display size, and `deviceSizes` is trimmed to the widest source. Everything below the hero is lazy.
- **Fonts:** subset as in §3.4, with at most 2 Latin font files on the critical path.
- Below-the-fold sections get `content-visibility: auto` with `contain-intrinsic-size` set in the design from the start.
- The interactive map, video player and search overlay are split out of the home bundle.
- Lighthouse CI on `/`, `/places/[slug]` and `/stories/[slug]`: performance ≥ 90.

---

## 11. Content model (what the design needs from data)

| Entity | Fields used by the design |
|---|---|
| `HeroSlide` | image, alt, focal point, location label, order |
| `World` | slug, title, short description, card image, alt |
| `Interest` | slug, label, thumbnail, alt |
| `Story` | slug, title, excerpt, portrait, video URL and duration, captions file, featured flag |
| `MelaEdition` | year, start date, end date, bathing days [{date, name}], events count, published source/notice |
| `Guide` | slug, title, subtitle, icon key, body |
| `Person` (People) | slug, name, role, portrait, consent record ID, story links |

All copy exists in `en` and `hi`. Dates are stored as ISO dates and formatted per locale.

---

## 12. Tailwind v4 token starter (for `app/globals.css`)

```css
@import "tailwindcss";

@theme {
  --color-paper: #FAF4EA;
  --color-paper-raised: #FFFBF4;
  --color-sand: #F3E6D3;
  --color-line: #E3D5C1;
  --color-ink: #2B1A12;
  --color-ink-muted: #5C4535;
  --color-ink-subtle: #7A6352;
  --color-forest: #1F4D36;
  --color-forest-deep: #17402D;
  --color-forest-ink: #E8DCC8;
  --color-saffron: #D98A2B;        /* decorative only */
  --color-saffron-icon: #B8692A;   /* icons on paper */
  --color-saffron-text: #A0561C;   /* eyebrow text */
  --color-maroon: #4A2A1E;

  --font-serif: var(--font-caslon), var(--font-tiro), Georgia, serif;
  --font-sans: var(--font-mukta), system-ui, sans-serif;

  --radius-card: 0.75rem;
  --ease-mela: cubic-bezier(.2,.7,.2,1);
}

@custom-variant dark (&:where(.dark, .dark *));
/* the dark overrides from §3.3 go in a .dark { ... } block that redefines the same variables */
```

---

## 13. Issues found in the mockup and the decisions taken

| # | Mockup issue | Decision |
|---|---|---|
| 1 | Typo "FEATUORED STORY" | Fixed: "FEATURED STORY" |
| 2 | Dates "13 Jan – 12 Feb, 2026" and "30 Days" don't agree, and aren't verified | Read from verified data; compute the day count; owner to confirm |
| 3 | Saffron text and icons fail contrast on ivory | Separate `saffron-text` and `saffron-icon` tokens |
| 4 | Hero is too short for search + subject on smaller screens | Hero gets a `clamp` min-height; mobile uses a portrait crop |
| 5 | Header is 48 px, small for touch | 64 px |
| 6 | No footer, legal links or cookie banner | Added (§4.9, §9) |
| 7 | Carousel has no pause control | Pause button, and no autoplay with reduced motion |
| 8 | Purpose of "Sign In" unknown | Hidden until a signed-in feature exists (owner to decide) |
| 9 | Lotus icon isn't in the Hugeicons free set | Use the closest free icon (`FlowerIcon`) after checking |
| 10 | Closing banner has no action | Optional "Start planning →" CTA |
| 11 | Photos look AI-generated and show identifiable people | Real licensed photos with consent records before launch |

---

## 14. Owner to-do (needed before building the visuals)

- [ ] Logo in SVG (colour, reverse, mono).
- [ ] Real photography or licences, plus consent/releases for identifiable people.
- [ ] Verified Mela dates and bathing days (with the source notice) for the year shown.
- [ ] Organisation name, address, Grievance Officer name/email/phone, support email.
- [ ] Whether the site is official or an independent guide (affects footer wording).
- [ ] Whether Sign In is in v1, and what it is for.
- [ ] Map tile provider and video host choice (both are third-party processors).
- [ ] Mobile mockups. This doc defines the mobile layout, but a visual pass is recommended.
