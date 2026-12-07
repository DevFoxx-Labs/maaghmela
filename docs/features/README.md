# Features

| Feature | What it does | Last updated |
|---|---|---|
| [Brand identity](brand-identity.md) | Owner's logo in header/footer, favicon, PWA icons, link-preview image, social/store/trademark files | 2026-12-06 |
| [Legal pages & cookie consent](legal-and-consent.md) | Versioned Privacy / Terms / Cookie / Rights notices in English and Hindi, `/api/legal`, cookie banner and Cookie preferences driven by one cookie registry | 2026-12-06 |
| [Home page](home-page.md) | Landing page: hero with search, quick links, the four "worlds", interests, story/calendar/map cards, visit planning; generated photos with a phone/desktop hero; CSS scroll animation, parallax, marigold petals and the pinned "A day at the Mela" story | 2026-12-06 |
| [SEO & Search Console](seo-and-search-console.md) | Canonicals, titles, hreflang, share images, robots/noindex safety switch, sitemap with lastmod, JSON-LD (WebSite, Article, Event, places), Google/Bing verification, `pnpm check:seo` | 2026-12-06 |
| [Visitor guides](visitor-guides.md) | Snan dates (+6 snan pages, countdown, calendar), Kalpvas, how to reach, dos & don'ts, Help & SOS with share-location, places + "near me", mobile bottom tab bar, Call/WhatsApp (env-gated), guides index with photo cards, lead photos on every guide, sitemap/robots | 2026-12-06 |
| [The Akharas](discover-akharas.md) | Long overview of the akharas (history, 13 orders, ranks, Naga sadhus, Amrit Snan, Magh Mela vs Kumbh, camp etiquette) plus one page per akhara at `/discover/akharas/<slug>` | 2026-12-06 |
| [People of the Mela](people.md) | `/people` hub (who's who, who to go to), 22 community/role profiles and 12 historical figures at `/people/<slug>` in five groups, a timeline, `/people/titles` glossary; no living individuals by name | 2026-12-06 |
| [Story pages](story-pages.md) | Visual layout for People and Akhara profiles, the People hub and the Akharas overview: hero, fact tiles, sticky chapter chips, numbered chapters, timeline steps, folded long text, courtesy and question cards, tables as cards, swipe rows | 2026-12-07 |
| [Mela map](mela-map.md) | Self-hosted OpenStreetMap map of the Mela area: Sangam, ghats, temples, stations, filters, "where am I", save **My camp** with distance + direction, share with family; list works without the map | 2026-12-06 |
| [Site navigation & voice](site-navigation-and-voice.md) | Our own premium names for every section (Sacred Sites, Mela Atlas, Snan Parva Calendar, Pilgrim’s Handbook, Safety Desk…) from one file, used by header, footer, phone menu, bottom bar and guide links | 2026-12-06 |
| [Colour palettes](colour-palettes.md) | Five site palettes (classic green + four saffron: Kesariya, Triveni, Geru & Sindoor, Ujjwal Bhagwa) picked with the `SITE_PALETTE` env var; WCAG AA checked by `pnpm check:theme` | 2026-12-06 |
| [Discover, interests, Chronicles & more](discover-and-chronicles.md) | `/discover` hub, The Mela City, four interest pages, Chronicles (3 stories), Living Rituals, Mela calendar, Camps & Stays, On-Ground Essentials: every page the menus link to now exists | 2026-12-07 |
| [Site search](site-search.md) | `/search`: static page, index built from the content registry, matched in the browser (English + Hindi names), `noindex` | 2026-12-07 |
| [Languages](languages.md) | English + all 22 Eighth-Schedule languages: 🌐 switcher, remembered choice (`mm_lang`), translated menus/home/cookie texts, RTL for Urdu/Kashmiri/Sindhi, per-script fonts, `noindex` until reviewed, `pnpm check:i18n` | 2026-12-06 |
