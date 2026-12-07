import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { StoryArticle } from "@/components/story/story-article";
import { akharasGuide, akharasStory } from "@/lib/content/akharas-guide";
import { guidePhotos } from "@/lib/content/photos";

export async function generateMetadata(): Promise<Metadata> {
  return guideMetadata(akharasGuide, await getLocale());
}

/** The akharas overview in the story layout (docs/features/story-pages.md). English only (G-25). */
export default function AkharasPage() {
  return <StoryArticle story={akharasStory()} photo={guidePhotos[akharasGuide.path]} />;
}
