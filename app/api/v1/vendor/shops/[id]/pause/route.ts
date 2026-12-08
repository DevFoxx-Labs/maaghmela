import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { assertSameOrigin, handle, idParam, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { shopsChanged } from "@/lib/shops/cached";
import { setPaused } from "@/lib/shops/service";

const body = z.object({ paused: z.boolean() }).strict();

/** POST /api/v1/vendor/shops/{id}/pause {paused} — hide/show OWN published shop immediately. */
export async function POST(req: Request, { params }: RouteContext<"/api/v1/vendor/shops/[id]/pause">) {
  return handle(async () => {
    assertSameOrigin(req);
    const user = await requireUser();
    const limit = await rateLimit([{ key: `shop-pause:user:${user.id}`, max: 60, windowSec: 3600 }]);
    if (!limit.ok) return tooMany(limit);
    const { paused } = await readJson(req, body);
    await setPaused(user, idParam((await params).id), paused, requestContext(req));
    shopsChanged();
    return json({ status: paused ? "paused" : "published" });
  });
}
