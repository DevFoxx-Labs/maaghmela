/**
 * Security guard tests, run with `pnpm check:security` (Node 24, no extra packages) and in CI.
 * Guards: CSP and security headers on every route; no 'unsafe-eval' or wildcard sources in
 * production; no third-party script hosts; no public write endpoint without a rate limiter.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { contentSecurityPolicy, cspDirectives, securityHeaders } from "../lib/security/headers.ts";

const prod = cspDirectives({ dev: false });

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(name)) out.push(p);
  }
  return out;
}

test("production CSP locks everything to our own origin", () => {
  assert.deepEqual(prod["default-src"], ["'self'"]);
  assert.deepEqual(prod["object-src"], ["'none'"]);
  assert.deepEqual(prod["frame-ancestors"], ["'none'"]);
  assert.deepEqual(prod["frame-src"], ["'none'"]);
  assert.deepEqual(prod["base-uri"], ["'self'"]);
  assert.deepEqual(prod["form-action"], ["'self'"]);
  assert.deepEqual(prod["connect-src"], ["'self'"], "a new connect-src host needs the cookie registry + notices too");
  assert.ok("upgrade-insecure-requests" in prod);
  assert.ok(!prod["script-src"].includes("'unsafe-eval'"), "no 'unsafe-eval' in production");
});

test("CSP has no wildcard, plain-http or third-party sources", () => {
  for (const [name, values] of Object.entries(prod)) {
    for (const v of values) {
      assert.ok(!v.includes("*"), `${name}: wildcard ${v}`);
      assert.ok(!/^https?:/.test(v), `${name}: host ${v} — third parties need the consent registry first (G-32)`);
      assert.ok(["'self'", "'none'", "'unsafe-inline'", "data:", "blob:"].includes(v), `${name}: unexpected source ${v}`);
    }
  }
  assert.ok(!contentSecurityPolicy({ dev: false }).includes("\n"));
  assert.match(contentSecurityPolicy({ dev: true }), /'unsafe-eval'/, "dev keeps React's debugging eval");
});

test("every route sends the security headers", () => {
  const keys = securityHeaders({ dev: false }).map((h) => h.key);
  for (const k of ["Content-Security-Policy", "X-Content-Type-Options", "Referrer-Policy", "X-Frame-Options", "Permissions-Policy", "Strict-Transport-Security"]) {
    assert.ok(keys.includes(k), k);
  }
  const config = readFileSync("next.config.ts", "utf8");
  assert.match(config, /source: "\/:path\*", headers: securityHeaders/, "next.config.ts must apply securityHeaders to /:path*");
  assert.match(config, /buildSecurityHeaders\(/, "next.config.ts must build headers from lib/security/headers.ts");
});

test("no third-party <script> or remote script imports in app code", () => {
  for (const file of [...walk("app"), ...walk("components"), ...walk("lib")]) {
    const src = readFileSync(file, "utf8");
    assert.ok(!/<script[^>]+src=["'{]?\s*["'`]?https?:/i.test(src), `${file}: third-party script tag`);
    assert.ok(!/from ["']https?:/.test(src), `${file}: remote import`);
  }
});

test("no public write endpoint exists without a rate limiter", () => {
  // Phases 0–1 have no write endpoints. The first one (consent ledger, forms) must add a
  // limiter (lib/rate-limit) and update this test — security rule: public writes are throttled.
  const routes = walk("app").filter((f) => /route\.(ts|tsx)$/.test(f));
  for (const file of routes) {
    const src = readFileSync(file, "utf8");
    const writes = src.match(/export\s+(async\s+)?function\s+(POST|PUT|PATCH|DELETE)\b/g) ?? [];
    // requestOtp() applies its own per-number, per-IP and global limits (lib/auth/otp.ts).
    const code = src.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
    if (writes.length) assert.match(code, /\b(rateLimit|requestOtp)\(/, `${file}: ${writes.join(", ")} without rateLimit()`);
  }
  const actions = [...walk("app"), ...walk("components"), ...walk("lib")].filter((f) => /^["']use server["']/m.test(readFileSync(f, "utf8")));
  assert.deepEqual(actions, [], "server actions are public write endpoints: add a limiter and update this test");
});

test("no invisible direction-control characters in source code (Trojan Source, CVE-2021-42574)", () => {
  // Write them as escapes ("\u202E") so reviewers can see them. Scripts, styles and app code.
  const BIDI = /[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/;
  const files = [...walk("app"), ...walk("components"), ...walk("lib"), ...walk("scripts"), "public/sw.js", "proxy.ts", "next.config.ts"];
  for (const f of files) assert.ok(!BIDI.test(readFileSync(f, "utf8")), `${f}: literal bidi control character; write it as an escape sequence`);
});
