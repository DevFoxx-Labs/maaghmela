import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Location01Icon } from "@hugeicons/core-free-icons";
import { GuideArticle } from "@/components/guide/guide-article";
import { Icon } from "@/components/ui/icon";
import { placeGuide } from "@/lib/content/place-guide";
import { directionsUrl, getPlace, places } from "@/lib/content/places";
import { absoluteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return places.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/places/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) return {};
  const guide = placeGuide(place);
  return {
    title: guide.metaTitle,
    description: guide.description,
    alternates: { canonical: guide.path },
    openGraph: { title: guide.metaTitle, description: guide.description, url: guide.path },
  };
}

export default async function PlacePage({ params }: PageProps<"/places/[slug]">) {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) notFound();
  const guide = placeGuide(place);

  // No geo coordinates in the schema while they are approximate (G-20).
  const placeLd = {
    "@context": "https://schema.org",
    "@type": place.kind === "temple" ? "HinduTemple" : "TouristAttraction",
    name: place.name,
    alternateName: place.nameHi,
    description: place.summary,
    url: absoluteUrl(guide.path),
    address: { "@type": "PostalAddress", addressLocality: "Prayagraj", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
    ...(place.coordsChecked ? { geo: { "@type": "GeoCoordinates", latitude: place.coords.lat, longitude: place.coords.lng } } : {}),
  };

  const directions = (
    <a
      href={directionsUrl(place)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep"
    >
      <Icon icon={Location01Icon} size={18} />
      Directions in Google Maps
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );

  return <GuideArticle guide={guide} slots={{ directions }} structuredData={[placeLd]} />;
}
