import { signOut } from "@/lib/auth/session";
import { assertSameOrigin, handle, json, requestContext } from "@/lib/http/api";
import { hmac } from "@/lib/auth/crypto";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";

/** POST /api/v1/auth/signout — ends this session (server-side revoke + cookie removed). */
export async function POST(req: Request) {
  return handle(async () => {
    assertSameOrigin(req);
    const limit = await rateLimit([{ key: `signout:ip:${hmac(requestContext(req).ip ?? "unknown", "ip")}`, max: 60, windowSec: 3600 }]);
    if (!limit.ok) return tooMany(limit);
    await signOut();
    return json({ status: "signed_out" });
  });
}
