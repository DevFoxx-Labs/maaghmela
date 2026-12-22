import { connection, type NextRequest } from "next/server";
import { UPDATES_PATH } from "@/lib/content/updates";
import { siteConfig } from "@/lib/site-config";
import { updatesView } from "@/lib/updates/cached";
import { atomFeed } from "@/lib/updates/model";
import { updatesText } from "@/lib/updates/text";

/**
 * GET /api/v1/updates/feed[?lang=hi] — Atom feed of the official updates (WP-07), English by
 * default. Plain-text entries only. `lang` is allow-listed: anything other than "hi" is English.
 */
export async function GET(req: NextRequest) {
  await connection();
  const lang = req.nextUrl.searchParams.get("lang") === "hi" ? "hi" : "en";
  const view = await updatesView();
  const body = atomFeed(view, {
    lang,
    siteUrl: siteConfig.url,
    pagePath: lang === "hi" ? `/hi${UPDATES_PATH}` : UPDATES_PATH,
    feedPath: lang === "hi" ? "/api/v1/updates/feed?lang=hi" : "/api/v1/updates/feed",
    title: `${siteConfig.name} ${siteConfig.place}: ${updatesText(lang).title}`,
    author: siteConfig.name,
  });
  return new Response(body, {
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
      "Cache-Control": "public, max-age=60, stale-while-revalidate=60",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
