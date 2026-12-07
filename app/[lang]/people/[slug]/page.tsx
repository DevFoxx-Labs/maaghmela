import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryArticle } from "@/components/story/story-article";
import { getLocale } from "@/lib/i18n/server";
import type { Locale } from "@/lib/i18n/locales";
import { guidePhotos } from "@/lib/content/photos";
import { getPerson, people, PEOPLE_LOCALES, type PeopleLocale } from "@/lib/content/people";
import { personGuide, personStory } from "@/lib/content/person-guide";
import { absoluteUrl, guideMetadata } from "@/lib/seo";

/** The People pages exist in English and Hindi; every other language sees English. */
const contentLocale = (l: Locale): PeopleLocale => (l === "hi" ? "hi" : "en");

export function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/people/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) return {};
  const lang = await getLocale();
  return guideMetadata(personGuide(person, contentLocale(lang)), lang, PEOPLE_LOCALES);
}

/**
 * One community, role or historical figure. `Person` schema only for figures of documented
 * history (never for groups, living people, or figures known only from scripture).
 */
export default async function PersonPage({ params }: PageProps<"/[lang]/people/[slug]">) {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) notFound();
  const locale = contentLocale(await getLocale());
  const story = personStory(person, locale);
  const { guide } = story;
  const h = person.history;
  const personLd =
    h && h.certainty === "history"
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: person.name,
            alternateName: person.nameHi,
            description: guide.description,
            url: absoluteUrl(guide.path),
            sameAs: [h.reference],
          },
        ]
      : [];
  return (
    <StoryArticle
      story={story}
      structuredData={personLd}
      photo={guidePhotos[guide.path]}
      contentLocale={locale}
      available={PEOPLE_LOCALES}
    />
  );
}
