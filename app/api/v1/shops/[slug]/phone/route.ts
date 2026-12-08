import { hmac } from "@/lib/auth/crypto";
import { featureOff, shopsFeature } from "@/lib/flags";
import { HttpError, handle, json, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { revealPhone } from "@/lib/shops/service";

/**
 * POST /api/v1/shops/{slug}/phone — the shop's number, only if its owner chose to show it.
 * Not in the page HTML, and limited to 30 numbers per IP per hour, so the list can't be scraped.
 * POST (not GET) so it is never prefetched or cached.
 */
export async function POST(req: Request, { params }: RouteContext<"/api/v1/shops/[slug]/phone">) {
  return handle(async () => {
    if (!(await shopsFeature("shops_directory"))) return featureOff();
    const limit = await rateLimit([{ key: `reveal:ip:${hmac(requestContext(req).ip ?? "unknown", "ip")}`, max: 30, windowSec: 3600 }]);
    if (!limit.ok) return tooMany(limit);
    const { slug } = await params;
    if (!/^[a-z0-9-]{3,80}$/.test(slug)) throw new HttpError(404, "not_found", "Not found.");
    const found = await revealPhone(slug);
    if (!found) throw new HttpError(404, "not_found", "This shop does not show a number.");
    return json({ phone: found.phone, whatsapp: found.whatsapp }, 200, { "X-Robots-Tag": "noindex" });
  });
}
