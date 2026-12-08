/**
 * Small crypto helpers for sign-in (server only, node:crypto, no packages).
 * AUTH_SECRET (≥ 32 random bytes, base64/hex) keys every HMAC; without it sign-in fails closed.
 */
import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

export class AuthNotConfigured extends Error {
  constructor() {
    super("AUTH_SECRET is missing or too short");
    this.name = "AuthNotConfigured";
  }
}

export function authSecret(env: Record<string, string | undefined> = process.env): string {
  const s = env.AUTH_SECRET ?? "";
  if (s.length < 32) throw new AuthNotConfigured();
  return s;
}

/** Keyed hash, used for phone numbers in OTP rows, OTP codes and IPs in report rows. */
export function hmac(value: string, purpose: string, secret = authSecret()): string {
  return createHmac("sha256", secret).update(`${purpose}:${value}`).digest("base64url");
}

export function sha256(value: string): string {
  return createHash("sha256").update(value).digest("base64url");
}

/** Constant-time comparison of two base64url hashes. */
export function sameHash(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** 6 digits from the CSPRNG (never Math.random). */
export function otpCode(): string {
  return randomInt(0, 1_000_000).toString().padStart(6, "0");
}

/** Opaque session token for the cookie; only its sha256 is stored. */
export function sessionToken(): string {
  return randomBytes(32).toString("base64url");
}

/** Random URL-safe id, e.g. for storage keys and slug suffixes. */
export function randomId(bytes = 6): string {
  return randomBytes(bytes).toString("base64url").replace(/[^a-z0-9]/gi, "").toLowerCase().slice(0, bytes * 2) || "x";
}
