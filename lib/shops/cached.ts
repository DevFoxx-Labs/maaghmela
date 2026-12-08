/**
 * Cached public reads for /shops pages and the public API. Visitors get cached data; approving,
 * editing, pausing or reporting a shop calls `shopsChanged()` so the change shows at once.
 * The feature flag is checked OUTSIDE these functions (by the caller), so the kill switch is instant.
 * Callers must be request-time (`await connection()`), never build-time: the build has no database.
 */
import { cacheLife, cacheTag, revalidateTag } from "next/cache";
import { getPublicShop, listCategories, listPublicShops, shopPins, type ShopQuery } from "./service.ts";

export const SHOPS_TAG = "shops";

export async function cachedCategories() {
  "use cache";
  cacheLife("minutes");
  cacheTag(SHOPS_TAG);
  return listCategories();
}

export async function cachedShopList(query: ShopQuery) {
  "use cache";
  cacheLife("minutes");
  cacheTag(SHOPS_TAG);
  return listPublicShops(query);
}

export async function cachedShop(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag(SHOPS_TAG, `shop:${slug}`);
  return getPublicShop(slug);
}

export async function cachedPins() {
  "use cache";
  cacheLife("minutes");
  cacheTag(SHOPS_TAG);
  return shopPins();
}

/** Expire every cached shop read (route handlers can't use updateTag; expire: 0 = immediate). */
export function shopsChanged(): void {
  revalidateTag(SHOPS_TAG, { expire: 0 });
}
