import { requestOtp } from "@/lib/auth/otp";
import { normaliseMobile } from "@/lib/auth/identity";
import { shopsFeature, featureOff } from "@/lib/flags";
import { HttpError, assertSameOrigin, handle, json, readJson, requestContext } from "@/lib/http/api";
import { tooMany } from "@/lib/security/rate-limit";
import { phoneInput } from "@/lib/shops/validation";

/**
 * POST /api/v1/auth/otp/request {phone} — sends a sign-in code to an Indian mobile number.
 * Same answer whether or not an account exists (no account enumeration).
 * Limits: per number 3/15 min and 10/day, per IP 20/h, global daily cap — rateLimit() in requestOtp.
 */
export async function POST(req: Request) {
  return handle(async () => {
    assertSameOrigin(req);
    if (!(await shopsFeature("shops_signup"))) return featureOff();
    const { phone: raw } = await readJson(req, phoneInput);
    const phone = normaliseMobile(raw);
    if (!phone) throw new HttpError(422, "bad_phone", "Enter a 10-digit Indian mobile number.");
    const limit = await requestOtp(phone, "sign_in", requestContext(req).ip); // calls rateLimit()
    if (!limit.ok) return tooMany(limit);
    return json({ status: "sent", expiresInSec: 300 });
  });
}
