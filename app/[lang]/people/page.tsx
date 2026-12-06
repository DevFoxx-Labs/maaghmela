import type { Metadata } from "next";
import { ArrowRight01Icon, BookOpen01Icon } from "@hugeicons/core-free-icons";
import Link from "@/components/i18n/link";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { BlockView, Breadcrumbs, FactCheckNote, LeadPhoto } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { getLocale } from "@/lib/i18n/server";
import { guidePhotos } from "@/lib/content/photos";
import { PEOPLE_GROUP_ORDER, PEOPLE_LOCALES, PEOPLE_PATH, PEOPLE_TITLES_PATH, peopleGroups, peoplePath, type PeopleLocale } from "@/lib/content/people";
import { localizedPeople, peopleGroupsHi } from "@/lib/content/people-i18n";
import { peopleHubEn, peopleHubFactCheck, type PeopleHubText } from "@/lib/content/people-hub";
import { peopleHubHi } from "@/lib/content/hi/people-hub";
import { articleLabels } from "@/lib/i18n/article-labels";
import type { Locale } from "@/lib/i18n/locales";
import { sections } from "@/lib/content/sections";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

/** The People pages exist in English and Hindi; every other language sees English. */
const contentLocale = (l: Locale): PeopleLocale => (l === "hi" ? "hi" : "en");
const hubText = (l: PeopleLocale): PeopleHubText => (l === "hi" ? peopleHubHi : peopleHubEn);

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { intro } = hubText(contentLocale(lang));
  return pageMetadata({
    title: intro.metaTitle,
    description: intro.description,
    path: PEOPLE_PATH,
    lang,
    translated: PEOPLE_LOCALES,
  });
}

const h2 = "font-serif text-[clamp(1.5rem,2.4vw,1.875rem)] leading-tight font-bold text-ink";

/** English name of an entry (shown under the Hindi name on Hindi cards). */
const peopleHubEnName = (slug: string) => localizedPeople("en").find((p) => p.slug === slug)?.name ?? slug;

type TimelineItem = { sortYear: number; when: string; text: string; href?: string; name?: string };

/** Historical figures (from their pages) and other events, oldest first. */
function timeline(locale: PeopleLocale, events: PeopleHubText["timelineEvents"]): TimelineItem[] {
  const figures: TimelineItem[] = localizedPeople(locale).filter((p) => p.history).map((p) => ({
    sortYear: p.history!.sortYear,
    when: p.history!.when,
    text: p.history!.connection,
    href: peoplePath(p.slug),
    name: p.name,
  }));
  return [...figures, ...events].sort((a, b) => a.sortYear - b.sortYear);
}

export default async function PeoplePage() {
  const locale = contentLocale(await getLocale());
  const { intro, recogniseRows, whoToAskRows, comingSoon, timelineEvents, ui } = hubText(locale);
  const people = localizedPeople(locale);
  const groups = locale === "hi" ? peopleGroupsHi : peopleGroups;
  const labels = articleLabels(locale);
  const crumbs = [
    { label: ui.home, href: "/" },
    { label: locale === "hi" ? ui.section : sections.people.label, href: PEOPLE_PATH },
  ];
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: intro.title,
    description: intro.description,
    inLanguage: locale,
    url: absoluteUrl(PEOPLE_PATH),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: people.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: absoluteUrl(peoplePath(p.slug)),
      })),
    },
  };

  return (
    <ContentInLanguages available={PEOPLE_LOCALES}>
      <div className="container-mela py-8 md:py-12">
        <JsonLd data={breadcrumbJsonLd(crumbs)} />
        <JsonLd data={collectionLd} />
        <Breadcrumbs crumbs={crumbs} label={labels.breadcrumb} />

        <header className="mt-4 max-w-3xl">
          <Eyebrow>{crumbs[1].label}</Eyebrow>
          <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold break-words text-ink">
            {intro.title}
          </h1>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">
            <InlineText text={intro.lead} />
          </p>
          <FactCheckNote factCheck={peopleHubFactCheck} labels={labels} />
        </header>

        <LeadPhoto photo={guidePhotos[PEOPLE_PATH]} labels={labels} />

        <div className="mt-10 space-y-12">
          {PEOPLE_GROUP_ORDER.map((group) => {
            const list = people.filter((p) => p.group === group);
            if (list.length === 0) return null;
            return (
              <section key={group} aria-labelledby={`group-${group}`}>
                <h2 id={`group-${group}`} className={h2}>
                  {groups[group].label}
                </h2>
                <p className="mt-2 max-w-3xl text-ink-muted">{groups[group].summary}</p>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {list.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={peoplePath(p.slug)}
                        className="group flex h-full flex-col rounded-xl border border-line bg-paper-raised p-5 hover:border-saffron-icon"
                      >
                        <span className="flex items-start justify-between gap-2 font-serif text-xl font-bold text-ink">
                          {p.name}
                          <Icon
                            icon={ArrowRight01Icon}
                            size={20}
                            className="flip-rtl mt-1 shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5"
                          />
                        </span>
                        <span className="text-sm text-ink-subtle">
                          {locale === "hi" ? (
                            <span lang="en">{peopleHubEnName(p.slug)}</span>
                          ) : (
                            <span lang="hi">{p.nameHi}</span>
                          )}
                          {p.history && <span> · {p.history.when}</span>}
                        </span>
                        <span className="mt-2 text-sm text-ink-muted">{p.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}

          <section aria-labelledby="timeline" className="max-w-4xl">
            <h2 id="timeline" className={h2}>
              {ui.timeline}
            </h2>
            <p className="mt-2 mb-5 text-ink-muted">{ui.timelineIntro}</p>
            <ol className="relative space-y-5 border-s-2 border-line ps-6">
              {timeline(locale, timelineEvents).map((t) => (
                <li key={`${t.sortYear}-${t.when}-${t.name ?? t.text.slice(0, 12)}`} className="relative">
                  <span aria-hidden="true" className="absolute top-1.5 -start-[1.95rem] size-3 rounded-full border-2 border-paper bg-saffron-icon" />
                  <p className="eyebrow text-saffron-text">{t.when}</p>
                  <p className="mt-1 text-ink-muted">
                    {t.href ? (
                      <>
                        <Link href={t.href} className="font-semibold text-ink underline underline-offset-4">
                          {t.name}
                        </Link>
                        {": "}
                        {t.text}
                      </>
                    ) : (
                      t.text
                    )}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="whos-who" className="max-w-4xl">
            <h2 id="whos-who" className={h2}>
              {ui.whosWho}
            </h2>
            <p className="mt-2 mb-5 text-ink-muted">{ui.whosWhoIntro}</p>
            <BlockView block={{ type: "table", caption: ui.recogniseCaption, head: ui.recogniseHead, rows: recogniseRows }} labels={labels} />
            <p className="mt-4 text-sm text-ink-muted">
              <InlineText text={ui.fakesNote} />
            </p>
          </section>

          <section aria-labelledby="who-to-ask" className="max-w-4xl">
            <h2 id="who-to-ask" className={h2}>
              {ui.whoToAsk}
            </h2>
            <p className="mt-2 mb-5 text-ink-muted">{ui.whoToAskIntro}</p>
            <BlockView block={{ type: "table", caption: ui.whoToAsk, head: ui.whoToAskHead, rows: whoToAskRows }} labels={labels} />
          </section>

          <section aria-labelledby="glossary">
            <h2 id="glossary" className="sr-only">
              {ui.glossary}
            </h2>
            <Link
              href={PEOPLE_TITLES_PATH}
              className="group flex max-w-4xl items-start gap-4 rounded-xl border border-line bg-paper-raised p-5 hover:border-saffron-icon"
            >
              <Icon icon={BookOpen01Icon} size={28} className="mt-0.5 shrink-0 text-saffron-icon" />
              <span>
                <span className="flex items-center gap-2 font-serif text-xl font-bold text-ink">
                  {ui.glossaryTitle}
                  <Icon
                    icon={ArrowRight01Icon}
                    size={20}
                    className="flip-rtl shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="mt-1 block text-sm text-ink-muted">{ui.glossaryBody}</span>
              </span>
            </Link>
          </section>

          <section aria-labelledby="coming" className="max-w-4xl border-t border-line pt-8">
            <h2 id="coming" className="eyebrow text-saffron-text">
              {ui.comingTitle}
            </h2>
            <p className="mt-3 text-ink-muted">{comingSoon.join(" · ")}</p>
            <p className="mt-4 text-sm text-ink-muted">
              <InlineText text={ui.privacyNote} />
            </p>
          </section>
        </div>
      </div>
    </ContentInLanguages>
  );
}
