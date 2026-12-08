import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/lib/auth/session";
import { assertSameOrigin, handle, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { shopsChanged } from "@/lib/shops/cached";
import { deleteAccount } from "@/lib/shops/service";

const body = z.object({ confirm: z.literal("DELETE") }).strict();

/**
 * DELETE /api/v1/vendor/account {confirm: "DELETE"} — erase the shop owner's account in-app
 * (DPDP + Play/App Store rule). Shops leave the directory at once; consent proof is kept.
 */
export async function DELETE(req: Request) {
  return handle(async () => {
    assertSameOrigin(req);
    const user = await requireUser();
    const limit = await rateLimit([{ key: `account-delete:user:${user.id}`, max: 5, windowSec: 3600 }]);
    if (!limit.ok) return tooMany(limit);
    await readJson(req, body);
    await deleteAccount(user, requestContext(req));
    (await cookies()).delete(SESSION_COOKIE);
    shopsChanged();
    return json({ status: "deleted" });
  });
}
