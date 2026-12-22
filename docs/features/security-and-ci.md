# Security headers, CI gates and sourced facts

_Last updated 2026-12-22 (JavaScript budget gate, F4) · Change log: [2026-12-07 — Week 1](../../changes/CHANGELOG.md), [2026-12-22 — JavaScript budget](../../changes/CHANGELOG.md)_

## What it does and why

Three safety nets that work automatically, so no single person has to remember them:

1. **Security headers on every page**, including a Content-Security-Policy (CSP). The CSP tells the browser to load scripts, styles, images, fonts and data **only from our own site**. If someone managed to inject a script from another website, the browser would refuse to run it. Other website pages can't put ours in a frame (clickjacking).
2. **CI gates** (GitHub Actions). On every push and pull request, the code is type-checked, linted, tested, built, audited for vulnerable packages, scanned for leaked secrets and scanned for common security bugs. A failure blocks the merge (once the owner turns on branch protection).
3. **Sourced facts.** Facts that change per Mela or could hurt someone if wrong (helplines, reporting channels, later facilities and closures) carry their proof: status, source, "checked on" and "valid until". Visitors see a small stamp under the fact. The tests refuse a fact that breaks the rules, and the **daily** CI run turns red once a fact's "valid until" date has passed.

## Who uses it

- **Visitors** see the stamps ("Official source · cybercrime.gov.in", "Not yet published by the Mela administration") and are protected by the headers. They never interact with them.
- **Developers and editors** get a red CI run when something is wrong.
- **The owner** turns on branch protection and reads the daily-run e-mails from GitHub.

## How it works

```mermaid
flowchart LR
  PR[Push / pull request / daily 06:00 IST] --> V[verify: typecheck · lint · pnpm check · build]
  PR --> A[audit: pnpm audit --prod, high+]
  PR --> S[secrets: gitleaks, full history]
  PR --> Z[sast: Semgrep OWASP + TS + React]
  V & A & S & Z --> M{All green?}
  M -- yes --> OK[Merge allowed]
  M -- no --> NO[Blocked]
```

**Sourced fact statuses** (`lib/content/sourced.ts`):

| Status | Meaning | Stamp | Rules |
|---|---|---|---|
| `unpublished` | Will exist, not yet published officially | "Not yet published by the Mela administration" | No number, no "checked on" |
| `provisional` | Calculated (e.g. panchang dates), not official | "Provisional" | — |
| `official` | From an official source | "Official source (, checked <date>) · <source>" | `source` (https) required |
| `field-verified` | Seen on the ground by our team | "Checked on the ground <date> · <source>" | `source` + `checkedOn` required |

Every fact may have `validUntil`. Mela-specific facts use the Mela end date.

## The CSP, and why it is not nonce-based

The policy (from `lib/security/headers.ts`):
- `default-src 'self'`; scripts, styles, fonts, data connections, workers and the manifest come from our own origin only;
- images also allow `data:` and `blob:` (map and canvas);
- `object-src`, `frame-src` and `frame-ancestors` are `'none'`;
- `form-action` and `base-uri` are `'self'`;
- `upgrade-insecure-requests` is on in production.

`'unsafe-eval'` is allowed only in development (React's debug tools need it).

**Trade-off (owner should know):** scripts still allow `'unsafe-inline'`. Next.js 16 can only add per-request nonces to pages rendered on every request. That would switch off the static pages and CDN caching. It would also break the offline copy planned for the Mela (WP-01) and slow every page on 4G. Because no other host is allowed, an attacker can't load a script from elsewhere. Inline injection is limited by React escaping all text and by the JSON-LD escaping test. Removing `'unsafe-inline'` with hash-based CSP (Next's SRI, still experimental) is gap **G-32**.

## JavaScript budget (F4)

**Why:** on a mid-range phone on 4G, every kilobyte of JavaScript costs download and parse time before buttons work. The web-performance rule is **≤ 170 KB of JavaScript (gzip) before a page is usable**.

**How it is measured** (`pnpm check:bundle`, CI step after `pnpm build`): for 12 key pages, the check reads the prerendered HTML and adds up the gzipped size of every `/_next/static/*.js` it loads (scripts and preloads). Two things are left out:
- **`<script noModule>`**: Next's 38 KB polyfill for very old browsers. Modern browsers never download it. Counting it was why earlier notes said "184–201 KB".
- **Files fetched after load**, such as prefetches of linked pages and lazy parts.

A headless-Chrome network trace on 2026-12-22 matched these numbers. On `/places` and `/help`, 9 files (157.6 and 158.7 KB) downloaded before the load event, and 5–6 small prefetch files (27–31 KB) came after.

**Where it stands (2026-12-22):**

| Pages | First-load JS (gzip) |
|---|---|
| Home, places, help, lost, family card, snan pages, essentials, updates (EN + HI) | 156–165 KB ✔ |
| `/map` | ~174 KB, a named exception up to 180 KB (G-24) |

About 140 KB of this is the Next.js/React runtime, which every page needs. Our own shared code (header menus, language and theme switch, consent, offline manager, tab bar) is about 12 KB. So a page has roughly 5–15 KB of headroom for its own interactive parts.

**Rules:**
- A page over its limit fails CI.
- There may be at most 2 exceptions. Each must be at most 10 KB over the budget, name a gap number, and be listed in the check.
- New heavy widgets must load after paint, as maplibre already does.
- Something tried and dropped: lazy-loading the cookie banner and preferences dialog. The loader code cost as much as it saved (about 2–3 KB), so the change was reverted.

## Switches

| What | Where | Effect |
|---|---|---|
| Branch protection | GitHub → Settings → Branches → `master` → require the 4 CI jobs | Without it, CI only warns |
| Adding a third-party host (analytics, embed, tiles) | `lib/security/headers.ts` **and** `lib/consent/cookie-registry.ts` + notices | `pnpm check:security` fails until the test is updated on purpose |

## Rules and limits

- No third-party `<script src="https://…">` and no remote imports (tested).
- Any `POST`/`PUT`/`PATCH`/`DELETE` route or server action fails `check:security` unless it calls `rateLimit(` (none exist yet; Phase 2).
- A Mela helpline number without `status: "official"` (or `field-verified`) and a source fails `check:content`.

## Data stored

None. Headers and checks store nothing about visitors.

## Web vs app vs admin

Web only today. The future JSON API (`/api/*`) gets the same headers. The admin panel (Phase 2) will add MFA, roles and an audit log.

## How to test by hand

- [ ] `pnpm typecheck && pnpm lint && pnpm check && pnpm build` all pass locally.
- [ ] `pnpm start`, open `/`, `/help`, `/map` in Chrome → DevTools → Console: no "Refused to load / violates the Content Security Policy" messages; the map draws.
- [ ] DevTools → Network → the page document → Response headers include `content-security-policy`.
- [ ] `/help` → "Who to call, where to report": nine cards; the camp-problem card has no button and says "Until then…"; each card ends with a source stamp.
- [ ] Break a fact on purpose (e.g. give `melaHelplines[0]` a number) → `pnpm check:content` fails. Revert.

## Known limits / open gaps

- **G-32** 🟡 `'unsafe-inline'` in `script-src` (see above).
- **G-09** 🟠 partly fixed: no Lighthouse CI and no browser tests yet (need owner OK for `@lhci/cli` and Playwright).
- The CI workflow has not run on GitHub yet: it runs on the first push.

## Key files

| Part | File |
|---|---|
| Headers + CSP | `lib/security/headers.ts`, applied in `next.config.ts` |
| Guard tests | `scripts/check-security.ts` (`pnpm check:security`) |
| CI | `.github/workflows/ci.yml` |
| Sourced facts | `lib/content/sourced.ts`, `components/ui/fact-stamp.tsx`, tests in `scripts/check-content.ts` |
| Who to call | `lib/content/help.ts` (`reportChannels`, `melaSeva`), `components/help/report-router.tsx` |
