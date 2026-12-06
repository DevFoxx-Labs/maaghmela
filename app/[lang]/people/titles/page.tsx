import type { Metadata } from "next";
import { GuideArticle } from "@/components/guide/guide-article";
import { getLocale } from "@/lib/i18n/server";
import { peopleTitlesGuide } from "@/lib/content/people-titles";
import { guideMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return guideMetadata(peopleTitlesGuide, await getLocale());
}

export default function PeopleTitlesPage() {
  return <GuideArticle guide={peopleTitlesGuide} />;
}
