import { featureOff } from "@/lib/flags";
import { handle, json } from "@/lib/http/api";
import { cachedPins } from "@/lib/shops/cached";
import { PUBLIC_CACHE, publicShopsOn } from "@/lib/shops/public-api";

/** GET /api/v1/shop-pins — GeoJSON of published shops with a map pin (Mela map "Shops" layer). */
export async function GET() {
  return handle(async () => {
    if (!(await publicShopsOn())) return featureOff();
    const pins = await cachedPins();
    return json(
      {
        type: "FeatureCollection",
        features: pins.map((p) => ({
          type: "Feature",
          geometry: { type: "Point", coordinates: [p.lng, p.lat] },
          properties: { slug: p.slug, name: p.name, category: p.category },
        })),
      },
      200,
      PUBLIC_CACHE,
    );
  });
}
