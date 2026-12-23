# Mela live-ops runbook (15 Jan – 6 Mar 2027)

_Plan item WP-13 · Last updated 2026-12-22 · Feature doc: [docs/features/live-ops.md](../features/live-ops.md)_

**Who this is for:** the owner, the updates editor, the reviewer and whoever is on call during the Mela. Read it once before 11 Jan. Keep it open on snan days.

**The one rule:** we are an independent guide. On the ground, **police and Mela announcements come first**. We only re-publish official facts, with their source. When in doubt, take something down rather than leave a wrong fact up.

---

## 1. Roles

Fill in the names before 11 Jan (owner-todo). Contact details go in the private contact sheet (§8), never in this repository.

| Role | What they do | Name |
|---|---|---|
| **Owner** | Final say; approves FREEZE-EXCEPTIONs; talks to officials and press | _[owner]_ |
| **Updates editor** | Watches official sources; adds updates; fixes facts | _[to be named, G-40]_ |
| **Reviewer** (second person) | Approves every `urgent` update, helpline change and FREEZE-EXCEPTION | _[to be named]_ |
| **On-call developer** | Deploys, rollback, outages, security | _[to be named]_ |

**On snan days**, the editor and the reviewer are both on duty from **04:00 to 22:00 IST**, and the developer is reachable by phone.

## 2. Daily rhythm

| When (IST) | Who | What |
|---|---|---|
| 06:00 | CI (automatic) | Daily run: checks fail if any fact has passed its `validUntil` date. Read the GitHub e-mail. |
| **06:00, 12:00, 18:00** | Editor | Check the official sources (§2.1). Add or end updates (§3). Note the check in the duty log. |
| 18:00 | Editor | Look at `/updates`: does anything shown "In force now" no longer apply? End it (§3, "Ending early"). |
| 21:00 | Editor | If tomorrow is a snan day, check §5 (freeze) and the snan-day plan boxes on that day's page. |

**Snan days and the day before:** check the sources **every hour** from 04:00 to 22:00.

### 2.1 Official sources to watch

Only sources the owner has confirmed count (owner-todo). The list below is the starting set; add each confirmed link here.
- **Prayagraj district administration:** `prayagraj.nic.in` (notices, press releases).
- **The Magh Mela administration's official site and app**, once the 2027 links are confirmed.
- **Uttar Pradesh Police / Prayagraj police:** official accounts. These count as a source only after they are added to `OFFICIAL_ACCOUNT_PREFIXES` (G-40).
- **Indian Railways:** special trains and diversions (`indianrailways.gov.in`, NTES, 139).
- **IMD:** cold-wave and fog warnings (`mausam.imd.gov.in`).

Never use a private news site, a WhatsApp forward or a social-media post from an unverified account as the source. If only such a source exists, **wait**.

## 3. Publishing an official update

Full how-to: [docs/features/official-updates.md](../features/official-updates.md).

1. Copy the example at the top of `lib/content/updates.ts`. Fill in the English **and** Hindi text, `source`, `publishedAt`, `validUntil` (and `validFrom` if it starts later), all in IST with `+05:30`.
2. Run `pnpm check:updates`.
3. Open a pull request. **`urgent` updates, helpline numbers and snan-day arrangements (`lib/content/snan-plan.ts`) need the reviewer's approval.** The reviewer compares every number and time with the source.
4. Merge. It goes live on deploy. **Target: under 10 minutes** from the official notice to live on snan days, under 1 hour on other days.
5. Open `/updates` and `/hi/updates` on a phone. Check the text, the time and the banner (for urgent ones).

**Ending early** (the authority lifts a closure): set `validUntil` to the time it was lifted. It moves to "Ended recently" after the deploy.

Content-only changes are allowed during a deploy freeze (§5).

## 4. Wrong information on the site

**Targets:** fixed within **1 hour on snan days**, 4 hours on other days. A wrong phone number or a wrong "open/closed" is always treated as a snan-day case.

1. **Confirm** against the official source. Don't fix one wrong fact with another guess.
2. **Fix or remove** it in the content file:
   - wrong number: set it back to `null` with `status: "unpublished"`;
   - wrong update: end it or correct it.
   Open a PR; the reviewer approves.
3. **Visible correction:** if visitors may have acted on it, publish an `important` update on `/updates`, e.g. *"Correction: the number shown for X until 10:40 was wrong. The right number is …"* (EN + HI), with the official source.
4. If people were sent to the wrong place or number and may be in danger, **tell the police control room** (112), and say so in the duty log.
5. Write a short change-log entry: what was wrong, since when, what was fixed and why it happened.

## 5. Deploy freeze

**Windows** (IST, from `lib/ops/freeze.ts`; print them with `pnpm ops:freeze-guard --calendar`):
- **Launch freeze: 11–14 Jan.**
- **Every main snan day: from 00:00 the day before to 23:59 on the day.** Snan dates are provisional until the official notice, so if the official date differs, update `lib/content/edition.ts` and the windows move with it.

**During a window:**
- **Allowed:** content and fact fixes only: `lib/content/**` (updates, helplines, snan plans, guides), `lib/facilities/data.ts`, notice texts, translations, docs and the change log.
- **Not allowed:** code, styles, packages, config, the service worker.
- **Enforced:** the CI job "Deploy freeze guard" fails a push to `master` that changes code during a window.
- **Exception** (security fix or outage only): the reviewer agrees, then the commit message carries `FREEZE-EXCEPTION: <what and why, who approved>`. Deploy, watch for 30 minutes, and note it in the duty log.

**Before 11 Jan:** ship and test everything code-related, then practise one update and one rollback (§6.2).

## 6. If the site is down

### 6.1 Quick checks (on-call developer, first 10 minutes)
1. Open the home page and `/help` from **two networks** (mobile data and Wi-Fi). Is it the site, or the network?
2. Check the hosting dashboard: last deploy, errors, CPU/memory, bandwidth.
3. If the last deploy is the likely cause, **roll back** (§6.2) first and investigate after.

### 6.2 Roll back
- **In the hosting dashboard:** promote the previous working deployment (the fastest way).
- **From git** if the host builds from `master`: `git revert <bad commit>` → push. Never force-push `master`.
- Then check `/help`, `/updates` and one snan page on a phone.

### 6.3 While it is down
1. **Show the static fallback page.** `public/fallback.html` has 112, the helplines and what to do if someone is lost, in EN + HI. It has no scripts and works on its own. The owner uploads a copy to a **separate** static host or sets it as the CDN error page (owner-todo). Regenerate it with `pnpm ops:fallback` whenever a helpline changes (`pnpm check:ops` fails if it is out of date).
2. Visitors who opened the site before still have the **offline pages** on their phones (help, lost, family card, snan pages, map).
3. **Post on the project's official social accounts:** *"Our site is down. In any emergency call 112. Lost person: go to the nearest police post or Khoya-Paya centre."* (EN + HI). The owner posts this.
4. Every 30 minutes, post a status line in the duty log until it is fixed.

### 6.4 After
Write a short incident note in the change log: what broke, for how long, the cause and the fix. Add a gap or test so it doesn't happen again.

## 7. Security incident or data breach

The site stores no visitor personal data on our servers (family cards, My camp and the location stay on the phone). The **shops directory and accounts** do store personal data, so a breach there is a legal event.

1. **Contain:** turn off the feature flag of the affected part, rotate the leaked keys, revoke sessions.
2. **Owner** decides within 1 hour whether personal data may be affected.
3. **If yes (DPDP Rules):** tell the **Data Protection Board of India** and every affected person **without delay** with what is known, then send a **detailed report within 72 hours**. Record who knew what and when.
4. Preserve the logs. Don't delete evidence.
5. Change-log entry plus a new gap; the security review is repeated before the feature is switched back on.

## 8. Contacts

Real numbers and names live in the **private contact sheet** kept by the owner (not in git): the hosting support line, the domain/DNS account, the on-call phones, and the Mela media cell if one is published. Public emergency numbers are on `/help` and in the fallback page.

## 9. Duty log

Keep one shared sheet per day with columns: time (IST) · who · what checked or changed · source link · PR link. Keep it until 30 days after the Mela.
