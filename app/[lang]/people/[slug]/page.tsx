import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/guide/guide-article";
import { getLocale } from "@/lib/i18n/server";
import { guidePhotos } from "@/lib/content/photos";
import { getPerson, people } from "@/lib/content/people";
import { personGuide } from "@/lib/content/person-guide";
import { guideMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/people/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) return {};
  return guideMetadata(personGuide(person), await getLocale());
}

/** One community or role. No Person schema: these pages are about groups, not living individuals. */
export default async function PersonPage({ params }: PageProps<"/[lang]/people/[slug]">) {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) notFound();
  const guide = personGuide(person);
  return <GuideArticle guide={guide} photo={guidePhotos[guide.path]} />;
}
