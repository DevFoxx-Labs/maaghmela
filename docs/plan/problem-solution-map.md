# Magh Mela: problem-by-problem solution plan

_Written 2026-12-07 · Status: **draft for the owner's decisions** (§8)_

**Who this is for:** the owner and the team. It answers two questions:

1. **For each of the 249 problems** in [docs/mela-problems.md](../mela-problems.md), how does this system solve it, which feature does that, and where are we today?
2. **How do we get there** in the 39 days before Magh Mela 2027 opens (15 Jan 2027), during the Mela, and after it?

It reads with the two plans written on 2026-12-06 and does not repeat them:

| Document | Answers |
|---|---|
| [solution-plan.md](solution-plan.md) | *What* we build and *why*: 12 systems, architecture, what we won't build, research, DPDP/security, metrics |
| [implementation-plan.md](implementation-plan.md) | *How* each piece is built: work packages **F1–F5** and **WP-01 … WP-35** with files, tests and "done when" |
| **this document** | *Which problem* each piece solves, the *status today*, the *gaps* in the earlier plans and the *re-baselined schedule* |

---

## 0. The plan on one page

- **249 problems in 17 categories (A–Q), every one mapped (§3).** The split:
  - **209 (84 %)** we solve or reduce by informing, finding, coordinating or verifying: 24 built, 75 partly built, 110 planned.
  - **17 (7 %)** we route to the official body that fixes them: Mela Seva, 112, police lost-and-found, Rail Madad, CEIR.
  - **23 (9 %)** are physical or administrative (roads, lighting, waste-water, queues). For those we only inform, and later pass anonymous aggregated feedback to the administration.
- **Today (2026-12-07)** only **24 problems are fully built**. They are mostly in *awareness* and *discovery* (A, J, N), because that is what we have built so far. The **P0 safety problems** (D, G, H, I, offline) are mostly still *planned*, and they are the ones that matter most on a snan day.
- **The single biggest risk is time, not technology.** No Phase-0 foundation or safety work package (F1–F4, WP-01 to WP-05) has started yet. There are 39 days to opening and 61 days to Mauni Amavasya (6 Feb, provisional).
- **Recommendation:** commit the current pages, then **freeze new content pages** and spend the next five weeks on the offline, lost-person, family-card, facilities and Hindi work in §6. If that work is late, add a second developer rather than cut it.
- **This review added six small work packages** (§4) for problems the earlier plans left without an owner: a "who to call / where to report" page, a fair-price guide, phrase cards, a responsible-pilgrim guide, family-friendly tags, and text versions of announcements.

---

## 1. How the system solves problems: nine building blocks

The 249 problems are solved by **nine reusable building blocks**. Each is built once and used by many screens. This is how one small team can cover a problem list this long without building 12 separate apps.

| # | Building block | What it does | Solves problems of type | Built? |
|---|---|---|---|---|
| **B1** | **Trusted knowledge base** | Every fact has a source, a "checked on" date and an expiry date, and is tied to one edition. The UI shows "Official · checked 12 Jan", "Provisional" or "Not yet published". Expired facts hide themselves. (F3 `Sourced` model; `lib/content/edition.ts` already does this for dates.) | Inform, Verify (A, N03–N04, N11, N13, C18, O11) | 🟡 dates only; F3 planned |
| **B2** | **Offline essential pack** | The site installs to the phone (PWA). Help, lost-person steps, the family card, snan dates, facilities and the map shell are saved on the phone. "Save Mela map" downloads the map tiles. There's a printed fallback as well. (WP-01, WP-10) | Works with no signal (D14–D15, I16, N05–N06) | ⬜ |
| **B3** | **Find near me** | One facility data layer covers toilets, water, medical, police, Khoya-Paya, parking, bridges, cloakrooms, changing rooms and baby care. It appears as a list, as map layers, in "near me", in accessibility filters and on sector posters. (WP-05, WP-08, WP-12) | Find (B06, D01–D11, E04–E06, F05–F06, G01, H01–H03, I04–I05, K04–K06, K11) | 🟡 map + places near me built; facility data ⬜ |
| **B4** | **On-phone personal tools** | My camp, the family card, meeting points, Plan my visit and the medical note. All stay **on the phone**; nothing is sent to our server. (WP-03, WP-15; My camp is built) | Coordinate (I01–I03, K01–K02, K15, H10, H14, N09, Q05) | 🟡 My camp built |
| **B5** | **Official-channel router** | A "Who to call, where to report" layer. It takes people in one tap to 112, the Mela control room, Khoya-Paya, Mela Seva, 1098, 1090/181, 14567, 1930, Rail Madad and CEIR (to block a lost phone). We never run our own complaint desk or missing-person database. (WP-02 + new **N-1**) | Route a report (C06–C09, G03–G04, G08, G10, G12, I06, I08, I12, P02, P09) | 🟡 national numbers built; Mela numbers + Mela Seva ⬜ |
| **B6** | **Updates desk** | Official announcements (closures, diversions, alerts, helpline changes) carry a source, a time and an "until" time. The newest urgent item shows as a banner on Help, Map and snan pages. (WP-07, WP-13) | Current info (B05, B13, I15, I18, M02, M07, M09, N04, N10, Q06) | 🟡 Page, banner, API and feed built 2026-12-18; no updates or editor yet (G-40) |
| **B7** | **Verified directory** | Listings for stays, events, bhandaras, institutions, vendors and guides. Each has verification levels (*listed → documents checked → visited this edition*), a report button, takedown and expiry. (WP-25, WP-26, WP-30, WP-31; needs the Phase 2 backend) | Verify, Connect (C01–C04, C11–C15, E13–E16, F02–F03, J03–J07, J11–J13, L) | ⬜ Phase 2–3 |
| **B8** | **Knowledge & archive** | Long-form, sourced pages on traditions, akharas, people, history and stories, then oral histories and a media archive with consent. | Preserve, Inform (A01, A04–A07, J01–J02, J08–J10, J15–J18, N14–N15, Q10) | ✅ largely built |
| **B9** | **Research loop** | `problems.csv`, field interviews and observation during the Mela, usability tests and a post-visit survey. These re-rank what we build next. (WP-18, WP-28) | Validation for all categories; O10, Q12 | ⬜ |

Two rules cut across every block: **Hindi with English** for every P0 page (WP-04), and **simple for a first-time smartphone user** (big buttons, icons plus words, works at 320 px).

### Two journeys end to end

**A child is separated at the ghat on Mauni Amavasya (no mobile data):**

```mermaid
flowchart LR
  A[Before the trip:<br/>parent makes family cards<br/>B4 · on the phone, printed] --> B[Card in the child's pocket:<br/>parent's number, camp, meeting point,<br/>QR to /help/lost]
  B --> C[Separation]
  C --> D[Parent opens the saved site offline<br/>B2 · 'Someone is lost']
  D --> E[Step 1: go to the meeting point<br/>Step 2: nearest Khoya-Paya on the map B3<br/>Step 3: call control room / 112 B5<br/>Step 4: ask for an announcement]
  C --> F[Child shows card to police /<br/>volunteer → calls the parent]
  E --> G[Reunited through the official<br/>lost-and-found, not our database]
  F --> G
```

**Finding a toilet, water and a changing room after a dip (weak signal):** open the installed site → Essentials → filter "women" + "wheelchair" → the nearest 3 are listed with distance and "verified 2 h ago" (B1 + B3) → walk using the saved map (B2) → if the toilet is dirty or has no water, "Report to Mela Seva" (B5).

---

## 2. Status today (2026-12-07)

**Built and live in the codebase:** home; Discover; Mela City (sectors, bridges, who runs the city); 13 akharas plus an overview; Kalpvas; 34 People profiles and a titles glossary; 8 sacred sites with "near me"; `/map` (self-hosted OSM, "where am I", **My camp**, share with family); 6 snan pages (provisional, countdown, `.ics`); `/calendar`; how to reach; dos & don'ts with crowd safety and a packing list; Help & SOS (national numbers, share location, lost-person advice, safe bathing, fraud); an **Essentials guide** (medical, water/toilets, lost-and-found, food, luggage, accessibility, as text only); **Stays guide** (types of stay, booking safely, winter comfort); 12 Living Rituals; Spiritual Journeys and Rituals pages; Stories/Chronicles including the history; static `/search`; EN + HI legal pages and the cookie banner; site menus in 23 languages.

> The 2026-12-07 pages (calendar, discover, mela-city, experiences, stays, essentials, interests, stories, search) are still **uncommitted**. Commit them first (§6, day 1).

**Not started from the Phase 0 plan:** F1 CI, F2 CSP, F3 sourced-fact model, F4 JS budget, WP-01 offline, WP-02 lost flow v2, WP-03 family card, WP-04 Hindi guide texts, WP-05 facility data layer, WP-06 snan-day crowd plan, WP-07 updates page, WP-10 posters. **WP-09 (before-you-pay stay guide) is effectively done** as the "Booking safely" section of `/guides/stay`. It now only needs a review and the Hindi text.

**Progress since (2026-12-22):** Weeks 1–5 done (F1–F3, WP-01 to WP-05). Wave B: **WP-07** updates page, urgent banner, API and feed built 2026-12-18. **WP-06** snan-day plan sections (EN + HI) and the cold-wave box built 2026-12-22. Both show honest "not yet announced" states until official notices come (G-40, G-42). **WP-10** pocket help card + A4/A3 help poster built 2026-12-22; per-sector posters wait for WP-08 (G-43). **F4** measured and gated 2026-12-22: 156–164 KB on key pages, `/map` 174 KB as a named exception (G-24, owner decision). **WP-13** runbook, CI deploy-freeze guard and fallback page built 2026-12-23; roles and hosting setup are owner tasks (G-44). Next: WP-08 when the official layout is out; owner tasks before 10 Jan.

**Blocked on official sources (owner, G-17, G-22):** Mela control-room and Khoya-Paya numbers, the 2027 sector/facility layout, the snan-day traffic plan, official snan dates, and the official Mela Seva link and number.

---

## 3. Problem-by-problem map

**Status:** ✅ built (may still need a fact-check or Hindi) · 🟡 partly built · ⬜ planned · ↗ we route to the official owner · ✖ physical/administrative, not ours (we only inform).
**When:** **A** = Wave A, by 10 Jan · **B** = Wave B, by 31 Jan · **1** = during the Mela (15 Jan – 6 Mar) · **2** = Mar–Aug 2027 · **3** = Sep–Dec 2027 · **4** = 2028+.
**Block** refers to §1. **WP** refers to [implementation-plan.md](implementation-plan.md); **N-x** refers to §4 of this document.

### A. Awareness, information and preparation

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| A01 | Don't understand Magh Mela | Discover, Mela City and home explain what, where, when and why | `/discover`, `/discover/mela-city` | B8 | ✅ | — |
| A02 | No single reliable source | One site with every fact sourced and dated; official links beside it | F3 FactStamp | B1 | 🟡 | A |
| A03 | Wrong or outdated bathing dates | Dates only from `edition.ts`; "provisional" label until the official notice | `/snan-dates`, G-17 | B1 | 🟡 | A (blocked on notice) |
| A04 | Snan days hard to understand | One page per snan day: meaning, rituals, date, countdown, calendar file | `/snan-dates/*` | B8 | ✅ | — |
| A05 | No calendar of religious activities | Snan days and Mela dates are on `/calendar`; events (pravachan, aarti, bhandara) come with WP-26 | `/calendar`, WP-26 | B1, B7 | 🟡 | 2 |
| A06 | Kalpvas rules unclear | Kalpvas guide: disciplines, a day, how to arrange, what to bring | `/discover/kalpvas` | B8 | ✅ | — |
| A07 | Bathing rituals unexplained | Rituals & Practices and the snan-day pages | `/interests/*`, snan pages | B8 | ✅ | — |
| A08 | Can't tell authentic information | FactStamp on every fact; official-source-only rule; corrections shown openly | F3, WP-13 | B1 | ⬜ | A |
| A09 | No Hindi or regional languages | Menus in 23 languages; P0 guide texts in reviewed Hindi | WP-04, G-25 | — | 🟡 | A |
| A10 | No first-timer checklist | Packing list and dos & don'ts exist; Plan my visit makes a personal checklist | `/guides/guidelines`, WP-15 | B4 | 🟡 | 1 |
| A11 | No guidance for elderly, children, disabled | Accessibility section and Kalpvas health exist; the planner's "who is coming" step and accessible routes come later | Essentials, WP-15, WP-27 | B4 | 🟡 | 1–2 |
| A12 | Cold wave unclear | Packing list and winter comfort exist; official cold-wave alerts go on the updates page | `/guides/stay`, WP-07 | B6 | 🟡 | B |
| A13 | No guide to local religious places | 8 sacred sites, 13 akharas, Living Rituals; more places in Phase 2 | `/places`, `/discover/akharas` | B8 | ✅ | — |
| A14 | Which activities suit families | "Family-friendly / elderly-friendly" tags on experiences and places | **N-5** | B8 | ⬜ | 1 |
| A15 | Rules and prohibited activities unclear | Dos & don'ts exist; official per-snan-day rules come in WP-06 | `/guides/guidelines`, WP-06 | B1 | 🟡 | B |

### B. Travel and transportation

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| B01 | Which railway station | Station-by-station guidance (fact-check G-18) | `/guides/getting-there` | B8 | ✅ | — |
| B02 | Special trains unclear | Link to NTES / IRCTC / 139; official special-train notices on the updates page | getting-there, WP-07 | B5, B6 | 🟡 ↗ | B |
| B03 | Which bus station | Bus stands and UPSRTC guidance | getting-there | B8 | ✅ | — |
| B04 | Traffic congestion | Not ours to fix; snan-day travel advice ("expect to walk") | getting-there | — | ✖ | — |
| B05 | Diversions and restrictions | Official diversions on the updates page and in the snan-day plan | WP-06, WP-07 | B6 | ⬜ | B |
| B06 | Parking hard to find | Parking as a facility kind: list, map layer and near me (official layout) | WP-05, WP-08 | B3 | ⬜ | B |
| B07 | Parking far away | Walking time from each parking area to the ghats | WP-06, WP-27 | B3 | ⬜ | B–2 |
| B08 | No last-mile information | Local transport section exists; drawn routes come in WP-27 | getting-there, WP-27 | B3 | 🟡 | 2 |
| B09 | Unreliable autos and taxis, overcharging | Official fare charts and prepaid booths; "agree the fare first"; licensed operators later | **N-2**, WP-31 | B1, B7 | ⬜ | B, 3 |
| B10 | Long walks for the elderly | "Expect to walk" exists; rest points and accessible routes come later | WP-05, WP-27 | B3 | 🟡 | 2 |
| B11 | Families with luggage | Luggage advice exists; cloakrooms as a facility kind | Essentials, WP-05 | B3 | 🟡 | B |
| B12 | Pontoon bridges confusing | Mela City explains them; a bridge layer and open/closed status come later | WP-08, WP-29 | B3, B6 | 🟡 | B, 3 |
| B13 | No real-time congestion | We publish **no own crowd estimates** (solution-plan §6); official alerts only | WP-07 | B6 | ↗ | B |
| B14 | Accessible transport | Official e-cart and wheelchair provisions once published | WP-06 | B1 | ⬜ | B |
| B15 | Departure congestion after snan days | "Getting back" section on every snan page | WP-06 | B1 | ⬜ | B |

### C. Accommodation and Kalpvas arrangements

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| C01 | Finding accommodation | Types-of-stay guide exists; the verified directory comes in Phase 2 | `/guides/stay`, WP-25 | B7 | 🟡 | 2 |
| C02 | Can't compare camps | Listings with facilities side by side | WP-25 | B7 | ⬜ | 2 |
| C03 | Unclear pricing | "What to ask" is in the guide; listings show price ranges | stay guide, WP-25 | B7 | 🟡 | 2 |
| C04 | Is the provider genuine? | "Booking safely" red flags exist; verification levels come later | stay guide, WP-25 | B7 | 🟡 | 2 |
| C05 | Nothing free on peak dates | Book-early advice and city alternatives; supply is not ours | stay guide | — | 🟡 ✖ | — |
| C06 | Tent not ready on arrival | Report to the operator or Mela Seva; "arrival readiness" history on listings later | **N-1**, WP-29 | B5 | ↗ | A, 3 |
| C07 | No electricity connection | Report to Mela Seva (441 power complaints in 2026) | **N-1** | B5 | ↗ | A |
| C08 | Inconsistent drinking water | Report to Mela Seva; water points list | **N-1**, WP-05 | B5, B3 | ↗ | A |
| C09 | Poor camp sanitation | Report to Mela Seva | **N-1** | B5 | ↗ | A |
| C10 | No information on bathrooms | The guide text exists; facility data comes next | Essentials, WP-05 | B3 | 🟡 | B |
| C11 | No family-friendly stays | "Family" filter on listings | WP-25 | B7 | ⬜ | 2 |
| C12 | No safe stays for women alone | Tips plus 1090/181; a "women-safe" filter only after an on-site check | stay guide, WP-25 | B7, B5 | 🟡 | 2 |
| C13 | Hard for elderly and disabled visitors | Accessibility filter on listings | WP-25 | B7 | ⬜ | 2 |
| C14 | No luggage storage | Cloakrooms as a facility kind | WP-05 | B3 | ⬜ | B |
| C15 | Unclear cancellation and refunds | "Get it in writing" advice exists; listings show the policy up front | stay guide, WP-25 | B7 | 🟡 | 2 |
| C16 | Can't locate a camp | **My camp** is built (your own camp); "Find any camp" comes later | `/map`, WP-27 | B4, B3 | 🟡 | 2 |
| C17 | Not enough heating | Winter-comfort advice exists; a "heating" filter on listings | stay guide, WP-25 | B7 | 🟡 | 2 |
| C18 | Layouts change every year | Edition-scoped data with expiry, plus field verification during the Mela | F3, WP-12 | B1 | ⬜ | A, 1 |

### D. Navigation and finding places

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| D01 | Finding the right sector | Mela City explains sectors; a sector layer comes from the official layout | WP-08 | B3 | 🟡 | B |
| D02 | Finding own tent | **My camp**: save once, then distance and direction | `/map` | B4 | ✅ | — |
| D03 | Nearest Sangam ghat | Places near me (coordinates approximate, G-20) | `/places` | B3 | ✅ | — |
| D04 | The correct ghat | "Which ghats are open" per snan day; Know your ghat pages | WP-06, WP-16 | B1 | ⬜ | B, 1 |
| D05 | Toilets and drinking water | Facility list, near me and map layers | WP-05 | B3 | ⬜ | A shell / B data |
| D06 | Medical facilities | Medical text exists; facility data comes next | WP-05 | B3 | 🟡 | B |
| D07 | Police and help centres | Police posts and help desks as facility kinds | WP-05 | B3 | ⬜ | B |
| D08 | Temporary road layout | Mela City explains it; official map loaded in WP-08 | WP-08 | B3 | 🟡 | B |
| D09 | Which bridges are open | Bridge layer, updates page, then live status | WP-08, WP-07, WP-29 | B3, B6 | ⬜ | B, 3 |
| D10 | Temples and ashrams nearby | Sacred sites on the map, with near me | `/map`, `/places` | B3 | ✅ | — |
| D11 | Food and shops | Food text exists; food courts in WP-17; vendors in WP-31 | Essentials, WP-17 | B3 | 🟡 | 1, 3 |
| D12 | Signboards hard to see | Physical, not ours; our QR posters per sector help | WP-10 | B2 | ✖ ⬜ | B |
| D13 | Language barriers asking directions | "Show this screen" phrase cards in Hindi and English | **N-3** | B4 | ⬜ | 1 |
| D14 | GPS inaccurate among tents | Show the accuracy circle; give directions by landmark and sector number, not only GPS | `/map`, WP-27 | B3 | 🟡 | 2 |
| D15 | No internet | Offline essential pack plus saved map | WP-01 | B2 | ⬜ | A |

### E. Holy bathing and religious experiences

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| E01 | Which bathing ghat | Open ghats per snan day; Know your ghat | WP-06, WP-16 | B1 | ⬜ | B, 1 |
| E02 | Route to the bathing area | Official one-way routes, then drawn routes | WP-06, WP-27 | B3 | ⬜ | B, 2 |
| E03 | Crowds near bathing areas | Crowd-safety advice exists; official ghat plan; crowd control is not ours | guidelines, WP-06 | B1 | 🟡 | B |
| E04 | No changing rooms | Show where they are (facility kind); building them is not ours | WP-05 | B3 | ⬜ | B |
| E05 | Changing rooms not clean | Report to Mela Seva | **N-1** | B5 | ↗ | A |
| E06 | Nowhere safe for belongings | Cloakrooms as a facility kind; luggage advice exists | WP-05 | B3 | 🟡 | B |
| E07 | No bathing assistance | Safe-bathing advice exists; official water-police and assistance points | help, WP-06 | B1 | 🟡 | B |
| E08 | Elderly can't reach the water | Safe-bathing advice; an "elderly and wheelchair" section per snan day | WP-06 | B1 | 🟡 | B |
| E09 | Children separated | Lost-person advice exists; lost flow v2 and family card | WP-02, WP-03 | B4, B5 | 🟡 | A |
| E10 | Water depth and safe zones unclear | Generic safety advice exists; **official** safe-zone information only | help, WP-16 | B1 | 🟡 | 1 |
| E11 | Best time to bathe | The ritual time comes from the panchang (labelled provisional); **no own crowd-timing claims** | snan pages | B1 | 🟡 | — |
| E12 | Rituals before and after bathing | Rituals & Practices; audio in Hindi later | `/interests/*` | B8 | ✅ | — |
| E13 | Finding priests | Teerth purohit / Prayagwal pages explain who to go to; verified listings later | `/people/*`, WP-26 | B8, B7 | 🟡 | 2 |
| E14 | Unclear charges for services | "Agree before the ritual" plus official rates where they exist; price guide from field survey | **N-2** | B1 | ⬜ | B, 3 |
| E15 | Are practitioners authentic? | People pages explain the registers and lineages; verification in WP-26 | `/people/*`, WP-26 | B8, B7 | 🟡 | 2 |
| E16 | Finding spiritual events | Experiences exist; the event explorer comes in WP-26 | `/experiences`, WP-26 | B7 | 🟡 | 2 |
| E17 | No access for disabled people | Accessibility text exists; accessible-ghat information | Essentials, WP-16 | B1 | 🟡 | 1 |
| E18 | Water quality unknown | Link the official pollution-board bulletin only | WP-16 | B5 | ⬜ ↗ | 1 |

### F. Food, drinking water and daily necessities

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| F01 | Hygienic food | Food tips exist; official food courts | Essentials, WP-17 | B3 | 🟡 | 1 |
| F02 | Where bhandaras are | Experiences explains bhandaras; finder with verified organisers later | WP-26 | B7 | 🟡 | 2 |
| F03 | Bhandara timings | Posts expire at their end time | WP-26 | B7 | ⬜ | 2 |
| F04 | Affordable meals | Official food courts and government kitchens | WP-17 | B3 | ⬜ | 1 |
| F05 | Clean drinking water | Water points (facility kind); report problems to Mela Seva | WP-05, N-1 | B3, B5 | ⬜ | B |
| F06 | Water refill points | Same water-point layer | WP-05 | B3 | ⬜ | B |
| F07 | Dietary restrictions | Filter on food points (sattvik, no onion-garlic, Jain) | WP-17 | B3 | ⬜ | 1 |
| F08 | No food late at night | "Open late" filter | WP-17 | B3 | ⬜ | 1 |
| F09 | Overpriced essentials | Fair-price guide from a field price survey (no guessing) | **N-2** | B1 | ⬜ | 1–3 |
| F10 | Milk, medicines, baby products | Pharmacy and baby-care facility kinds | WP-05 | B3 | ⬜ | B |
| F11 | Shops and markets | The markets experience exists; vendor directory later | `/experiences`, WP-31 | B7 | 🟡 | 3 |
| F12 | Food waste | Responsible-pilgrim guide; disposal is not ours | **N-4** | B8 | ⬜ ✖ | 1 |

### G. Toilets, hygiene and environment

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| G01 | Locating public toilets | Toilet layer, near me | WP-05 | B3 | ⬜ | B |
| G02 | Long queues | Not ours | — | — | ✖ | — |
| G03 | Dirty toilets | Report to Mela Seva (549 sanitation complaints in 2026) | **N-1** | B5 | ↗ | A |
| G04 | No water in toilets | Report to Mela Seva | **N-1** | B5 | ↗ | A |
| G05 | Too few women's toilets | "Women" filter shows the ones that exist; aggregate feedback to the administration | WP-05, WP-29 | B3, B9 | ⬜ ✖ | B, 3 |
| G06 | No accessible toilets | "Wheelchair" filter | WP-05 | B3 | ⬜ | B |
| G07 | No changing or bathing facilities | Facility kinds | WP-05 | B3 | ⬜ | B |
| G08 | Overflowing bins | Report to Mela Seva | **N-1** | B5 | ↗ | A |
| G09 | Waste not segregated | Responsible-pilgrim guide | **N-4** | B8 | ⬜ ✖ | 1 |
| G10 | Waste near ghats | Report, plus the guide | N-1, N-4 | B5 | ↗ | A, 1 |
| G11 | Low environmental awareness | Responsible-pilgrim guide | **N-4** | B8 | ⬜ | 1 |
| G12 | Hard to report sanitation problems | One tap to Mela Seva, with the category named | **N-1** | B5 | ⬜ ↗ | A |
| G13 | Waste-water management | Not ours | — | — | ✖ | — |
| G14 | Sanitation for vendors and workers | Not ours; aggregate feedback | WP-29 | B9 | ✖ | 3 |

### H. Health and medical emergencies

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| H01 | Nearest hospital | Medical section and 108 exist; hospitals as a facility kind | help, WP-05 | B3 | 🟡 | B |
| H02 | Medical camps | Facility kind from the official layout | WP-05, WP-08 | B3 | ⬜ | B |
| H03 | Ambulance access points | 108/102 exist; ambulance points layer | WP-05 | B3, B5 | 🟡 | B |
| H04 | Cold-related illness | Packing and health advice exist; official cold-wave alerts | Kalpvas, WP-06, WP-07 | B6 | 🟡 | B |
| H05 | Dehydration and exhaustion | Health advice exists | Kalpvas, Essentials | B8 | ✅ | — |
| H06 | Slips, falls, bathing injuries | Safe-bathing advice exists | help | B8 | ✅ | — |
| H07 | Getting medicines | Packing list exists; pharmacy layer | WP-05 | B3 | 🟡 | B |
| H08 | Medical services unclear | Text exists; facility data | Essentials, WP-05 | B3 | 🟡 | B |
| H09 | Medical needs across languages | Medical phrase card (symptoms, allergies) to show a doctor | **N-3** | B4 | ⬜ | 1 |
| H10 | Missing medical documents | Medical note on the family card, kept on the phone only | WP-03 | B4 | ⬜ | A |
| H11 | Blood donors in an emergency | Link to official blood banks (e-RaktKosh); **no own donor registry** | **N-1** | B5 | ↗ | A |
| H12 | Chronic illness on long stays | Kalpvas health advice; medical note | Kalpvas, WP-03 | B4 | 🟡 | A |
| H13 | Elderly mobility assistance | Accessibility text; official wheelchair and e-cart services | WP-06 | B1 | 🟡 | B |
| H14 | Family lacks emergency medical information | Family card medical note | WP-03 | B4 | ⬜ | A |

### I. Safety, security and missing persons

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| I01 | Family separated in crowds | Lost-person advice exists; lost flow v2, family card, meeting points | WP-02, WP-03 | B4, B5 | 🟡 | A |
| I02 | Children lost | 1098 exists; card in the child's pocket; "I am lost" screen | WP-02, WP-03 | B4, B5 | 🟡 | A |
| I03 | Elderly lose contact | 14567 exists; family card | WP-03 | B4 | 🟡 | A |
| I04 | Nearby police stations | Police posts as a facility kind | WP-05 | B3 | ⬜ | B |
| I05 | Where lost-and-found centres are | Khoya-Paya centres by sector (official list) | WP-02, WP-05 | B3 | ⬜ | A–B (blocked on notice) |
| I06 | Reporting a missing person | Four steps to police and Khoya-Paya; **no own database** | WP-02 | B5 | ↗ | A |
| I07 | Alerting family | Share location exists (WhatsApp); SMS fallback without data | WP-02 | B4 | 🟡 | A |
| I08 | Lost phones and documents | How to report, plus CEIR (Sanchar Saathi) to block the phone | **N-1** | B5 | ↗ | A |
| I09 | Theft and pickpocketing | Advice exists; 112 | guidelines, help | B5 | 🟡 ↗ | — |
| I10 | Unclear emergency contacts | National numbers exist; Mela numbers once official (two-person review, test call) | help, G-17 | B1, B5 | 🟡 | A |
| I11 | Harassment of women travelling alone | 1090 / 181 / 112 in one tap | help | B5 | ✅ ↗ | — |
| I12 | Reporting suspicious activity | 112 | help, N-1 | B5 | ✅ ↗ | — |
| I13 | Safe routes at night | Only official lit main roads, if published; lighting is not ours | WP-27 | B3 | ⬜ ✖ | 2 |
| I14 | Poor lighting | Not ours; aggregate feedback | WP-29 | B9 | ✖ | 3 |
| I15 | Crowd restrictions and closures | Official restrictions per snan day; urgent banner | WP-06, WP-07 | B6 | ⬜ | B |
| I16 | Emergency without internet | `tel:` links work without data; offline pack; SMS fallback | WP-01, WP-02 | B2 | 🟡 | A |
| I17 | Accessible evacuation route | Publish the official plan if released; not ours to design | WP-06 | B1 | ⬜ ✖ | B |
| I18 | Panic during sudden alerts | "If the crowd pushes" advice exists; official alert banner | guidelines, WP-07 | B6 | 🟡 | B |

### J. Religious, cultural and spiritual discovery

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| J01 | Which akharas take part | 13 akhara pages plus the overview (fact-check G-27) | `/discover/akharas` | B8 | ✅ | — |
| J02 | No akhara directory | Same | `/discover/akharas` | B8 | ✅ | — |
| J03 | Finding individual saints | Living individuals **only with consent** (owner decision pending) | WP-26, WP-30 | B7 | ⬜ | 2–3 |
| J04 | No reliable biographies | Historical figures exist; living saints only with consent | `/people/*` | B8 | 🟡 | 2 |
| J05 | Pravachan and satsang schedules | Event explorer | WP-26 | B7 | ⬜ | 2 |
| J06 | No consolidated event calendar | `/calendar` has the dates; events added in WP-26 | `/calendar`, WP-26 | B7 | 🟡 | 2 |
| J07 | Where spiritual camps are | Institution camp locations | WP-27, WP-30 | B3, B7 | ⬜ | 2–3 |
| J08 | Different traditions | Orders, akharas and Spiritual Journeys | `/people/*`, `/interests/*` | B8 | ✅ | — |
| J09 | Sanatan rituals | Rituals & Practices | `/interests/*` | B8 | ✅ | — |
| J10 | Kalpvas disciplines | Kalpvas guide | `/discover/kalpvas` | B8 | ✅ | — |
| J11 | No ashram or institution directory | Institution directory | WP-26, WP-30 | B7 | ⬜ | 2 |
| J12 | Specific pujas | Rituals explained; service discovery later | `/interests/*`, WP-26 | B8, B7 | 🟡 | 2 |
| J13 | No verified practitioner details | Verification levels | WP-26 | B7 | ⬜ | 2 |
| J14 | Discourses in an unfamiliar language | "Language" filter on events; phrase cards | WP-26, N-3 | B7 | ⬜ | 2 |
| J15 | Teachings not archived | Archive with consent and licence | Phase 4 | B8 | ⬜ | 4 |
| J16 | History of the Mela | History Chronicle and timeline | `/stories/*` | B8 | ✅ | — |
| J17 | Lesser-known experiences | 12 Living Rituals | `/experiences` | B8 | ✅ | — |
| J18 | Folklore and local traditions | Stories exist; oral histories later | `/stories`, Phase 4 | B8 | 🟡 | 4 |

### K. Family, women, children and accessibility

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| K01 | Meeting points | Advice exists; a meeting point on the family card | WP-03 | B4 | 🟡 | A |
| K02 | Family itinerary | Plan my visit (on the phone) | WP-15 | B4 | ⬜ | 1 |
| K03 | Children tired by long walks | Walking times; family-friendly tags; rest points | WP-27, N-5 | B3 | ⬜ | 1–2 |
| K04 | Baby-care facilities | Facility kind | WP-05 | B3 | ⬜ | B |
| K05 | Breastfeeding spaces | Baby-care / women filter (where official) | WP-05 | B3 | ⬜ | B |
| K06 | Clean women's washrooms | "Women" filter | WP-05 | B3 | ⬜ | B |
| K07 | Safe places for women at night | Police posts and help desks layer; 1090 | WP-05, help | B3, B5 | 🟡 | B |
| K08 | Help for pregnant women | 102 exists; medical layer | help, WP-05 | B5, B3 | 🟡 | B |
| K09 | Elderly can't walk far | Accessibility text; accessible routes | WP-27 | B3 | 🟡 | 2 |
| K10 | Wheelchairs on temporary roads | Physical, not ours; accessible-route variant | WP-27 | B3 | ✖ ⬜ | 2 |
| K11 | No resting points | Rest points / help desks as a facility kind | WP-05 | B3 | ⬜ | B |
| K12 | Signboards for visually impaired visitors | Physical, not ours; the site works with screen readers; audio pages later | WP-04+, Phase 2 | — | ✖ 🟡 | 2 |
| K13 | Hearing-impaired visitors miss announcements | Text versions of official announcements | **N-6** (in WP-07) | B6 | ⬜ | B |
| K14 | No multilingual help | 23-language menus; Hindi P0 texts; phrase cards | WP-04, N-3 | — | 🟡 | A, 1 |
| K15 | Members with different plans | Meeting point per day; family group later (opt-in) | WP-15, WP-33 | B4 | ⬜ | 1, 3 |

### L. Local commerce, vendors and service providers

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| L01 | Small vendors hard to discover | Free vendor profiles, onboarded by field volunteers | WP-31 | B7 | ⬜ | 3 |
| L02 | No shop directory | Same | WP-31 | B7 | ⬜ | 3 |
| L03 | No digital marketing | A free profile that is shareable and searchable | WP-31 | B7 | ⬜ | 3 |
| L04 | Temporary businesses not listed | Edition-scoped location on the profile | WP-31 | B7 | ⬜ | 3 |
| L05 | Language barrier with customers | "Languages spoken" on the profile | WP-31 | B7 | ⬜ | 3 |
| L06 | Digital payment information | "UPI accepted" on the profile | WP-31 | B7 | ⬜ | 3 |
| L07 | Vendors lack water and sanitation | Not ours; aggregate feedback | WP-29 | B9 | ✖ | 3 |
| L08 | No affordable worker housing | Not ours | — | — | ✖ | — |
| L09 | Locations change | Location updated per edition | WP-31 | B7 | ⬜ | 3 |
| L10 | No clear pricing | Fair-price guide; price range on profiles | N-2, WP-31 | B1, B7 | ⬜ | 1–3 |
| L11 | Religious service providers not verified | Verified profiles | WP-30, WP-31 | B7 | ⬜ | 3 |
| L12 | Artisans lack visibility | Profiles plus stories | WP-31, `/stories` | B7, B8 | ⬜ | 3 |
| L13 | Food providers can't announce availability | Bhandara posts, vendor profiles | WP-26, WP-31 | B7 | ⬜ | 2–3 |
| L14 | Finding authorised providers | Fraud guide exists; an "authorised" badge only from licence evidence | stay guide, WP-31 | B7 | 🟡 | 3 |
| L15 | No platform linking pilgrims and services | Stay directory and commerce network | WP-25, WP-31 | B7 | ⬜ | 2–3 |

### M. Local residents and the city

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| M01 | Traffic in residential areas | Not ours | — | — | ✖ | — |
| M02 | Road closures affect commuting | "City traffic today" view on the updates page | WP-07 | B6 | ⬜ | B |
| M03 | Reaching hospitals and services | City hospitals in the facility layer, plus diversions | WP-05, WP-07 | B3, B6 | ⬜ | B |
| M04 | Waste near homes | Report to Mela Seva / the city | N-1 | B5 | ↗ | A |
| M05 | Noise | Not ours | — | — | ✖ | — |
| M06 | Reaching local markets | Diversions on the updates page | WP-07 | B6 | ⬜ | B |
| M07 | Confusing diversions | Updates page | WP-07 | B6 | ⬜ | B |
| M08 | Pressure on water and power | Not ours | — | — | ✖ | — |
| M09 | Administrative changes not communicated | Re-publish official notices with source and time | WP-07 | B6 | ⬜ | B |
| M10 | Local businesses can't share operating changes | Vendor profiles | WP-31 | B7 | ⬜ | 3 |

### N. Information, communication and digital experience

| ID | Problem | How the system solves it | Where | Block | Status | When |
|---|---|---|---|---|---|---|
| N01 | Information scattered | One site, with official links beside it | whole site | B1 | 🟡 | — |
| N02 | No unified search | `/search` exists (static); events and facilities join the index when they exist | `/search`, WP-24 | — | 🟡 | 2 |
| N03 | Outdated maps | Edition-scoped data, "checked on", field verification | F3, WP-12 | B1 | ⬜ | A, 1 |
| N04 | Unverified social media | Official-only updates with source; FactStamp | WP-07, F3 | B1, B6 | ⬜ | A–B |
| N05 | Unreliable internet | Offline pack | WP-01 | B2 | ⬜ | A |
| N06 | No offline access | Offline pack plus saved map | WP-01 | B2 | ⬜ | A |
| N07 | Apps too complicated for the elderly | Big buttons, bottom tab bar, one action per screen; tested with elderly users | built UI, WP-18 | — | 🟡 | 1 |
| N08 | Poor language support | 23-language menus; Hindi P0 texts | WP-04 | — | 🟡 | A |
| N09 | No personal itinerary | Plan my visit | WP-15 | B4 | ⬜ | 1 |
| N10 | No location-specific announcements | Updates tagged by sector; opt-in SMS/WhatsApp later | WP-07, WP-34 | B6 | ⬜ | B, 3 |
| N11 | Facility availability out of date | "Verified 2 h ago"; live status later | F3, WP-29 | B1 | ⬜ | A, 3 |
| N12 | Which helpline to call | Help exists; "Who to call for what" page | help, **N-1** | B5 | 🟡 | A |
| N13 | Can't verify information providers | Verification levels | WP-25, WP-26 | B7 | ⬜ | 2 |
| N14 | No historical archive | History Chronicle exists; archive later | `/stories`, Phase 4 | B8 | 🟡 | 4 |
| N15 | Hard to discover cultural stories | Stories, People, Living Rituals | `/stories`, `/people` | B8 | ✅ | — |
| N16 | Platforms duplicate official services | Design rule: integrate and route, never copy (no own complaint desk) | solution-plan §6 | B5 | ✅ | — |

### O. Administration and infrastructure management

Most O problems belong to the administration (✖). Our contribution: **open, accurate public data** and **anonymous aggregated visitor feedback**.

| ID | Problem | How the system helps | Where | Status | When |
|---|---|---|---|---|---|
| O01 | Coordination between departments | Not ours | — | ✖ | — |
| O02 | Infrastructure not ready on time | Not ours; arrival-readiness reports later | WP-29 | ✖ | 3 |
| O03 | Monitoring facilities across sectors | Aggregated status reports by sector | WP-29 | ⬜ | 3 |
| O04 | Maintaining temporary infrastructure | Not ours | — | ✖ | — |
| O05 | Real-time complaint prioritisation | Mela Seva's job; we send people there | N-1 | ↗ | A |
| O06 | Inconsistent information across departments | One open read-only API with sources | WP-14 | ⬜ | 1 |
| O07 | Repeated complaints | Aggregate repeated reports per facility | WP-29 | ⬜ | 3 |
| O08 | Resources during surges | Not ours | — | ✖ | — |
| O09 | No consolidated public information | This site | whole site | 🟡 | — |
| O10 | Visitor satisfaction not measured | Anonymous post-visit survey; annual summary | WP-28 | ⬜ | 2 |
| O11 | Location databases out of date | Field-verified facility data, shared openly | WP-12, WP-14 | ⬜ | 1 |
| O12 | Dismantling and restoration | Not ours | — | ✖ | — |

### P. Environment and river conservation

| ID | Problem | How the system solves it | Where | Status | When |
|---|---|---|---|---|---|
| P01 | Plastic waste | Responsible-pilgrim guide: a plastic-free kit | **N-4** | ⬜ | 1 |
| P02 | Waste near riverbanks | Report to Mela Seva | N-1 | ↗ | A |
| P03 | Puja materials thrown in the river | Guide: official collection points (once published) | **N-4** | ⬜ | 1 |
| P04 | Food waste from community kitchens | Not ours | — | ✖ | — |
| P05 | Waste segregation | Guide | **N-4** | ⬜ | 1 |
| P06 | Sewage and waste-water | Not ours | — | ✖ | — |
| P07 | Pressure on river ecology | Guide; annual summary from public data | N-4, Phase 4 | ⬜ ✖ | 1, 4 |
| P08 | Low conservation awareness | Guide; shown on every snan page | **N-4** | ⬜ | 1 |
| P09 | Reporting pollution | Mela Seva / pollution-board channels | N-1 | ↗ | A |
| P10 | Restoration after the Mela | Not ours | — | ✖ | — |
| P11 | Electricity and fuel use | Not ours | — | ✖ | — |
| P12 | Little environmental education | Guide | **N-4** | ⬜ | 1 |

### Q. Departure and post-Mela experience

| ID | Problem | How the system solves it | Where | Status | When |
|---|---|---|---|---|---|
| Q01 | Correct departure point | "Getting back" section per snan day | WP-06 | ⬜ | B |
| Q02 | Long station queues | Not ours; Rail Madad 139 exists | help | ✖ ↗ | — |
| Q03 | Traffic after big snan days | Departure tips and official outbound plan | WP-06 | ⬜ | B |
| Q04 | Lost luggage and belongings | Cloakrooms; lost-and-found centres; CEIR | WP-05, N-1 | ⬜ ↗ | A–B |
| Q05 | Organising return transport | Return leg in Plan my visit | WP-15 | ⬜ | 1 |
| Q06 | Post-event transport changes | Updates page | WP-07 | ⬜ | B |
| Q07 | Photos and memories | Pilgrimage journal kept on the phone | Phase 4 | ⬜ | 4 |
| Q08 | No record of participation | Same journal (no certificates, which could be forged) | Phase 4 | ⬜ | 4 |
| Q09 | No continued connection | Year-round content; opt-in reminders | WP-34 | 🟡 | 3 |
| Q10 | No archive of annual traditions | Chronicles exist; archive later | `/stories`, Phase 4 | 🟡 | 4 |
| Q11 | Vendors vanish after the Mela | Year-round vendor profiles | WP-31 | ⬜ | 3 |
| Q12 | No visitor feedback | Paper and offline interviews in 2027; online survey later | WP-18, WP-28 | ⬜ | 1–2 |

### Coverage summary

Counted from the tables above. A row with two symbols counts under the first one.

| Status | Count | Share |
|---|---|---|
| ✅ Built | 24 | 10 % |
| 🟡 Partly built | 75 | 30 % |
| ⬜ Planned (we solve or reduce it) | 110 | 44 % |
| ↗ Routed to the official owner | 17 | 7 % |
| ✖ Not ours (we only inform) | 23 | 9 % |
| **Total** | **249** | |

"Solve or reduce" is not "fix". For G05 (too few women's toilets) we can only show where the existing ones are. That is why seven rows carry a second ✖ beside ⬜ or 🟡.

**Every problem now has an owner and a phase.** The ✖ rows are deliberate. Promising to fix a toilet queue or a road from a website would break the "honest information" principle.

---

## 4. Six new work packages from this review

These close problems that the implementation plan didn't assign. All are content or static pages: no backend, no new package, no personal data.

| WP | What | Problems | Effort | When |
|---|---|---|---|---|
| **N-1 Who to call, where to report** | A section on `/help` (and its own anchor) with one card per situation. Each card names the official channel and gives a one-tap link. Situations: emergency (112); lost person (Khoya-Paya, control room); child (1098); woman (1090/181); elderly (14567); **tent, power, water, toilet or garbage problem → Mela Seva** (official app/number, **to be supplied by the owner**); fraud (1930); lost phone (**CEIR / Sanchar Saathi** block request); train (139); blood (**e-RaktKosh**). Each card is `Sourced`. Mela-specific items say "Not yet published" until official. | C06–C09, E05, G03–G04, G08, G10, G12, H11, I06, I08, I12, M04, N12, O05, P02, P09, Q04 | 1 d + editor | **A** |
| **N-2 Fair prices & fair dealing** | Guide: agree the fare or fee before you go or before the ritual (boats, autos, priests, porters); official fare charts and prepaid booths when published; what to do if overcharged. Typical price ranges **only after the Phase 1 field survey**, with date and sample size. | B09, E14, F09, L10 | 1 d + editor (+ field survey) | **B**, ranges 1 |
| **N-3 Phrase cards** | "Show this screen" cards in Hindi and English (then regional): "I am lost, please call this number", "Where is the Khoya-Paya centre?", "I have diabetes / am allergic to …" (typed by the user, kept on the phone). Saved offline. | D13, H09, J14, K14 | 2 d | **1** |
| **N-4 Responsible pilgrim** | Plastic-free kit, where puja materials go (official collection points), segregation, river etiquette. A short box on every snan page. | F12, G09–G11, P01, P03, P05, P07–P08, P12 | 1 d + editor | **1** (Wave B if an editor is free) |
| **N-5 Family & elderly tags** | `familyFriendly` / `elderlyFriendly` / `walkingLevel` fields on experiences and places, with filter chips. | A14, K03 | 1 d | **1** |
| **N-6 Text versions of announcements** | Every official public-address message we re-publish on `/updates` gets full text in Hindi and English, and the urgent banner is screen-reader announced (`role="alert"`). | K13, I18 | in WP-07 | **B** |

---

## 5. How we achieve it: the hard problems

### 5.1 Offline (D15, I16, N05, N06): the most important technical piece
- A hand-written service worker (no package). The **essential pack** of about 3 MB per language is cached after the first visit. **"Save Mela map"** downloads about 9 MB of tiles and shows the size first.
- `tel:` and `sms:` links work without data. The "share my location" SMS fallback includes coordinates.
- Paper fallback: pocket help cards and A3 sector posters with QR codes (WP-10).
- **Test:** airplane mode on a mid-range Android and an iPhone, after one online visit. Without that test, it isn't done.

### 5.2 Accuracy (A02–A03, A08, N03–N04, N11, C18)
- `Sourced` fields on every edition fact. `check:content` fails the build when a source is missing or `validUntil` has expired.
- **Helplines and urgent updates are High risk:** an official source document, two-person review, a test call and a change-log entry.
- **During the Mela:** updates are checked at 06:00, 12:00 and 18:00, and hourly on snan days. A wrong fact is fixed within 1 hour, with a visible correction note (WP-13).

### 5.3 Lost people (I01–I07, E09, K01)
We make the **official** system faster to reach. We **do not** build a missing-person board: a public database of children's photos invites trafficking and fake-finder fraud, and it is children's data under DPDP. Instead we provide:
- the family card, made on the phone and printed;
- an "I am lost" screen;
- the four steps to Khoya-Paya;
- a meeting point per day.

### 5.4 Facilities that change every year (D, G, H, C18, O11)
1. **Shell now** (WP-05): data model, list, map layers, filters, near me, and an honest empty state.
2. **Official layout** when published (WP-08), marked `official`.
3. **Field team** during the Mela (WP-12) walks the sectors with an offline form and marks each item `field-verified` with a time.
4. The UI shows how old each check is. Anything older than 48 h during the Mela gets a warning; anything from a past edition is hidden.

### 5.5 Trust and fraud (C03–C04, C15, E13–E15, L14, N13)
- **Year 1** is guidance only: the "Booking safely" section exists, and N-2 adds fair prices.
- **Phase 2** adds verified listings with levels, a report button and takedown. There are **no payments on our platform** in year one.
- Partner Terms and a Refund notice (lawyer review) come before the first listing.

### 5.6 Hindi first (A09, N08, K14)
- Menus are already in 23 languages.
- P0 page texts get a machine-assisted draft, then a **human Hindi reviewer**, then `reviewed: true`. Order: Help, lost flow, family card, snan pages, facilities, guidelines, getting there, Kalpvas.
- The other 21 languages get Help and the lost flow only, `noindex`, until reviewed.

### 5.7 Privacy (DPDP)
Phases 0–1 put **no personal data on our server**. The family card, My camp, the plan and phrase cards stay on the phone. Each new storage key goes into `lib/consent/cookie-registry.ts` and the notices (EN + HI, version bumped, `pnpm check:legal`).

Before the first account or form in Phase 2, these must exist: the consent ledger (G-14), the rights form (G-15), retention jobs and the breach runbook (WP-22).

---

## 6. Re-baselined schedule

**Effort check:** Wave A needs about **35 developer-days** (F1–F4 = 8, N-1 = 1, WP-01 = 6, WP-02 = 4, WP-03 = 5, WP-04 = 6, WP-05 = 5). Between 8 Dec and 10 Jan there are about **28 working days** for one developer. So either:
- **(a)** add a second developer for WP-04 and WP-05 (recommended), or
- **(b)** move F4 (JS budget, 🟡 G-24) to Phase 1 and cut WP-05 to the shell only. That gets Wave A to about 29 d, with no buffer.

| Week | Dates | Developer work | Editor / owner work in parallel |
|---|---|---|---|
| 0 | 7 Dec | **Commit** the uncommitted pages; **freeze new content pages** | Owner: decisions in §8 |
| 1 | 8–13 Dec | ✅ _Done 2026-12-08:_ F1 CI + gitleaks + audit · F3 sourced-fact model + FactStamp · F2 CSP · **N-1** ([change log](../../changes/CHANGELOG.md)) | Request the official notice, helplines, layout and Mela Seva link; hire a Hindi reviewer |
| 2 | 14–20 Dec | ✅ _Done early, 2026-12-08:_ **WP-01 offline** (service worker, essential pack, save map, offline banner) ([feature doc](../features/offline-mode.md)) | Hindi translation of Help and the lost flow starts |
| 3 | 21–27 Dec | ✅ _Done early, 2026-12-08:_ **WP-02** lost flow v2 + SMS fallback · **WP-03** family card (complete, not just started) ([feature doc](../features/lost-person-and-family-card.md)) | Editor: N-2 draft, WP-06 section skeletons |
| 4 | 28 Dec – 3 Jan | ✅ _Done early, 2026-12-08:_ WP-03 finish (done in week 3) · **WP-05** facility pipeline (data waits for WP-08) · WP-04 wiring + Hindi Help ([facilities](../features/mela-facilities.md), [languages](../features/languages.md)) | Hindi review of the P0 pages |
| 5 | 4–10 Jan | ✅ _Machine part done 2026-12-08:_ WP-04 finish (all P0 pages in Hindi) · test sweep 320 px / dark / offline / Core Web Vitals ×5. **Open (people):** airplane mode on real phones, real Lighthouse, hallway tests with 5 people (2 aged 60+): [hand-test kit](../runbooks/phase0-hand-tests.md) | Print-ready pocket card |
| — | 11–14 Jan | **Deploy freeze:** content and fact fixes only | Field team briefing; live-ops runbook (WP-13) |
| Mela | 15 Jan → | **Wave B by 31 Jan:** WP-06 snan-day plans · WP-07 updates + N-6 · WP-08 official layout (the day it's published) · WP-10 posters · N-2 | Daily updates desk; field verification (WP-12); interviews (WP-18) |
| Mela | Feb – 6 Mar | WP-14 API · WP-15 Plan my visit · WP-16 Know your ghat · WP-17 food · N-3, N-4, N-5 | 115 interviews; observation at 13 location types; price survey for N-2 |
| After | Mar–Aug 2027 | Phase 2 starts with a **re-prioritisation workshop** on the research data, then backend, DPDP server pieces **first**, admin panel, directories | — |

**Critical path:** official helplines and layout (owner) → WP-02 / WP-08 → posters (WP-10). If the official layout isn't published by about 25 Jan, we ship the **honest empty state** and the official PDF link. We don't guess.

---

## 7. How we'll know it works

| Problem cluster | Measure | Target, Mela 2027 |
|---|---|---|
| Lost person (I01–I07) | Time for a first-time user to find the nearest Khoya-Paya information | ≤ 30 s (hallway test) |
| Safety facts (I10, N12) | Wrong helpline or safety facts published | **0** |
| Offline (D15, N06) | P0 pages that work in airplane mode | 100 % |
| Find (D05–D07, G01, H01) | Taps to the nearest toilet, water or medical point | ≤ 3 |
| Freshness (C18, N11, O11) | Listed facilities field-verified during the Mela | ≥ 80 % |
| Language (A09) | P0 pages with reviewed Hindi | 100 % |
| Performance | Lighthouse mobile on `/help`, `/snan-dates`, facilities (median of 5) | ≥ 90, LCP ≤ 2.5 s |
| Research (all) | Interviews; problems scored with evidence | 115; top 50 |
| Re-rank | Problems whose status or priority changed after research | Reported in the Phase 2 workshop |

Usage is measured from host/CDN aggregate counts only (WP-19). There is no tracker before consent.

---

## 8. Decisions needed from the owner

1. **Approve the re-baseline:** commit today's pages, then freeze new content pages until 10 Jan.
2. **Capacity:** option (a), a second developer for WP-04/WP-05, or option (b), move F4 and cut WP-05 to the shell (§6).
3. **Official inputs (blocking):** Mela control room and Khoya-Paya numbers, the 2027 layout, the snan-day traffic plan, official snan dates, and the **Mela Seva app link and helpline** for N-1.
4. **Approve the six new work packages** N-1 … N-6 (§4).
5. Earlier items still open in [owner-todo.md](../owner-todo.md) (2026-12-06, implementation plan): package approvals (`qrcode`, Playwright), Hindi reviewer, field team, printing budget, lawyer review.
6. **Problem database:** shall we generate `docs/research/problems.csv` now from §3 (ID, block, WP, status, phase, plus empty scoring columns) so the field team can start scoring?
