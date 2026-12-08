/** Shapes shared by the shops pages, the JSON API and the Flutter app. No personal data in PublicShop. */

export type VerificationLevel = "listed" | "field_visited" | "allotment_matched";

export type ShopCategory = {
  slug: string;
  nameEn: string;
  nameHi: string;
  icon: string;
  shopCount: number;
};

export type ShopPhoto = { key: string; w: number; h: number };

export type PublicShop = {
  slug: string;
  name: string;
  categorySlug: string;
  categoryEn: string;
  categoryHi: string;
  description: string;
  itemsText: string;
  hours: string;
  languages: string[];
  sector: string;
  landmark: string;
  lat: number | null;
  lng: number | null;
  /** The owner chose to show a number; the number itself comes only from the reveal endpoint. */
  hasPhone: boolean;
  whatsapp: boolean;
  verificationLevel: VerificationLevel;
  verifiedOn: string | null;
  edition: number;
  updatedOn: string;
  photos: ShopPhoto[];
};

export type ShopStatus = "draft" | "pending" | "published" | "rejected" | "paused" | "hidden";

export type VendorShop = {
  id: number;
  slug: string;
  name: string;
  categorySlug: string;
  status: ShopStatus;
  rejectReason: string | null;
  verificationLevel: VerificationLevel;
  description: string;
  itemsText: string;
  hours: string;
  languages: string[];
  sector: string;
  landmark: string;
  lat: number | null;
  lng: number | null;
  showPhone: boolean;
  whatsapp: boolean;
  editPending: boolean;
};
