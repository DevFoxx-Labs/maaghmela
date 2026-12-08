import { z } from "zod";
import { featureOff } from "@/lib/flags";
import { handle, json } from "@/lib/http/api";
import { cachedShopList } from "@/lib/shops/cached";
import { PUBLIC_CACHE, publicShopsOn, toApiShop } from "@/lib/shops/public-api";
import { PAGE_SIZE } from "@/lib/shops/service";

const query = z.object({
  category: z.string().regex(/^[a-z0-9-]{2,40}$/).optional(),
  q: z.string().max(60).optional(),
  page: z.coerce.number().int().min(1).max(200).default(1),
});

/** GET /api/v1/shops?category=&q=&page= — published shops, 24 per page (website + app). */
export async function GET(req: Request) {
  return handle(async () => {
    if (!(await publicShopsOn())) return featureOff();
    const params = Object.fromEntries(new URL(req.url).searchParams);
    const { category, q, page } = query.parse(params);
    const { shops, total } = await cachedShopList({ category, q, page });
    return json({ page, pageSize: PAGE_SIZE, total, shops: shops.map(toApiShop) }, 200, PUBLIC_CACHE);
  });
}
