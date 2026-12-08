import { z } from "zod";
import { normaliseMobile } from "@/lib/auth/identity";
import { verifyOtp } from "@/lib/auth/otp";
import { requireStaff } from "@/lib/auth/session";
import { audit } from "@/lib/consent/ledger";
import { featureOff, shopsFeature } from "@/lib/flags";
import { HttpError, assertSameOrigin, handle, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { createVendor, findUserByPhone } from "@/lib/shops/service";
import { signupConsentInput } from "@/lib/shops/validation";

const body = z.object({ phone: z.string().max(20), code: z.string().regex(/^\d{6}$/) }).and(signupConsentInput);

/**
 * POST /api/v1/field/signup {phone, code, name, acceptTerms, confirmAdult}
 * Field-assisted sign-up: needs the code from the owner's phone AND the owner's ticks (the agent
 * shows the Vendor Terms on their screen). Ledger: method `field_assisted`, actor = agent.
 * An existing owner is not taken over: 409, and the owner signs in themselves.
 */
export async function POST(req: Request) {
  return handle(async () => {
    assertSameOrigin(req);
    if (!(await shopsFeature("shops_signup"))) return featureOff();
    const agent = await requireStaff("shop.assist.create");
    const limit = await rateLimit([{ key: `field-signup:agent:${agent.id}`, max: 60, windowSec: 86_400 }]);
    if (!limit.ok) return tooMany(limit);
    const input = await readJson(req, body);
    const phone = normaliseMobile(input.phone);
    if (!phone) throw new HttpError(422, "bad_phone", "Enter a 10-digit Indian mobile number.");
    const ctx = requestContext(req);
    const result = await verifyOtp(phone, input.code, "field_signup");
    if (result !== "ok") return json({ error: `otp_${result}`, message: "The code is not right or has expired." }, 422);
    if (await findUserByPhone(phone)) {
      await audit(agent.id, "field.signup.exists", null, {}, ctx.ip);
      throw new HttpError(409, "exists", "This number already has an account. The owner can sign in and add the shop.");
    }
    const vendorId = await createVendor(phone, input.name, { ...ctx, assistedBy: agent.id });
    return json({ status: "created", vendorId }, 201);
  });
}
