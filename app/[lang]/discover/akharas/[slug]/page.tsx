import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "@/lib/i18n/server";
import { StoryArticle } from "@/components/story/story-article";
import { akharaGuide, akharaStory } from "@/lib/content/akhara-guide";
import { akharas, getAkhara } from "@/lib/content/akharas";
import { absoluteUrl, guideMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return akharas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/discover/akharas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const akhara = getAkhara(slug);
  if (!akhara) return {};
  return guideMetadata(akharaGuide(akhara), await getLocale());
}

export default async function AkharaPage({ params }: PageProps<"/[lang]/discover/akharas/[slug]">) {
  const { slug } = await params;
  const akhara = getAkhara(slug);
  if (!akhara) notFound();
  const story = akharaStory(akhara);
  const { guide } = story;

  // A religious order: schema.org has no closer type than Organization. No address or people (unchecked).
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: akhara.fullName,
    alternateName: [akhara.name, akhara.nameHi],
    description: akhara.summary,
    url: absoluteUrl(guide.path),
  };

  return <StoryArticle story={story} structuredData={[orgLd]} />;
}
