# maghmela.com — feature analysis (for choosing what we build)

_Read on 2026-12-06: home page plus 12 inner pages (`/stay`, `/snan-dates`, `/kalpavas`, `/how-to-reach`, `/help`, `/about-us`, `/map`, `/experiences`, `/travel`, `/blog`, `/aarti-darshan`, `/group-booking`). All loaded. Not read: `/shop`, `/contest`, `/places`, `/family-card`, `/safe-booking`, `/login`, the legal pages and the Hindi `/hi/*` copies._

> **Ground rule:** we take ideas only. No text, photos or data are copied. Their dates, distances and prices come from a private company, not an official source, so we check every fact against the official notice before we publish it (AGENTS.md: dates come only from the official notice).

## 1. What the site is

- **Who runs it:** INFI CORE PVT LTD. It is a **private booking business**, not the Mela administration or UP Government, and the footer says so. No CIN, GST number or full office address appears on the pages we read.
- **How it earns money:** a stay marketplace (tents, hotels, dharamshalas; owners list for free and set their own prices, so it probably takes a commission), Kalpavas month packages (₹25,000), paid tours (₹499–₹999), an online shop (Ganga Jal etc., ₹199–₹449), group bookings, paid ads/featured listings (₹5,000 via UPI with GST invoice) and promotion of a sister astrology app.
- **Positioning:** "trusted local team", plan snan + stay + travel in one place.
- **Our current position** (from `docs/features/home-page.md`): an independent **visitor guide** focused on culture: places, people, stories, experiences and guides. No accounts and no bookings yet.

## 2. Their navigation

- **Top bar:** Mela dates, phone, WhatsApp (prefilled message), Facebook, Instagram, YouTube, हिन्दी switch.
- **Header:** Stay · Experiences · Snan dates · Mela map · Guides · More (Shop, Kalpavas, Travel, How to reach, Aarti & live darshan) · Search · Cart · Log in · **Book stay** button.
- **Mobile:** side drawer and a **bottom tab bar** (Home · Stay · Shop · Mela map · Help).
- **Footer:** Explore links, company and legal links (Privacy, Terms, Refunds, Shipping, Data deletion, Cookie settings), Contact, Careers, **Verify my booking**, **List your property**.

## 3. Their home page, top to bottom

1. Hero with dates, a countdown and a **stay search** (check-in, check-out, guests)
2. Photo-contest promo
3. Shop products
4. Quick-link chips
5. Map teaser (category chips and place search)
6. Six snan dates with a "days left" counter each
7. Stay listings (only 2)
8. Kalpavas promo
9. Experiences (3 tours)
10. Photo contest again (shown twice)
11. How to reach (train, air, road cards)
12. Help strip (112, lost & found, helplines)
13. Blog guides
14. FAQ accordion (6 questions)
15. "List your property" call to partners
16. Contact strip
17. **"Today at the Mela" widget:** countdown, sunrise/sunset, aarti link, "typical" weather (fixed text, not a live feed)
18. Trust badges
19. Cookie banner

---

## 4. The feature list to choose from

**Key:** Effort **S** = under 1 day · **M** = 2–5 days · **L** = 1–3 weeks+.
**Data** = it collects personal data, so per our rules it needs notice and consent updates in the same change.
**Backend** = needs a database or server logic; today the site is static content.

### A. Information and planning content (static, low risk, good for SEO)

| # | Feature | What they have | Their weak spot / our chance | Effort | Data | Backend |
|---|---|---|---|---|---|---|
| A1 | **Snan dates page** + one page per snan (meaning, rituals, crowd tips) | 6 dates, live countdown, "Add to Google Calendar" | Dates come from a private company | M | – | – |
| A2 | **Countdown** to Mela start / next snan | Live seconds on home page and snan pages | – | S | – | – |
| A3 | **Add to calendar** (Google and .ics for Apple/Outlook) | Google only | We can offer .ics for every calendar | S | – | – |
| A4 | **How to reach** (train stations, airports, road distances, buses, snan-day traffic rules, local transport) | Good: 8 stations, 3 airports, city table, Maps links | Facts unverified; no live train info | M | – | – |
| A5 | **Kalpavas guide** (what it is, the daily routine, what to bring, FAQs) | Good page, but tied to selling a package | We can be the neutral, deeper guide | M | – | – |
| A6 | **Help & SOS page** (112, 108, 101, 1090, 1098, 139, safe-dip tips, lost & found steps) | National numbers only | **No Mela control room, khoya-paya kendra, hospital or police post numbers.** We add these from the official notice | S | – | – |
| A7 | **"Share my location" on WhatsApp** (button that sends GPS to family) | Yes | – | S | location stays on the device | – |
| A8 | **FAQ blocks** on every page (with FAQ schema for Google) | Most pages | – | S | – | – |
| A9 | **"Checked by / last updated / sources" stamp** on factual pages | Yes, links to UP Tourism and the district site | Strong trust signal; copy the idea | S | – | – |
| A10 | **Guides / blog** with categories | 32 posts, all written in one week, 2–4 min each | Thin. We go deeper: history, akharas, rituals, stories (matches our "Stories/People" sections) | M (setup) + ongoing writing | – | CMS later |
| A11 | **Akhara directory and Mela history** | **Missing** | Clear gap, fits our cultural focus | M | – | – |
| A12 | **Photo gallery / video stories** | **Missing** (only a contest) | Fits our hero and Story card | M | – | media storage |
| A13 | **Dos & don'ts, packing list, elders/children safety** | Spread across pages | One printable checklist | S | – | – |
| A14 | **Aarti timings & live darshan** | Placeholder; "coming soon" | Timings from official sources; live stream embeds need consent gating | S (timings) / M (embeds) | embed = tracker | – |
| A15 | **"Today at the Mela" widget** (sunrise/sunset, weather, next snan, aarti) | Fixed "typical" weather text | Real sunrise/sunset is simple maths; live weather needs an API (cost, rate limits) | S / M | – | weather API |
| A16 | **Official announcements / news** | **Missing** | Curated, source-linked updates | M | – | CMS |

### B. Map and places

| # | Feature | What they have | Their weak spot / our chance | Effort | Data | Backend |
|---|---|---|---|---|---|---|
| B1 | **Mela map** with category filters (ghats, temples, stations, bus stands) | 11 points, filters, Google Maps directions links | **Promises sectors, parking, toilets, medical camps and police posts but lists none.** No pontoon bridges | L | – | places data |
| B2 | **Place pages** (`/places/kila-ghat` style) | Yes | Fits our "Places" section | M | – | – |
| B3 | **"Places near me"** | Browser geolocation | Must stay on the device; never sent to us | S | location (on device) | – |
| B4 | **Family meet-point + printable family card** (saved on the phone, works offline) | Yes, a smart idea | Good safety feature for crowds; add Hindi and a QR code | M | stored only on device | – |
| B5 | **Offline / installable app (PWA)** | Yes | Very useful with poor signal at the ghats | M | – | service worker |
| B6 | **Site search** | `/search` and place search | Our `/search` isn't built yet (G-08) | M | – | search index |

### C. Bookings and money (High risk tier under our security rules)

| # | Feature | What they have | Their weak spot / our chance | Effort | Data | Backend |
|---|---|---|---|---|---|---|
| C1 | **Stay marketplace** (tents, hotels, dharamshalas, homestays) with filters, detail page, booking | Full flow, but **only 2 listings** | They have few listings, but the build is heavy: partners, KYC, payouts, refunds, GST | L+ | **Yes** | Yes |
| C2 | **Checkout** (UPI, card, netbanking, cash-on-arrival part payment), voucher and GST invoice | Razorpay / Cashfree | Needs a payment gateway, a company, GST and refund policy | L | **Yes** (financial) | Yes |
| C3 | **Kalpavas packages** | 1 package, ₹25,000 | – | L (part of C1) | **Yes** | Yes |
| C4 | **Experiences / tours** booking | 6 tours, ₹499–₹999; boat and puja categories empty | – | L | **Yes** | Yes |
| C5 | **Cab booking** | "Opens soon" | – | L | **Yes** | Yes |
| C6 | **Shop** (Ganga Jal, prasad, etc.) and cart | Yes, plus a shipping policy | Physical goods, logistics, returns | L | **Yes** | Yes |
| C7 | **Verify my booking** (anti-fraud lookup) | Yes, booking ID like `MM27-000123` | Only useful once we take bookings. A **"How to spot fake booking sites"** guide works without it | S (guide) | – | – |
| C8 | **Partner / "List your property" sign-up** | Free listing form | Starts the marketplace; needs partner terms, verification and an admin panel | M–L | **Yes** | Yes |
| C9 | **Paid ads / featured listings** | ₹5,000 by UPI | – | M | **Yes** | Yes |

### D. Lead capture and contact (lower cost than bookings)

| # | Feature | What they have | Their weak spot / our chance | Effort | Data | Backend |
|---|---|---|---|---|---|---|
| D1 | **Call + WhatsApp buttons** with a prefilled message per page | Every page | Support hours only **Mon–Fri 10–6**, yet 3 of 6 snan days are Saturdays | S | – (just links) | – |
| D2 | **Group enquiry form** (name, mobile, group size, from where, arrival, nights, needs, budget, special needs, email) | Yes | Possible lead business without payments | M | **Yes** | Yes + rate limit |
| D3 | **Contact / grievance form** | Contact page | We need a grievance form anyway for DPDP rights | M | **Yes** | Yes |
| D4 | **Snan reminders** (email / WhatsApp / SMS / web push) | **Missing**, only calendar links | Clear gap. Optional consent, off by default | M | **Yes** | Yes + provider |
| D5 | **Newsletter** | **Missing** | – | M | **Yes** | Yes + provider |

### E. Accounts and community

| # | Feature | What they have | Their weak spot / our chance | Effort | Data | Backend |
|---|---|---|---|---|---|---|
| E1 | **Log in / register** | Yes | Only needed for bookings or saved items. Behind the `FEATURE_ACCOUNTS` switch | L | **Yes** | Yes (OTP, sessions) |
| E2 | **Photo contest** with public voting | Yes ("most votes wins") | Uploads, moderation and vote fraud; High risk | L | **Yes** | Yes |
| E3 | **Reviews / ratings** | Almost none | Needs real, verified stays first | M | **Yes** | Yes |

### F. Site-wide quality

| # | Feature | What they have | Our status | Effort |
|---|---|---|---|---|
| F1 | **English + Hindi** on every page (`/hi/*`) | Full mirror | Legal pages in Hindi done; the rest still to do | M |
| F2 | Keyword-rich page titles, clean URLs, FAQ schema | Strong | Add per page as we build | S each |
| F3 | Mobile **bottom tab bar** | Yes | We have a side drawer | S |
| F4 | Trust badges / company details | Name only, no CIN/GST/address, no team | We can do better: full details from env, sources on every fact | S |
| F5 | Cookie banner | Google Analytics + Meta ads, "only necessary" option | Ours is done and DPDP-ready; no trackers yet | ✅ done |
| F6 | Legal: privacy, terms, refunds, shipping, data deletion | Yes | Privacy, terms, cookies, rights done. Refunds and shipping only if we sell | ✅ / later |

---

## 5. Where they are weak (our chances)

1. **The map is the biggest gap:** no sectors, toilets, medical camps, police posts, parking or pontoon bridges, even though the page title promises them.
2. **No Mela-specific emergency numbers** (control room, lost & found centres, hospitals).
3. **No reminders or alerts** for snan days.
4. **Thin, rushed content:** 32 short blog posts written in one week; no akharas, history, gallery or news. This is exactly our cultural angle.
5. **Unfinished features** (cab booking, live darshan, aarti times) and inconsistent "coming soon" labels.
6. **Weak trust details:** no registration numbers, no team, weekday-only support.

## 6. Suggested order (for discussion, not decided)

- **Phase 1 — static, no personal data, fast (about 1–2 weeks):** A1, A2, A3, A4, A5, A6, A7, A8, A9, A13, B2, B3, F2, F3, F4, D1. This lets us rank for "snan dates", "how to reach" and "Kalpavas" before 15 Jan.
- **Phase 2 — our edge:** B1 full Mela map, B4 family meet-point card, B5 offline PWA, A11 akharas, A12 gallery, A10 deeper guides, F1 Hindi across the site, B6 search.
- **Phase 3 — needs a backend + DPDP consent ledger:** D3 grievance/contact, D2 group enquiry, D4 snan reminders, D5 newsletter.
- **Phase 4 — commerce (High risk; needs a company, GST, payment gateway, admin panel, partner terms):** C8 then C1/C3/C4, C2, C7, C9, C5, C6, E1, E2, E3.

### Phase 1 progress (2026-12-06)

| Item | Status |
|---|---|
| A1 Snan dates + 6 snan pages | ✅ Built. Dates show "To be confirmed" until the official notice arrives |
| A2 Countdown | ✅ Built. Appears once dates are filled in |
| A3 Add to calendar (Google + .ics) | ✅ Built. Appears once dates are filled in |
| A4 How to reach | ✅ Built (`/guides/getting-there`), no distances or fares |
| A5 Kalpvas guide | ✅ Built (`/discover/kalpvas`) |
| A6 Help & SOS | ✅ Built. Mela-specific numbers wait for the official notice |
| A7 Share my location | ✅ Built. Location stays on the phone |
| A8 FAQ blocks + schema | ✅ On every guide page |
| A9 Checked / sources stamp | ✅ Shows "still being checked" until an editor confirms |
| A13 Dos & don'ts + packing list | ✅ Built (`/guides/guidelines`) |
| F2 SEO (titles, canonical, sitemap, robots) | ✅ Built |
| F4 Trust details | 🟡 Partly. The fact-check stamp is in; company details wait for the owner's env values |
| D1 Call / WhatsApp button | ✅ Built, hidden until the owner sets `SUPPORT_PHONE` / `SUPPORT_WHATSAPP` |
| B2 Place pages | ✅ `/places` + 8 places (Sangam, ghats, temples), directions by name |
| B3 Places near me | ✅ On `/places`; location stays on the phone; distances approximate (G-20) |
| F3 Mobile bottom tab bar | ✅ Home · Snan dates · Places · Guides · Help |

**Phase 1 is complete in code.** What's left is owner input: the official notice (dates and Mela helplines), the support number, `SITE_URL`, and a person to check the facts.

Details: `docs/features/visitor-guides.md`.

**Owner decisions needed before Phase 1:** the official 2027 dates and the notice to cite; whether we will ever take bookings (that changes the legal notices and the scope); support phone/WhatsApp number and hours; Mela helpline numbers from the official notice.
