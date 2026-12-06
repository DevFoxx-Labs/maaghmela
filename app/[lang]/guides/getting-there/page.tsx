import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { GuideArticle } from "@/components/guide/guide-article";
import { guidePhotos } from "@/lib/content/photos";
import { gettingThereGuide } from "@/lib/content/getting-there";

const guide = gettingThereGuide;

export async function generateMetadata(): Promise<Metadata> {
  return guideMetadata(guide, await getLocale());
}

export default function GettingTherePage() {
  return <GuideArticle guide={guide} photo={guidePhotos[guide.path]} />;
}
