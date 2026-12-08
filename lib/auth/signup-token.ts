/**
 * After a correct OTP for a number with no account, the server hands back a short-lived signed
 * token ("this phone was verified at T"). Sign-up must present it, so nobody can create an
 * account for a number they did not verify. 10-minute life; HMAC with AUTH_SECRET.
 */
import { hmac, sameHash } from "./crypto.ts";

const TTL_MS = 10 * 60 * 1000;

export function issueSignupToken(phone: string, now = Date.now()): string {
  const exp = now + TTL_MS;
  const body = `${phone}.${exp}`;
  return `${Buffer.from(body).toString("base64url")}.${hmac(body, "signup")}`;
}

export function readSignupToken(token: unknown, now = Date.now()): string | null {
  if (typeof token !== "string" || token.length > 200) return null;
  const [b, sig] = token.split(".");
  if (!b || !sig) return null;
  const body = Buffer.from(b, "base64url").toString();
  if (!sameHash(sig, hmac(body, "signup"))) return null;
  const m = body.match(/^(\+91[6-9]\d{9})\.(\d{13})$/);
  if (!m || Number(m[2]) < now) return null;
  return m[1];
}
