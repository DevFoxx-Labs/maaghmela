# Phase 0 hand tests (test week, before 10 January 2027)

_Written 2026-12-08 · Plan week 5 ([problem-solution-map.md](../plan/problem-solution-map.md) §6) · Results go into the change log, one entry per session_

**Who this is for:** the owner and anyone helping test, including volunteers who are not developers. Machines have already checked what they can (see the change log, "Week 5"). These checks need **real phones, real printers and real people**.

Write down the phone model, Android/iOS version, browser and date for every check. Mark each box ✅ or ❌, and note what went wrong in plain words.

---

## 1. Phones you need

| # | Phone | Why |
|---|---|---|
| A | A cheap Android (≈ ₹8–10k, 3–4 GB RAM), Chrome | What most pilgrims carry |
| B | A mid-range Android, Chrome | Typical family phone |
| C | An iPhone, Safari | iOS can delete website storage after weeks without a visit |
| D | Optional: Android with a feature-phone-like data plan, Jio/Airtel 4G only | Slow network |

---

## 2. Airplane-mode test (offline mode, gap G-34)

On each phone:

1. With signal, open the site, then **/hi** (Hindi) once. Wait **one minute**.
2. Open **मेला मानचित्र / Mela Atlas** → tap **Save map for offline** → wait for "Map saved on this phone".
3. Optional: Chrome menu → **Add to Home screen** (Safari: Share → Add to Home Screen).
4. Turn on **airplane mode**.
5. Open the site from the home-screen icon or the browser, and check each page:

| Page | Opens? | Banner "You're offline / आप ऑफ़लाइन हैं"? | Notes |
|---|---|---|---|
| Home | ☐ | ☐ | |
| Help (`/help`, `/hi/help`) | ☐ | ☐ | |
| Someone is lost (`/help/lost`) | ☐ | ☐ | |
| Family card: type a name and number, see the card | ☐ | ☐ | |
| Snan dates + one snan day | ☐ | ☐ | |
| Essentials, Etiquette, Journey, Kalpvas | ☐ | ☐ | |
| Mela Atlas: does the map draw? | ☐ | ☐ | |
| A page you never opened (e.g. a People page): "You're offline" page with 112 | ☐ | — | |
| Tap **112** on the offline page: does the dialler open? (don't call) | ☐ | — | |

6. Turn airplane mode off and reload: the banner disappears.

**iPhone extra:** repeat step 5 after **one week** without opening the site.

---

## 3. Family card print test

1. On a laptop, make 4 cards → **Print cards** → print on A4. Check:
   - 4 cards on one sheet;
   - the cut lines show;
   - the Hindi and English labels are sharp.
2. On Android, make 1 card → **Print cards** → print through the phone's print service (or "Save as PDF"). Check that it is readable.
3. **Save as image** on Android and iPhone: check that the picture is in the gallery and the number is readable.
4. Cut one card, put it in a plastic sleeve, and keep it in a pocket for a day: still readable?

---

## 4. Hallway tests (5 people, at least 2 aged 60+)

Pick people who have **never seen the site**. Use their own phone if possible. Don't help; just watch, note the time and where they hesitate. Ask in the language they prefer.

| Task (say exactly this) | Target | P1 | P2 | P3 | P4 | P5 |
|---|---|---|---|---|---|---|
| "Your grandchild is lost at the Mela. Use this website to find out what to do." | ≤ 30 s to the steps | | | | | |
| "Make a card for your grandchild with your phone number." | ≤ 3 min | | | | | |
| "Find when Mauni Amavasya is." | ≤ 30 s | | | | | |
| "Find where to complain about a broken toilet." | ≤ 45 s | | | | | |
| "Save the map so it works without network." | ≤ 1 min | | | | | |

After each person ask:
- What was confusing?
- Was the Hindi easy to read?
- Would you trust this site?

Note their age group and phone. No names.

**DPDP:** ask permission before you note anything. Note only the age group, phone model and their answers, never names, phone numbers or photos of faces. Delete the notes after the findings are written into the change log.

---

## 5. Real-world checks (owner)

- [ ] **Lighthouse** (Chrome DevTools → Lighthouse → Mobile) on `/`, `/help`, `/snan-dates`, once the site is on its real domain. Record the scores in the change log. The in-house measurements are in the Week 5 change-log entry.
- [ ] **Screen reader:** TalkBack (Android) on `/help` and `/hi/help`. Can you reach Call 112, "Someone is lost?" and the cards?
- [ ] **Printers:** the family card on one shop printer (cyber café), since many families will print there.

---

## 6. When something fails

- A safety page does not open offline, or a number/button is wrong: **stop and report at once**. This is a launch blocker.
- Anything else: write it into `docs/known-gaps.md` (or ask the developer to), with the phone and the steps.
