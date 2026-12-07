import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { Breadcrumbs, FactCheckNote, LeadPhoto, formatLongDate } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { getLocale } from "@/lib/i18n/server";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { guidePhotos } from "@/lib/content/photos";
import { interests, worlds } from "@/lib/content/home";
import { DISCOVER_PATH, discoverBrief, discoverFactCheck, discoverFaqs, discoverIntro } from "@/lib/content/discover";
import { stories } from "@/lib/content/stories";
import { sections } from "@/lib/content/sections";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: discoverIntro.metaTitle,
    description: discoverIntro.description,
    path: DISCOVER_PATH,
    lang: await getLocale(),
  });
}

const h2 = "font-serif text-[clamp(1.5rem,2.4vw,1.875rem)] leading-tight font-bold text-ink";
const card = "group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper-raised hover:border-saffron-icon";

/** The Discover hub: what the Magh Mela is, and the way into each of its worlds. English only (G-25). */
export default function DiscoverPage() {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: sections.discover.label, href: DISCOVER_PATH },
  ];
  return (
    <ContentInLanguages>
      <div className="container-mela py-8 md:py-12">
        <JsonLd data={breadcrumbJsonLd(crumbs)} />
        <JsonLd data={faqJsonLd(discoverFaqs)} />
        <Breadcrumbs crumbs={crumbs} />

        <header className="mt-4 max-w-3xl">
          <Eyebrow>{discoverIntro.eyebrow}</Eyebrow>
          <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold text-ink">{discoverIntro.title}</h1>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">
            <InlineText text={discoverIntro.lead} />
          </p>
          <p className="mt-4 text-sm text-ink-subtle">
            Updated <time dateTime={discoverIntro.updated}>{formatLongDate(discoverIntro.updated)}</time>
          </p>
          <FactCheckNote factCheck={discoverFactCheck} />
        </header>

        <LeadPhoto photo={guidePhotos[DISCOVER_PATH]} />

        <section aria-labelledby="brief-h" className="mt-12">
          <h2 id="brief-h" className={h2}>
            The Magh Mela in brief
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {discoverBrief.map((b) => (
              <li key={b.heading} className="flex flex-col rounded-xl border border-line bg-paper-raised p-5">
                <p className="eyebrow text-saffron-text">{b.heading}</p>
                <p className="mt-2 flex-1 leading-relaxed text-ink-muted">{b.text}</p>
                <Link href={b.href} className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline underline-offset-4">
                  {b.cta}
                  <Icon icon={ArrowRight01Icon} size={16} className="flip-rtl" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="worlds-h" className="mt-14">
          <h2 id="worlds-h" className={h2}>
            The worlds of the Mela
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {worlds.map((w) => (
              <li key={w.slug}>
                <Link href={w.href} className={card}>
                  <span className="relative block aspect-[4/3] overflow-hidden bg-sand">
                    <Image
                      src={w.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 47vw, calc(100vw - 2.5rem)"
                      placeholder="blur"
                      className="object-cover transition-transform duration-500 ease-mela group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <CardTitle>{w.title}</CardTitle>
                    <span className="mt-1 text-sm text-ink-muted">{w.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="interests-h" className="mt-14">
          <h2 id="interests-h" className={h2}>
            Explore by interest
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {interests.map((i) => (
              <li key={i.slug}>
                <Link href={i.href} className="group flex h-20 items-center gap-4 overflow-hidden rounded-xl border border-line bg-paper-raised pe-4 hover:border-saffron-icon">
                  <span className="relative h-full w-24 shrink-0 overflow-hidden bg-sand">
                    <Image src={i.image} alt="" fill sizes="96px" className="object-cover" />
                  </span>
                  <CardTitle>{i.label}</CardTitle>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="stories-h" className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="stories-h" className={h2}>
              {sections.stories.label}
            </h2>
            <Link href={sections.stories.href} className="inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline underline-offset-4">
              All stories
              <Icon icon={ArrowRight01Icon} size={16} className="flip-rtl" />
            </Link>
          </div>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {stories.map(({ guide }) => (
              <li key={guide.path}>
                <Link href={guide.path} className={`${card} p-5`}>
                  <span className="eyebrow text-saffron-text">{guide.eyebrow}</span>
                  <span className="mt-2">
                    <CardTitle>{guide.title}</CardTitle>
                  </span>
                  <span className="mt-1 text-sm text-ink-muted">{guide.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" aria-labelledby="faq-h" className="mt-14 max-w-[72ch] scroll-mt-24">
          <h2 id="faq-h" className={`${h2} mb-4`}>
            Frequently asked questions
          </h2>
          <div className="divide-y divide-line rounded-xl border border-line bg-paper-raised">
            {discoverFaqs.map((f) => (
              <details key={f.q} className="group px-5 py-1">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Icon icon={ArrowRight01Icon} size={18} className="shrink-0 text-saffron-icon transition-transform duration-150 group-open:rotate-90" />
                </summary>
                <p className="pb-4 leading-relaxed text-ink-muted">
                  <InlineText text={f.a} />
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </ContentInLanguages>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center justify-between gap-2 font-serif text-xl font-bold text-ink">
      {children}
      <Icon
        icon={ArrowRight01Icon}
        size={20}
        className="flip-rtl shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5"
      />
    </span>
  );
}
