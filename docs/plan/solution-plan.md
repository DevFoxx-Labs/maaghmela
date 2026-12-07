# Magh Mela — solution plan

_Written 2026-12-06 · Based on [docs/mela-problems.md](../mela-problems.md) (problem inventory A–Q) and [docs/research/maghmela-com-analysis.md](../research/maghmela-com-analysis.md) · Status: **draft for the owner's decisions** (see §13)_

> **2026-12-07:** for the status of every problem ID, the six added work packages (N-1 … N-6) and the re-baselined schedule, see [problem-solution-map.md](problem-solution-map.md).

This plan turns the problem inventory into a set of things we will build, in what order, how, and how we will know they work. Every problem ID (A01, I06, …) in this document refers to the tables in `mela-problems.md`.

---

## 0. The plan on one page

1. **We cannot fix toilets, roads or tents.** We *can* fix the information around them: what exists, where it is, whether it works right now, who to call, and what to do when something goes wrong. About two-thirds of the inventory is an information, discovery or coordination problem. The rest is physical or administrative. For those, our job is to send people quickly to the body that fixes them (Mela Seva, 112, police lost-and-found, hospitals), not to build a copy of it.
2. **Safety first, then the journey, then discovery, then the archive.** This follows the P0 → P3 priorities in the research doc.
3. **Offline-first.** The research shows mobile networks fail in the Mela area exactly when people need help (D15, N05, N06, I16). Everything in the P0 tier must work with no signal: a website that installs to the phone (PWA, a "Progressive Web App") with an "essential pack" saved on the phone, plus a printed QR family card.
4. **Every fact has a source, a "checked on" date and an expiry.** The Mela is a temporary city whose layout changes every year (C18, N03, O11). A wrong helpline number or a closed bridge shown as open is worse than no information.
5. **One knowledge base, many screens.** Places, people, institutions, events, facilities and services live in one connected data model (the "Living Civilization Network"). The 12 systems in the research doc are views on that data, not 12 separate apps.
6. **Use the Mela itself as the research lab.** Magh Mela 2027 is the only field-research window until 2028. Phase 1 runs the interviews and ground observation (research doc §7) while the Phase 0 product is live, so we validate the problems with real users of a real product.
7. **Privacy by default.** Most features need no account and keep personal data on the visitor's phone (family card, itinerary, saved places). We add accounts, a database and contributors only when a feature needs them, and the DPDP consent ledger (gap G-14) comes before the first account.

```mermaid
flowchart LR
  P0[Phase 0<br/>now → Mela opens<br/>Safety + essentials, offline] --> P1[Phase 1<br/>during Mela 2027<br/>Live ops + field research]
  P1 --> P2[Phase 2<br/>Mar–Aug 2027<br/>Platform, directories, admin]
  P2 --> P3[Phase 3<br/>Sep–Dec 2027<br/>Community, partners, live status]
  P3 --> P4[Phase 4<br/>2028 onward<br/>Living archive, year-round]
```

---

## 1. Where we are today (baseline, 2026-12-06)

**Built (static site, Next.js 16, no database, no accounts):**

- Home page, brand, EN + HI legal pages, cookie banner and preferences (no trackers loaded yet).
- Phase 1 visitor guides: snan dates (6 pages, countdown, `.ics`), Kalpvas guide, how to reach, dos & don'ts, Help & SOS (112, national helplines, "share my location" done entirely on the phone), 8 place pages with "near me", mobile bottom tab bar, sitemap. See [docs/features/visitor-guides.md](../features/visitor-guides.md).

**Already covers (partly):** A01, A03–A04, A06–A07, A10, A15, B01–B03 (static), D03, I10, J10, N12.

**Blocking launch (from [docs/known-gaps.md](../known-gaps.md)):**

| Gap | What | Why it matters for this plan |
|---|---|---|
| G-17 🔴 | Official 2027 snan dates and Mela helpline numbers missing | The whole P0 tier depends on official numbers |
| G-01 🔴 | Images are mock-up crops | Can't go live |
| G-18 / G-20 🟠 | Guide facts and place coordinates not checked by a person | "Near me" and directions depend on them |
| G-19 / G-04 🟠 | Hindi pages and Hindi navigation incomplete | A09, N08, K14: most visitors read Hindi first |
| G-14 / G-15 🟠 | No consent ledger, no in-site rights form | Must exist before any account or contributor feature |
| G-07, G-09 🟠 | No CSP, no CI gates (tests, Lighthouse, secret scan) | Must exist before any write endpoint |

---

## 2. Principles every system follows

| # | Principle | In practice |
|---|---|---|
| 1 | **Official source or nothing** for dates, helplines, closures, routes | `lib/content/edition.ts` pattern for every edition-scoped fact; show source link + "checked on"; "To be confirmed" when unknown. Snan days may come from the panchang only as `provisional` (labelled, no Event schema). Never copy from private sites (AGENTS.md). Build order: [implementation-plan.md](implementation-plan.md). |
| 2 | **Integrate, don't duplicate** (N16) | Deep-link to Mela Seva for complaints, 112 for emergencies, IRCTC/NTES for trains, UPSRTC for buses. We add the "which one, where, how" layer. |
| 3 | **Offline-first for P0** | Service worker + saved essential pack; every P0 page works in airplane mode; printed fallback. |
| 4 | **Freshness is visible** | Each facility/route/status shows "verified 2 h ago by …" or "not verified this edition". Stale data fades and warns automatically. |
| 5 | **Local-first personal data** | Family card, itinerary, saved places stay in the phone's storage. No server copy unless the user signs in and opts in. |
| 6 | **Simple enough for a first-time smartphone user** (N07) | Big tap targets, icons + words, Hindi default on `/hi`, one action per screen for SOS, works at 320 px, audio read-out later. |
| 7 | **Verified people, verified listings** (C04, E15, L11, L14) | No listing, saint profile or bhandara is shown as "verified" without a documented check by our team. Unverified = clearly labelled. |
| 8 | **One data model** | Every new screen reads the same entities (§4). |

---

## 3. What software can and cannot solve

Each problem category is sorted by **our role**. This keeps us from promising things a website cannot deliver.

| Role | Meaning | Categories (main IDs) |
|---|---|---|
| **Inform** | Explain, prepare, answer before the trip | A (all), E07–E12, H04–H05, J08–J10, J16, P08, P12 |
| **Find** | Show where something is, now | B01–B03, B06–B08, B12, C16, D (all), E01–E02, F02–F06, F10–F11, G01, H01–H03, I04–I05, K04–K06, K11, Q01 |
| **Verify** | Tell genuine from fake, fair from inflated | C02–C04, C15, E13–E15, F09, J13, L10–L11, L14, N04, N13 |
| **Coordinate** | Help a family or group stay together and plan | I01–I03, I07, K01–K02, K15, N09, Q05 |
| **Route a report** | Get a problem to the body that fixes it | C06–C09, G03–G04, G08, G10, G12, I12, P09 |
| **Connect** | Give small vendors, guides, institutions a presence | J01–J07, J11–J12, L01–L06, L09, L12–L13, L15, Q09, Q11 |
| **Preserve** | Keep knowledge beyond the 45 days | J15, J17–J18, N14–N15, Q07–Q10, Q12 |
| **Not ours (physical/admin)** | Build or staff infrastructure | B04, C07–C09 (fixing), E04–E06 (building), G02, G05–G06 (building), G13, M01–M08, O (all), P06, P10–P11 |

For "Not ours" items we still do something small: show where the facility is, link the official channel, and (Phase 3) publish anonymous, aggregated "what visitors told us" data back to the administration (O03, O07, O10, Q12).

---

## 4. Architecture

### 4.1 Two layers

```mermaid
flowchart TB
  subgraph Experience["Magh Mela — experience layer"]
    W[Website / PWA<br/>EN + HI]
    OP[Offline essential pack]
    QR[Printed QR family card<br/>+ posters at camps]
    APP[Flutter app<br/>Phase 3, only if research supports]
    WA[WhatsApp / SMS info line<br/>Phase 3, opt-in]
    ADM[Admin + editor panel<br/>Phase 2]
  end
  subgraph Network["Living Civilization Network — knowledge layer"]
    API[Typed read API<br/>/api/v1/*]
    DB[(Postgres + PostGIS<br/>Phase 2)]
    CF[Content files<br/>lib/content/*.ts — today]
  end
  subgraph External["Official and third-party services (link or integrate)"]
    MS[Mela Seva]
    E112[112 / police / lost-and-found]
    RAIL[Rail / bus enquiry]
    OSM[OpenStreetMap data]
  end
  W --> API
  OP --> API
  APP --> API
  WA --> API
  ADM --> API
  API --> CF
  API --> DB
  W -. deep links .-> MS
  W -. tel: links .-> E112
  W -. links .-> RAIL
  DB -. base map .-> OSM
```

- **Today → Phase 1:** content stays in typed files in `lib/content/` (fast, reviewable in git, no server to break). A read-only `/api/v1/*` exposes the same data, ready for the app.
- **Phase 2:** move editable, frequently changing data (facilities, events, listings, status) into Postgres + PostGIS (location queries such as "nearest toilet"). Stable editorial content (guides, traditions) can stay as files or MDX.

### 4.2 The knowledge model (one model for all 12 systems)

| Entity | Examples | Key fields |
|---|---|---|
| `Edition` | Magh Mela 2027 | year, start/end, official notice URL |
| `Place` | Triveni Sangam, Bade Hanuman Mandir, Sector 4 | permanent or edition-scoped, geometry, accessibility |
| `Facility` | Toilet block, water point, medical camp, police post, lost-and-found, parking, pontoon bridge, changing room | type, location, hours, `edition_id`, accessibility flags (wheelchair, women-only, baby care) |
| `FacilityStatus` | "Bridge 3 closed until 18:00" | status, reason, `reported_by`, `verified_by`, `valid_until` |
| `Institution` | Akhara, ashram, camp, temple trust, NGO | type, tradition, verification level, contacts (official only) |
| `Person` | Saint, speaker | public profile only, linked institution, consent to be listed |
| `Event` | Pravachan, satsang, aarti, bhandara, cultural programme | time, place, organiser, language, family-friendly, expires |
| `Service` | Stay/tent, guide, boatman, priest, vendor, rickshaw stand | provider, price range, verification level, edition |
| `Route` | Station → Sangam walking route, elderly-friendly route | geometry, distance, steps, closures |
| `Story` / `Media` | Oral history, photo, tradition note | author, licence, consent record |
| `Source` | Official notice, field check | URL/document, `checked_on`, checker |

**Rules on every record:** `source`, `checked_on`, `verified_by`, `valid_from`/`valid_until`, `edition_id` (when it only exists this year), `language` variants (EN, HI). The UI uses these to show freshness and hide expired items automatically.

Links between entities give the journey described in the research doc: *akhara → its camp location → upcoming discourse → add to my plan → walking route → nearest food, water, toilet → save the memory.*

### 4.3 Offline design (D14, D15, I16, N05, N06)

1. **Service worker** (Next 16 guide: `node_modules/next/dist/docs/app/guides/progressive-web-apps.md`; hand-written `public/sw.js`, no new library). `experimental.useOffline` only retries requests, so it is not enough on its own.
2. **Essential pack** saved on first visit and on "Save for offline": Help & SOS, helplines, snan dates, facility list for the edition, the sector map, the family card, the user's itinerary. Target ≤ 3 MB without map tiles. Map tiles for the Mela area are a separate "Download Mela map" button with a size shown (target ≤ 25 MB).
3. **SOS works with no data:** `tel:112` and official numbers are plain links; "share my location" falls back to an SMS with coordinates (`sms:` link, user chooses the recipient, nothing goes through our server).
4. **Show offline state honestly:** "You are offline. Showing information saved on 14 Jan, 09:20."
5. **Paper fallback:** printable family card and A4/A3 "nearest help" posters per sector with QR codes to the page for that sector.

### 4.4 Channels and when they arrive

| Channel | Phase | Why |
|---|---|---|
| Website + PWA (EN, HI) | 0 | Already live; no install friction; Google search brings people in |
| Printed QR card + posters | 0–1 | Works for phones without data and for elderly visitors |
| Read-only JSON API | 1 | Lets an app, partners or the administration reuse the data |
| Admin/editor panel | 2 | Editors and field team update facilities and events without a developer |
| WhatsApp / SMS info line (opt-in) | 3 | Reach people who don't browse. Needs a processor, consent and a cost cap |
| Flutter app | 3, only if Phase 1 research shows the PWA isn't enough | Better offline maps, background location for family features |

---

## 5. The 12 systems, in detail

Each system lists the problems it solves, what we build first (MVP) and later, where the data comes from, the main risks, and how we measure success. Phase numbers refer to §7.

### 5.1 Safety & Family Assistance — **P0**

**Problems:** I01–I07, I10, I15–I18, K01, K15, E09, H14, N12.

**MVP (Phase 0):**
- **Help & SOS** (exists): add official Mela control room, lost-and-found centres (Khoya-Paya kendras) by sector, women's helpline, child helpline, once published (G-17).
- **Family card** (new): the visitor fills in names, a contact number, the camp/sector, a meeting point and medical notes. It is **generated on the phone** (nothing sent to our server), printed or saved as an image, with a QR code that opens the official lost-and-found page. One card per child or elderly person to keep in a pocket.
- **"If someone is lost" guide:** step-by-step: stay at the meeting point → go to the nearest lost-and-found centre (map) → call the control room → use the public announcement system. With pictures for low-literacy readers.
- **Meeting-point planner:** pick a landmark meeting point per day, shown in the itinerary and on the family card.
- **Crowd and weather alerts page:** official alerts only, copied with source and time, plus fixed "what to do in a crowd surge / cold wave" guidance (I18, H04).

**Later:**
- Phase 2: sector-level "nearest help" pages linked from QR posters.
- Phase 3: optional family group (accounts) to share a meeting point and last-shared location **only between family members who all opted in**, with automatic deletion after the edition.

**We will not build** a public missing-person board or our own missing-person database. Photos and details of missing children and elderly people in a public, unofficial database invite trafficking, fake "found" fraud and DPDP children's-data risk (rule §8). Reunification stays with police and the official lost-and-found. We make them easier to reach. If the administration later offers an API, we integrate with it (§9).

**Success:** share of visitors who download/print a family card; time to find the nearest lost-and-found (task test < 30 s); zero wrong helpline numbers.

**Risk tier: High** (a wrong number can cost a life). Helpline numbers need two-person review, a source document and a test call, recorded in the change log.

### 5.2 Health & Essential Services — **P0**

**Problems:** H01–H03, H07–H09, H12–H13, D05–D06, G01, G06, K04–K06, F05–F06.

**MVP (Phase 0):** a facility directory for the edition (hospitals, medical camps, ambulance points, pharmacies, toilets, water points, baby care, women's facilities), from the official Mela notice/map, with "near me" (reuses `lib/geo.ts`), accessibility filters and a printed list per sector.

**Later:** medical phrase card in Hindi/English/regional languages (H09); "health card" in the family card for chronic conditions (stays on the phone) (H10, H12, H14); cold-wave and dehydration guidance on snan-day pages (H04, H05).

**Data:** official Mela notice + field verification in Phase 1. **Success:** facility records verified this edition (target ≥ 80 % of listed facilities during the Mela).

### 5.3 Snan & Ritual Guide — **P0/P1**

**Problems:** A03–A05, A07, A12, E01–E03, E08, E10–E12, E17–E18.

**Built:** snan dates, per-day pages, countdown, calendar file.

**Next:**
- Phase 0: per-snan-day **crowd plan**: open ghats, one-way routes, closures, vehicle restrictions, best times to avoid peak crowds (official sources only), "elderly and wheelchair" advice, cold-water safety (E10), changing rooms and cloakrooms (E04–E06).
- Phase 1: "Know your ghat" pages (history, facilities, safe-bathing zone, water-quality link to the official pollution-board bulletin if published (E18)).
- Phase 2: ritual explainers before/after bathing (E12, J09), with audio in Hindi.

**Rule:** no "best time to bathe" or "safe zone" claim unless it comes from the administration or the official water-police guidance.

### 5.4 Living Digital Map — **P1 (core of everything)**

**Problems:** B06–B08, B12, C16, D01–D12, D14, I13–I14, I17, K10–K11, N03, Q01.

**MVP (Phase 0 / early Phase 1):**
- If the administration publishes a sector map: show it as an image/PDF with permission and source, plus our facility list keyed to sectors.
- Self-hosted base map (OpenStreetMap data, ODbL attribution) with our own layers: sectors, ghats, pontoon bridges, parking, stations, help points. Works offline when downloaded.

**Later:**
- Phase 1 field team maps facilities with GPS + photo while walking the Mela (this is also research, §8).
- Phase 2: routes (station → ghat, parking → camp) with walking time, steps and accessibility; "Find my camp" by sector + camp number (D02, C16).
- Phase 3: live layer from `FacilityStatus` (bridge closed, water point dry).

**Tech (needs owner OK, §12):** MapLibre GL + PMTiles on our own storage (no Google Maps key, no third-party tracker, works offline). The map JS loads only on the map page so the 170 KB JS budget holds elsewhere.

**Success:** offline map works in airplane mode on a mid-range Android; "find nearest toilet/water/medical" < 3 taps.

### 5.5 Smart Pilgrimage Planner — **P1**

**Problems:** A10–A11, A14, B01–B03, B08–B11, B15, K02, K09, N09, Q02–Q06.

**MVP (Phase 1):** "Plan my visit" wizard with no account: when (snan days), who (elderly, children, wheelchair), how (train/bus/car/air), how long (day trip / few days / Kalpvas). Output: a personal checklist + itinerary + right arrival station/bus stand/parking + packing list for cold, saved on the phone and printable.

**Later:** Phase 2 add events and places to the plan; budget estimate from verified price ranges (C03); return-journey plan with departure tips for big snan days (B15, Q03). Phase 3 optional sign-in to sync across devices.

**Success:** planner completion rate; share of plans saved/printed.

### 5.6 Accommodation & Camp Directory — **P1**

**Problems:** C01–C05, C11–C15, C17.

**Approach:** a **verified directory with enquiry**, not a booking/payment marketplace in the first year. Payments would add fraud, refund and DPDP liability before we have trust and a support team.

- Phase 0: "Before you pay for a tent or camp" anti-fraud guide (C04, C15): how to check the operator, red flags, official allotment sources, where to complain.
- Phase 2: listings by type (Kalpvas camp, ashram, dharamshala, hotel, tent city), with facilities (heating, attached toilet, women-safe, family, wheelchair, luggage room), price range, cancellation policy shown up front, and a **verification badge** with levels: *listed* → *documents checked* → *visited by our team this edition*.
- Phase 2: enquiry form → provider (rate-limited, consent, provider sees only what the visitor chose to share).
- Phase 3: "arrival readiness" reports (C06–C09): visitor says "tent not ready" → routed to the operator and shown in the listing's history; repeated failures remove the badge.

**Needs before launch:** Partner/Vendor Terms + Refund & Cancellation notice (DPDP rule §1), partner onboarding with KYC handled carefully (High risk tier), complaint path, takedown process.

**Success:** % listings with on-site verification; fraud reports per listing; enquiry → stay conversion (from provider feedback).

### 5.7 Spiritual Discovery Network — **P2**

**Problems:** J01–J14, J17, E13–E16.

- Phase 2: directories for akharas, ashrams/camps, temples, traditions; saint profiles **only with the person's or institution's consent**; linked to their camp location and events.
- Phase 2: **Mela Event Explorer** (J05–J06, A05, E16): pravachan, satsang, aarti, cultural events by date, place, language and interest; "add to my plan".
- Phase 3: institutions claim and update their own profile and events (verified claim process, editor approval before publishing).
- Priests and puja services (E13–E15, J12): listed only with verification and a published price range; "report overcharging" link.

**Rule:** we describe traditions respectfully and neutrally, with sources; no ranking of saints or institutions; no paid placement shown as editorial.

### 5.8 Food & Seva Directory — **P1/P2**

**Problems:** F01–F11, L13.

- Phase 1: fixed food courts, government kitchens, water points from official sources; "late-night food" and "dietary needs" filters (F07–F08).
- Phase 2: **Bhandara finder**: organisers (verified institutions) post time + place; each post **expires automatically** after its end time; visitors see "posted by … · verified institution".
- Phase 3: "price guide" for common items (tea, meals, milk) from field surveys to counter overcharging (F09).

**Risks:** fake bhandara posts used to lure people; mitigated by organiser verification, expiry, report button and moderation.

### 5.9 Local Commerce Network — **P3**

**Problems:** L01–L15, M10, Q11.

- Phase 3: free profiles for small vendors, artisans, boatmen, licensed guides, rickshaw stands: what they sell, where (sector), UPI accepted, languages, price range. Year-round profile so they keep visibility after the Mela (Q11).
- Onboarding through field volunteers with a phone, not self-serve forms alone (most vendors are not online).
- Verified "authorised" badge only from official licence/registration evidence (L14).

**Revenue note:** if paid featured listings come later, they are always marked "Sponsored" and never change verification status.

### 5.10 Ganga & Environmental Care — **P3**

**Problems:** G08–G12, P01–P12.

- Phase 1: "Responsible pilgrim" guide: plastic-free kit, where to put puja materials (official collection points), waste segregation (P03, P08, P12).
- Phase 3: report a waste/pollution spot → deep link to Mela Seva with pre-filled category and location; we don't run our own complaint desk (N16).
- Phase 4: annual environmental summary from public data.

### 5.11 Living Cultural Archive — **P4**

**Problems:** J15–J18, N14–N15, Q07–Q10, Q12.

- Phase 2 onward: history of Magh Mela, traditions and folklore as long-form, sourced articles (year-round search traffic).
- Phase 4: oral histories, photo/video archive with **recorded consent and licence per contributor and per identifiable person** (same rule as G-01), annual comparisons, research access.
- "Digital pilgrimage journal" (Q07–Q08) stays on the phone by default; publishing to the archive is a separate, explicit choice.

### 5.12 Community & Administration Network — **P3**

**Problems:** I12, M07, M09, N01–N04, N10–N13, N16, O01–O12, Q12.

- Phase 1: **Official updates feed**: we re-publish official announcements (closures, diversions, alerts) with source and time, in EN + HI. Residents get a "city traffic today" view (M01–M02, M07).
- Phase 2: post-visit feedback survey (anonymous, optional) (O10, Q12).
- Phase 3: verified volunteer/seva network (Seva Finder); facility status from field volunteers; aggregated, anonymised "visitor pain points by sector" shared with the administration.
- Partnership track (not code): meet Mela administration, Mela Seva team, police lost-and-found, UP Tourism. Ask for: official data feeds (facility list, map, alerts), permission to reuse the sector map, and a channel to pass on reports.

---

## 6. What we deliberately will not build (and why)

| Not building | Why | Instead |
|---|---|---|
| Our own missing-person database or public board | Children's data, trafficking/fraud risk, duplicates police work | Fast route to official lost-and-found, family card, meeting points |
| Our own complaint system | Mela Seva exists and resolves most complaints quickly (research doc §N) | Deep links with pre-filled category; we add discovery |
| Booking + payments in year one | Fraud, refunds, payment licensing, support load | Verified directory + enquiry |
| "Live crowd density" estimates | We have no reliable sensor data; a wrong "it's quiet now" sends people into a crush | Official alerts only |
| AI chatbot answering safety or ritual questions | Model output is unreliable for safety facts | Search over verified content; a chatbot may come later for non-safety discovery, with sources |
| Copying dates, prices or text from private Mela sites | Accuracy + copyright (AGENTS.md) | Official notices + our own field checks |
| Background location tracking | Battery, privacy, DPDP | Location used only on tap ("near me", "share my location") |

---

## 7. Roadmap

Dates for Mela 2027 come from the official notice (G-17). Phase 0 must be live **before the official start date**.

### Phase 0 — Safety + essentials, offline (now → Mela opens)

| # | Deliverable | Problems | Notes |
|---|---|---|---|
| 0.1 | Fill official dates + Mela helplines (G-17) | A03, I10, N12 | Owner sources the notice; two-person review |
| 0.2 | Real licensed images (G-01) | — | Launch blocker |
| 0.3 | Hindi for all guide pages and navigation (G-19, G-04) | A09, N08 | Hindi first for Help & SOS |
| 0.4 | PWA + service worker + essential pack | D15, I16, N06 | Airplane-mode test |
| 0.5 | Family card (on-phone, printable) + "if someone is lost" guide + meeting points | I01–I07, K01 | No server storage |
| 0.6 | Facility directory v1 (static, from official notice) + near me | D05–D07, H01–H03, G01, F05 | Edition-scoped, "checked on" |
| 0.7 | Snan-day crowd plan sections | E01–E03, E10–E11 | Official sources only |
| 0.8 | "Before you pay" anti-fraud guide | C04, C15 | — |
| 0.9 | Printable QR posters / pocket cards per sector | D15, N07 | For volunteers to put up at camps |
| 0.10 | CSP + CI gates (G-07, G-09): tests, Lighthouse CI, gitleaks, audit | — | Before Phase 1 write features |

**Exit criteria:** all P0 pages work offline on a mid-range Android; every helpline verified; Lighthouse mobile ≥ 90 on Help, Snan, Places; EN + HI.

### Phase 1 — Live operations + field research (during Mela 2027)

| # | Deliverable |
|---|---|
| 1.1 | Daily editorial desk: official updates feed in EN + HI, closures and alerts (morning + evening, extra on snan days) |
| 1.2 | Field team: verify and GPS-map facilities, ghats, bridges, help points; photo + timestamp; update the directory |
| 1.3 | Map v1: OSM base + our layers, offline download |
| 1.4 | Planner v1 (no account), Know-your-ghat pages, fixed food points |
| 1.5 | Read-only `/api/v1` (places, facilities, snan, help) |
| 1.6 | **Field research** (§8): 115 interviews, ground observation at the 13 locations, problem database scoring |
| 1.7 | Privacy-friendly usage numbers: our own aggregate counters, no third-party analytics before consent |

**Exit criteria:** ≥ 80 % of listed facilities verified during the edition; research database complete with evidence for the top 50 problems.

### Phase 2 — Platform, directories, admin (Mar–Aug 2027)

- Postgres + PostGIS, typed API client, migrations through the pipeline (database-safety rule).
- Accounts (only for editors, partners and opted-in users) + **consent ledger** (G-14) + in-site rights/grievance form (G-15) **first**.
- Admin/editor panel (admin-panel-design standard): roles *editor, verifier, field reporter, moderator, partner manager*; MFA for all staff roles; audit log of every change.
- Accommodation directory with verification levels + enquiries + Partner Terms.
- Spiritual Discovery Network + Event Explorer; Bhandara finder.
- Routes and "Find my camp"; ritual explainers with audio.
- Re-prioritise everything below using Phase 1 research scores.

### Phase 3 — Community, partners, live status (Sep–Dec 2027, ready for Mela 2028)

- Facility status reporting (field volunteers first, then visitors) with moderation, rate limits, expiry.
- Institutions and vendors manage their own verified profiles; Seva Finder; Local Commerce Network.
- Optional family group (opt-in, auto-delete after edition).
- WhatsApp/SMS opt-in info line; Flutter app if research supports it.
- Official integrations (Mela Seva deep links with categories; data feeds if granted).

### Phase 4 — Living archive, year-round (2028 onward)

Oral histories, media archive, annual comparisons, research access, reuse of the knowledge layer for other gatherings (Ardh Kumbh, other pilgrimages).

---

## 8. Research plan (validate before we build big)

The research doc rightly says the inventory is a hypothesis. We run research in parallel with Phase 0/1 and let it decide Phase 2/3 priorities.

### 8.1 Problem Master Database

Store it as structured data in the repo: `docs/research/problems.csv` (or a spreadsheet the owner prefers), one row per problem:

`id, category, journey_stage, stakeholder, problem, root_cause, where, when (lifecycle period), evidence (links), research_status (hypothesis | observed | validated), reach, frequency, severity, existing_solution, solution_type (digital | physical | admin), our_role (§3), system (§5), phase, status`

Start by importing the ~240 IDs from `mela-problems.md`, then grow to the 150–200 *validated* ones the research doc targets.

### 8.2 Scoring (to rank what to build)

`Priority = (Reach × Frequency × Severity × Our ability to help) ÷ Effort`

- Reach, frequency, severity: 1–5 from interviews and observation.
- Our ability: 0 (not ours) · 1 (route to someone) · 3 (inform/find) · 5 (we fully solve it).
- Safety problems with severity 5 are P0 regardless of score.

### 8.3 Field research during Mela 2027

- **Interviews (115)** per the research doc's quota table, in Hindi first. Use the questions in research doc §7.
- **Observation** at the 13 location types (stations, bus stands, parking, entry points, sectors, bridges, ghats, Kalpvas camps, akharas, bhandaras, toilets, medical camps, police/lost-and-found): walking distances, signage, queues, accessibility, network signal strength (log it — it decides the offline budget).
- **Usability tests** of the live Phase 0 product with 5–8 people per group (elderly, first-timers, women travelling alone, families).
- **Existing services audit:** Mela Seva, administration site, police lost-and-found, rail, UPSRTC, UP Tourism, Google Maps accuracy in sectors.

**DPDP for research:** written/recorded consent per interviewee (purpose, retention, right to withdraw), no names in the database (participant codes), voice recordings deleted after transcription, no photos of identifiable people without a release. Interview consent form + retention entry go into the notices before fieldwork.

---

## 9. Compliance and security plan

### 9.1 DPDP by phase

| Phase | New personal data | Must exist first |
|---|---|---|
| 0 | None on our server (family card, location, plan stay on the phone) | Privacy notice says so plainly; cookie registry updated for any new storage key (`pnpm check:legal`) |
| 1 | Research interviews (offline) | Research consent form, retention schedule |
| 2 | Accounts (editors, partners, opted-in users), enquiries | Consent ledger (G-14), rights/grievance form (G-15), Partner Terms, Refund policy, retention jobs, in-app account deletion |
| 3 | Reports with location, family groups, WhatsApp/SMS numbers | New purposes in notices, separate opt-in each, processor listed, auto-deletion after edition |

Children: the site is for all ages to read, but accounts are 18+; no tracking or profiling; family card data for children never leaves the phone.

### 9.2 Threat model highlights (High tier)

| Asset / abuse case | Defence | Layer |
|---|---|---|
| Fake or wrong helpline number published | Two-person review, source doc, test call, change-log entry; numbers only in one config file; CI check that numbers match the reviewed list | Prevent + enforce |
| Fake accommodation listing / advance-payment fraud | Verification levels, no payments on platform, "before you pay" guide, report + takedown, payout of nothing | Prevent + detect |
| Fake bhandara / event posts | Verified organisers only, auto-expiry, report button, moderation queue | Prevent + detect |
| Spam or false facility status reports | Rate limits per user + IP, field-team confirmation before "verified", automatic expiry, anomaly alerts | Prevent + detect |
| Scraping of partner/saint contact details | Contacts behind a "show" action with rate limit; official numbers only | Prevent |
| Admin account takeover | MFA for all staff, audit log, least-privilege roles, two-person approval for helpline/alert changes | Prevent + detect + recover |
| Location privacy | Location used only on tap; family location sharing opt-in, end-to-end limited to the group, deleted after the edition | Prevent |

Plus the standing gates: CSP (G-07), CI (G-09), dependency audit, secret scan, ZAP baseline before Phase 2 launch, pentest of auth/partner/report flows before Mela 2028.

---

## 10. Team and operations

| Role | Phase | Work |
|---|---|---|
| Owner | All | Official sources, partnerships, legal facts, decisions |
| Developer(s) | All | Product, infrastructure, gates |
| Editor (EN + HI) | 0+ | Guides, translations, official updates feed |
| Field team (3–6 during Mela) | 1+ | Verify facilities, map, interviews, poster distribution |
| Verifier / moderator | 2+ | Listings, institutions, bhandaras, reports |
| Partnerships | 1+ | Administration, institutions, accommodation operators, vendors |
| Lawyer (review) | 0, 2 | Notices, Partner Terms, research consent |

**During-Mela runbook (Phase 1):**
- 06:00 and 18:00 official-update check; snan days: hourly.
- Every facility record shows "verified" age; anything older than 48 h during the Mela shows a warning; older than the edition is hidden.
- One on-call person for wrong-information reports (target: fix within 1 hour on snan days).
- Incident: if we published wrong safety information, fix, add a visible correction note, record in the change log.

---

## 11. How we measure success

| Area | Metric | Target (first edition) |
|---|---|---|
| Safety | Wrong helpline/safety facts published | 0 |
| Safety | Family cards created | Tracked (aggregate count, no content) |
| Find | Taps to nearest toilet/water/medical | ≤ 3 |
| Offline | P0 pages working in airplane mode | 100 % |
| Freshness | Facilities verified this edition | ≥ 80 % |
| Reach | Hindi share of visits | Tracked; expect majority |
| Quality | Lighthouse mobile on P0 pages | ≥ 90, LCP ≤ 2.5 s |
| Research | Interviews done / validated problems | 115 / top 50 with evidence |
| Trust | Listings with on-site verification (Phase 2+) | ≥ 60 % before Mela 2028 |
| Feedback | Post-visit survey: "found what I needed" | Baseline in 2027, improve in 2028 |

Usage counting uses our own aggregate counters (no personal data, no third-party analytics until the visitor accepts the analytics category).

---

## 12. Technology decisions that need the owner's OK

The engineering rule is "use what's installed; new packages only with a reason and your OK".

| Decision | Recommendation | Why | When |
|---|---|---|---|
| Offline | Hand-written service worker (no package) | Next 16 PWA guide covers it; zero bundle cost | Phase 0 |
| Map | MapLibre GL JS + PMTiles (self-hosted OSM extract of Prayagraj) | Offline, no API key, no tracker, free; ~200 KB JS only on the map page | Phase 1 |
| Database | Postgres + PostGIS | "Nearest facility" and area queries; mature; free | Phase 2 |
| ORM / migrations | Prisma or Drizzle (pick one) | Typed queries, migration discipline | Phase 2 |
| Admin UI | shadcn/ui + Radix + Tailwind (admin-panel-design standard) | Owner's standard | Phase 2 |
| Auth | Email/phone OTP for partners and staff; MFA for staff | Owner's security rule | Phase 2 |
| Test runner | Vitest (unit) + Playwright (offline, consent, 320 px) | Closes G-09, G-13 | Phase 0 |
| Hosting | Region close to India (Mumbai/Delhi) + CDN | TTFB and latency on mobile 4G | Phase 0–2 |
| SMS/WhatsApp | Decide in Phase 3 after cost and research | Processor + consent + cost cap needed | Phase 3 |

---

## 13. Decisions and inputs needed from the owner

1. **Official sources:** who will obtain the 2027 Mela notice, helpline list and sector map, and can we ask the administration for permission to reuse the map? (Blocks Phase 0.)
2. **Scope confirmation:** agree with §6 (no missing-person database, no own complaint desk, no payments in year one).
3. **Field team and budget** for the Mela period (people, printing of cards/posters).
4. **Partnership outreach:** willing to approach the Mela administration / Mela Seva / UP Tourism?
5. **Tech approvals** in §12 (Phase 0 items first: service worker, test runner, hosting region).
6. **Lawyer** to review: privacy notice changes for the family card and research, Partner Terms (Phase 2).
7. **Business model** (later): sponsorship, verified-listing fees, grants? It affects §5.6 and §5.9 but not Phase 0–1.

---

## Appendix A — Category → system → phase

| Category | System(s) | First phase |
|---|---|---|
| A Awareness & preparation | 5.3 Snan & Ritual, 5.5 Planner, guides | 0 (mostly built) |
| B Travel & transport | 5.5 Planner, 5.4 Map, 5.12 Updates feed | 0–1 |
| C Accommodation & Kalpvas | 5.6 Accommodation, Kalpvas guide | 0 (fraud guide), 2 (directory) |
| D Navigation | 5.4 Map, 5.2 Facilities | 0–1 |
| E Bathing & religious | 5.3 Snan & Ritual, 5.7 Discovery | 0–2 |
| F Food & water | 5.8 Food & Seva, 5.2 Facilities | 1–2 |
| G Toilets & hygiene | 5.2 Facilities, 5.10 Environment (report via Mela Seva) | 0, 3 |
| H Health | 5.2 Health & Essentials, 5.1 Safety | 0 |
| I Safety & missing persons | 5.1 Safety & Family | 0 |
| J Spiritual discovery | 5.7 Discovery, 5.11 Archive | 2 |
| K Family, women, accessibility | 5.1, 5.2, 5.4 (accessible routes), 5.5 | 0–2 |
| L Local commerce | 5.9 Commerce | 3 |
| M Residents & city | 5.12 Updates feed (traffic) | 1 |
| N Information & digital | Architecture §4 (offline, one model, verification) | 0 |
| O Administration | 5.12 (aggregate insight, integrations) — mostly not ours | 3 |
| P Environment | 5.10 Ganga & Environment | 1 (guide), 3 |
| Q Departure & after | 5.5 Planner (return), 5.11 Archive, survey | 1–4 |

## Appendix B — Next steps this week

1. Owner: start §13 items 1 and 5.
2. Dev: Phase 0 items 0.3, 0.4, 0.5, 0.10 (they don't depend on official data).
3. Research: create `docs/research/problems.csv` from the inventory; draft the interview guide and consent form in Hindi.
4. Each Phase 0 feature gets its own `docs/features/<feature>.md` when built, as the project rules require.
