import { requireUser } from "@/lib/auth/session";
import { consentHistory } from "@/lib/consent/ledger";
import { handle, json } from "@/lib/http/api";

/** GET /api/v1/vendor/consents — the signed-in user's own consent history (when, how, which version). */
export async function GET() {
  return handle(async () => {
    const user = await requireUser();
    return json({ consents: await consentHistory(user.id) });
  });
}
