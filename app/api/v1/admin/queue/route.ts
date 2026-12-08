import { requireStaff } from "@/lib/auth/session";
import { handle, json } from "@/lib/http/api";
import { moderationQueue } from "@/lib/shops/service";

/** GET /api/v1/admin/queue — shops waiting for review or hidden by reports (moderator/admin + MFA). */
export async function GET() {
  return handle(async () => {
    await requireStaff("shop.review");
    return json({ items: await moderationQueue() }, 200, { "X-Robots-Tag": "noindex" });
  });
}
