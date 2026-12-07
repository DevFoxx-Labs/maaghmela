import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight01Icon, BookOpen01Icon, Clock01Icon, Layers01Icon } from "@hugeicons/core-free-icons";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { Breadcrumbs } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { getLocale } from "@/lib/i18n/server";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { guidePhotos } from "@/lib/content/photos";
import { STORIES_PATH, readMinutes, stories, storiesIntro } from "@/lib/content/stories";
import { sections } from "@/lib/content/sections";
import type { Story } from "@/lib/content/story";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: storiesIntro.metaTitle,
    description: storiesIntro.description,
    path: STORIES_PATH,
    lang: await getLocale(),
  });
}

/** Anchor for a story's entry on this page (the "In this issue" list links to it). */
const anchor = (s: Story) => s.guide.path.split("/").pop()!;
const num = (i: number) => String(i + 1).padStart(2, "0");

/** Where to go after the Chronicles: the sections the stories draw on. */
const deeper = [
  { label: sections.people.label, body: "34 profiles of saints, priests, boatmen and workers", href: sections.people.href },
  { label: "Sacred Geography", body: "The Sangam, the fort, the ghats and the temples", href: "/interests/sacred-geography" },
  { label: "Rituals & Practices", body: "What each rite means and how it is done", href: "/interests/rituals-practices" },
  { label: sections.experiences.label, body: "Twelve things to witness at the Mela", href: sections.experiences.href },
];

/**
 * The Chronicles index as a magazine front: masthead with "In this issue", a full-bleed cover
 * for the featured story, numbered editorial rows (each listing its chapters as deep links),
 * and a "Go deeper" band. Server Component; motion is CSS only (app/motion.css). English only (G-25).
 */
export default function StoriesPage() {
  const [featured, ...rest] = stories;
  const totalChapters = stories.reduce((n, s) => n + s.chapters.length, 0);
  const totalMinutes = stories.reduce((n, s) => n + readMinutes(s.guide), 0);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: sections.stories.label, href: STORIES_PATH },
  ];
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: stories.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(s.guide.path), name: s.guide.title })),
  };

  return (
    <ContentInLanguages>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={list} />

      {/* ── Masthead ─────────────────────────────────────────────────────────── */}
      <div className="container-mela pt-8 md:pt-12">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mt-4 grid gap-8 border-b border-line pb-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-12">
          <header>
            <Eyebrow rule>{sections.stories.label}</Eyebrow>
            <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.05] font-bold text-balance text-ink">{storiesIntro.title}</h1>
            <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-muted">{storiesIntro.lead}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
              <Stat icon={BookOpen01Icon}>{stories.length} long reads</Stat>
              <Stat icon={Layers01Icon}>{totalChapters} chapters</Stat>
              <Stat icon={Clock01Icon}>About {totalMinutes} minutes in all</Stat>
            </ul>
          </header>

          <nav aria-labelledby="issue-h" className="hidden rounded-xl border border-line bg-paper-raised p-5 lg:block">
            <h2 id="issue-h" className="eyebrow text-saffron-text">
              In this issue
            </h2>
            <ol className="mt-3 divide-y divide-line">
              {stories.map((s, i) => (
                <li key={s.guide.path}>
                  <a href={`#${anchor(s)}`} className="group flex items-baseline gap-3 py-2.5">
                    <span className="font-serif text-sm font-bold text-saffron-text tabular-nums">{num(i)}</span>
                    <span className="font-serif leading-snug text-ink group-hover:underline group-hover:underline-offset-4">{s.guide.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>

      {/* ── Cover: the featured story (its photo is the LCP, so it loads first) ── */}
      <section id={anchor(featured)} aria-labelledby="cover-h" className="container-mela scroll-mt-24 pt-8">
        <Cover story={featured} />
      </section>

      {/* ── More chronicles: numbered editorial rows ─────────────────────────── */}
      <section aria-labelledby="more-h" className="container-mela py-12 md:py-16">
        <Eyebrow rule>More chronicles</Eyebrow>
        <h2 id="more-h" className="sr-only">
          More chronicles
        </h2>
        <ol className="mt-6 space-y-12 md:space-y-16">
          {rest.map((s, i) => (
            <li key={s.guide.path} id={anchor(s)} className="scroll-mt-24">
              <StoryRow story={s} n={i + 1} flip={i % 2 === 1} />
            </li>
          ))}
        </ol>
      </section>

      {/* ── Go deeper ─────────────────────────────────────────────────────────── */}
      <section aria-labelledby="deeper-h" className="mm-waves relative overflow-hidden bg-forest-deep text-white">
        <div className="container-mela relative py-10 md:py-14">
          <p className="eyebrow text-white/85">Behind the stories</p>
          <h2 id="deeper-h" className="mt-2 font-serif text-[clamp(1.875rem,3vw,2.5rem)] leading-[1.1] font-bold">
            Go deeper
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {deeper.map((d, i) => (
              <li key={d.href} className="mm-rise" style={{ "--i": i } as CSSProperties}>
                <Link
                  href={d.href}
                  className="group flex h-full flex-col rounded-xl border border-white/30 bg-white/5 p-5 transition-colors duration-150 hover:border-white hover:bg-white/10"
                >
                  <span className="flex items-center justify-between gap-2 font-serif text-xl font-bold">
                    {d.label}
                    <Icon icon={ArrowRight01Icon} size={18} className="flip-rtl shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1 text-sm text-white/85">{d.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className="container-mela py-4 text-xs text-ink-subtle">Photos on this page are illustrative images.</p>
    </ContentInLanguages>
  );
}

function Stat({ icon, children }: { icon: typeof BookOpen01Icon; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <Icon icon={icon} size={18} className="text-saffron-icon" />
      {children}
    </li>
  );
}

/** Full-width photo cover with a bottom scrim; white text on it in both themes. */
function Cover({ story }: { story: Story }) {
  const { guide } = story;
  const photo = guidePhotos[guide.path];
  return (
    <article className="relative isolate flex min-h-[30rem] overflow-hidden rounded-xl bg-maroon text-white shadow-[0_8px_24px_-12px_rgb(43_26_18/0.45)] md:min-h-[34rem]">
      {photo && (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1400px) 1360px, calc(100vw - 2.5rem)"
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          className="-z-20 object-cover object-[70%_30%]"
        />
      )}
      {/* Bottom scrim everywhere; on wide screens also from the reading side, where the text sits. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(20_12_6/0.9),rgb(20_12_6/0.45)_55%,rgb(20_12_6/0.1))] md:bg-[linear-gradient(to_right,rgb(20_12_6/0.88),rgb(20_12_6/0.55)_45%,transparent_75%)] md:rtl:bg-[linear-gradient(to_left,rgb(20_12_6/0.88),rgb(20_12_6/0.55)_45%,transparent_75%)]"
      />
      <div className="flex max-w-2xl flex-col justify-end gap-4 p-6 md:justify-center md:p-12">
        <p className="eyebrow text-white/85">
          {num(0)} · {guide.eyebrow}
        </p>
        <h2 id="cover-h" className="font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.03] font-bold">
          {guide.title}
        </h2>
        <p lang={story.altName.lang} className="-mt-2 font-serif text-[clamp(1.125rem,2vw,1.5rem)] text-white/85">
          {story.altName.text}
        </p>
        <p className="max-w-xl text-[1.0625rem] leading-relaxed text-white/90">{guide.description}</p>
        <Meta story={story} onDark />
        <div>
          <ButtonLink href={guide.path} variant="inverse" className="mt-1">
            Read the story
          </ButtonLink>
        </div>
      </div>
      {photo && <span className="absolute end-4 bottom-3 text-[0.6875rem] text-white/75">{photo.caption}</span>}
    </article>
  );
}

/** One numbered story: photo, number, title, summary, and its chapters as deep links. */
function StoryRow({ story, n, flip }: { story: Story; n: number; flip: boolean }) {
  const { guide } = story;
  const photo = guidePhotos[guide.path];
  return (
    <article className="grid items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-16">
      <Link
        href={guide.path}
        tabIndex={-1}
        aria-hidden="true"
        className={`group relative block aspect-[4/3] overflow-hidden rounded-xl bg-sand shadow-[0_8px_24px_-12px_rgb(43_26_18/0.35)] ${flip ? "md:order-last" : ""}`}
      >
        {photo && (
          <span className="mm-img-parallax absolute inset-0">
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="(min-width: 1400px) 660px, (min-width: 768px) 46vw, calc(100vw - 2.5rem)"
              placeholder="blur"
              className="object-cover transition-transform duration-500 ease-mela group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </span>
        )}
      </Link>

      <div className="mm-rise">
        <p className="flex items-baseline gap-3">
          <span aria-hidden="true" className="font-serif text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-bold text-saffron-text/80 tabular-nums">
            {num(n)}
          </span>
          <span className="eyebrow text-saffron-text">{guide.eyebrow}</span>
        </p>
        <h3 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-bold text-ink">
          <Link href={guide.path} className="hover:underline hover:underline-offset-4">
            {guide.title}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed text-ink-muted">{guide.description}</p>
        <Meta story={story} />

        <p className="eyebrow mt-6 text-ink-subtle">Inside this story</p>
        <ol className="mt-2 grid gap-x-6 border-t border-line sm:grid-cols-2">
          {story.chapters.map((c, i) => (
            <li key={c.id} className="border-b border-line">
              <Link href={`${guide.path}#${c.id}`} className="group flex min-h-11 items-center gap-3 py-2 text-sm text-ink-muted hover:text-ink">
                <span className="w-5 shrink-0 font-semibold text-saffron-text tabular-nums">{i + 1}</span>
                <span className="group-hover:underline group-hover:underline-offset-4">{c.heading}</span>
              </Link>
            </li>
          ))}
        </ol>

        <ButtonLink href={guide.path} variant="secondary" className="mt-6">
          Read the story
        </ButtonLink>
      </div>
    </article>
  );
}

/** Read time and chapter count, from the text itself. */
function Meta({ story, onDark = false }: { story: Story; onDark?: boolean }) {
  return (
    <ul className={`mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm ${onDark ? "text-white/85" : "text-ink-subtle"}`}>
      <li className="flex items-center gap-1.5">
        <Icon icon={Clock01Icon} size={16} className={onDark ? "" : "text-saffron-icon"} />
        About {readMinutes(story.guide)} min read
      </li>
      <li className="flex items-center gap-1.5">
        <Icon icon={Layers01Icon} size={16} className={onDark ? "" : "text-saffron-icon"} />
        {story.chapters.length} chapters
      </li>
    </ul>
  );
}
