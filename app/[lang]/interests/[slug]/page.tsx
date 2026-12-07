import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { guideMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { GuideArticle } from "@/components/guide/guide-article";
import { guidePhotos } from "@/lib/content/photos";
import { getInterestGuide, interestSlugs } from "@/lib/content/interests";

export function generateStaticParams() {
  return interestSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/interests/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = getInterestGuide(slug);
  if (!guide) return {};
  return guideMetadata(guide, await getLocale());
}

/** "Explore by interest" pages (lib/content/interests.ts). English only (G-25). */
export default async function InterestPage({ params }: PageProps<"/[lang]/interests/[slug]">) {
  const { slug } = await params;
  const guide = getInterestGuide(slug);
  if (!guide) notFound();
  return <GuideArticle guide={guide} photo={guidePhotos[guide.path]} />;
}
