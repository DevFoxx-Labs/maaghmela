/**
 * Shops directory business rules — the ONE place used by pages, server actions, the JSON API
 * (Flutter app) and the admin. Server only.
 *
 * Ownership: vendor functions take the user from the session and scope every query by
 * `vendor_id`; a shop id from the client is never trusted on its own (IDOR).
 * Status and verification level are server-owned; inputs can't set them (zod `.strict()`).
 */
import type postgres from "postgres";
import { db } from "../db/client.ts";
import { melaEdition } from "../content/edition.ts";
import { randomId } from "../auth/crypto.ts";
import { audit, recordConsent } from "../consent/ledger.ts";
import type { SessionUser } from "../auth/session.ts";
import { AUTO_HIDE_REPORTS, roundCoord, shopFlags, slugify, type ShopInput } from "./validation.ts";
import type { PublicShop, ShopCategory, VendorShop } from "./types.ts";

export const PAGE_SIZE = 24;

type Ctx = { ip: string | null; userAgent: string | null };

// ── Public reads (cached by callers with 'use cache' + cacheTag) ─────────────

export async function listCategories(): Promise<ShopCategory[]> {
  const rows = await db()<ShopCategory[]>`
    SELECT c.slug, c.name_en AS "nameEn", c.name_hi AS "nameHi", c.icon,
           count(s.id)::int AS "shopCount"
    FROM shop_categories c
    LEFT JOIN shops s ON s.category_id = c.id AND s.status = 'published' AND s.deleted_at IS NULL
    WHERE c.active
    GROUP BY c.id ORDER BY c.sort, c.slug`;
  return rows.map((r) => ({ ...r }));
}

const PUBLIC_COLUMNS = (sql: ReturnType<typeof db>) => sql`
  s.slug, s.name, c.slug AS "categorySlug", c.name_en AS "categoryEn", c.name_hi AS "categoryHi",
  s.description, s.items_text AS "itemsText", s.hours, s.languages, s.sector, s.landmark,
  s.lat::float8 AS lat, s.lng::float8 AS lng, s.show_phone AS "hasPhone", s.whatsapp,
  s.verification_level AS "verificationLevel", to_char(s.verified_on, 'YYYY-MM-DD') AS "verifiedOn",
  s.edition, to_char(s.updated_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS "updatedOn",
  COALESCE((SELECT json_agg(json_build_object('key', p.storage_key, 'w', p.width, 'h', p.height) ORDER BY p.sort)
            FROM shop_photos p WHERE p.shop_id = s.id AND p.status = 'approved'), '[]'::json) AS photos`;

export type ShopQuery = { category?: string; q?: string; page?: number };

export async function listPublicShops({ category, q, page = 1 }: ShopQuery): Promise<{ shops: PublicShop[]; total: number }> {
  const sql = db();
  const term = q?.trim().slice(0, 60) || null;
  const like = term ? `%${term.replace(/[\\%_]/g, (m) => `\\${m}`)}%` : null;
  const offset = (Math.max(1, Math.min(page, 200)) - 1) * PAGE_SIZE;
  const where = sql`
    s.status = 'published' AND s.deleted_at IS NULL
    ${category ? sql`AND c.slug = ${category}` : sql``}
    ${like ? sql`AND (s.name ILIKE ${like} OR s.items_text ILIKE ${like} OR s.description ILIKE ${like} OR s.landmark ILIKE ${like} OR s.sector ILIKE ${like})` : sql``}`;
  const [{ total }] = await sql<{ total: number }[]>`
    SELECT count(*)::int AS total FROM shops s JOIN shop_categories c ON c.id = s.category_id WHERE ${where}`;
  const shops = await sql<PublicShop[]>`
    SELECT ${PUBLIC_COLUMNS(sql)}
    FROM shops s JOIN shop_categories c ON c.id = s.category_id
    WHERE ${where}
    ORDER BY (s.verification_level <> 'listed') DESC, s.published_at DESC, s.id DESC
    LIMIT ${PAGE_SIZE} OFFSET ${offset}`;
  return { shops: shops.map((s) => ({ ...s })), total };
}

export async function getPublicShop(slug: string): Promise<PublicShop | null> {
  if (!/^[a-z0-9-]{3,80}$/.test(slug)) return null;
  const sql = db();
  const [row] = await sql<PublicShop[]>`
    SELECT ${PUBLIC_COLUMNS(sql)}
    FROM shops s JOIN shop_categories c ON c.id = s.category_id
    WHERE s.slug = ${slug} AND s.status = 'published' AND s.deleted_at IS NULL`;
  return row ? { ...row } : null;
}

/** Map layer: published shops with a pin, minimal fields. */
export async function shopPins(): Promise<{ slug: string; name: string; category: string; lat: number; lng: number }[]> {
  const rows = await db()<{ slug: string; name: string; category: string; lat: number; lng: number }[]>`
    SELECT s.slug, s.name, c.slug AS category, s.lat::float8 AS lat, s.lng::float8 AS lng
    FROM shops s JOIN shop_categories c ON c.id = s.category_id
    WHERE s.status = 'published' AND s.deleted_at IS NULL AND s.lat IS NOT NULL
    ORDER BY s.id LIMIT 5000`;
  return rows.map((r) => ({ ...r }));
}

/** The number is revealed only on tap (rate-limited route), only if the owner opted in. */
export async function revealPhone(slug: string): Promise<{ phone: string; whatsapp: boolean } | null> {
  const [row] = await db()<{ phone: string; whatsapp: boolean }[]>`
    SELECT u.phone_e164 AS phone, s.whatsapp
    FROM shops s JOIN users u ON u.id = s.vendor_id
    WHERE s.slug = ${slug} AND s.status = 'published' AND s.deleted_at IS NULL AND s.show_phone AND u.status = 'active'`;
  return row ? { phone: row.phone, whatsapp: row.whatsapp } : null;
}

// ── Accounts ────────────────────────────────────────────────────────────────

/** After a verified OTP: existing active user, or null (new users go through sign-up consent). */
export async function findUserByPhone(phone: string): Promise<{ id: number; role: SessionUser["role"]; status: string } | null> {
  const [row] = await db()<{ id: number; role: SessionUser["role"]; status: string }[]>`
    SELECT id, role, status FROM users WHERE phone_e164 = ${phone}`;
  return row ? { id: Number(row.id), role: row.role, status: row.status } : null;
}

/** New shop-owner account + the required consent row, in one transaction. */
export async function createVendor(
  phone: string,
  name: string,
  ctx: Ctx & { assistedBy?: number | null },
): Promise<number> {
  return db().begin(async (tx) => {
    const [u] = await tx<{ id: number }[]>`
      INSERT INTO users (phone_e164, phone_verified_at, name, role, is_adult_confirmed)
      VALUES (${phone}, now(), ${name}, 'vendor', true)
      RETURNING id`;
    const id = Number(u.id);
    await recordConsent({
      userId: id, purpose: "vendor_account", status: "granted",
      method: ctx.assistedBy ? "field_assisted" : "checkbox",
      ip: ctx.ip, userAgent: ctx.userAgent, actorId: ctx.assistedBy ?? null,
    }, tx);
    await audit(ctx.assistedBy ?? id, "vendor.signup", `user:${id}`, { assisted: Boolean(ctx.assistedBy) }, ctx.ip, tx);
    return id;
  });
}

// ── Vendor: own shops ───────────────────────────────────────────────────────

export async function myShops(user: SessionUser): Promise<VendorShop[]> {
  const rows = await db()<VendorShop[]>`
    SELECT s.id::int AS id, s.slug, s.name, c.slug AS "categorySlug", s.status, s.reject_reason AS "rejectReason",
           s.verification_level AS "verificationLevel", s.description, s.items_text AS "itemsText", s.hours,
           s.languages, s.sector, s.landmark, s.lat::float8 AS lat, s.lng::float8 AS lng,
           s.show_phone AS "showPhone", s.whatsapp,
           EXISTS (SELECT 1 FROM shop_revisions r WHERE r.shop_id = s.id AND r.status = 'pending') AS "editPending"
    FROM shops s JOIN shop_categories c ON c.id = s.category_id
    WHERE s.vendor_id = ${user.id} AND s.deleted_at IS NULL
    ORDER BY s.created_at`;
  return rows.map((r) => ({ ...r }));
}

export class NotFound extends Error {
  status = 404;
}
export class Invalid extends Error {
  status = 422;
}

async function categoryId(tx: postgres.Sql | postgres.TransactionSql, slug: string): Promise<number> {
  const [c] = await tx<{ id: number }[]>`SELECT id FROM shop_categories WHERE slug = ${slug} AND active`;
  if (!c) throw new Invalid("Unknown category");
  return Number(c.id);
}

/** A vendor (or a field agent for them) creates a shop. It always starts as `pending`. */
export async function createShop(vendorId: number, input: ShopInput, ctx: Ctx & { actorId: number }): Promise<string> {
  const sql = db();
  const [{ n }] = await sql<{ n: number }[]>`SELECT count(*)::int AS n FROM shops WHERE vendor_id = ${vendorId} AND deleted_at IS NULL`;
  if (n >= 5) throw new Invalid("A shop owner can list at most 5 stalls. Contact us for more.");
  return sql.begin(async (tx) => {
    const cat = await categoryId(tx, input.category);
    const slug = slugify(input.name, input.category, randomId(3));
    const [shop] = await tx<{ id: number }[]>`
      INSERT INTO shops (vendor_id, slug, name, category_id, description, items_text, hours, languages, sector, landmark,
                         lat, lng, show_phone, whatsapp, status, edition, created_by)
      VALUES (${vendorId}, ${slug}, ${input.name}, ${cat}, ${input.description}, ${input.itemsText}, ${input.hours},
              ${input.languages}, ${input.sector}, ${input.landmark}, ${roundCoord(input.lat)}, ${roundCoord(input.lng)},
              ${input.showPhone}, ${input.whatsapp}, 'pending', ${melaEdition.year},
              ${ctx.actorId !== vendorId ? ctx.actorId : null})
      RETURNING id`;
    if (input.showPhone) {
      await recordConsent({ userId: vendorId, purpose: "show_phone", status: "granted",
        method: ctx.actorId !== vendorId ? "field_assisted" : "checkbox", ip: ctx.ip, userAgent: ctx.userAgent,
        actorId: ctx.actorId !== vendorId ? ctx.actorId : null }, tx);
    }
    await audit(ctx.actorId, "shop.create", `shop:${shop.id}`, { flags: shopFlags(input).join(",") }, ctx.ip, tx);
    return slug;
  });
}

/**
 * Edit own shop. Draft/pending/rejected shops are changed in place and go (back) to review.
 * A published shop keeps its live text; the change waits in `shop_revisions` (one open per shop).
 * "Show my number" changes take effect at once (withdrawal must be immediate) and are recorded.
 */
export async function updateShop(user: SessionUser, shopId: number, input: ShopInput, ctx: Ctx): Promise<"saved" | "in_review"> {
  return db().begin(async (tx) => {
    const [shop] = await tx<{ id: number; status: string; show_phone: boolean }[]>`
      SELECT id, status, show_phone FROM shops
      WHERE id = ${shopId} AND vendor_id = ${user.id} AND deleted_at IS NULL
      FOR UPDATE`;
    if (!shop) throw new NotFound("No such shop");
    if (shop.status === "hidden") throw new Invalid("This shop is under review by our team.");
    const cat = await categoryId(tx, input.category);

    if (shop.show_phone !== input.showPhone) {
      await tx`UPDATE shops SET show_phone = ${input.showPhone}, whatsapp = ${input.whatsapp && input.showPhone}, updated_at = now() WHERE id = ${shopId}`;
      await recordConsent({ userId: user.id, purpose: "show_phone", status: input.showPhone ? "granted" : "withdrawn",
        method: "preferences", ip: ctx.ip, userAgent: ctx.userAgent }, tx);
    } else if (shop.show_phone && shop.status === "published") {
      await tx`UPDATE shops SET whatsapp = ${input.whatsapp}, updated_at = now() WHERE id = ${shopId}`;
    }

    const fields = {
      name: input.name, category_id: cat, description: input.description, items_text: input.itemsText,
      hours: input.hours, languages: input.languages, sector: input.sector, landmark: input.landmark,
      lat: roundCoord(input.lat), lng: roundCoord(input.lng),
    };
    if (shop.status === "published") {
      await tx`UPDATE shop_revisions SET status = 'superseded', decided_at = now() WHERE shop_id = ${shopId} AND status = 'pending'`;
      await tx`INSERT INTO shop_revisions (shop_id, changes, submitted_by) VALUES (${shopId}, ${tx.json(fields)}, ${user.id})`;
      await audit(user.id, "shop.revise", `shop:${shopId}`, { flags: shopFlags(input).join(",") }, ctx.ip, tx);
      return "in_review";
    }
    await tx`
      UPDATE shops SET name = ${fields.name}, category_id = ${cat}, description = ${fields.description},
        items_text = ${fields.items_text}, hours = ${fields.hours}, languages = ${fields.languages},
        sector = ${fields.sector}, landmark = ${fields.landmark}, lat = ${fields.lat}, lng = ${fields.lng},
        whatsapp = ${input.whatsapp && input.showPhone}, status = 'pending', reject_reason = NULL, updated_at = now()
      WHERE id = ${shopId}`;
    await audit(user.id, "shop.update", `shop:${shopId}`, {}, ctx.ip, tx);
    return "saved";
  });
}

/** Pause / resume takes effect immediately (no review). */
export async function setPaused(user: SessionUser, shopId: number, paused: boolean, ctx: Ctx): Promise<void> {
  const r = await db()`
    UPDATE shops SET status = ${paused ? "paused" : "published"}, updated_at = now()
    WHERE id = ${shopId} AND vendor_id = ${user.id} AND deleted_at IS NULL
      AND status = ${paused ? "published" : "paused"}`;
  if (r.count !== 1) throw new NotFound("No such shop");
  await audit(user.id, paused ? "shop.pause" : "shop.resume", `shop:${shopId}`, {}, ctx.ip);
}

/** Shop removed from the directory at once; row kept 30 days for disputes, then purged by the cleanup job. */
export async function deleteShop(user: SessionUser, shopId: number, ctx: Ctx): Promise<void> {
  const r = await db()`
    UPDATE shops SET deleted_at = now(), status = 'hidden', updated_at = now()
    WHERE id = ${shopId} AND vendor_id = ${user.id} AND deleted_at IS NULL`;
  if (r.count !== 1) throw new NotFound("No such shop");
  await audit(user.id, "shop.delete", `shop:${shopId}`, {}, ctx.ip);
}

/**
 * Account erasure (DPDP s.12, Play/App Store in-app deletion). Shops leave the directory now;
 * the user row is anonymised (phone, name removed) so consent proof keeps its user_id;
 * sessions end. Consent and audit rows are kept as compliance records (Privacy Notice says so).
 */
export async function deleteAccount(user: SessionUser, ctx: Ctx): Promise<void> {
  await db().begin(async (tx) => {
    await tx`UPDATE shops SET deleted_at = now(), status = 'hidden', show_phone = false, whatsapp = false, updated_at = now()
             WHERE vendor_id = ${user.id} AND deleted_at IS NULL`;
    await tx`UPDATE users SET phone_e164 = NULL, name = NULL, totp_secret_enc = NULL, status = 'deleted',
             deleted_at = now(), updated_at = now() WHERE id = ${user.id}`;
    await tx`UPDATE sessions SET revoked_at = now() WHERE user_id = ${user.id} AND revoked_at IS NULL`;
    await recordConsent({ userId: user.id, purpose: "vendor_account", status: "withdrawn", method: "consent_settings",
      ip: ctx.ip, userAgent: ctx.userAgent }, tx);
    await audit(user.id, "account.delete", `user:${user.id}`, {}, ctx.ip, tx);
  });
}

/** Data export (DPDP right of access): everything we hold about the shop owner. */
export async function exportMyData(user: SessionUser) {
  const sql = db();
  const [account] = await sql`SELECT phone_e164 AS phone, name, role, created_at FROM users WHERE id = ${user.id}`;
  const shops = await myShops(user);
  const consents = await sql`SELECT purpose, status, method, source, notice_version, created_at FROM consent_records WHERE user_id = ${user.id} ORDER BY created_at`;
  return {
    exportedAt: new Date().toISOString(),
    account,
    shops,
    consents,
    sharedWith: "Shop details you made public are shown to visitors. We share nothing else, except with the processors listed in the Privacy Notice.",
  };
}

// ── Visitors: reports ───────────────────────────────────────────────────────

/** One open report per shop per IP; 3 distinct IPs hide the shop until a moderator decides. */
export async function reportShop(slug: string, reason: string, note: string, contact: string | undefined, ipHash: string): Promise<"ok" | "duplicate" | "not_found"> {
  return db().begin(async (tx) => {
    const [shop] = await tx<{ id: number }[]>`
      SELECT id FROM shops WHERE slug = ${slug} AND status = 'published' AND deleted_at IS NULL FOR UPDATE`;
    if (!shop) return "not_found";
    const ins = await tx`
      INSERT INTO shop_reports (shop_id, reason, note, contact, ip_hash) VALUES (${shop.id}, ${reason}, ${note}, ${contact ?? null}, ${ipHash})
      ON CONFLICT (shop_id, ip_hash) WHERE status = 'open' DO NOTHING`;
    if (ins.count === 0) return "duplicate";
    const [{ open }] = await tx<{ open: number }[]>`
      UPDATE shops SET open_reports = open_reports + 1,
        status = CASE WHEN open_reports + 1 >= ${AUTO_HIDE_REPORTS} THEN 'hidden' ELSE status END
      WHERE id = ${shop.id} RETURNING open_reports AS open`;
    await audit(null, "shop.report", `shop:${shop.id}`, { reason, open, autoHidden: open >= AUTO_HIDE_REPORTS }, null, tx);
    return "ok";
  });
}

// ── Moderation (staff) ──────────────────────────────────────────────────────

export type QueueItem = {
  id: number; slug: string; name: string; categoryEn: string; status: string; sector: string; landmark: string;
  description: string; itemsText: string; hours: string; openReports: number; assisted: boolean;
  revision: Record<string, unknown> | null; updatedAt: Date;
};

export async function moderationQueue(): Promise<QueueItem[]> {
  const rows = await db()<QueueItem[]>`
    SELECT s.id::int AS id, s.slug, s.name, c.name_en AS "categoryEn", s.status, s.sector, s.landmark,
           s.description, s.items_text AS "itemsText", s.hours, s.open_reports AS "openReports",
           s.created_by IS NOT NULL AS assisted, r.changes AS revision, s.updated_at AS "updatedAt"
    FROM shops s JOIN shop_categories c ON c.id = s.category_id
    LEFT JOIN shop_revisions r ON r.shop_id = s.id AND r.status = 'pending'
    WHERE s.deleted_at IS NULL AND (s.status IN ('pending', 'hidden') OR r.id IS NOT NULL)
    ORDER BY s.updated_at LIMIT 100`;
  return rows.map((r) => ({ ...r }));
}

export async function moderateShop(
  staff: SessionUser,
  shopId: number,
  decision: "approve" | "reject" | "hide",
  reason: string,
  ctx: Ctx,
): Promise<void> {
  await db().begin(async (tx) => {
    const [shop] = await tx<{ id: number; status: string }[]>`SELECT id, status FROM shops WHERE id = ${shopId} AND deleted_at IS NULL FOR UPDATE`;
    if (!shop) throw new NotFound("No such shop");
    const [rev] = await tx<{ id: number; changes: Record<string, unknown> }[]>`
      SELECT id, changes FROM shop_revisions WHERE shop_id = ${shopId} AND status = 'pending' FOR UPDATE`;

    if (decision === "hide") {
      await tx`UPDATE shops SET status = 'hidden', reject_reason = ${reason}, updated_at = now() WHERE id = ${shopId}`;
    } else if (rev) {
      if (decision === "approve") {
        const c = rev.changes as Record<string, string | number | string[] | null>;
        await tx`UPDATE shops SET name = ${c.name as string}, category_id = ${c.category_id as number}, description = ${c.description as string},
                 items_text = ${c.items_text as string}, hours = ${c.hours as string}, languages = ${c.languages as string[]},
                 sector = ${c.sector as string}, landmark = ${c.landmark as string}, lat = ${c.lat as number | null}, lng = ${c.lng as number | null},
                 updated_at = now() WHERE id = ${shopId}`;
      }
      await tx`UPDATE shop_revisions SET status = ${decision === "approve" ? "approved" : "rejected"}, reviewer_id = ${staff.id},
               reason = ${reason || null}, decided_at = now() WHERE id = ${rev.id}`;
      if (decision === "approve" && shop.status === "hidden") {
        await tx`UPDATE shops SET status = 'published', open_reports = 0, published_at = COALESCE(published_at, now()) WHERE id = ${shopId}`;
        await tx`UPDATE shop_reports SET status = 'dismissed', resolved_by = ${staff.id}, resolved_at = now() WHERE shop_id = ${shopId} AND status = 'open'`;
      }
    } else if (decision === "approve") {
      await tx`UPDATE shops SET status = 'published', reject_reason = NULL, open_reports = 0,
               published_at = COALESCE(published_at, now()), updated_at = now() WHERE id = ${shopId}`;
      await tx`UPDATE shop_reports SET status = 'dismissed', resolved_by = ${staff.id}, resolved_at = now() WHERE shop_id = ${shopId} AND status = 'open'`;
    } else {
      await tx`UPDATE shops SET status = 'rejected', reject_reason = ${reason}, updated_at = now() WHERE id = ${shopId}`;
    }
    await audit(staff.id, `shop.${decision}`, `shop:${shopId}`, { revision: Boolean(rev), from: shop.status }, ctx.ip, tx);
  });
}

// ── Field team ──────────────────────────────────────────────────────────────

/** A field agent may add shops only for owners they signed up themselves, within 48 hours. */
export async function agentMayActFor(agentId: number, vendorId: number): Promise<boolean> {
  const [row] = await db()<{ ok: boolean }[]>`
    SELECT EXISTS (
      SELECT 1 FROM consent_records c JOIN users u ON u.id = c.user_id
      WHERE c.user_id = ${vendorId} AND c.actor_id = ${agentId} AND c.purpose = 'vendor_account'
        AND c.status = 'granted' AND c.created_at > now() - interval '48 hours' AND u.status = 'active'
    ) AS ok`;
  return row?.ok === true;
}
