import { requireUser } from "@/lib/auth/session";
import { featureOff, shopsFeature } from "@/lib/flags";
import { assertSameOrigin, handle, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { createShop, myShops } from "@/lib/shops/service";
import { shopInput } from "@/lib/shops/validation";

/** GET /api/v1/vendor/shops — the signed-in shop owner's own shops (any status). */
export async function GET() {
  return handle(async () => {
    const user = await requireUser();
    return json({ shops: await myShops(user) });
  });
}

/** POST /api/v1/vendor/shops — add a shop; it waits for review. 10 per user per day. */
export async function POST(req: Request) {
  return handle(async () => {
    assertSameOrigin(req);
    if (!(await shopsFeature("shops_signup"))) return featureOff();
    const user = await requireUser();
    const limit = await rateLimit([{ key: `shop-create:user:${user.id}`, max: 10, windowSec: 86_400 }]);
    if (!limit.ok) return tooMany(limit);
    const input = await readJson(req, shopInput);
    const slug = await createShop(user.id, input, { ...requestContext(req), actorId: user.id });
    return json({ status: "pending_review", slug }, 201);
  });
}
