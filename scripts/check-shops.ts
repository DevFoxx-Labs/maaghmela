/**
 * Shops directory guard tests (pure logic, no database), run with `pnpm check:shops` and in CI.
 * Database-backed flow tests live in scripts/db/test-shops.ts (need a throwaway Postgres).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { can, clientIp, maskIp, maskPhone, normaliseMobile } from "../lib/auth/identity.ts";
import { dbEnv, destructiveAllowed } from "../lib/db/env.ts";
import { retryAfter, windowStart } from "../lib/security/rate-limit.ts";
import {
  cleanText, distanceMetres, moderationInput, reportInput, roundCoord, shopFlags, shopInput,
  signupConsentInput, slugify, textFlags,
} from "../lib/shops/validation.ts";

const validShop = { name: "Shukla Puja Bhandar", category: "puja-samagri", sector: "Sector 3" };

test("mobile numbers: only Indian mobiles, normalised to E.164", () => {
  assert.equal(normaliseMobile("98765 43210"), "+919876543210");
  assert.equal(normaliseMobile("+91-98765-43210"), "+919876543210");
  assert.equal(normaliseMobile("09876543210"), "+919876543210");
  assert.equal(normaliseMobile("919876543210"), "+919876543210");
  assert.equal(normaliseMobile("+915123456789"), null, "landline-style start digit");
  assert.equal(normaliseMobile("+14155550100"), null, "foreign number (SMS pumping)");
  assert.equal(normaliseMobile(12345), null);
  assert.equal(maskPhone("+919876543210"), "+91 98••• ••210");
});

test("IPs are masked before storage; spoofed X-Forwarded-For is ignored", () => {
  assert.equal(maskIp("203.0.113.77"), "203.0.113.0");
  assert.equal(maskIp("::ffff:203.0.113.77"), "203.0.113.0");
  assert.equal(maskIp("2001:db8:abcd:12::1"), "2001:db8:abcd::/48");
  assert.equal(maskIp("garbage"), null);
  const h = new Headers({ "x-forwarded-for": "6.6.6.6, 198.51.100.4" });
  assert.equal(clientIp(h, 1), "198.51.100.4", "the hop our proxy added, not the visitor's claim");
});

test("roles: deny by default; field agents and vendors can't moderate", () => {
  assert.equal(can("vendor", "shop.review"), false);
  assert.equal(can("field_agent", "shop.review"), false);
  assert.equal(can("field_agent", "shop.assist.create"), true);
  assert.equal(can("moderator", "staff.manage"), false);
  assert.equal(can("admin", "staff.manage"), true);
  assert.equal(can(null, "shop.own.manage"), false);
  assert.equal(can("vendor", "nonexistent"), false);
});

test("database environment: unknown or remote = production; destructive only locally", () => {
  assert.equal(dbEnv({}), "production");
  assert.equal(dbEnv({ DB_ENV: "local", DATABASE_URL: "postgres://u:p@db.example.com/x" }), "production");
  assert.equal(dbEnv({ DB_ENV: "local", DATABASE_URL: "postgres://u:p@localhost:5432/x" }), "local");
  assert.equal(dbEnv({ DB_ENV: "staging", DATABASE_URL: "postgres://u:p@db.example.com/x" }), "staging");
  assert.equal(destructiveAllowed({ DB_ENV: "staging", DATABASE_URL: "postgres://u:p@localhost/x" }), false);
  assert.equal(destructiveAllowed({ DB_ENV: "test", DATABASE_URL: "postgres://u:p@127.0.0.1/x" }), true);
});

test("rate-limit windows", () => {
  const now = Date.UTC(2027, 0, 15, 10, 7, 30);
  assert.equal(windowStart(now, 900).toISOString(), "2027-01-15T10:00:00.000Z");
  assert.equal(retryAfter(now, 900), 450);
});

test("shop input: valid shop passes with safe defaults (optional consents off)", () => {
  const s = shopInput.parse(validShop);
  assert.equal(s.showPhone, false, "showing the number is opt-in");
  assert.equal(s.whatsapp, false);
  assert.equal(s.lat, null);
  assert.deepEqual(s.languages, []);
});

test("shop input: rejects unknown fields (mass assignment), markup, bad pins, no location", () => {
  assert.throws(() => shopInput.parse({ ...validShop, status: "published" }), "status is server-owned");
  assert.throws(() => shopInput.parse({ ...validShop, vendorId: 1 }));
  assert.throws(() => shopInput.parse({ ...validShop, verificationLevel: "allotment_matched" }));
  assert.throws(() => shopInput.parse({ ...validShop, description: "<script>alert(1)</script>" }));
  assert.throws(() => shopInput.parse({ ...validShop, lat: 28.6, lng: 77.2 }), "Delhi is outside the Mela");
  assert.throws(() => shopInput.parse({ ...validShop, lat: 25.43 }), "lat without lng");
  assert.throws(() => shopInput.parse({ name: "Shop", category: "other" }), "no location at all");
  assert.throws(() => shopInput.parse({ ...validShop, whatsapp: true }), "WhatsApp without show number");
  assert.throws(() => shopInput.parse({ ...validShop, category: "../etc" }));
  assert.throws(() => shopInput.parse({ ...validShop, name: "x".repeat(81) }));
});

test("text is cleaned of control and bidi characters", () => {
  assert.equal(cleanText("  Ram\u202E  Prasad\u200B \u0007 "), "Ram Prasad");
  assert.equal(shopInput.parse({ ...validShop, name: "  Gupta\u202E   Store " }).name, "Gupta Store");
});

test("payment IDs, links and long numbers in text go to review (fraud)", () => {
  assert.deepEqual(textFlags("Pay advance to ramu@okaxis"), ["payment_id"]);
  assert.ok(textFlags("Order at www.cheap-prasad.xyz").includes("link"));
  assert.ok(textFlags("Call 98765 43210 now").includes("number"));
  assert.deepEqual(textFlags("Fresh peda, 250 g ₹120, open 5am–10pm"), []);
  assert.deepEqual(shopFlags({ name: "A", description: "", itemsText: "pay 9876543210@ybl", hours: "", landmark: "" }), ["payment_id", "number"]);
});

test("coordinates rounded to 5 decimals; distance for field visits", () => {
  assert.equal(roundCoord(25.4301234), 25.43012);
  assert.equal(roundCoord(null), null);
  const d = distanceMetres({ lat: 25.43, lng: 81.88 }, { lat: 25.431, lng: 81.88 });
  assert.ok(d > 100 && d < 120, `~111 m, got ${d}`);
});

test("slugs are URL-safe; Devanagari names fall back to the category", () => {
  assert.equal(slugify("Shukla Puja Bhandar!", "puja-samagri", "a1b2"), "shukla-puja-bhandar-a1b2");
  assert.equal(slugify("शुक्ला भंडार", "puja-samagri", "a1b2"), "puja-samagri-a1b2");
  assert.match(slugify("x".repeat(200), "other", "zz"), /^[a-z0-9-]{3,80}$/);
});

test("sign-up needs ticked Terms + 18+ (not pre-ticked, checked on the server)", () => {
  assert.throws(() => signupConsentInput.parse({ name: "Ram" }));
  assert.throws(() => signupConsentInput.parse({ name: "Ram", acceptTerms: false, confirmAdult: true }));
  assert.throws(() => signupConsentInput.parse({ name: "Ram", acceptTerms: "true", confirmAdult: true }), "string 'true' is not a tick");
  assert.throws(() => signupConsentInput.parse({ name: "Ram", acceptTerms: true, confirmAdult: false }));
  assert.ok(signupConsentInput.parse({ name: "Ram", acceptTerms: true, confirmAdult: true }));
});

test("reports and moderation decisions are allow-listed", () => {
  assert.throws(() => reportInput.parse({ reason: "dislike" }));
  assert.ok(reportInput.parse({ reason: "fraud", note: "asked for advance" }));
  assert.throws(() => moderationInput.parse({ decision: "reject", reason: "" }), "rejection needs a reason");
  assert.throws(() => moderationInput.parse({ decision: "delete" }));
  assert.ok(moderationInput.parse({ decision: "approve" }));
});

test("migration: append-only ledger, safe defaults, flags off", () => {
  const up = readFileSync("db/migrations/0001_shops_directory.up.sql", "utf8");
  assert.match(up, /CREATE TRIGGER consent_records_append_only BEFORE UPDATE OR DELETE ON consent_records/);
  assert.match(up, /CREATE TRIGGER audit_log_append_only BEFORE UPDATE OR DELETE ON audit_log/);
  assert.match(up, /show_phone\s+boolean NOT NULL DEFAULT false/);
  assert.match(up, /status\s+text NOT NULL DEFAULT 'pending'/, "new shops wait for review");
  assert.match(up, /\('shops_directory', false\)/);
  assert.doesNotMatch(up, /\b(DROP TABLE|TRUNCATE)\b/i, "up migrations are additive");
  assert.doesNotMatch(up, /\bfloat|real|double precision\b/i, "no float columns");
  assert.doesNotMatch(up, /aadhaar|pan_number|bank_account|upi_id/i, "data we decided not to collect");
});
