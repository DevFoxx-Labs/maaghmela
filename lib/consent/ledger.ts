/**
 * Server consent ledger (DPDP proof, gap G-14). Append-only table `consent_records`
 * (a database trigger refuses UPDATE/DELETE). Server only.
 *
 * Purposes for the shops directory:
 *   - `vendor_account` (required): Vendor Terms + Privacy Notice at sign-up.
 *   - `show_phone` (optional, off by default): show the shop owner's number to visitors.
 */
import type postgres from "postgres";
import { db } from "../db/client.ts";
import { maskIp } from "../auth/identity.ts";
import { noticeVersionString } from "../legal/index.ts";

export type ConsentPurpose = "vendor_account" | "show_phone";
export type ConsentStatus = "granted" | "denied" | "withdrawn";
export type ConsentMethod = "checkbox" | "signup_notice" | "field_assisted" | "cookie_banner" | "preferences" | "consent_settings";

export type ConsentEntry = {
  userId: number;
  purpose: ConsentPurpose;
  status: ConsentStatus;
  method: ConsentMethod;
  source?: "web" | "android" | "ios";
  ip: string | null;
  userAgent: string | null;
  actorId?: number | null;
};

type Tx = postgres.TransactionSql | postgres.Sql;

/** Writes one row. Pass the transaction so the consent is saved with the change it proves. */
export async function recordConsent(e: ConsentEntry, tx: Tx = db()): Promise<void> {
  await tx`
    INSERT INTO consent_records (user_id, purpose, status, method, source, notice_version, ip_address, user_agent, actor_id)
    VALUES (${e.userId}, ${e.purpose}, ${e.status}, ${e.method}, ${e.source ?? "web"}, ${noticeVersionString()},
            ${maskIp(e.ip)}, ${e.userAgent?.slice(0, 300) ?? null}, ${e.actorId ?? null})`;
}

export type ConsentRow = {
  purpose: ConsentPurpose;
  status: ConsentStatus;
  method: ConsentMethod;
  source: string;
  notice_version: string;
  created_at: Date;
  assisted: boolean;
};

/** The user's own history, newest first (shown on /vendor/consents). */
export async function consentHistory(userId: number): Promise<ConsentRow[]> {
  return db()<ConsentRow[]>`
    SELECT purpose, status, method, source, notice_version, created_at, actor_id IS NOT NULL AS assisted
    FROM consent_records WHERE user_id = ${userId} ORDER BY created_at DESC, id DESC LIMIT 200`;
}

export async function audit(
  actorId: number | null,
  action: string,
  target: string | null,
  detail: Record<string, string | number | boolean | null> = {},
  ip: string | null = null,
  tx: Tx = db(),
): Promise<void> {
  await tx`INSERT INTO audit_log (actor_id, action, target, detail, ip_masked)
           VALUES (${actorId}, ${action}, ${target}, ${tx.json(detail)}, ${maskIp(ip)})`;
}
