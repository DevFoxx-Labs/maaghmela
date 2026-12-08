import { normaliseMobile } from "@/lib/auth/identity";
import { requestOtp } from "@/lib/auth/otp";
import { requireStaff } from "@/lib/auth/session";
import { featureOff, shopsFeature } from "@/lib/flags";
import { HttpError, assertSameOrigin, handle, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { phoneInput } from "@/lib/shops/validation";

/**
 * POST /api/v1/field/otp {phone} — a field agent asks for a code to be sent to the SHOP OWNER's
 * phone. The owner reads it out: that proves the number is theirs and that they agree.
 * Agent limit 60/day on top of the per-number limits in requestOtp().
 */
export async function POST(req: Request) {
  return handle(async () => {
    assertSameOrigin(req);
    if (!(await shopsFeature("shops_signup"))) return featureOff();
    const agent = await requireStaff("shop.assist.create");
    const agentLimit = await rateLimit([{ key: `field-otp:agent:${agent.id}`, max: 60, windowSec: 86_400 }]);
    if (!agentLimit.ok) return tooMany(agentLimit);
    const { phone: raw } = await readJson(req, phoneInput);
    const phone = normaliseMobile(raw);
    if (!phone) throw new HttpError(422, "bad_phone", "Enter a 10-digit Indian mobile number.");
    const limit = await requestOtp(phone, "field_signup", requestContext(req).ip);
    if (!limit.ok) return tooMany(limit);
    return json({ status: "sent" });
  });
}
