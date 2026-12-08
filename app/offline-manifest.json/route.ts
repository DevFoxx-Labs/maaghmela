import { offlineManifest } from "@/lib/offline/config";

/**
 * GET /offline-manifest.json — what the service worker (public/sw.js) may save for offline use:
 * the map tile list and size, cache limits, the languages and the offline page. Static (built
 * once); public data only. The worker caches it so it works offline too.
 */
export async function GET() {
  return new Response(JSON.stringify(offlineManifest()), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-cache",
      "X-Robots-Tag": "noindex",
    },
  });
}
