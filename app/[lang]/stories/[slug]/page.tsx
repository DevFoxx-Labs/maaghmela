import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { guideMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { StoryArticle } from "@/components/story/story-article";
import { guidePhotos } from "@/lib/content/photos";
import { getStory, storySlugs } from "@/lib/content/stories";

export function generateStaticParams() {
  return storySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/stories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  return guideMetadata(story.guide, await getLocale());
}

/** A Chronicle in the story layout (lib/content/stories.ts). English only (G-25). */
export default async function StoryPage({ params }: PageProps<"/[lang]/stories/[slug]">) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();
  return <StoryArticle story={story} photo={guidePhotos[story.guide.path]} />;
}
