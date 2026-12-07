import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { GuideArticle } from "@/components/guide/guide-article";
import { guidePhotos } from "@/lib/content/photos";
import { facilitiesGuide } from "@/lib/content/facilities";

const guide = facilitiesGuide;

export async function generateMetadata(): Promise<Metadata> {
  return guideMetadata(guide, await getLocale());
}

export default function FacilitiesPage() {
  return <GuideArticle guide={guide} photo={guidePhotos[guide.path]} />;
}
