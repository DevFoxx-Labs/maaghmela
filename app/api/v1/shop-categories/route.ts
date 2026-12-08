import { featureOff } from "@/lib/flags";
import { handle, json } from "@/lib/http/api";
import { cachedCategories } from "@/lib/shops/cached";
import { PUBLIC_CACHE, publicShopsOn } from "@/lib/shops/public-api";

/** GET /api/v1/shop-categories — categories with the number of published shops. */
export async function GET() {
  return handle(async () => {
    if (!(await publicShopsOn())) return featureOff();
    return json({ categories: await cachedCategories() }, 200, PUBLIC_CACHE);
  });
}
