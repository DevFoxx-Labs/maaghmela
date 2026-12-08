import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/server";
import { notFound } from "next/navigation";
import { Location01Icon } from "@hugeicons/core-free-icons";
import { GuideArticle } from "@/components/guide/guide-article";
import { PlaceLocation } from "@/components/guide/place-location";
import { placePhotos } from "@/lib/content/photos";
import { Icon } from "@/components/ui/icon";
import { placeGuide } from "@/lib/content/place-guide";
import { getPlaceDetail } from "@/lib/content/place-details";
import { directionsUrl, getPlace, places } from "@/lib/content/places";
import { PLACE_ROUTES, ROUTES_BUILT_ON } from "@/lib/map/place-routes";
import { absoluteUrl, guideMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return places.map((p) => ({ slug: p.slug }));
}

/**
 * Every place is prerendered by generateStaticParams, so the page is fully static per slug and
 * production prefetch loads it whole. Opting out of the dev-only instant check keeps `notFound()`
 * a real 404 for unknown slugs instead of moving the page behind a <Suspense> fallback.
 */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/places/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) return {};
  return guideMetadata(placeGuide(place), await getLocale());
}

export default async function PlacePage({ params }: PageProps<"/[lang]/places/[slug]">) {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) notFound();
  const guide = placeGuide(place);
  const detail = getPlaceDetail(place.slug);

  // No geo coordinates in the schema until a person has checked them (G-20).
  const placeLd = {
    "@context": "https://schema.org",
    "@type": place.kind === "temple" ? "HinduTemple" : "TouristAttraction",
    name: place.name,
    alternateName: place.nameHi,
    description: detail?.description ?? place.summary,
    url: absoluteUrl(guide.path),
    address: {
      "@type": "PostalAddress",
      ...(detail ? { streetAddress: detail.address } : {}),
      addressLocality: "Prayagraj",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    ...(place.coordsChecked ? { geo: { "@type": "GeoCoordinates", latitude: place.coords.lat, longitude: place.coords.lng } } : {}),
    isAccessibleForFree: true,
  };

  const directions = (
    <a
      href={directionsUrl(place)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep"
    >
      <Icon icon={Location01Icon} size={18} />
      Directions in Google Maps
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );

  const location = detail ? (
    <PlaceLocation
      name={place.name}
      nameHi={place.nameHi}
      address={detail.address}
      pinNote={detail.pinNote}
      dest={place.coords}
      directionsHref={directionsUrl(place)}
      routes={PLACE_ROUTES[place.slug] ?? []}
      directions={detail.directions}
      routesBuiltOn={ROUTES_BUILT_ON}
    />
  ) : null;

  return (
    <GuideArticle guide={guide} slots={{ directions, location }} structuredData={[placeLd]} photo={placePhotos[place.slug]} />
  );
}
