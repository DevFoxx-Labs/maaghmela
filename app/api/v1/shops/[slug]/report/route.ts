import { hmac } from "@/lib/auth/crypto";
import { featureOff, shopsFeature } from "@/lib/flags";
import { HttpError, assertSameOrigin, handle, json, readJson, requestContext } from "@/lib/http/api";
import { rateLimit, tooMany } from "@/lib/security/rate-limit";
import { shopsChanged } from "@/lib/shops/cached";
import { reportShop } from "@/lib/shops/service";
import { reportInput } from "@/lib/shops/validation";

/**
 * POST /api/v1/shops/{slug}/report {reason, note?, contact?} — "Report this shop".
 * 10 reports per IP per day; one open report per shop per IP; 3 distinct IPs hide the shop.
 * The IP is stored only as a keyed hash.
 */
export async function POST(req: Request, { params }: RouteContext<"/api/v1/shops/[slug]/report">) {
  return handle(async () => {
    assertSameOrigin(req);
    if (!(await shopsFeature("shops_reports"))) return featureOff();
    const ipHash = hmac(requestContext(req).ip ?? "unknown", "ip");
    const limit = await rateLimit([{ key: `report:ip:${ipHash}`, max: 10, windowSec: 86_400 }]);
    if (!limit.ok) return tooMany(limit);
    const { slug } = await params;
    if (!/^[a-z0-9-]{3,80}$/.test(slug)) throw new HttpError(404, "not_found", "Not found.");
    const input = await readJson(req, reportInput);
    const result = await reportShop(slug, input.reason, input.note, input.contact, ipHash);
    if (result === "not_found") throw new HttpError(404, "not_found", "Not found.");
    shopsChanged();
    // Same answer for a repeat report: nothing to learn from it.
    return json({ status: "received" }, 202);
  });
}
