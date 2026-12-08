import { requireUser } from "@/lib/auth/session";
import { handle, json } from "@/lib/http/api";
import { exportMyData } from "@/lib/shops/service";

/** GET /api/v1/vendor/export — everything we hold about the signed-in shop owner (DPDP access). */
export async function GET() {
  return handle(async () => {
    const user = await requireUser();
    return json(await exportMyData(user), 200, {
      "Content-Disposition": `attachment; filename="my-magh-mela-data.json"`,
    });
  });
}
