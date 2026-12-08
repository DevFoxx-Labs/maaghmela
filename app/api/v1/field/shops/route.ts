import { z } from "zod";
import { requireStaff } from "@/lib/auth/session";
import { featureOff, shopsFeature } from "@/lib/flags";
import { HttpError, assertSameOrigin, handle, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { shopsChanged } from "@/lib/shops/cached";
import { agentMayActFor, createShop } from "@/lib/shops/service";
import { shopInput } from "@/lib/shops/validation";

const body = z.object({ vendorId: z.number().int().positive(), shop: shopInput }).strict();

/**
 * POST /api/v1/field/shops {vendorId, shop} — a field agent adds the shop for an owner THEY signed
 * up in the last 48 h (checked on the server; a vendorId from the client is never trusted alone).
 * The shop waits for review like any other; agents can't publish.
 */
export async function POST(req: Request) {
  return handle(async () => {
    assertSameOrigin(req);
    if (!(await shopsFeature("shops_signup"))) return featureOff();
    const agent = await requireStaff("shop.assist.create");
    const limit = await rateLimit([{ key: `field-shop:agent:${agent.id}`, max: 100, windowSec: 86_400 }]);
    if (!limit.ok) return tooMany(limit);
    const { vendorId, shop } = await readJson(req, body);
    if (!(await agentMayActFor(agent.id, vendorId))) throw new HttpError(404, "not_found", "Not found.");
    const slug = await createShop(vendorId, shop, { ...requestContext(req), actorId: agent.id });
    shopsChanged();
    return json({ status: "pending_review", slug }, 201);
  });
}
