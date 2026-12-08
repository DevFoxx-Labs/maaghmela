/**
 * Sessions (server only). Cookie `mm_session`: random token, HttpOnly, Secure, SameSite=Lax,
 * 30 days; only its sha256 is in the database. Staff sessions need `mfa_passed` for staff work.
 * Every protected action calls `requireUser()` / `requireStaff()` — never trusts a client user id.
 */
import { cookies } from "next/headers";
import { db } from "../db/client.ts";
import { sessionToken, sha256 } from "./crypto.ts";
import { can, isStaff, maskIp, type Role } from "./identity.ts";

export const SESSION_COOKIE = "mm_session";
export const SESSION_DAYS = 30;
/** Staff sessions are shorter. */
export const STAFF_SESSION_HOURS = 12;

export type SessionUser = {
  id: number;
  role: Role;
  name: string | null;
  phone: string;
  mfaPassed: boolean;
  sessionId: number;
};

export async function createSession(userId: number, role: Role, ip: string | null, userAgent: string | null): Promise<void> {
  const token = sessionToken();
  const hours = isStaff(role) ? STAFF_SESSION_HOURS : SESSION_DAYS * 24;
  await db()`
    INSERT INTO sessions (user_id, token_hash, expires_at, ip_masked, user_agent)
    VALUES (${userId}, ${sha256(token)}, now() + make_interval(hours => ${hours}), ${maskIp(ip)}, ${userAgent?.slice(0, 300) ?? null})`;
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: hours * 3600,
  });
}

export async function currentUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return null;
  try {
    const [row] = await db()<{ id: number; role: Role; name: string | null; phone_e164: string; mfa_passed: boolean; session_id: number }[]>`
      SELECT u.id, u.role, u.name, u.phone_e164, s.mfa_passed, s.id AS session_id
      FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ${sha256(token)} AND s.revoked_at IS NULL AND s.expires_at > now()
        AND u.status = 'active'`;
    if (!row) return null;
    return { id: Number(row.id), role: row.role, name: row.name, phone: row.phone_e164, mfaPassed: row.mfa_passed, sessionId: Number(row.session_id) };
  } catch {
    return null;
  }
}

export class Unauthorized extends Error {
  status = 401;
}
export class Forbidden extends Error {
  status = 403;
}

export async function requireUser(): Promise<SessionUser> {
  const u = await currentUser();
  if (!u) throw new Unauthorized("Sign in first");
  return u;
}

/** Staff action: role permission AND a session that passed TOTP. */
export async function requireStaff(action: string): Promise<SessionUser> {
  const u = await requireUser();
  if (!isStaff(u.role) || !u.mfaPassed || !can(u.role, action)) throw new Forbidden("Not allowed");
  return u;
}

export async function signOut(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db()`UPDATE sessions SET revoked_at = now() WHERE token_hash = ${sha256(token)}`.catch(() => {});
  jar.delete(SESSION_COOKIE);
}

/** On role change, deletion or suspicious activity: every session of the user ends. */
export async function revokeAllSessions(userId: number): Promise<void> {
  await db()`UPDATE sessions SET revoked_at = now() WHERE user_id = ${userId} AND revoked_at IS NULL`;
}
