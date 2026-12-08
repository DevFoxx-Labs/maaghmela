import { hmac } from "@/lib/auth/crypto";
import { normaliseMobile, isStaff } from "@/lib/auth/identity";
import { verifyOtp } from "@/lib/auth/otp";
import { createSession } from "@/lib/auth/session";
import { issueSignupToken } from "@/lib/auth/signup-token";
import { featureOff, shopsFeature } from "@/lib/flags";
import { HttpError, assertSameOrigin, handle, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { findUserByPhone } from "@/lib/shops/service";
import { otpVerifyInput } from "@/lib/shops/validation";

/**
 * POST /api/v1/auth/otp/verify {phone, code}
 * → existing account: session cookie, {status: "signed_in", mfaRequired}
 * → new number: {status: "needs_signup", signupToken} (10 min) — the account is created only
 *   after the shop owner ticks the Vendor Terms (POST /api/v1/auth/signup).
 */
export async function POST(req: Request) {
  return handle(async () => {
    assertSameOrigin(req);
    if (!(await shopsFeature("shops_signup"))) return featureOff();
    const ctx = requestContext(req);
    const limit = await rateLimit([{ key: `otpv:ip:${hmac(ctx.ip ?? "unknown", "ip")}`, max: 30, windowSec: 3600 }]);
    if (!limit.ok) return tooMany(limit);

    const body = await readJson(req, otpVerifyInput);
    const phone = normaliseMobile(body.phone);
    if (!phone) throw new HttpError(422, "bad_phone", "Enter a 10-digit Indian mobile number.");
    const result = await verifyOtp(phone, body.code, "sign_in");
    if (result !== "ok") {
      const message = result === "expired" ? "The code has expired. Ask for a new one." : result === "locked" ? "Too many wrong codes. Ask for a new one." : "That code is not right.";
      return json({ error: `otp_${result}`, message }, 422);
    }
    const user = await findUserByPhone(phone);
    if (user && user.status !== "active") throw new HttpError(403, "account_inactive", "This account can't sign in. Contact us.");
    if (!user) return json({ status: "needs_signup", signupToken: issueSignupToken(phone) });
    await createSession(user.id, user.role, ctx.ip, ctx.userAgent);
    return json({ status: "signed_in", mfaRequired: isStaff(user.role) });
  });
}
