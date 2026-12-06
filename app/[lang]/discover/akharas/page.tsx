import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { GuideArticle } from "@/components/guide/guide-article";
import { akharasGuide } from "@/lib/content/akharas-guide";
import { guidePhotos } from "@/lib/content/photos";

export async function generateMetadata(): Promise<Metadata> {
  return guideMetadata(akharasGuide, await getLocale());
}

export default function AkharasPage() {
  return <GuideArticle guide={akharasGuide} photo={guidePhotos[akharasGuide.path]} />;
}
