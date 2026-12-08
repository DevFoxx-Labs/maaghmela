/** Registry of long-form place guides, keyed by place slug (see ./types.ts). */
import type { PlaceDetail } from "./types.ts";
import { triveniSangamDetail } from "./triveni-sangam.ts";
import { alopiDeviDetail } from "./alopi-devi-mandir.ts";
import { nagvasukiDetail } from "./nagvasuki-mandir.ts";

export const placeDetails: Record<string, PlaceDetail> = {
  "triveni-sangam": triveniSangamDetail,
  "alopi-devi-mandir": alopiDeviDetail,
  "nagvasuki-mandir": nagvasukiDetail,
};

export function getPlaceDetail(slug: string): PlaceDetail | undefined {
  return placeDetails[slug];
}
