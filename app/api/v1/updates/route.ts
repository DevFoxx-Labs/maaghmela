import { connection } from "next/server";
import { UPDATES_PATH } from "@/lib/content/updates";
import { handle, json } from "@/lib/http/api";
import { updatesView } from "@/lib/updates/cached";
import type { OfficialUpdate } from "@/lib/updates/model";
import { toPlainText } from "@/lib/legal/inline";

/** Short shared cache: the list changes at most once a minute (lib/updates/cached.ts). */
const CACHE = { "Cache-Control": "public, max-age=60, stale-while-revalidate=60" };

function toApi(u: OfficialUpdate) {
  return {
    id: u.id,
    kind: u.kind,
    severity: u.severity,
    publishedAt: u.publishedAt,
    validFrom: u.validFrom ?? u.publishedAt,
    validUntil: u.validUntil,
    areas: u.areas,
    // `body` keeps **bold** and [label](href) (lib/legal/inline.ts); `text` is the same as plain text.
    en: { title: u.en.title, body: u.en.body, text: toPlainText(u.en.body) },
    hi: { title: u.hi.title, body: u.hi.body, text: toPlainText(u.hi.body) },
    source: u.source,
    path: `${UPDATES_PATH}#${u.id}`,
  };
}

/**
 * GET /api/v1/updates — the official updates for the mobile app (WP-07/WP-14): the same list as
 * the /updates page. Public data only, read-only, no parameters. `banner` is the id of the urgent
 * update to show on top, or null. The app must re-check `validUntil` on the phone before showing
 * anything it saved earlier.
 */
export async function GET() {
  // Request time, never baked into the build (outside `handle`, which would log Next's build-time signal as an error).
  await connection();
  return handle(async () => {
    const view = await updatesView();
    return json(
      {
        generatedAt: view.generatedAt,
        banner: view.banner?.id ?? null,
        live: view.live.map(toApi),
        upcoming: view.upcoming.map(toApi),
        ended: view.ended.map(toApi),
      },
      200,
      CACHE,
    );
  });
}
