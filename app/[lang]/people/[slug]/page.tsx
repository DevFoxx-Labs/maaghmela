import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/guide/guide-article";
import { getLocale } from "@/lib/i18n/server";
import { guidePhotos } from "@/lib/content/photos";
import { getPerson, people } from "@/lib/content/people";
import { personGuide } from "@/lib/content/person-guide";
import { absoluteUrl, guideMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/people/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) return {};
  return guideMetadata(personGuide(person), await getLocale());
}

/**
 * One community, role or historical figure. `Person` schema only for figures of documented
 * history (never for groups, living people, or figures known only from scripture).
 */
export default async function PersonPage({ params }: PageProps<"/[lang]/people/[slug]">) {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) notFound();
  const guide = personGuide(person);
  const h = person.history;
  const personLd =
    h && h.certainty === "history"
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: person.name,
            alternateName: person.nameHi,
            description: person.summary,
            url: absoluteUrl(guide.path),
            sameAs: [h.reference],
          },
        ]
      : [];
  return <GuideArticle guide={guide} structuredData={personLd} photo={guidePhotos[guide.path]} />;
}
