/**
 * Shared bits for the public shop endpoints: request-time guard + flag check, and the
 * shape the Flutter app receives. No personal data (numbers only via the reveal endpoint).
 */
import { connection } from "next/server";
import { shopsFeature } from "../flags.ts";
import type { PublicShop } from "./types.ts";

/** Public reads: request-time (never baked into the build) and only while the flag is on. */
export async function publicShopsOn(): Promise<boolean> {
  await connection();
  return shopsFeature("shops_directory");
}

export const PUBLIC_CACHE = { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" };

/** Photo URL for a storage key (served by /api/v1/shop-photos/<key> once storage is set up). */
export function photoUrl(key: string, width: 320 | 640 | 1080 = 640): string {
  return `/api/v1/shop-photos/${key}?w=${width}`;
}

export function toApiShop(s: PublicShop) {
  return {
    ...s,
    photos: s.photos.map((p) => ({ url: photoUrl(p.key), width: p.w, height: p.h })),
    path: `/shops/${s.slug}`,
  };
}
