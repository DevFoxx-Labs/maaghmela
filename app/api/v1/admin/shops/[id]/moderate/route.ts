import { requireStaff } from "@/lib/auth/session";
import { assertSameOrigin, handle, idParam, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { shopsChanged } from "@/lib/shops/cached";
import { moderateShop } from "@/lib/shops/service";
import { moderationInput } from "@/lib/shops/validation";

/** POST /api/v1/admin/shops/{id}/moderate {decision, reason} — approve / reject / hide (audited). */
export async function POST(req: Request, { params }: RouteContext<"/api/v1/admin/shops/[id]/moderate">) {
  return handle(async () => {
    assertSameOrigin(req);
    const staff = await requireStaff("shop.review");
    const limit = await rateLimit([{ key: `moderate:user:${staff.id}`, max: 600, windowSec: 3600 }]);
    if (!limit.ok) return tooMany(limit);
    const { decision, reason } = await readJson(req, moderationInput);
    await moderateShop(staff, idParam((await params).id), decision, reason, requestContext(req));
    shopsChanged();
    return json({ status: decision });
  });
}
