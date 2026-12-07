import {
  Agreement01Icon,
  Alert02Icon,
  ArrowDown01Icon,
  Bookmark01Icon,
  Calendar03Icon,
  CampfireIcon,
  CheckmarkBadge01Icon,
  ChatQuestion01Icon,
  Home01Icon,
  HandPrayerIcon,
  Idea01Icon,
  Layers01Icon,
  Location01Icon,
  Route01Icon,
  ScrollIcon,
  SparklesIcon,
  Tag01Icon,
  Tick02Icon,
  Cancel01Icon,
  Time04Icon,
  UserMultipleIcon,
  ViewIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Breadcrumbs, BlockView, FactCheckNote, formatLongDate } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { ChapterTitle, ChipNav, StoryHero, SwipeCards, TONES } from "./story-parts";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, type Crumb } from "@/lib/seo";
import type { Story, StoryFact, StoryFactIcon } from "@/lib/content/story";
import type { Block, Section } from "@/lib/content/types";
import type { Photo } from "@/lib/content/photos";
import { articleLabels, type ArticleLabels } from "@/lib/i18n/article-labels";
import { storyLabels, type StoryLabels } from "@/lib/i18n/story-labels";
import type { Locale } from "@/lib/i18n/locales";

const FACT_ICONS: Record<StoryFactIcon, IconSvgElement> = {
  aka: Tag01Icon,
  tradition: HandPrayerIcon,
  where: Location01Icon,
  when: Calendar03Icon,
  recognise: ViewIcon,
  lived: Time04Icon,
  connection: Route01Icon,
  knownFrom: ScrollIcon,
  certainty: CheckmarkBadge01Icon,
  formal: Bookmark01Icon,
  deity: SparklesIcon,
  seat: Home01Icon,
  founded: CampfireIcon,
  snan: UserMultipleIcon,
  count: Layers01Icon,
  council: Agreement01Icon,
  magh: Calendar03Icon,
};

/** A chapter longer than this (characters) folds its trailing paragraphs behind "Read the rest". */
const FOLD_AFTER_CHARS = 900;
/** Don't fold a tail shorter than this: a button to reveal two lines is worse than the lines. */
const MIN_FOLDED_CHARS = 500;

type StoryArticleProps = {
  story: Story;
  photo?: Photo;
  structuredData?: unknown[];
  contentLocale?: Locale;
  available?: readonly Locale[];
};

/**
 * Profile page as a visual story: hero, fact tiles, sticky chapter chips, numbered chapters
 * (steps as a timeline, lists as cards, callouts as highlights, long text folded), courtesy
 * cards, question cards, and a swipe row of next pages. All text is in the server HTML (folded
 * text sits in <details>, which search engines and find-in-page read). Same JSON-LD as the
 * article layout it replaces.
 */
export function StoryArticle({ story, photo, structuredData = [], contentLocale = "en", available }: StoryArticleProps) {
  const { guide } = story;
  const labels = articleLabels(contentLocale);
  const s = storyLabels(contentLocale);
  const crumbs: Crumb[] = [{ label: labels.home, href: "/" }, ...guide.trail, { label: guide.title, href: guide.path }];
  const verified = Boolean(guide.factCheck.checkedOn);
  const nav = [
    { id: "at-a-glance", label: s.atAGlance },
    ...story.chapters.map((c) => ({ id: c.id, label: c.heading })),
    ...(story.courtesies ? [{ id: story.courtesies.id, label: story.courtesies.heading }] : []),
    ...(guide.faqs.length ? [{ id: "faq", label: labels.faq }] : []),
    { id: "sources", label: s.sources },
  ];

  return (
    <ContentInLanguages available={available}>
      <div aria-hidden="true" className="mm-progress" />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={articleJsonLd(guide, contentLocale === "hi" ? "hi-IN" : "en-IN")} />
      {guide.faqs.length > 0 && <JsonLd data={faqJsonLd(guide.faqs)} />}
      {structuredData.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}

      <div className="container-mela pt-6 md:pt-8">
        <Breadcrumbs crumbs={crumbs} label={labels.breadcrumb} />
        <div className="mt-4">
          <StoryHero
            eyebrow={guide.eyebrow}
            title={guide.title}
            altName={story.altName}
            badges={story.badges}
            tone={story.tone}
            photo={photo}
            photoCaption={photo ? (labels.captions[photo.caption] ?? photo.caption) : undefined}
            status={{ label: verified ? s.checked : s.checking, verified, href: "#sources" }}
          />
        </div>

        <p className="mt-8 max-w-3xl border-s-4 border-saffron-icon ps-5 text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-relaxed text-ink">
          <InlineText text={guide.lead} />
        </p>

        <section id="at-a-glance" aria-labelledby="at-a-glance-h" className="mt-10 scroll-mt-32">
          <h2 id="at-a-glance-h" className="eyebrow mb-4 text-saffron-text">
            {s.atAGlance}
          </h2>
          <FactTiles facts={story.facts} tone={story.tone} />
          {story.factsNote && (
            <p role="note" className="mt-4 flex max-w-3xl gap-2 text-sm text-ink-muted">
              <Icon icon={Alert02Icon} size={18} className="mt-0.5 shrink-0 text-saffron-icon" />
              <span>
                <InlineText text={story.factsNote} />
              </span>
            </p>
          )}
        </section>
      </div>

      <div className="mt-10">
        <ChipNav label={s.jumpTo} items={nav} />
      </div>

      <div className="container-mela pb-12">
        <article className="mt-8 space-y-6">
          {story.chapters.map((c, i) => (
            <Chapter key={c.id} section={c} n={i + 1} banded={i % 2 === 1} labels={labels} s={s} />
          ))}

          {story.courtesies && (
            <section id={story.courtesies.id} aria-labelledby={`${story.courtesies.id}-h`} className="scroll-mt-32 py-6">
              <ChapterTitle id={`${story.courtesies.id}-h`} n={story.chapters.length + 1}>
                {story.courtesies.heading}
              </ChapterTitle>
              <ol className="grid gap-3 md:grid-cols-2">
                {story.courtesies.items.map((item, i) => (
                  <li
                    key={i}
                    style={{ "--i": i } as React.CSSProperties}
                    className="mm-rise flex gap-4 rounded-xl border border-line bg-paper-raised p-5"
                  >
                    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                      <Icon icon={HandPrayerIcon} size={20} />
                    </span>
                    <span className="leading-relaxed text-ink-muted">
                      <InlineText text={item} />
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {guide.faqs.length > 0 && (
            <section id="faq" aria-labelledby="faq-h" className="scroll-mt-32 py-6">
              <ChapterTitle id="faq-h">{labels.faq}</ChapterTitle>
              <div className="grid items-start gap-3 lg:grid-cols-2">
                {guide.faqs.map((f) => (
                  <details key={f.q} className="group rounded-xl border border-line bg-paper-raised open:border-saffron-icon/60">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 py-3 font-medium text-ink [&::-webkit-details-marker]:hidden">
                      <Icon icon={ChatQuestion01Icon} size={20} className="shrink-0 text-saffron-icon" />
                      <span className="flex-1">{f.q}</span>
                      <Icon icon={ArrowDown01Icon} size={18} className="shrink-0 text-saffron-icon transition-transform duration-150 group-open:rotate-180" />
                    </summary>
                    <p className="px-5 pb-5 ps-[3.25rem] leading-relaxed text-ink-muted">
                      <InlineText text={f.a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {guide.related.length > 0 && (
            <aside aria-labelledby="related-h" className="py-6">
              <h2 id="related-h" className="eyebrow mb-4 text-saffron-text">
                {s.keepExploring}
              </h2>
              <SwipeCards items={guide.related} hint={s.swipeHint} />
            </aside>
          )}

          <section id="sources" aria-labelledby="sources-h" className="scroll-mt-32 border-t border-line pt-8">
            <h2 id="sources-h" className="font-serif text-2xl font-bold text-ink">
              {s.sources}
            </h2>
            <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-ink-muted">
              {story.closing && story.closing.heading !== s.sources && <h3 className="font-semibold text-ink">{story.closing.heading}</h3>}
              {story.closing?.blocks.map((b, i) => (
                <BlockView key={i} block={b} labels={labels} />
              ))}
              <FactCheckNote factCheck={guide.factCheck} labels={labels} />
              <p className="text-sm text-ink-subtle">
                {labels.updated} <time dateTime={guide.updated}>{formatLongDate(guide.updated, labels.dateLocale)}</time>
              </p>
            </div>
          </section>
        </article>
      </div>
    </ContentInLanguages>
  );
}

/** "At a glance" as icon tiles; the `feature` fact spans the row in the page's tone. */
export function FactTiles({ facts, tone }: { facts: StoryFact[]; tone: Story["tone"] }) {
  const t = TONES[tone];
  return (
    <dl className="flex flex-wrap gap-3">
      {facts.map((f, i) => (
        <div
          key={f.label}
          style={{ "--i": i } as React.CSSProperties}
          className={`mm-rise flex gap-4 rounded-xl p-5 ${
            f.feature ? `story-motif basis-full ${t.surface}` : "min-w-0 grow basis-[16rem] border border-line bg-paper-raised"
          }`}
        >
          <span
            aria-hidden="true"
            className={`flex size-11 shrink-0 items-center justify-center rounded-full ${f.feature ? t.iconWrap : "bg-sand text-saffron-icon"}`}
          >
            <Icon icon={FACT_ICONS[f.icon]} size={22} />
          </span>
          <div className="min-w-0">
            <dt className={`eyebrow ${f.feature ? t.muted : "text-ink-subtle"}`}>{f.label}</dt>
            <dd className={`mt-1 leading-snug ${f.feature ? "text-lg" : "font-medium text-ink"}`}>
              <InlineText text={f.value} />
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

const blockChars = (b: Block): number => {
  switch (b.type) {
    case "p":
    case "callout":
      return b.text.length;
    case "ul":
    case "ol":
    case "checklist":
      return b.items.join("").length;
    case "table":
      return b.rows.flat().join("").length;
    default:
      return 0;
  }
};

function Chapter({
  section,
  n,
  banded,
  labels,
  s,
}: {
  section: Section;
  n: number;
  banded: boolean;
  labels: ArticleLabels;
  s: StoryLabels;
}) {
  // Fold only the trailing run of plain paragraphs (after at least two blocks), so steps, cards,
  // tables and warnings always stay visible and only "more of the story" hides.
  const blocks = section.blocks;
  const lastStructured = blocks.reduce((last, b, i) => (b.type === "p" ? last : i), -1);
  const start = Math.max(2, lastStructured + 1);
  const total = blocks.reduce((sum, b) => sum + blockChars(b), 0);
  const hidden = blocks.slice(start).reduce((sum, b) => sum + blockChars(b), 0);
  const fold = start < blocks.length && total > FOLD_AFTER_CHARS && hidden > MIN_FOLDED_CHARS;
  const shown = fold ? blocks.slice(0, start) : blocks;
  const rest = fold ? blocks.slice(start) : [];
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-h`}
      className={`scroll-mt-32 ${banded ? "rounded-xl bg-sand/55 px-5 py-8 md:px-10 md:py-12" : "py-6"}`}
    >
      <ChapterTitle id={`${section.id}-h`} n={n}>
        {section.heading}
      </ChapterTitle>
      <div className="mm-rise space-y-5 leading-relaxed text-ink-muted [&>p]:max-w-[72ch] [&>details>div>p]:max-w-[72ch]">
        {shown.map((b, i) => (
          <StoryBlock key={i} block={b} first={i === 0} labels={labels} s={s} />
        ))}
        {rest.length > 0 && (
          <details className="group">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg border border-line bg-paper-raised px-4 text-sm font-medium text-ink hover:border-saffron-icon [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">{s.readMore}</span>
              <span className="hidden group-open:inline">{s.showLess}</span>
              <Icon icon={ArrowDown01Icon} size={16} className="text-saffron-icon transition-transform duration-150 group-open:rotate-180" />
            </summary>
            <div className="mt-5 space-y-5">
              {rest.map((b, i) => (
                <StoryBlock key={i} block={b} labels={labels} s={s} />
              ))}
            </div>
          </details>
        )}
      </div>
    </section>
  );
}

/** One content block in the story style. Tables and slots fall back to the article view. */
function StoryBlock({ block, first = false, labels, s }: { block: Block; first?: boolean; labels: ArticleLabels; s: StoryLabels }) {
  switch (block.type) {
    case "p":
      return (
        <p className={first ? "text-[1.0625rem] text-ink" : undefined}>
          <InlineText text={block.text} />
        </p>
      );
    case "ol":
      // Steps as a vertical timeline: numbered dots on a line, each step a card.
      return (
        <ol className="relative max-w-3xl space-y-3 before:absolute before:inset-y-3 before:start-[1.1rem] before:w-px before:bg-line">
          {block.items.map((item, i) => (
            <li key={i} className="relative flex gap-4">
              <span
                aria-hidden="true"
                className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-saffron-icon bg-paper-raised text-sm font-bold text-saffron-text"
              >
                {i + 1}
              </span>
              <span className="flex-1 rounded-xl border border-line bg-paper-raised px-4 py-3">
                <InlineText text={item} />
              </span>
            </li>
          ))}
        </ol>
      );
    case "ul":
      return (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3">
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-saffron-icon" />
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
        <aside
          role="note"
          className={`relative max-w-3xl overflow-hidden rounded-xl border p-5 ${
            warning ? "border-saffron-icon/50 bg-saffron/10" : "border-forest/25 bg-forest/5 dark:border-line dark:bg-sand"
          }`}
        >
          <p className="eyebrow flex items-center gap-2 text-saffron-text">
            <Icon icon={warning ? Alert02Icon : Idea01Icon} size={18} className="text-saffron-icon" />
            {block.title ?? (warning ? s.takeCare : s.goodToKnow)}
          </p>
          <p className="mt-2 text-ink">
            <InlineText text={block.text} />
          </p>
        </aside>
      );
    }
    case "table":
      return <TableCards block={block} />;
    default:
      return <BlockView block={block} labels={labels} />;
  }
}

/**
 * A table as a set of cards, one per row: the first cell is the card's title, the other cells
 * are labelled with their column heading. Two-column tables (term → meaning) become compact
 * definition cards. Reads well on a phone, where a wide table would scroll sideways.
 */
function TableCards({ block }: { block: Extract<Block, { type: "table" }> }) {
  const [, ...labels] = block.head;
  const compact = block.head.length === 2;
  return (
    <div>
      <h3 className="eyebrow mb-3 text-saffron-text">{block.caption}</h3>
      <ul className={`grid gap-3 sm:grid-cols-2 ${compact ? "" : "xl:grid-cols-3"}`}>
        {block.rows.map((row, r) => {
          const [title, ...cells] = row;
          return (
            <li key={r} className="flex flex-col rounded-xl border border-line bg-paper-raised p-4">
              <p className="font-serif text-lg leading-snug font-bold text-ink">
                <InlineText text={title} />
              </p>
              {compact ? (
                <p className="mt-1 text-sm leading-relaxed">
                  <InlineText text={cells[0] ?? ""} />
                </p>
              ) : (
                <dl className="mt-3 space-y-2 text-sm">
                  {cells.map((cell, c) => (
                    <div key={c} className="rounded-lg bg-sand/70 px-3 py-2">
                      <dt className="eyebrow text-ink-subtle">{labels[c]}</dt>
                      <dd className="mt-0.5 flex gap-2 text-ink">
                        <YesNoMark text={cell} />
                        <span>
                          <InlineText text={cell} />
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** A ✓ or ✗ before a cell that answers "Yes…" or "No…" (comparison tables). The word stays in the text. */
function YesNoMark({ text }: { text: string }) {
  const yes = /^yes\b/i.test(text);
  const no = /^no\b/i.test(text);
  if (!yes && !no) return null;
  return (
    <span
      aria-hidden="true"
      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${yes ? "bg-forest text-white" : "bg-saffron-icon/15 text-saffron-text"}`}
    >
      <Icon icon={yes ? Tick02Icon : Cancel01Icon} size={13} strokeWidth={2.5} />
    </span>
  );
}
