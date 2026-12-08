import { requireUser } from "@/lib/auth/session";
import { assertSameOrigin, handle, idParam, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { shopsChanged } from "@/lib/shops/cached";
import { deleteShop, updateShop } from "@/lib/shops/service";
import { shopInput } from "@/lib/shops/validation";

/**
 * PUT /api/v1/vendor/shops/{id} — edit OWN shop (ownership checked in the query: another
 * owner's id → 404). A published shop's text change waits for review; "Show my number" is immediate.
 */
export async function PUT(req: Request, { params }: RouteContext<"/api/v1/vendor/shops/[id]">) {
  return handle(async () => {
    assertSameOrigin(req);
    const user = await requireUser();
    const limit = await rateLimit([{ key: `shop-edit:user:${user.id}`, max: 60, windowSec: 3600 }]);
    if (!limit.ok) return tooMany(limit);
    const id = idParam((await params).id);
    const input = await readJson(req, shopInput);
    const result = await updateShop(user, id, input, requestContext(req));
    shopsChanged();
    return json({ status: result });
  });
}

/** DELETE /api/v1/vendor/shops/{id} — remove OWN shop from the directory at once. */
export async function DELETE(req: Request, { params }: RouteContext<"/api/v1/vendor/shops/[id]">) {
  return handle(async () => {
    assertSameOrigin(req);
    const user = await requireUser();
    const limit = await rateLimit([{ key: `shop-delete:user:${user.id}`, max: 20, windowSec: 3600 }]);
    if (!limit.ok) return tooMany(limit);
    await deleteShop(user, idParam((await params).id), requestContext(req));
    shopsChanged();
    return json({ status: "deleted" });
  });
}
