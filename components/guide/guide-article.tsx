import Image from "next/image";
import Link from "@/components/i18n/link";
import {
  Alert02Icon,
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { JsonLd } from "./json-ld";
import { SisterSiteCard } from "./sister-site-card";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, type Crumb } from "@/lib/seo";
import type { Block, FactCheck, Guide } from "@/lib/content/types";
import type { Photo } from "@/lib/content/photos";
import { articleLabels, type ArticleLabels } from "@/lib/i18n/article-labels";
import type { Locale } from "@/lib/i18n/locales";

const EN = articleLabels("en");

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatLongDate(iso: string, dateLocale = "en-IN"): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (dateLocale === "en-IN") return dateFormat.format(d);
  return new Intl.DateTimeFormat(dateLocale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d);
}

type GuideArticleProps = {
  guide: Guide;
  /** Components for `{ type: "slot" }` blocks, keyed by slot name. */
  slots?: Record<string, React.ReactNode>;
  /** Extra JSON-LD objects (e.g. Event). Breadcrumb, Article and FAQ schema are added automatically. */
  structuredData?: unknown[];
  /** Lead photo under the header (lib/content/photos.ts). Often the LCP element, so it loads eagerly. */
  photo?: Photo;
  /**
   * Language the CONTENT is written in, when it is a real translation (e.g. "hi" for People).
   * Sets the surrounding labels and tells the language note that this content exists in
   * `available`. Omit for English-only guides.
   */
  contentLocale?: Locale;
  /** Languages this content exists in (default English only). */
  available?: readonly Locale[];
  /** Shown above the title, e.g. the urgent official-update banner (WP-07). Renders nothing when empty. */
  notice?: React.ReactNode;
};

/** Full-width lead photo: 16:9 on phones, 21:9 from 768 px, with its caption. */
export function LeadPhoto({ photo, labels = EN }: { photo: Photo; labels?: ArticleLabels }) {
  return (
    <figure className="mt-8">
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-sand md:aspect-[21/9]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1400px) 1360px, calc(100vw - 2.5rem)"
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          className="object-cover"
        />
      </div>
      <figcaption className="mt-2 text-xs text-ink-subtle">{labels.captions[photo.caption] ?? photo.caption}</figcaption>
    </figure>
  );
}

/**
 * Editorial reading layout for visitor guides: breadcrumb, title, direct-answer lead,
 * fact-check stamp, sticky table of contents, sections, FAQ and related links.
 * Server Component; ships no JavaScript of its own.
 */
export function GuideArticle({ guide, slots = {}, structuredData = [], photo, contentLocale = "en", available, notice }: GuideArticleProps) {
  const labels = articleLabels(contentLocale);
  const crumbs: Crumb[] = [{ label: labels.home, href: "/" }, ...guide.trail, { label: guide.title, href: guide.path }];
  const toc = [
    ...guide.sections.map((s) => ({ id: s.id, heading: s.heading })),
    ...(guide.faqs.length ? [{ id: "faq", heading: labels.faq }] : []),
  ];

  // Guide texts are English only for now (G-25): other languages get a note and lang="en".
  return (
    <ContentInLanguages available={available}>
    <div className="container-mela py-8 md:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={articleJsonLd(guide, contentLocale === "hi" ? "hi-IN" : "en-IN")} />
      {guide.faqs.length > 0 && <JsonLd data={faqJsonLd(guide.faqs)} />}
      {structuredData.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}

      <Breadcrumbs crumbs={crumbs} label={labels.breadcrumb} />
      {notice}

      <header className="mt-4 max-w-3xl">
        <Eyebrow>{guide.eyebrow}</Eyebrow>
        <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold break-words text-ink">
          {guide.title}
        </h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">
          <InlineText text={guide.lead} />
        </p>
        <p className="mt-4 text-sm text-ink-subtle">
          {labels.updated} <time dateTime={guide.updated}>{formatLongDate(guide.updated, labels.dateLocale)}</time>
        </p>
        <FactCheckNote factCheck={guide.factCheck} labels={labels} />
      </header>

      {photo && <LeadPhoto photo={photo} labels={labels} />}

      <div className="mt-10 grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)] xl:gap-16">
        {/* Mobile: collapsed, so the first section (e.g. Call 112) stays near the top. */}
        <details className="group rounded-xl border border-line bg-paper-raised lg:hidden">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-medium text-ink [&::-webkit-details-marker]:hidden">
            {labels.onThisPage}
            <Icon icon={ArrowRight01Icon} size={18} className="text-saffron-icon transition-transform duration-150 group-open:rotate-90" />
          </summary>
          <nav aria-label={labels.onThisPage} className="px-4 pb-3">
            <TocList toc={toc} />
          </nav>
        </details>
        <nav aria-label={labels.onThisPage} className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <p className="eyebrow mb-3 text-ink-subtle">{labels.onThisPage}</p>
          <TocList toc={toc} />
        </nav>

        <article className="max-w-[72ch] min-w-0">
          {guide.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24 pb-10">
              <h2 id={`${s.id}-h`} className="mb-4 font-serif text-[clamp(1.5rem,2.4vw,1.875rem)] leading-tight font-bold text-ink">
                {s.heading}
              </h2>
              <div className="space-y-4 text-[1rem] leading-relaxed text-ink-muted">
                {s.blocks.map((b, i) => (
                  <BlockView key={i} block={b} slots={slots} labels={labels} />
                ))}
              </div>
            </section>
          ))}

          {guide.faqs.length > 0 && (
            <section id="faq" aria-labelledby="faq-h" className="scroll-mt-24 pb-10">
              <h2 id="faq-h" className="mb-4 font-serif text-[clamp(1.5rem,2.4vw,1.875rem)] leading-tight font-bold text-ink">
                {labels.faq}
              </h2>
              <div className="divide-y divide-line rounded-xl border border-line bg-paper-raised">
                {guide.faqs.map((f) => (
                  <details key={f.q} className="group px-5 py-1">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium text-ink [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <Icon
                        icon={ArrowRight01Icon}
                        size={18}
                        className="shrink-0 text-saffron-icon transition-transform duration-150 group-open:rotate-90"
                      />
                    </summary>
                    <p className="pb-4 leading-relaxed text-ink-muted">
                      <InlineText text={f.a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <SisterSiteCard guidePath={guide.path} lang={contentLocale === "hi" ? "hi" : "en"} />

          {guide.related.length > 0 && (
            <aside aria-labelledby="related-h" className="border-t border-line pt-8">
              <h2 id="related-h" className="eyebrow mb-4 text-saffron-text">
                {labels.related}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {guide.related.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className="group flex h-full flex-col rounded-xl border border-line bg-paper-raised p-4 hover:border-saffron-icon"
                    >
                      <span className="flex items-center justify-between gap-2 font-serif text-lg font-bold text-ink">
                        {r.label}
                        <Icon
                          icon={ArrowRight01Icon}
                          size={18}
                          className="shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5"
                        />
                      </span>
                      {r.description && <span className="mt-1 text-sm text-ink-muted">{r.description}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </article>
      </div>
    </div>
    </ContentInLanguages>
  );
}

function TocList({ toc }: { toc: { id: string; heading: string }[] }) {
  return (
    <ol className="space-y-1 border-l border-line text-sm">
      {toc.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="-ml-px block border-l-2 border-transparent py-1.5 pl-3 text-ink-muted hover:border-saffron-icon hover:text-ink"
          >
            {s.heading}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function Breadcrumbs({ crumbs, label = "Breadcrumb" }: { crumbs: Crumb[]; label?: string }) {
  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-subtle">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.href} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-ink-muted">
                  {c.label}
                </span>
              ) : (
                <>
                  <Link href={c.href} className="inline-flex min-h-9 items-center hover:text-ink hover:underline">
                    {c.label}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * "Checked on … against …" when an editor has verified the facts; otherwise an honest
 * "still being checked" note with the official sources to confirm against.
 */
export function FactCheckNote({ factCheck, labels = EN }: { factCheck: FactCheck; labels?: ArticleLabels }) {
  const verified = Boolean(factCheck.checkedOn);
  return (
    <div
      role="note"
      className={`mt-5 flex gap-3 rounded-lg border px-4 py-3 text-sm ${
        verified ? "border-forest/30 bg-forest/5 text-ink-muted" : "border-line bg-sand text-ink-muted"
      }`}
    >
      <Icon
        icon={verified ? CheckmarkCircle02Icon : InformationCircleIcon}
        size={20}
        className={`mt-0.5 shrink-0 ${verified ? "text-forest dark:text-saffron-icon" : "text-saffron-icon"}`}
      />
      <div>
        <p>
          {verified ? (
            <>
              <strong className="font-semibold text-ink">{labels.checkedLead}</strong>{" "}
              <time dateTime={factCheck.checkedOn!}>{formatLongDate(factCheck.checkedOn!, labels.dateLocale)}</time>{" "}
              {labels.checkedTail}
            </>
          ) : (
            <>
              <strong className="font-semibold text-ink">{labels.uncheckedLead}</strong> {labels.uncheckedTail}
            </>
          )}
        </p>
        {factCheck.sources.length > 0 && (
          <p className="mt-1">
            {verified ? labels.sources : labels.officialSources}
            {factCheck.sources.map((s, i) => (
              <span key={s.href}>
                {i > 0 && " · "}
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline underline-offset-2"
                >
                  {s.label}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

export function BlockView({
  block,
  slots = {},
  labels = EN,
}: {
  block: Block;
  slots?: Record<string, React.ReactNode>;
  labels?: ArticleLabels;
}) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <InlineText text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul className="list-disc space-y-2 pl-5 marker:text-saffron-icon">
          {block.items.map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-saffron-text">
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              <InlineText text={item} />
            </li>
          ))}
        </ol>
      );
    case "checklist":
      return (
        <ul className="grid gap-2 sm:grid-cols-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 rounded-lg border border-line bg-paper-raised px-3 py-2.5">
              <Icon icon={Tick02Icon} size={18} className="mt-0.5 shrink-0 text-saffron-icon" />
              <span>
                <InlineText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "callout": {
      const warning = block.tone === "warning";
      return (
        <div
          role="note"
          className={`flex gap-3 rounded-xl border p-4 ${
            warning ? "border-saffron-icon/50 bg-saffron/10" : "border-line bg-sand"
          }`}
        >
          <Icon
            icon={warning ? Alert02Icon : InformationCircleIcon}
            size={22}
            className="mt-0.5 shrink-0 text-saffron-icon"
          />
          <div>
            {block.title && <p className="font-semibold text-ink">{block.title}</p>}
            <p>
              <InlineText text={block.text} />
            </p>
          </div>
        </div>
      );
    }
    case "table":
      return (
        <div
          role="region"
          aria-label={`${block.caption} ${labels.scrollTable}`}
          tabIndex={0}
          className="overflow-x-auto rounded-lg border border-line"
        >
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
            <caption className="sr-only">{block.caption}</caption>
            <thead className="bg-sand text-ink">
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-line align-top">
                  {row.map((cell, c) => (
                    <td key={c} className={`px-3 py-2.5 ${c === 0 ? "text-ink" : ""}`}>
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "slot":
      return <>{slots[block.name] ?? null}</>;
  }
}
