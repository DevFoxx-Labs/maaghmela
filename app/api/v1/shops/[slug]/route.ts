import { featureOff } from "@/lib/flags";
import { HttpError, handle, json } from "@/lib/http/api";
import { cachedShop } from "@/lib/shops/cached";
import { PUBLIC_CACHE, publicShopsOn, toApiShop } from "@/lib/shops/public-api";

/** GET /api/v1/shops/{slug} — one published shop. */
export async function GET(_req: Request, { params }: RouteContext<"/api/v1/shops/[slug]">) {
  return handle(async () => {
    if (!(await publicShopsOn())) return featureOff();
    const { slug } = await params;
    if (!/^[a-z0-9-]{3,80}$/.test(slug)) throw new HttpError(404, "not_found", "Not found.");
    const shop = await cachedShop(slug);
    if (!shop) throw new HttpError(404, "not_found", "Not found.");
    return json({ shop: toApiShop(shop) }, 200, PUBLIC_CACHE);
  });
}
