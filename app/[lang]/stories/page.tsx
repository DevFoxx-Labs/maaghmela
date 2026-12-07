import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { Breadcrumbs } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { getLocale } from "@/lib/i18n/server";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { guidePhotos } from "@/lib/content/photos";
import { STORIES_PATH, stories, storiesIntro } from "@/lib/content/stories";
import { sections } from "@/lib/content/sections";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: storiesIntro.metaTitle,
    description: storiesIntro.description,
    path: STORIES_PATH,
    lang: await getLocale(),
  });
}

/** The Chronicles index. English only (G-25). */
export default function StoriesPage() {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: sections.stories.label, href: STORIES_PATH },
  ];
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: stories.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(s.guide.path), name: s.guide.title })),
  };
  const [featured, ...rest] = stories;
  const featuredPhoto = guidePhotos[featured.guide.path];

  return (
    <ContentInLanguages>
      <div className="container-mela py-8 md:py-12">
        <JsonLd data={breadcrumbJsonLd(crumbs)} />
        <JsonLd data={list} />
        <Breadcrumbs crumbs={crumbs} />
        <header className="mt-4 max-w-3xl">
          <Eyebrow>{sections.stories.label}</Eyebrow>
          <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold text-ink">{storiesIntro.title}</h1>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">{storiesIntro.lead}</p>
        </header>

        {/* Featured story: its photo is the largest thing on screen, so it loads first. */}
        <Link
          href={featured.guide.path}
          className="group mt-8 grid overflow-hidden rounded-xl border border-line bg-paper-raised hover:border-saffron-icon md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
        >
          {featuredPhoto && (
            <span className="relative block aspect-[16/10] overflow-hidden bg-sand md:aspect-auto md:min-h-80">
              <Image
                src={featuredPhoto.src}
                alt={featuredPhoto.alt}
                fill
                sizes="(min-width: 768px) 60vw, calc(100vw - 2.5rem)"
                loading="eager"
                fetchPriority="high"
                placeholder="blur"
                className="object-cover"
              />
            </span>
          )}
          <span className="flex flex-col justify-center p-6 md:p-8">
            <span className="eyebrow text-saffron-text">{featured.guide.eyebrow}</span>
            <span className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-bold text-ink">{featured.guide.title}</span>
            <span className="mt-3 leading-relaxed text-ink-muted">{featured.guide.description}</span>
            <span className="mt-5 inline-flex items-center gap-1.5 font-medium text-ink">
              Read the story
              <Icon icon={ArrowRight01Icon} size={18} className="flip-rtl text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </span>
        </Link>
        {featuredPhoto && <p className="mt-2 text-xs text-ink-subtle">{featuredPhoto.caption}</p>}

        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {rest.map(({ guide, badges }) => {
            const photo = guidePhotos[guide.path];
            return (
              <li key={guide.path}>
                <Link href={guide.path} className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper-raised hover:border-saffron-icon">
                  {photo && (
                    <span className="relative block aspect-[16/9] overflow-hidden bg-sand">
                      <Image
                        src={photo.src}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 47vw, calc(100vw - 2.5rem)"
                        placeholder="blur"
                        className="object-cover transition-transform duration-500 ease-mela group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </span>
                  )}
                  <span className="flex flex-1 flex-col p-5">
                    <span className="eyebrow text-saffron-text">{badges.join(" · ")}</span>
                    <span className="mt-2 flex items-center justify-between gap-2 font-serif text-xl font-bold text-ink">
                      {guide.title}
                      <Icon icon={ArrowRight01Icon} size={20} className="flip-rtl shrink-0 text-saffron-icon" />
                    </span>
                    <span className="mt-1 text-sm text-ink-muted">{guide.description}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-xs text-ink-subtle">Photos on this page are illustrative images.</p>
      </div>
    </ContentInLanguages>
  );
}
