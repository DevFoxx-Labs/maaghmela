/**
 * OTP sign-in (server only). Codes: 6 random digits, stored as HMAC, 5-minute life,
 * 5 attempts, single use; only the latest code for a number is valid.
 * Limits (plan §7): per number 3 / 15 min and 10 / day; per IP 20 / hour; global daily cap.
 */
import { db } from "../db/client.ts";
import { rateLimit, type LimitResult } from "../security/rate-limit.ts";
import { hmac, otpCode, sameHash } from "./crypto.ts";
import { smsSender } from "./sms.ts";

export const OTP_TTL_SEC = 300;
export const OTP_MAX_ATTEMPTS = 5;
export const OTP_DAILY_GLOBAL_CAP = Number(process.env.OTP_DAILY_CAP ?? 2000);

export type OtpPurpose = "sign_in" | "field_signup";

export async function requestOtp(phone: string, purpose: OtpPurpose, ip: string | null): Promise<LimitResult> {
  const phoneHash = hmac(phone, "phone");
  const limit = await rateLimit([
    { key: `otp:phone:${phoneHash}`, max: 3, windowSec: 900 },
    { key: `otp:phone-day:${phoneHash}`, max: 10, windowSec: 86_400 },
    { key: `otp:ip:${hmac(ip ?? "unknown", "ip")}`, max: 20, windowSec: 3600 },
    { key: "otp:global-day", max: OTP_DAILY_GLOBAL_CAP, windowSec: 86_400 },
  ]);
  if (!limit.ok) return limit;

  const send = smsSender(); // throws SmsNotConfigured → caller answers 503 (fail closed)
  const code = otpCode();
  const sql = db();
  await sql.begin(async (tx) => {
    // Older codes for this number stop working.
    await tx`UPDATE otp_challenges SET used_at = now() WHERE phone_hash = ${phoneHash} AND used_at IS NULL`;
    await tx`INSERT INTO otp_challenges (phone_hash, code_hash, purpose, expires_at)
             VALUES (${phoneHash}, ${hmac(code, "otp")}, ${purpose}, now() + make_interval(secs => ${OTP_TTL_SEC}))`;
  });
  // Sent after commit: no external call inside the transaction.
  await send(phone, code);
  return limit;
}

export type VerifyResult = "ok" | "invalid" | "expired" | "locked";

/** Atomically spends one attempt; succeeds at most once per code (row lock). */
export async function verifyOtp(phone: string, code: string, purpose: OtpPurpose): Promise<VerifyResult> {
  const phoneHash = hmac(phone, "phone");
  return db().begin(async (tx) => {
    const [row] = await tx<{ id: number; code_hash: string; attempts: number; expired: boolean }[]>`
      SELECT id, code_hash, attempts, expires_at < now() AS expired
      FROM otp_challenges
      WHERE phone_hash = ${phoneHash} AND purpose = ${purpose} AND used_at IS NULL
      ORDER BY created_at DESC LIMIT 1
      FOR UPDATE`;
    if (!row) return "invalid";
    if (row.expired) return "expired";
    if (row.attempts >= OTP_MAX_ATTEMPTS) return "locked";
    const match = sameHash(row.code_hash, hmac(code, "otp"));
    if (!match) {
      await tx`UPDATE otp_challenges SET attempts = attempts + 1,
               used_at = CASE WHEN attempts + 1 >= ${OTP_MAX_ATTEMPTS} THEN now() ELSE NULL END
               WHERE id = ${row.id}`;
      return row.attempts + 1 >= OTP_MAX_ATTEMPTS ? "locked" : "invalid";
    }
    await tx`UPDATE otp_challenges SET used_at = now() WHERE id = ${row.id}`;
    return "ok";
  });
}

/** Cleanup job: OTP rows older than a day are deleted (retention schedule). */
export async function pruneOtps(): Promise<number> {
  const r = await db()`DELETE FROM otp_challenges WHERE created_at < now() - interval '1 day'`;
  return r.count;
}
