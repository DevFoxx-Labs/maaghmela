/**
 * Page-level loaders for the shops directory: request-time, flag-checked, and never throwing.
 * A page shows "opens soon" when the feature is off and "not available" when the database fails,
 * instead of an error screen (fail closed, friendly).
 */
import { connection } from "next/server";
import { shopsFeature } from "../flags.ts";
import { cachedCategories, cachedShop, cachedShopList } from "./cached.ts";
import type { ShopQuery } from "./service.ts";
import type { PublicShop, ShopCategory } from "./types.ts";

export type Loaded<T> = { kind: "off" } | { kind: "error" } | { kind: "ok"; data: T };

async function guarded<T>(fn: () => Promise<T>): Promise<Loaded<T>> {
  await connection();
  if (!(await shopsFeature("shops_directory"))) return { kind: "off" };
  try {
    return { kind: "ok", data: await fn() };
  } catch {
    return { kind: "error" };
  }
}

export function loadDirectory(query: ShopQuery): Promise<Loaded<{ categories: ShopCategory[]; shops: PublicShop[]; total: number }>> {
  return guarded(async () => {
    const [categories, list] = await Promise.all([cachedCategories(), cachedShopList(query)]);
    return { categories, ...list };
  });
}

export function loadShop(slug: string): Promise<Loaded<PublicShop | null>> {
  return guarded(() => (/^[a-z0-9-]{3,80}$/.test(slug) ? cachedShop(slug) : Promise.resolve(null)));
}
