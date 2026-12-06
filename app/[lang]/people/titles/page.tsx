import type { Metadata } from "next";
import { GuideArticle } from "@/components/guide/guide-article";
import { getLocale } from "@/lib/i18n/server";
import { PEOPLE_LOCALES } from "@/lib/content/people";
import { peopleTitlesGuide } from "@/lib/content/people-titles";
import { peopleTitlesGuideHi } from "@/lib/content/hi/people-titles";
import { guideMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return guideMetadata(lang === "hi" ? peopleTitlesGuideHi : peopleTitlesGuide, lang, PEOPLE_LOCALES);
}

export default async function PeopleTitlesPage() {
  const hi = (await getLocale()) === "hi";
  return (
    <GuideArticle
      guide={hi ? peopleTitlesGuideHi : peopleTitlesGuide}
      contentLocale={hi ? "hi" : "en"}
      available={PEOPLE_LOCALES}
    />
  );
}
