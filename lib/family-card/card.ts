/**
 * Family card (implementation plan WP-03; problems I01–I03, I07, K01, H10, H14, E09).
 * Made ENTIRELY on the visitor's phone. Nothing here is ever sent to our server. Children's data
 * and health notes are involved (DPDP), so the default is to keep nothing: the cards are kept in
 * this browser's localStorage only if the visitor ticks "Remember on this phone" (unticked by
 * default), and "Delete all" removes them. Everything read back is cleaned again, because
 * storage can be edited by anyone with the device.
 */
import { FAMILY_CARDS_KEY } from "../consent/cookie-registry.ts";

export const CARD_LIMITS = {
  name: 60,
  phone: 20,
  stay: 120,
  meetingPoint: 120,
  languages: 60,
  medical: 200,
  cards: 8,
} as const;

export type FamilyCard = {
  id: string;
  name: string;
  phone1: string;
  phone2: string;
  stay: string;
  meetingPoint: string;
  languages: string;
  medical: string;
};

export type CardField = Exclude<keyof FamilyCard, "id">;
export const CARD_FIELDS: CardField[] = ["name", "phone1", "phone2", "stay", "meetingPoint", "languages", "medical"];

const FIELD_MAX: Record<CardField, number> = {
  name: CARD_LIMITS.name,
  phone1: CARD_LIMITS.phone,
  phone2: CARD_LIMITS.phone,
  stay: CARD_LIMITS.stay,
  meetingPoint: CARD_LIMITS.meetingPoint,
  languages: CARD_LIMITS.languages,
  medical: CARD_LIMITS.medical,
};

/**
 * Plain text only: strips control characters and bidirectional overrides (which can make a
 * printed number read differently), collapses whitespace, caps the length by characters.
 * ZWJ/ZWNJ are kept: Indian scripts need them.
 */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  const text = value
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, " ")
    .replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return Array.from(text).slice(0, max).join("");
}

/** A phone number as typed: digits, spaces, "-" and one leading "+"; 6–15 digits, else "". */
export function cleanPhone(value: unknown): string {
  const text = cleanText(value, CARD_LIMITS.phone);
  if (!/^\+?[\d\s-]+$/.test(text)) return "";
  const digits = text.replace(/\D/g, "").length;
  return digits >= 6 && digits <= 15 ? text : "";
}

/** For a tel: link. */
export function phoneDigits(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

/** Why a typed phone number won't print, or null when it's fine (empty is fine for phone2). */
export function phoneProblem(value: string): "invalid" | null {
  if (value.trim() === "") return null;
  return cleanPhone(value) ? null : "invalid";
}

let counter = 0;
export function newCardId(): string {
  counter = (counter + 1) % 1e6;
  return `c${Date.now().toString(36)}${counter.toString(36)}`;
}

/** `id` is fixed only for the first card rendered on the server, so server and browser HTML match. */
export function emptyCard(stay = "", id: string = newCardId()): FamilyCard {
  return { id, name: "", phone1: "", phone2: "", stay: cleanText(stay, CARD_LIMITS.stay), meetingPoint: "", languages: "", medical: "" };
}

/** Cleans one field while the visitor types (keeps what they typed, minus unsafe characters). */
export function cleanField(field: CardField, value: string): string {
  // Phones: keep the typed text so the visitor can see their mistake; validated for printing.
  return field === "phone1" || field === "phone2"
    ? cleanText(value, CARD_LIMITS.phone)
    : cleanText(value, FIELD_MAX[field]);
}

/** One card from storage (or anything else): cleaned, or null if it has nothing useful. */
export function parseCard(value: unknown): FamilyCard | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  const card: FamilyCard = {
    id: typeof v.id === "string" && /^[a-z0-9]{1,24}$/i.test(v.id) ? v.id : newCardId(),
    name: cleanText(v.name, CARD_LIMITS.name),
    phone1: cleanPhone(v.phone1),
    phone2: cleanPhone(v.phone2),
    stay: cleanText(v.stay, CARD_LIMITS.stay),
    meetingPoint: cleanText(v.meetingPoint, CARD_LIMITS.meetingPoint),
    languages: cleanText(v.languages, CARD_LIMITS.languages),
    medical: cleanText(v.medical, CARD_LIMITS.medical),
  };
  return card.name || card.phone1 ? card : null;
}

export function parseCards(value: unknown): FamilyCard[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const out: FamilyCard[] = [];
  for (const item of value.slice(0, CARD_LIMITS.cards * 2)) {
    const card = parseCard(item);
    if (!card) continue;
    if (seen.has(card.id)) card.id = newCardId();
    seen.add(card.id);
    out.push(card);
    if (out.length === CARD_LIMITS.cards) break;
  }
  return out;
}

/** A card can be printed once it has a name and a valid family phone number. */
export function isPrintable(card: FamilyCard): boolean {
  return cleanText(card.name, CARD_LIMITS.name) !== "" && cleanPhone(card.phone1) !== "" && phoneProblem(card.phone2) === null;
}

/** The card as it is printed: every field cleaned, phones validated. */
export function printable(card: FamilyCard): FamilyCard {
  return { ...card, name: cleanText(card.name, CARD_LIMITS.name), phone1: cleanPhone(card.phone1), phone2: cleanPhone(card.phone2) };
}

// ── Storage (only when the visitor opts in) ──────────────────────────────────

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/** Cards from the raw stored string: cleaned again, ignored when broken or oversized. */
export function cardsFromRaw(raw: string | null | undefined): FamilyCard[] {
  try {
    return raw && raw.length < 50_000 ? parseCards(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
}

export function loadCards(storage: Pick<Storage, "getItem"> | undefined = globalThis.localStorage): FamilyCard[] {
  try {
    return cardsFromRaw(storage?.getItem(FAMILY_CARDS_KEY));
  } catch {
    return [];
  }
}

/** Saves the cards that have something in them; returns false if storage is blocked or full. */
export function saveCards(cards: FamilyCard[], storage: Store | undefined = globalThis.localStorage): boolean {
  const keep = parseCards(cards);
  try {
    if (keep.length === 0) storage?.removeItem(FAMILY_CARDS_KEY);
    else storage?.setItem(FAMILY_CARDS_KEY, JSON.stringify(keep));
    return true;
  } catch {
    return false;
  }
}

export function clearCards(storage: Pick<Storage, "removeItem"> | undefined = globalThis.localStorage): void {
  try {
    storage?.removeItem(FAMILY_CARDS_KEY);
  } catch {
    /* blocked storage: nothing stored either */
  }
}
