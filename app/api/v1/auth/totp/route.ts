import { z } from "zod";
import { db } from "@/lib/db/client";
import { isStaff } from "@/lib/auth/identity";
import { requireUser } from "@/lib/auth/session";
import { decryptSecret, verifyTotp } from "@/lib/auth/totp";
import { audit } from "@/lib/consent/ledger";
import { HttpError, assertSameOrigin, handle, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";

const body = z.object({ code: z.string().regex(/^\d{6}$/) }).strict();

/**
 * POST /api/v1/auth/totp {code} — second step for staff (field agents, moderators, admins).
 * Marks this session as MFA-passed. 5 tries / 15 min per user; a code can't be used twice.
 */
export async function POST(req: Request) {
  return handle(async () => {
    assertSameOrigin(req);
    const user = await requireUser();
    if (!isStaff(user.role)) throw new HttpError(403, "forbidden", "Not allowed");
    const ctx = requestContext(req);
    const limit = await rateLimit([{ key: `totp:user:${user.id}`, max: 5, windowSec: 900 }]);
    if (!limit.ok) return tooMany(limit);
    const { code } = await readJson(req, body);

    const sql = db();
    const ok = await sql.begin(async (tx) => {
      const [u] = await tx<{ secret: string | null; last: string | null }[]>`
        SELECT totp_secret_enc AS secret, totp_last_step::text AS last FROM users WHERE id = ${user.id} FOR UPDATE`;
      if (!u?.secret) return false;
      const now = Date.now();
      if (!verifyTotp(decryptSecret(u.secret), code, now)) return false;
      const step = Math.floor(now / 30_000);
      if (u.last !== null && Number(u.last) >= step - 1) return false; // replay inside the window
      await tx`UPDATE users SET totp_last_step = ${step}, totp_enabled_at = COALESCE(totp_enabled_at, now()) WHERE id = ${user.id}`;
      await tx`UPDATE sessions SET mfa_passed = true WHERE id = ${user.sessionId}`;
      return true;
    });
    await audit(user.id, ok ? "staff.mfa.ok" : "staff.mfa.fail", `user:${user.id}`, {}, ctx.ip);
    if (!ok) return json({ error: "totp_invalid", message: "That code is not right." }, 422);
    return json({ status: "ok" });
  });
}
