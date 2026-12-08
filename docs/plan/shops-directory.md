# Magh Mela shops — directory now, marketplace later

_Written 2026-12-08 · Owner request: "every shop at the Magh Mela on this website, so people can find, see and buy". Brings forward **B7 / WP-31** (vendor directory) from [problem-solution-map.md](problem-solution-map.md) and [solution-plan.md](solution-plan.md) §5.8. Solves L01, L02, L13, L15, M10, Q11, D11, F11._

**Who for:** the owner (to approve scope, order and the open decisions in §11) and the developers who build it.

**Status:** plan only. No code yet. Building starts after the owner answers §11 items 1–4.

---

## 0. Decisions taken (owner, 2026-12-08)

| # | Decision |
|---|---|
| 1 | Build a **shop directory first**. Catalogue, orders and payments come later, step by step. |
| 2 | The backend lives **in this Next.js app** (route handlers + server actions). Database: **PostgreSQL**. |
| 3 | Shops get listed **both ways**: the shop owner signs up on their own, and the owner's **field team** signs shops up on the spot. |
| 4 | Listings are **free** at the start. Paid listings come later, together with a payment system (§9, phase D3). |
| 5 | Verification uses **both** the official Mela allotment list (when we can get it) and what the shop owner declares. Each source is labelled for what it is. |
| — | Still open: company name and the other legal facts (§11). |

## 1. What we build, in three phases

| Phase | What visitors get | What shops get | When |
|---|---|---|---|
| **D1: Directory** | Browse shops by category, search, "near me", shops on the Mela map, shop page with photos, what they sell, sector/landmark, hours, Call/WhatsApp (if the shop allows it), "Report this shop" | Sign-up with mobile OTP, own profile, edit, pause, delete; QR poster for the stall | Before the Mela (target §10) |
| **D2: Catalogue + enquiry** | Item list with prices, "Ask the shop", pre-order for pickup, reviews (moderated) | Manage items, answer enquiries, see enquiry counts | During the Mela 2027 or right after |
| **D3: Marketplace** | Online payment, order tracking, refunds | Featured/paid listings, payouts | Mela 2028 (needs payments, Refund Policy, GST, payout KYC) |

D1 does **not** include payments, UPI IDs, prices or ratings. A ratings system without verified purchases invites fake reviews, and showing a payment ID invites fraud (§7).

## 2. Who uses it (roles)

| Role | Can do | Sign-in |
|---|---|---|
| **Visitor** | Browse, search, map, call/WhatsApp, report a listing | None |
| **Shop owner** (`vendor`) | Create and edit their own shops (a vendor may have more than one stall), pause, delete account, download their data, see their consents | Mobile OTP |
| **Field agent** (`field_agent`) | Sign up a shop owner **on the owner's phone OTP**, take stall photos with GPS, mark "visited this edition" | Mobile OTP + TOTP (MFA) |
| **Moderator** (`moderator`) | Review new/edited listings, handle reports, match allotment records | OTP + TOTP |
| **Admin** (`admin`) | All of the above + manage staff, categories, import allotment list, feature flag | OTP + TOTP |

## 3. Main flows

```mermaid
flowchart LR
  subgraph Signup
    A[Shop owner or field agent<br/>opens /vendor/join] --> B[Mobile number + OTP<br/>to the shop owner's phone]
    B --> C[Ticks Vendor Terms + Privacy<br/>unticked box, checked on server]
    C --> D[Shop details: name, category,<br/>sector/landmark, pin on map,<br/>photos, what they sell, hours]
    D --> E[(Saved as 'pending review')]
  end
  E --> F[Moderator reviews]
  F -- approve --> G[Published on /shops<br/>cache refreshed]
  F -- reject with reason --> H[Shop owner edits and resubmits]
  G --> I[QR poster for the stall]
  J[Official allotment list<br/>CSV import] --> K[Moderator matches records]
  K --> G
  L[Field agent visits stall<br/>photo + GPS] --> G
```

**Visitor:** `/shops` → category or search → shop page → Call / WhatsApp / "Show on map" / "Report". The map gets a "Shops" layer with the same filters.

**Field-assisted sign-up:** the agent fills the form on their phone. The **shop owner's own phone** receives the OTP, and the owner tells the agent the code. This proves the number belongs to the shop owner and that they agreed. The ledger records `method = field_assisted` and the agent's ID.

**Edits:** text or photo changes to a published shop go back to review. The old version stays live until the new one is approved. Pausing or deleting takes effect immediately.

**Reports:** any visitor can report a listing (wrong place, fake, offensive, fraud). If a shop gets 3 open reports, it is hidden until a moderator looks at it. A moderator can always hide it at once.

## 4. Trust: verification levels (shown honestly)

| Level | Badge shown | How it's earned |
|---|---|---|
| `listed` | "Details from the shop owner" | OTP-verified phone + moderator review of the text and photos |
| `field_visited` | "Visited by our team on 〈date〉" | A field agent saw the stall **this edition** (photo + GPS within 150 m of the pin) |
| `allotment_matched` | "Matches the Mela allotment list (〈source〉, 〈date〉)" | Matched to a row of the official allotment list we hold, with its source and date |

Levels are per edition and expire with it (rule "facts carry proof", like `Sourced`). We never call a shop "official" or "approved by the Mela administration".

## 5. Data

### 5.1 What we collect and why (DPDP)

| Data | Why | Public? | Kept for |
|---|---|---|---|
| Shop owner's mobile number | Sign-in (OTP), contact from us | Only if the owner switches on **"Show my number to visitors"** (separate consent, off by default) | Until the account is deleted + 30 days |
| Owner's name | Account, contact | No (the **shop name** is public) | Same |
| Shop name, category, description, items, hours, languages | The listing | Yes | Until deleted; stays visible after the Mela as a year-round profile only if the owner keeps it (Q11) |
| Stall location (sector, landmark, map pin) | The listing, map | Yes | Same |
| Stall photos | The listing | Yes, after review; **EXIF including GPS removed** | Same |
| Allotment slip photo (optional) | Verification only | **Never**, private storage | Deleted 30 days after the review decision |
| Field-visit photo + GPS | Proof of the visit | No | End of edition + 90 days |
| Consent records, audit log | Proof of compliance and security | No | As long as needed to prove compliance (retention schedule in the Privacy Notice) |
| Visitor reports | Moderation | No; reporter phone/email is optional | 180 days |
| IP addresses | Rate limits, abuse | No; masked in logs | Rate-limit rows 24 h; security logs 180 days |

**Not collected:** Aadhaar, PAN, bank account, UPI ID, date of birth. Shop owners must be **18+** (Vendor Terms + a sign-up checkbox).

### 5.2 Tables (PostgreSQL, first migration)

- `users`: id, phone_e164 (unique), phone_verified_at, name, role, totp_secret_enc, status, created_at, deleted_at
- `sessions`: id, user_id, token_hash (unique), created_at, expires_at, revoked_at, ip_masked, user_agent
- `otp_challenges`: id, phone_hash, code_hash, purpose, attempts, expires_at, used_at, created_at
- `categories`: id, slug, name_en, name_hi, sort, active
- `shops`: id, vendor_id → users, slug (unique), name, category_id, description, items_text, hours, languages, sector, landmark, lat, lng, show_phone, whatsapp_phone, status (`draft` | `pending` | `published` | `rejected` | `paused` | `hidden`), verification_level, edition, published_at, created_by (agent), created_at, updated_at, deleted_at
- `shop_revisions`: pending edits waiting for review (JSON of the changed fields, reviewer, decision, reason)
- `shop_photos`: id, shop_id, storage_key (server-chosen random name), width, height, status, sort
- `allotment_records`: id, edition, source, source_date, plot_ref, sector, holder_name_masked, trade, imported_by, imported_at; `allotment_matches` (record ↔ shop, moderator, decided_at)
- `field_visits`: id, shop_id, agent_id, photo_key, lat, lng, distance_m, visited_at
- `reports`: id, shop_id, reason, note, contact (optional), ip_hash, status, created_at, resolved_by
- `consent_records` (**append-only**, closes **G-14**): user_id, visitor_id, purpose, status, method (`checkbox` | `field_assisted` | `cookie_banner` | `preferences`), source, notice_version, ip_masked, user_agent, actor_id, created_at
- `audit_log` (append-only): actor, action, target, before/after summary, ip_masked, created_at
- `rate_limits`: key, window_start, count (Postgres-based, so no Redis is needed in D1)
- `feature_flags`: key, enabled (`shops_directory`, `shops_signup`), created by a migration, **off** by default

Integrity: foreign keys with deliberate `ON DELETE`, `CHECK` on status/level/lat-lng range, UTC `timestamptz`, unique slug, one open revision per shop. Migrations: plain SQL files in `db/migrations/`, additive, each with a down file, run only by the deploy pipeline (database-safety rule).

## 6. How it fits this app

- **Routes (public, all 23 languages through `app/[lang]`):** `/shops`, `/shops/category/[slug]`, `/shops/[slug]`, plus a "Shops" layer on `/map` and shops in `/search`.
- **Routes (signed-in, `noindex`, EN + HI first):** `/vendor/join`, `/vendor` (my shops), `/vendor/shops/[id]`, `/vendor/consents`, `/vendor/account` (download data, delete account).
- **Admin:** `/admin/...` (moderation queue, reports, allotment import, field visits, staff, categories). It gets its own root layout, `noindex`, rate-limited, MFA, and follows the admin-panel standard (dark sidebar, shadcn).
- **Field team:** uses the same `/vendor/join` with the `field_agent` role on a phone browser (installable PWA). A Flutter screen can come later through the same API.
- **API for the Flutter app:** `GET /api/v1/shops`, `GET /api/v1/shops/[slug]`, `GET /api/v1/shop-categories`, `POST /api/v1/shops/[slug]/report`. One service layer (`lib/shops/*`) is shared by pages, server actions and the API.
- **Speed (Core Web Vitals):** public shop pages are cached with `'use cache'` + `cacheTag('shops')` / `cacheTag('shop:<id>')`. Approve/edit calls `updateTag`, so visitors get fast cached HTML and still see changes at once. Photos are resized on upload to WebP/AVIF in 3 widths and served with immutable cache headers. Shop lists are paginated (24 per page).
- **Language:** shop text is whatever the owner types (often Hindi). Page chrome is translated. Category names are EN + HI first.
- **Map:** shops become a new point category, from a cached GeoJSON route. Coordinates are rounded to 5 decimals.

## 7. Threat model (D1)

Assets: shop owners' phone numbers, visitors' trust (and money), admin powers, SMS credits, the site's reputation.

| Abuse | Defence (layer) | Test |
|---|---|---|
| Fake shop or impersonating a real one | OTP to the real phone, moderator review, honest badges, report button, auto-hide at 3 reports (prevent + detect) | Unreviewed shop is not public; 3 reports hide it |
| Fraud: "pay advance to this UPI" in the text | No payment fields; description filter for UPI IDs, links and account numbers → goes to review (prevent) | Text with `@upi`/URL is flagged |
| SMS pumping / OTP flood (costs money) | Per phone 3/15 min + 10/day, per IP 20/h, global daily cap, Indian numbers only, kill-switch flag (prevent + recover) | Over limit → 429 |
| OTP guessing | 6 random digits, hashed, 5-min expiry, 5 attempts, single use | 6th try refused; reuse refused |
| Shop owner A edits B's shop (IDOR) | Every query scoped to `vendor_id` from the session, never from the request (prevent) | Other owner → 404 |
| Field agent abuses the role | Agent can only create; can't publish; every action in the audit log; GPS distance stored (detect) | Agent publish → 403 |
| Admin account takeover | TOTP MFA required, session revoked on role change, admin rate limits, audit log, alerts on staff changes | No MFA → no admin access |
| Malicious upload | JPEG/PNG/WebP/HEIC only by magic bytes, ≤ 8 MB, re-encoded by `sharp` (strips EXIF/GPS and payloads), random names, private bucket for slips, `nosniff` | SVG/HTML → 422; output has no EXIF |
| XSS in shop text | Plain text only (no HTML/Markdown), React escaping, length limits, JSON-LD hex-encoded | Script text renders as text |
| Scraping all phone numbers | Number not in the HTML; revealed by a "Show number" tap → rate-limited endpoint (prevent) | 30 reveals/h/IP then 429 |
| Spam reports | Rate limit per IP, reports only hide at 3 distinct IPs | Same IP ×3 doesn't hide |
| Data leak through logs | No phone/OTP in logs; masked IDs | Log check in tests |
| Bad migration on production | Migrations only via pipeline, `DROP`/`TRUNCATE` blocked in prod, backups before deploy | Migration test on a throwaway DB |

Risk tier: **High** (auth, uploads, admin). That means a second review (`/security-review`), a kill-switch flag, and a pentest of the auth/upload flows before launch.

## 8. Legal pieces (same change as the code)

1. **New notice: Vendor Terms** (`lib/legal/notices/vendor-terms.ts`, EN + HI). It covers: who can list (18+, real stall), what is not allowed (fraud, banned goods, misleading claims), our right to review/hide/remove, no payment through us in D1, the shop owner is responsible for their goods and licences, free of charge, how to delete.
2. **Privacy Notice** update: shop owner, field-visit and report data (§5.1), purposes, retention, processors (SMS provider, storage, hosting, all in India if possible), "Show my number" consent, rights and the in-app delete.
3. **Cookie registry:** session cookie `mm_session` (strictly necessary, HttpOnly, Secure, SameSite=Lax, 30 days) and a CSRF token. No trackers.
4. **Consent ledger** (closes G-14) at every sign-up path (self, field-assisted, staff invite) and every "Show my number" change. **`/vendor/consents`** shows the history.
5. **Grievance:** "Report this shop" and a shop-owner complaint form write to the inbox (partly closes G-15).
6. **E-commerce rules:** in D1 we don't sell or take payments. Whether the Consumer Protection (E-Commerce) Rules, 2020 apply to a free directory is a **lawyer's question**. We still show the grievance officer and each listing's responsible party. Before D3 they will apply in full.
7. All texts are drafts until a lawyer reviews them. This is not legal advice.

## 9. Later phases (outline)

- **D2:** `shop_items` (name, price in paise, unit, photo), enquiries (visitor phone verified by OTP, forwarded by SMS/WhatsApp, rate-limited), pickup pre-orders (no money), reviews only after an enquiry or order (moderated). Item-price changes are logged.
- **D3:** payment gateway (owner picks; signature-verified webhooks, idempotent, row-locked), **Refund & Cancellation Policy**, orders state machine, vendor payout KYC through the gateway's own onboarding (we don't store bank numbers), payout hold, GST invoices, paid "featured" listings (server-priced). The full e-commerce rule set applies.

## 10. Work packages and estimate (D1)

| WP | Work | Days |
|---|---|---|
| S-0 | Postgres setup (local + staging + prod), migration runner, `db/` layer, flags, CI job with a throwaway DB | 2 |
| S-1 | Legal: Vendor Terms, Privacy update, cookie registry, consent ledger + API (G-14) | 2 |
| S-2 | Auth: OTP (SMS provider), sessions, roles, TOTP for staff, rate limits | 3 |
| S-3 | Uploads: storage, `sharp` pipeline, signed URLs for private files | 1.5 |
| S-4 | Shop owner area: join wizard, my shops, edit/revisions, pause, delete, data export, consents | 3 |
| S-5 | Public: `/shops`, category, shop page, search, map layer, JSON-LD `LocalBusiness` (only fields we hold), QR poster PDF/PNG | 3 |
| S-6 | Admin: moderation queue, reports, allotment CSV import + matching, field visits, staff | 3.5 |
| S-7 | Tests (negative + flows), security review, docs, change log | 2 |
| | **Total** | **≈ 20 dev-days** |

Today is 8 Dec. With one developer that ends around **6–7 Jan**, if nothing else is built. Field onboarding needs about a week before the opening (15 Jan) because stalls go up in the days before. **That clashes with Wave A** (offline, lost-person flow, family card, facilities; owner-todo 2026-12-07), which also targets 10 Jan. The owner must choose (§11 item 1).

## 11. Owner decisions and inputs needed

1. **Priority vs Wave A:** (a) shops first, Wave A after; (b) Wave A first, shops directory by ~25 Jan (onboarding during the Mela); (c) a second developer.
2. **Packages** (owner OK needed, rule "no new package without OK"):
   - `postgres` (DB driver, ~30 KB, no deps, server only);
   - `zod` (input validation, server only);
   - `sharp` (image re-encoding; Next already uses it optionally);
   - `@aws-sdk/client-s3` or the provider's S3-compatible client (photo storage, server only);
   - for the admin panel: shadcn/ui + Radix primitives + `sonner` + `clsx`/`tailwind-merge`/`class-variance-authority` (admin routes only, not in the public bundle).
   - TOTP is built on `node:crypto` (no package).
3. **Hosting + database:** where the app runs and which managed Postgres to use. It should be in an Indian region (Mumbai/Hyderabad), with daily encrypted off-site backups. This also fills `LEGAL_HOSTING_PROVIDER/REGION`.
4. **SMS OTP provider** (e.g. an Indian DLT-registered provider) **and DLT registration** of the sender ID + OTP template. TRAI rules make this take days, so start now. Alternative: WhatsApp OTP through a Business API provider.
5. **Photo storage:** S3-compatible bucket, Indian region if possible.
6. **Legal facts:** company/organisation name, address, Grievance Officer name/email/phone (still placeholders, G-03). A lawyer reviews Vendor Terms + the Privacy update.
7. **Mela administration:** who to ask for the 2027 allotment list (trades/plots per sector), and in what format. Until it arrives, shops are "Details from the shop owner" or "Visited by our team".
8. **Categories:** confirm the starting list: Puja samagri · Prasad & sweets · Food & tea · Blankets, bedding & tents · Rudraksh, malas & idols · Books & religious literature · Clothes & shawls · Toys & bangles · Daily needs (grocery, medicines OTC) · Services (barber, photographer, mobile charging, repair) · Other.
9. **Field team:** how many agents, and their phones (Android/iPhone). They get staff accounts with MFA.
