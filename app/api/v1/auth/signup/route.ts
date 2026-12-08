import { z } from "zod";
import { hmac } from "@/lib/auth/crypto";
import { createSession } from "@/lib/auth/session";
import { readSignupToken } from "@/lib/auth/signup-token";
import { featureOff, shopsFeature } from "@/lib/flags";
import { HttpError, assertSameOrigin, handle, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { createVendor, findUserByPhone } from "@/lib/shops/service";
import { signupConsentInput } from "@/lib/shops/validation";

const body = z.object({ signupToken: z.string().max(200) }).and(signupConsentInput);

/**
 * POST /api/v1/auth/signup {signupToken, name, acceptTerms: true, confirmAdult: true}
 * The tick boxes are validated HERE (not only in HTML). Account + consent row in one transaction.
 */
export async function POST(req: Request) {
  return handle(async () => {
    assertSameOrigin(req);
    if (!(await shopsFeature("shops_signup"))) return featureOff();
    const ctx = requestContext(req);
    const limit = await rateLimit([{ key: `signup:ip:${hmac(ctx.ip ?? "unknown", "ip")}`, max: 10, windowSec: 3600 }]);
    if (!limit.ok) return tooMany(limit);

    const input = await readJson(req, body);
    const phone = readSignupToken(input.signupToken);
    if (!phone) throw new HttpError(422, "token_expired", "Please verify your number again.");
    if (await findUserByPhone(phone)) throw new HttpError(409, "exists", "This number already has an account. Sign in instead.");
    const id = await createVendor(phone, input.name, ctx);
    await createSession(id, "vendor", ctx.ip, ctx.userAgent);
    return json({ status: "signed_in" }, 201);
  });
}
