/**
 * Pure helpers for who is calling: phone numbers, IP masking, roles. Tested by `pnpm check:shops`.
 */

/** Indian **mobile** numbers only (OTP sign-in): +91 and 10 digits starting 6–9. */
export function normaliseMobile(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  let d = raw.replace(/[\s().-]/g, "");
  if (/^0\d{10}$/.test(d)) d = d.slice(1);
  if (/^91\d{10}$/.test(d)) d = `+${d}`;
  if (/^\d{10}$/.test(d)) d = `+91${d}`;
  return /^\+91[6-9]\d{9}$/.test(d) ? d : null;
}

/** "+91 98••• ••210" — for logs, screens and the audit log. Never the full number. */
export function maskPhone(e164: string): string {
  const n = e164.replace(/^\+91/, "");
  return `+91 ${n.slice(0, 2)}••• ••${n.slice(7)}`;
}

/** IPv4 → last octet zeroed; IPv6 → first 3 groups (/48). Stored only in this form. */
export function maskIp(ip: string | null | undefined): string | null {
  if (!ip) return null;
  const v = ip.trim().replace(/^::ffff:/, "");
  const v4 = v.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (v4) return `${v4[1]}.${v4[2]}.${v4[3]}.0`;
  if (v.includes(":")) return `${v.split(":").slice(0, 3).join(":")}::/48`;
  return null;
}

/**
 * Client IP from the platform's proxy header. Only the FIRST hop that our own proxy/CDN
 * appended is trusted (TRUSTED_PROXY_HOPS, default 1), so a visitor can't spoof it by
 * sending their own X-Forwarded-For.
 */
export function clientIp(headers: Headers, hops = Number(process.env.TRUSTED_PROXY_HOPS ?? 1)): string | null {
  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const parts = xff.split(",").map((s) => s.trim()).filter(Boolean);
    const pick = parts[parts.length - Math.max(1, hops)];
    if (pick) return pick;
  }
  return headers.get("x-real-ip");
}

export type Role = "vendor" | "field_agent" | "moderator" | "admin";

export const STAFF_ROLES: readonly Role[] = ["field_agent", "moderator", "admin"];

export function isStaff(role: Role): boolean {
  return STAFF_ROLES.includes(role);
}

/** What each role may do. Server code asks `can(role, action)`; deny by default. */
const PERMISSIONS: Record<Role, readonly string[]> = {
  vendor: ["shop.own.manage"],
  field_agent: ["shop.own.manage", "shop.assist.create", "shop.visit.record"],
  moderator: ["shop.own.manage", "shop.review", "report.resolve", "allotment.match", "shop.visit.record"],
  admin: [
    "shop.own.manage", "shop.review", "report.resolve", "allotment.match", "allotment.import",
    "shop.visit.record", "shop.assist.create", "staff.manage", "category.manage", "flag.manage",
  ],
};

export function can(role: Role | null | undefined, action: string): boolean {
  return Boolean(role && PERMISSIONS[role]?.includes(action));
}
