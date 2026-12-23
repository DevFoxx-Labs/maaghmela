/**
 * Live-ops checks (WP-13) — `pnpm check:ops`.
 * Guards: freeze windows cover the launch and every snan day; content-only changes pass a freeze,
 * code changes need FREEZE-EXCEPTION; the static fallback page is current, self-contained and
 * uses only real helpline numbers; the runbook exists and covers its sections.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { melaEdition, SNAN_SLUGS } from "../lib/content/edition.ts";
import { melaHelplines, nationalHelplines } from "../lib/content/help.ts";
import { activeFreezes, freezeVerdict, freezeWindows, indiaDate, isContentPath, LAUNCH_FREEZE } from "../lib/ops/freeze.ts";
import { FALLBACK_FILE, fallbackHtml } from "../lib/ops/fallback.ts";

const at = (iso: string) => Date.parse(iso);

test("freeze windows: the launch freeze and one window per dated snan day, each starting the day before", () => {
  const w = freezeWindows();
  assert.ok(w.some((x) => x.id === "launch" && x.from === LAUNCH_FREEZE.from && x.to === LAUNCH_FREEZE.to));
  for (const slug of SNAN_SLUGS) {
    const date = melaEdition.bathingDates[slug];
    if (!date) continue;
    const win = w.find((x) => x.id === slug);
    assert.ok(win, `${slug}: no freeze window`);
    assert.equal(win.to, date);
    assert.equal(Date.parse(`${win.to}T00:00:00Z`) - Date.parse(`${win.from}T00:00:00Z`), 86_400_000, `${slug}: starts the day before`);
  }
  assert.deepEqual(w.map((x) => x.from), [...w.map((x) => x.from)].sort(), "in date order");
});

test("freeze windows use India time", () => {
  assert.equal(indiaDate(at("2027-02-04T18:29:00Z")), "2027-02-04");
  assert.equal(indiaDate(at("2027-02-04T18:30:00Z")), "2027-02-05");
  const windows = [{ id: "x", label: "X", from: "2027-02-05", to: "2027-02-06" }];
  assert.equal(activeFreezes(at("2027-02-04T18:29:00Z"), windows).length, 0, "23:59 IST the day before the window: open");
  assert.equal(activeFreezes(at("2027-02-04T18:30:00Z"), windows).length, 1, "00:00 IST: frozen");
  assert.equal(activeFreezes(at("2027-02-06T18:29:00Z"), windows).length, 1, "23:59 IST on the snan day: frozen");
  assert.equal(activeFreezes(at("2027-02-06T18:30:00Z"), windows).length, 0, "next day: open");
});

test("content paths vs code paths", () => {
  for (const p of ["lib/content/updates.ts", "lib/content/help.ts", "lib/content/snan-plan.ts", "lib/content/hi/help.ts", "docs/runbooks/mela-live-ops.md", "changes/CHANGELOG.md", "lib/facilities/data.ts", "lib/i18n/messages/hi.ts", "lib\\content\\edition.ts"]) {
    assert.ok(isContentPath(p), p);
  }
  for (const p of ["components/updates/urgent-banner.tsx", "app/[lang]/help/page.tsx", "lib/updates/model.ts", "public/sw.js", "package.json", "next.config.ts", "app/globals.css", "lib/facilities/query.ts", "proxy.ts", "pnpm-lock.yaml"]) {
    assert.equal(isContentPath(p), false, p);
  }
});

test("freeze verdict: content passes, code is blocked, FREEZE-EXCEPTION lets an agreed fix through", () => {
  const windows = [{ id: "m", label: "Snan day: mauni-amavasya", from: "2027-02-05", to: "2027-02-06" }];
  const inFreeze = at("2027-02-05T10:00:00+05:30");
  const outside = at("2027-02-08T10:00:00+05:30");
  assert.ok(freezeVerdict(inFreeze, ["lib/content/updates.ts", "changes/CHANGELOG.md"], ["Add bridge closure"], windows).ok, "content during freeze");
  const blocked = freezeVerdict(inFreeze, ["lib/content/updates.ts", "components/updates/update-card.tsx"], ["Tweak card"], windows);
  assert.equal(blocked.ok, false, "code during freeze");
  assert.deepEqual(blocked.codeFiles, ["components/updates/update-card.tsx"]);
  assert.ok(freezeVerdict(inFreeze, ["proxy.ts"], ["Fix outage\n\nFREEZE-EXCEPTION: site returns 500 on /help, approved by R."], windows).ok);
  assert.equal(freezeVerdict(inFreeze, ["proxy.ts"], ["FREEZE-EXCEPTION:"], windows).ok, false, "an exception needs a reason");
  assert.ok(freezeVerdict(outside, ["components/x.tsx"], ["Feature"], windows).ok, "no freeze, no block");
});

test("fallback page: current, self-contained, EN + HI, real numbers only", () => {
  const html = fallbackHtml("Magh Mela Prayagraj");
  assert.ok(existsSync(FALLBACK_FILE), `${FALLBACK_FILE} missing: run pnpm ops:fallback`);
  assert.equal(readFileSync(FALLBACK_FILE, "utf8"), html, `${FALLBACK_FILE} is out of date: run pnpm ops:fallback`);
  assert.doesNotMatch(html, /<script|<link|<img|<iframe|src=|@import|url\(/i, "no scripts or external files: it must work when everything else is down");
  assert.match(html, /href="tel:112"/);
  assert.match(html, /[ऀ-ॿ]/, "Hindi text");
  const known = new Set([...nationalHelplines.map((h) => h.number), ...melaHelplines.flatMap((h) => (h.number ? [h.number] : []))]);
  for (const m of html.matchAll(/href="tel:([^"]+)"/g)) assert.ok(known.has(m[1]), `unknown number ${m[1]}`);
  for (const h of melaHelplines) if (h.status !== "official" && h.number) assert.ok(!html.includes(h.number), "no unofficial Mela number");
});

test("the live-ops runbook exists and covers every section", () => {
  const doc = readFileSync("docs/runbooks/mela-live-ops.md", "utf8");
  for (const heading of ["Roles", "Daily rhythm", "Publishing an official update", "Wrong information", "Deploy freeze", "If the site is down", "Security incident or data breach", "Contacts"]) {
    assert.match(doc, new RegExp(`^## .*${heading}`, "m"), `runbook section "${heading}"`);
  }
  assert.match(doc, /FREEZE-EXCEPTION/);
  assert.match(doc, /fallback\.html/);
});

test("CI runs the freeze guard on pushes to master", () => {
  const ci = readFileSync(".github/workflows/ci.yml", "utf8");
  assert.match(ci, /pnpm ops:freeze-guard/);
  assert.match(ci, /FREEZE_BASE: \$\{\{ github\.event\.before \}\}/);
});
