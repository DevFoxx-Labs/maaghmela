/**
 * "My camp" on the Mela map: one spot the visitor saves, kept ONLY in this browser's
 * localStorage (key in lib/consent/cookie-registry.ts, listed in the Cookie Policy and the
 * Privacy Notice). Never sent to our server. Everything read back is re-validated, because
 * storage can be edited by anyone with the device.
 */
import { MAP_CAMP_KEY } from "../consent/cookie-registry.ts";
import { insideBounds } from "../geo.ts";
import { MAP_BOUNDS } from "./bounds.ts";

export type Camp = { lat: number; lng: number; label: string; savedAt: string };

export const CAMP_LABEL_MAX = 80;

/** Plain text only: strip control characters, collapse spaces, cap the length. */
export function cleanCampLabel(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/[\u0000-\u001f\u007f-\u009f\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, CAMP_LABEL_MAX);
}

/** Validates any value as a Camp; null if it isn't one. */
export function parseCamp(value: unknown): Camp | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  const lat = Number(v.lat);
  const lng = Number(v.lng);
  if (!insideBounds({ lat, lng }, MAP_BOUNDS)) return null;
  const savedAt = typeof v.savedAt === "string" && !Number.isNaN(Date.parse(v.savedAt)) ? v.savedAt : new Date(0).toISOString();
  return { lat: Math.round(lat * 1e6) / 1e6, lng: Math.round(lng * 1e6) / 1e6, label: cleanCampLabel(v.label), savedAt };
}

export function loadCamp(storage: Pick<Storage, "getItem"> | undefined = globalThis.localStorage): Camp | null {
  try {
    const raw = storage?.getItem(MAP_CAMP_KEY);
    return raw ? parseCamp(JSON.parse(raw)) : null;
  } catch {
    return null; // storage blocked or corrupted
  }
}

/** Saves the camp; returns the stored value, or null if it was invalid or storage is blocked. */
export function saveCamp(
  input: { lat: number; lng: number; label?: string },
  storage: Pick<Storage, "setItem"> | undefined = globalThis.localStorage,
): Camp | null {
  const camp = parseCamp({ ...input, savedAt: new Date().toISOString() });
  if (!camp) return null;
  try {
    storage?.setItem(MAP_CAMP_KEY, JSON.stringify(camp));
    return camp;
  } catch {
    return null;
  }
}

export function removeCamp(storage: Pick<Storage, "removeItem"> | undefined = globalThis.localStorage): void {
  try {
    storage?.removeItem(MAP_CAMP_KEY);
  } catch {
    /* storage blocked: nothing stored either */
  }
}

/** Fired on this tab after save/remove (the `storage` event only fires in other tabs). */
export const CAMP_EVENT = "mm:camp-change";

export function subscribeCamp(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(CAMP_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CAMP_EVENT, onChange);
  };
}

/** Raw stored string (stable between calls, as useSyncExternalStore requires). */
export function readCampRaw(): string | null {
  try {
    return window.localStorage.getItem(MAP_CAMP_KEY);
  } catch {
    return null;
  }
}

export function campFromRaw(raw: string | null): Camp | null {
  if (!raw) return null;
  try {
    return parseCamp(JSON.parse(raw));
  } catch {
    return null;
  }
}
