/**
 * Visitor support contact (call / WhatsApp). Comes ONLY from server env vars; the buttons
 * are hidden until a valid number is set (fails closed). Never invent a number.
 *   SUPPORT_PHONE      e.g. +919876543210   (tap-to-call)
 *   SUPPORT_WHATSAPP   e.g. +919876543210   (wa.me chat; may equal SUPPORT_PHONE)
 *   SUPPORT_HOURS      e.g. "Every day, 5 am – 10 pm"
 */

/** Indian mobile/landline in E.164 (+91 and 10 digits), after removing spaces and dashes. */
export function normalisePhone(raw: string | undefined): string | null {
  if (!raw) return null;
  const digits = raw.replace(/[\s()-]/g, "");
  return /^\+91[1-9]\d{9}$/.test(digits) ? digits : null;
}

/** Plain-text hours, short and without markup characters. */
export function normaliseHours(raw: string | undefined): string | null {
  const v = raw?.trim();
  if (!v || v.length > 80 || /[<>{}[\]]/.test(v)) return null;
  return v;
}

export const WHATSAPP_GREETING = "Namaste, I need help with the Magh Mela.";

export type SupportContact = {
  phone: string | null;
  whatsapp: string | null;
  hours: string | null;
};

export function supportContact(env: Record<string, string | undefined> = process.env): SupportContact | null {
  const phone = normalisePhone(env.SUPPORT_PHONE);
  const whatsapp = normalisePhone(env.SUPPORT_WHATSAPP);
  if (!phone && !whatsapp) return null;
  return { phone, whatsapp, hours: normaliseHours(env.SUPPORT_HOURS) };
}

/** wa.me link with a fixed greeting only; never any visitor data in the URL. */
export function whatsappUrl(number: string): string {
  return `https://wa.me/${number.replace(/^\+/, "")}?text=${encodeURIComponent(WHATSAPP_GREETING)}`;
}

/** "+91 98765 43210" for display. */
export function formatIndianPhone(e164: string): string {
  const n = e164.replace(/^\+91/, "");
  return `+91 ${n.slice(0, 5)} ${n.slice(5)}`;
}
