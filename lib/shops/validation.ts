/**
 * Server-side allow-list validation for everything a shop owner or field agent sends.
 * Pure (zod only) so `pnpm check:shops` tests it without a database.
 * Plain text only: no HTML, no Markdown, no links. Payment details go to review (fraud risk).
 */
import { z } from "zod";

/** Mela area box (matches the CHECK in db/migrations/0001). */
export const MELA_BOUNDS = { latMin: 25.3, latMax: 25.55, lngMin: 81.75, lngMax: 82.0 } as const;

export const SHOP_LANGUAGES = ["hi", "en", "bho", "awa", "bn", "mr", "gu", "pa", "ta", "te", "kn", "ml", "or", "ne"] as const;

/** Removes control characters, zero-width / bidi tricks and repeated spaces. */
export function cleanText(raw: string): string {
  return raw
    .normalize("NFC")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[\u200B\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const UPI = /\b[\w.-]{2,}@(?:ok)?[a-z]{2,}\b/i;
const URL_LIKE = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|in|net|org|xyz|link|ly|me|co|app|io)\b)/i;
const LONG_DIGITS = /(?:\d[\s-]?){9,}/; // phone, bank or card numbers typed into text
const MARKUP = /[<>]/;

export type TextFlag = "payment_id" | "link" | "number" | "markup";

/** Things a moderator must look at before the text goes live. */
export function textFlags(text: string): TextFlag[] {
  const flags: TextFlag[] = [];
  if (UPI.test(text)) flags.push("payment_id");
  if (URL_LIKE.test(text)) flags.push("link");
  if (LONG_DIGITS.test(text)) flags.push("number");
  if (MARKUP.test(text)) flags.push("markup");
  return flags;
}

const text = (min: number, max: number) =>
  z
    .string()
    .transform(cleanText)
    .pipe(z.string().min(min).max(max))
    .refine((v) => !MARKUP.test(v), { message: "Please don't use < or >." });

export const shopInput = z.object({
  name: text(2, 80),
  category: z.string().regex(/^[a-z0-9-]{2,40}$/),
  description: text(0, 600).default(""),
  itemsText: text(0, 600).default(""),
  hours: text(0, 80).default(""),
  languages: z.array(z.enum(SHOP_LANGUAGES)).max(6).default([]),
  sector: text(0, 40).default(""),
  landmark: text(0, 120).default(""),
  lat: z.coerce.number().min(MELA_BOUNDS.latMin).max(MELA_BOUNDS.latMax).nullable().default(null),
  lng: z.coerce.number().min(MELA_BOUNDS.lngMin).max(MELA_BOUNDS.lngMax).nullable().default(null),
  showPhone: z.boolean().default(false),
  whatsapp: z.boolean().default(false),
}).strict()
  .refine((s) => (s.lat === null) === (s.lng === null), { message: "Map pin needs both latitude and longitude.", path: ["lat"] })
  .refine((s) => s.sector.length > 0 || s.landmark.length > 0 || s.lat !== null, {
    message: "Tell visitors where the shop is: a sector, a landmark or a pin on the map.",
    path: ["landmark"],
  })
  .refine((s) => !s.whatsapp || s.showPhone, { message: "WhatsApp needs \"Show my number\" on.", path: ["whatsapp"] });

export type ShopInput = z.infer<typeof shopInput>;

/** Coordinates are stored rounded to 5 decimals (~1 m); never more precise than needed. */
export function roundCoord(n: number | null): number | null {
  return n === null ? null : Math.round(n * 1e5) / 1e5;
}

/** Fields whose text decides whether an edit needs review. */
export function shopFlags(s: Pick<ShopInput, "name" | "description" | "itemsText" | "hours" | "landmark">): TextFlag[] {
  return [...new Set([s.name, s.description, s.itemsText, s.hours, s.landmark].flatMap(textFlags))];
}

/** URL slug from the shop name (Latin letters only; Devanagari names fall back to the category). */
export function slugify(name: string, fallback: string, suffix: string): string {
  const base = name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base.length >= 3 ? base : fallback}-${suffix}`.slice(0, 80);
}

export const reportInput = z.object({
  reason: z.enum(["wrong_place", "closed", "fake", "fraud", "offensive", "other"]),
  note: text(0, 500).default(""),
  contact: text(0, 120).optional(),
}).strict();

export const phoneInput = z.object({ phone: z.string().max(20) }).strict();

export const otpVerifyInput = z.object({
  phone: z.string().max(20),
  code: z.string().regex(/^\d{6}$/),
}).strict();

export const signupConsentInput = z.object({
  acceptTerms: z.literal(true, { message: "Please accept the Vendor Terms and Privacy Notice." }),
  confirmAdult: z.literal(true, { message: "Shop owners must be 18 or older." }),
  name: text(1, 80),
}).strict();

export const moderationInput = z.object({
  decision: z.enum(["approve", "reject", "hide"]),
  reason: text(0, 300).default(""),
}).strict().refine((m) => m.decision === "approve" || m.reason.length >= 5, {
  message: "Give the shop owner a reason (at least 5 characters).",
  path: ["reason"],
});

/** Distance in metres between two points (haversine), for field-visit checks. */
export function distanceMetres(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6_371_000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

/** A field visit counts only within this distance of the shop's pin. */
export const FIELD_VISIT_MAX_M = 150;

/** Open reports from distinct IPs that hide a shop until a moderator looks. */
export const AUTO_HIDE_REPORTS = 3;
