# People section (`/people`): what it should contain

**Status:** MVP built 2026-12-06 (hub, `/people/titles`, 10 profiles), then Kinnar Akhara, the historical figures, a hub timeline and every remaining community page the same day (34 profiles). Not built, on purpose: individual profiles and oral histories (need a consent process first), and 20th-century saints whose link to the Mela we could not source (e.g. Devraha Baba); see [docs/features/people.md](../features/people.md). The rest of §7 is still to do. Written 2026-12-06 after a review of the app and web research.
**Goal:** the site is meant to be the *encyclopedia of the Magh Mela*. The People section answers
**"Who are all these people at the Sangam, what do they do, how do I recognise them, and how do I
treat them with respect?"**, plus the people who shaped the Mela through history.

---

## 1. Ground rules (they come from the project's own rules)

1. **Communities and roles first, individuals rarely.** Most pages are about a *group* (Kalpvasis,
   Dandi sanyasis, Prayagwals, boatmen), not a named person. This is better encyclopedia content
   (it stays true year after year). It also keeps DPDP risk low.
2. **Living individuals only with written consent** (DESIGN.md §9.6, solution-plan §5 Phase 2),
   with a consent/release record ID stored on the entry, a takedown link on the page, and **no current
   office-bearers by name** (same rule as `akharas.ts`: posts change and are sometimes disputed).
3. **Historical figures are fine.** Use "tradition holds" / "sources differ" for legend and
   disputed dates. Mythic figures (Bharadwaj, Nishadraj Guh) are labelled *in tradition*, not as history.
4. **No ranking, no "most powerful saint" lists, no paid placement.** Neutral, respectful tone.
5. **No children as subjects** in text or photos. No missing-person content (solution-plan §6).
6. **Sources on every page** and `factCheck.checkedOn: null` until an editor checks it. Never cite a
   private Mela website as a source.
7. **Akharas already have their own home** (`/discover/akharas`, `lib/content/akharas*.ts`). People
   pages link there. They don't copy it.
8. **No Mela dates or sector numbers typed into People text.** They come from `edition.ts` / map data.

---

## 2. The five groups (the hub's filter chips)

### A. Sacred orders and ascetics: *who the saints are*

| Page (slug) | What it covers | Why it matters for the Magh Mela |
|---|---|---|
| `kalpvasis` | The month-long vow-keepers: who they are (mostly families from eastern UP, Bihar, MP villages, many elderly), daily routine, rules, the 12-year Kalpvas tradition, their relationship with the Prayagwal | **Magh Mela is the Kalpvasis' Mela.** Link to `/discover/kalpvas` for the vow itself; this page is about the *people* |
| `dandi-sanyasis` | Brahmin sanyasis who carry the *danda* (staff), Shankara lineage, the **Dandibada** camp, their rules (staff never touches the ground, etc., to be verified) | Dandibada is one of the traditional main camps of the Magh Mela |
| `acharyabada` | The camp of Vaishnava *acharyas*: the four sampradayas (Ramanuja/Sri, Nimbarka, Madhva, Vallabha/Vishnuswami) and Ramanandi acharyas, tilak marks | One of the traditional main camps |
| `khak-chowk` | Vaishnava *virakt* (renunciant) saints and *khalsas*, link to the three Vaishnava akharas and Swami Balanand | One of the traditional main camps |
| `naga-sadhus` | Who they are, initiation, ash and *jata*, why they are naked, warrior history. Note that big Naga processions are mainly a **Kumbh** feature | Top search topic; visitors expect them and need the Kumbh vs Magh difference |
| `shankaracharyas` | The institution: four (or five) *peeths*, how they relate to Dashnamis and Dandis, their camps at the Mela. **No claims about who the current rightful holder is** (disputed) | Shankaracharya camps are a Magh Mela fixture |
| `kinnar-akhara` | Transgender community order (2015), link with Juna | Strong public interest; must be written respectfully |
| `women-ascetics` | Sanyasinis, Mai Bada / women's wings (verify Magh Mela presence) | A gap in most Mela writing |
| `udasins` | Udasin sadhus (Sri Chand), link to their akharas | Completes the three traditions |
| `kathavachaks-and-pravachan` | Storytellers, Bhagwat/Ram katha, discourse pandals, how to attend | Most of what a visitor *does* at a camp |

### B. Keepers of the Sangam: *hereditary local communities*

| Page | What it covers |
|---|---|
| `prayagwals` (teerth purohits / pandas) | Hereditary priests of Prayag. **Vahi/pothi** genealogy registers that record families for generations, the **nishaan flags** on tall bamboo poles (each family's own symbol), the *takhat* (platform), how they settle Kalpvasis, how to find *your* family's purohit, how to spot a genuine one, fair dakshina expectations. They are said to have hosted Shivaji in 1666 (tradition, per the 2013 official Kumbh site) |
| `boatmen-nishad` | Nishad/Mallah boat community, the Nishadraj Guh legend (Shringverpur), licensing, life jackets, official fare chart, unions, livelihood, Siberian gull season |
| `ghat-barbers-and-mundan` | Barbers at the Sangam: *mundan*, *veni daan* (women's hair offering), shraddh-related tonsure |
| `sangam-traders` | Flower/diya sellers, *prasad*, sindoor, rudraksha, Ganga-jal cans, *tilak* painters: what is fair to pay, what is a scam |
| `daraganj-jhusi-arail` | Neighbourhoods and villages whose land and lives the Mela touches every year (Daraganj ghats, Jhusi ashrams, Arail) |

### C. The people who build and run the tent city

| Page | What it covers |
|---|---|
| `mela-administration` | Prayagraj Mela Pradhikaran, Mela Adhikari, sectors, how land is allotted (akharas → Dandibada, Acharyabada, Khak Chowk, Prayagwals → other institutions). **Roles only, no names** |
| `sanitation-workers` | The ~3,500 sanitation workers of 2026 (official figure), their work, hours, how visitors can help (don't litter the river, use the toilets) |
| `police-water-police-rescue` | Mela police, **jal police**, divers, NDRF/SDRF, fire, watchtowers, lost-and-found. Links to the Safety Desk (`/help`) for numbers |
| `tent-and-bridge-builders` | Tent makers, pontoon-bridge (PWD) crews, electricians: the "city built in weeks" |
| `doctors-and-volunteers` | Mela hospitals, volunteer groups, student "Mela mitra" helpers, bhandara organisers |

### D. Pilgrims: *who comes and why*

| Page | What it covers |
|---|---|
| `pilgrims-and-yatris` | Day pilgrims on snan days, who travels and how, the elderly, women travelling together, rural vs urban pilgrims |
| `travellers-photographers-researchers` | Foreign/Indian travellers, photographers (photo ethics: ask before you shoot sadhus and bathers), researchers. Links to Etiquette |

### E. Through history: *people who shaped or described the Mela*

Each one gets a short page (`/people/<slug>`) with *connection to Prayag*, *what they did or wrote*,
*how sure we are*, and *sources*.

| Person | Connection | Certainty label |
|---|---|---|
| Rishi Bharadwaj | Ashram at Prayag; in the Ramcharitmanas, sages gather there in Magh | Tradition / scripture |
| Yajnavalkya | Stays on after Magh to talk with Bharadwaj (Ramcharitmanas, Bal Kand) | Scripture |
| Nishadraj Guh | Ferries Ram across the Ganga near Shringverpur; the boatmen's pride | Legend |
| Harshavardhana | Held his five-yearly charity assembly at Prayag (643 CE), giving away his wealth | History (via Xuanzang) |
| Xuanzang (Hiuen Tsang) | Chinese pilgrim; the earliest eyewitness account of a great gathering at the confluence | History. Don't claim Harsha "started the Kumbh" |
| Adi Shankaracharya | Dashnami order behind Dandis and the Shaiva akharas | Tradition for dates |
| Swami Ramananda | Ramanandi tradition; traditionally said to be born in Prayag | Sources differ |
| Goswami Tulsidas | His verse about the Sun in Makar in Magh and all coming to Tirthraj is *the* Magh Mela line; describes the Mela as annual | Scripture/literature |
| Akbar | Built the fort at the Sangam (Akshayvat inside), named the city Ilahabad | History |
| Mark Twain | Visited Allahabad in early 1896 and described the yearly fair at the confluence (*Following the Equator*, 1897) | History. **Check whether it was the Magh Mela, not a Kumbh** before writing |
| Madan Mohan Malaviya | 1924 satyagraha at the Sangam | History. **Details (cause, Nehru's part) still to verify** |
| 20th-century saints associated with the Mela (e.g. Devraha Baba, Prabhudatt Brahmachari of Jhusi, Swami Karpatri) | Each needs sources before inclusion | Verify each one |

---

## 3. Pages and routes

| Route | Page | Contents |
|---|---|---|
| `/people` | **Hub** | Lead paragraph; filter chips A–E; card grid; **"Who's who at a glance"** visual guide; **"Who to go to for what"** table; history timeline strip; glossary teaser; sources/corrections note |
| `/people/[slug]` | **Community / role profile** | Template in §4 |
| `/people/[slug]` (kind `historical`) | **Historical figure** | Same template with "Life and times", "Connection to Prayag", "How sure are we" |
| `/people/titles` | **Glossary of titles and terms** | Mahant, Shri Mahant, Mahamandaleshwar, Acharya Mahamandaleshwar, Jagadguru, Peethadhishwar, Thanapati, Kotwal, Bhandari, Pujari, Sant/Sadhu/Sanyasi/Bairagi/Udasin/Naga, Guru-shishya, Deeksha, Dhuni, Danda, Jata, Tilak types. Each with Hindi, a one-line meaning and the order it belongs to |
| `/people/who-to-ask` (or a hub section) | **Who to go to for what** | Family priest for shraddh/pind daan → Prayagwal; boat → licensed boatman + fare chart; lost person → police lost-and-found (Safety Desk); discourse → camp's notice board; medical → Mela hospital |
| later, Phase 4 | **Voices of the Mela** (oral histories) | First-person stories with recorded consent per person. Lives under Chronicles (`/stories`) and is linked from People |

### "Who's who at a glance" (the most useful block for a first-time visitor)

A visual card set (illustrations or consented photos) showing how to recognise each group:
saffron vs white vs ash, **danda** (Dandi), **tilak** shapes (Shaiva three lines vs Vaishnava U/Y marks),
*rudraksha* vs *tulsi* beads, matted hair, **Prayagwal flags**, Kalpvasi white clothing and straw
bedding, boatmen's licence badge and life jackets. One line each on **how to greet them respectfully**
and **what not to do** (don't touch a sadhu's danda or dhuni, ask before photographing, don't give money
to aggressive "sadhus", don't hand over cash for "special puja" without a known purohit).

---

## 4. Profile page template (one `Person` record → one page)

1. **Header:** name (EN + Hindi + transliteration), group chip, one-sentence summary.
2. **At a glance box:** also known as · tradition/community · where to find them at the Mela (camp
   name / zone, from map data) · when they are present (whole Mela / snan days / Kalpvas month) ·
   how to recognise them · related akhara/order.
3. **Lead:** direct answer to "Who are the X?" (AI-search and featured-snippet ready).
4. **Sections:** Who they are → History and origins → Role at the Magh Mela → Daily life / a day in
   their life → Beliefs, symbols and dress → How to meet them respectfully (do / don't) → Kumbh vs Magh
   Mela difference (where relevant) → Myths and facts.
5. **FAQs** (FAQPage only if the answers are on the page).
6. **Related:** places (Sangam, Akshayvat, Bade Hanuman…), rituals (Living Rituals), snan days, akhara pages, Kalpvas.
7. **Sources + fact-check stamp** (existing `FactCheck` component).
8. **Photo credit + consent note + "Request a correction or takedown"** link (grievance form).

### Data model (extends `lib/content/types.ts`)

```ts
type PersonKind = "community" | "role" | "historical" | "individual";
type PeopleGroup = "sacred-orders" | "keepers-of-sangam" | "mela-city" | "pilgrims" | "history";

type PersonEntry = {
  slug: string; kind: PersonKind; group: PeopleGroup;
  name: string; nameHi: string; summary: string; lead: string;
  glance: { alsoKnownAs?: string; tradition?: string; whereAtMela?: string;
            whenPresent?: string; recognise?: string; lifeDates?: string /* historical */ };
  certainty?: "history" | "tradition" | "legend" | "scripture"; // historical only
  sections: Section[]; faqs: Faq[]; sources: Source[];
  related: RelatedLink[]; akharaSlugs?: string[]; placeSlugs?: string[];
  portrait?: { image: StaticImageData; alt: string; credit: string; consentRecordId?: string };
  consentRecordId?: string; // REQUIRED when kind === "individual"; CI fails without it
  updated: string; factCheck: FactCheck;
};
```

`pnpm check:content` gets new rules: every `individual` has a `consentRecordId`; every portrait of an
identifiable person has one; no entry contains a date pattern (dates come from `edition.ts`); every
internal link resolves.

---

## 5. SEO and structured data

- **Search demand this answers:** "who are kalpvasi", "dandi swami kaun hote hain", "prayagwal panda",
  "naga sadhu magh mela", "kinnar akhara", "mahamandaleshwar meaning", "teerth purohit vahi", "sangam boat fare".
- Hub: `CollectionPage` + `ItemList`. Community pages: `Article` (+ `FAQPage` where it applies).
  Glossary: `DefinedTermSet` / `DefinedTerm`. Historical figures: `Person` schema (birth/death only if sourced).
  **No `Person` schema for living individuals.**
- Hindi names in headings and meta (people search in Hindi). Internal links in both directions:
  akhara pages ↔ People, Kalpvas ↔ Kalpvasis, Places ↔ who you meet there.

## 6. DPDP and safety checklist for this section

- Text about communities: no personal data. Photos: real, licensed, with a release per identifiable
  face (G-01); no minors; no Kalpvasi faces without consent (elderly, often unaware of internet use).
- Individual profiles (Phase 2+): consent form (purpose, where shown, retention, withdrawal), consent
  record stored, takedown within a stated time, notices + cookie registry updated if a form or embed is added.
- Contact details: only **official** institution numbers, behind a "show" action (solution-plan §8
  scraping risk). Never personal mobile numbers of saints or purohits.
- Scam warnings (fake sadhus, fake pandas, boat overcharging) are written about *patterns*, never
  naming an individual.

## 7. Build order

1. **MVP (12 pages):** hub, `/people/titles`, Kalpvasis, Prayagwals, Dandi sanyasis, Acharyabada,
   Khak Chowk, Naga sadhus, Shankaracharyas, boatmen, sanitation workers, police/water police/rescue.
2. **Next:** Kinnar Akhara, women ascetics, Udasins, kathavachaks, barbers, traders, Mela administration,
   builders, pilgrims, travellers; history pages (Bharadwaj, Harsha + Xuanzang, Tulsidas, Akbar, Twain, Malaviya).
3. **Phase 2:** consented individual profiles linked to camp locations and discourse times.
4. **Phase 4:** Voices of the Mela (oral histories) under Chronicles.
5. Each page: EN first, then Hindi (reviewed), then other languages through the existing i18n flow.

## 8. Facts still to verify before writing

- Whether Twain's 1896 visit was a Magh Mela year (Prayag Kumbh years around then were 1894/1906; check).
- Malaviya 1924: the cause (bathing restriction at the Sangam?), date, whether Nehru took part.
- Dandi rules (staff never touching the ground, etc.) and Dandibada's position in the Mela layout.
- Whether Mai Bada / women's camps run at the Magh Mela, not only at the Kumbh.
- The list of 20th-century saints linked to the Mela (each needs a sourced connection).
- Kalpvasi numbers: news figures vary (e.g. "around five lakh" quoted by an aarti samiti in 2026). Quote only with source and year.
- Magh Mela 2027 dates differ between websites. **Use `edition.ts` only** (official notice).

## 9. Research sources used for this plan

- Wikipedia: [Magh Mela](https://en.wikipedia.org/wiki/Magh_Mela), [Prayag Kumbh Mela](https://en.wikipedia.org/wiki/Prayag_Kumbh_Mela), [History of Prayagraj](https://en.wikipedia.org/wiki/History_of_Prayagraj), [Swami Balanand](https://en.wikipedia.org/wiki/Swami_Balanand), [Following the Equator](https://en.wikipedia.org/wiki/Following_the_Equator)
- Official: [Kumbh 2013 site, Tirth Purohit & Prayagwal](http://kumbhmelaallahabad.gov.in/english/tirth_purohit_prayagwal.html), [Maha Kumbh 2025, Spiritual Gurus](https://kumbh.gov.in/en/spiritualgurus), [All India Radio: Magh Mela 2026 begins](https://www.newsonair.gov.in/magh-mela-begins-at-prayagraj-sangam-with-paush-purnima-holy-bath), [Indian Culture portal: Harshavardhana](https://www.indianculture.gov.in/legendary-figures-of-india/kings-and-queens/title=Harshavardhana/nid=3002146)
- Academic: Mishra & Saxena, [Socio-religious narratives of Kalpwasis](http://efcsindia.in/EasternAnthropologist/EA77-1&2/5-Bhagyashree%20Mishra.pdf) (*Eastern Anthropologist*). Lists Acharya bada, Dandi bada, Khak chowk and Prayagwals as the Magh Mela's main groups
- News (secondary): [Hindustan Times 2020 via PressReader, land for seers and Prayagwal Sabha](https://www.pressreader.com/india/hindustan-times-east-up/20201106/281629602788442), [Swarajya: allotment order](https://swarajyamag.com/uttar-pradesh/prayagraj-mahakumbh-up-government-completes-land-allotment-for-akharas-shifts-focus-to-conclave-in-delhi-and-mela-galleries), [Organiser: Prayagraj pandas and flags](https://organiser.org/2024/12/20/270082/bharat/prayagraj-pandas-performing-rituals-for-salvation-at-the-heart-of-maha-kumbh-2025/), [The Wire: boatmen](https://m.thewire.in/article/rights/kumbh-prayagraj-boatmen-without-work-mafia), [Deccan Herald: boat fares](https://www.deccanherald.com/amp/story/india%2Futtar-pradesh%2Fmaha-kumbh-mela-administration-hikes-boat-fare-by-50-3325598), [Tribune: Magh Mela 2026 staffing](https://www.tribuneindia.com/news/uttar-pradesh/magh-mela-2026-to-host-12-15-crore-pilgrims-says-up-cm-preparation-in-full-swing/amp), [Devdiscourse: Magh Purnima 2026](https://www.devdiscourse.com/article/law-order/3789578-magh-purnima-around-210-crore-devotees-take-holy-dip-in-ganga-at-prayagraj)
- Primary text: Mark Twain, *Following the Equator* ([Project Gutenberg](https://www.gutenberg.org/files/2895/old/orig2895-h/p6.htm)); [Malaviya Mission life sketch](http://www.malaviyamission.org/AboutMahamana/LifeSketch-Detail.php?id=7)

Secondary sources are leads, not citations. An editor should confirm each fact against a primary or
official source before it is published (G-18).
