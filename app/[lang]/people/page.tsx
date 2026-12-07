import type { Metadata } from "next";
import type { IconSvgElement } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  BoatIcon,
  BookOpen01Icon,
  HandPrayerIcon,
  ScrollIcon,
  TentIcon,
  UserMultipleIcon,
  ViewIcon,
} from "@hugeicons/core-free-icons";
import Link from "@/components/i18n/link";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { Breadcrumbs, FactCheckNote } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { ChapterTitle, ChipNav, StoryHero, TONES } from "@/components/story/story-parts";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { getLocale } from "@/lib/i18n/server";
import { guidePhotos } from "@/lib/content/photos";
import { PEOPLE_GROUP_ORDER, PEOPLE_LOCALES, PEOPLE_PATH, PEOPLE_TITLES_PATH, peopleGroups, peoplePath, type PeopleGroup, type PeopleLocale } from "@/lib/content/people";
import { PEOPLE_GROUP_TONE } from "@/lib/content/person-guide";
import { localizedPeople, peopleGroupsHi } from "@/lib/content/people-i18n";
import { peopleHubEn, peopleHubFactCheck, type PeopleHubText } from "@/lib/content/people-hub";
import { peopleHubHi } from "@/lib/content/hi/people-hub";
import { articleLabels } from "@/lib/i18n/article-labels";
import { storyLabels } from "@/lib/i18n/story-labels";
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

const GROUP_ICONS: Record<PeopleGroup, IconSvgElement> = {
  "sacred-orders": HandPrayerIcon,
  "keepers-of-sangam": BoatIcon,
  "mela-city": TentIcon,
  pilgrims: UserMultipleIcon,
  history: ScrollIcon,
};

/** English name of an entry (shown under the Hindi name on Hindi cards). */
const peopleHubEnName = (slug: string) => localizedPeople("en").find((p) => p.slug === slug)?.name ?? slug;

/** First letter (grapheme) of a name, for the card monogram. */
const firstLetter = (s: string) => {
  const seg = new Intl.Segmenter("hi", { granularity: "grapheme" });
  return seg.segment(s)[Symbol.iterator]().next().value?.segment ?? s.slice(0, 1);
};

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
  const s = storyLabels(locale);
  const verified = Boolean(peopleHubFactCheck.checkedOn);
  const crumbs = [
    { label: ui.home, href: "/" },
    { label: locale === "hi" ? ui.section : sections.people.label, href: PEOPLE_PATH },
  ];
  const groupList = PEOPLE_GROUP_ORDER.map((g) => ({ group: g, list: people.filter((p) => p.group === g) })).filter((g) => g.list.length > 0);
  const nav = [
    ...groupList.map((g) => ({ id: `group-${g.group}`, label: groups[g.group].label })),
    { id: "timeline", label: ui.timeline },
    { id: "whos-who", label: ui.whosWho },
    { id: "who-to-ask", label: ui.whoToAsk },
    { id: "sources", label: s.sources },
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
  const photo = guidePhotos[PEOPLE_PATH];

  return (
    <ContentInLanguages available={PEOPLE_LOCALES}>
      <div aria-hidden="true" className="mm-progress" />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={collectionLd} />

      <div className="container-mela pt-6 md:pt-8">
        <Breadcrumbs crumbs={crumbs} label={labels.breadcrumb} />
        <div className="mt-4">
          <StoryHero
            eyebrow={crumbs[1].label}
            title={intro.title}
            badges={[s.profiles(people.length)]}
            tone="maroon"
            photo={photo}
            photoCaption={labels.captions[photo.caption] ?? photo.caption}
            status={{ label: verified ? s.checked : s.checking, verified, href: "#sources" }}
          />
        </div>
        <p className="mt-8 max-w-3xl border-s-4 border-saffron-icon ps-5 text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-relaxed text-ink">
          <InlineText text={intro.lead} />
        </p>

        {/* The five groups as big doors: icon, name, how many profiles. */}
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
          {groupList.map(({ group, list }, i) => (
            <li key={group} className={i === groupList.length - 1 && groupList.length % 2 === 1 ? "col-span-2 md:col-span-1" : undefined}>
              <a
                href={`#group-${group}`}
                style={{ "--i": i } as React.CSSProperties}
                className={`mm-rise story-motif group flex h-full min-h-32 flex-col justify-between gap-3 rounded-xl p-4 transition-[translate] duration-150 hover:-translate-y-1 ${TONES[PEOPLE_GROUP_TONE[group]].surface}`}
              >
                <span className={`flex size-10 items-center justify-center rounded-full ${TONES[PEOPLE_GROUP_TONE[group]].iconWrap}`}>
                  <Icon icon={GROUP_ICONS[group]} size={22} />
                </span>
                <span>
                  <span className="block font-serif text-lg leading-tight font-bold">{groups[group].label}</span>
                  <span className={`mt-1 block text-sm ${TONES[PEOPLE_GROUP_TONE[group]].muted}`}>{s.profiles(list.length)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <ChipNav label={s.jumpTo} items={nav} />
      </div>

      <div className="container-mela space-y-6 pt-8 pb-12">
        {groupList.map(({ group, list }, gi) => {
          const tone = TONES[PEOPLE_GROUP_TONE[group]];
          return (
            <section
              key={group}
              id={`group-${group}`}
              aria-labelledby={`group-${group}-h`}
              className={`scroll-mt-32 ${gi % 2 === 1 ? "rounded-xl bg-sand/55 px-5 py-8 md:px-10 md:py-12" : "py-6"}`}
            >
              <ChapterTitle id={`group-${group}-h`} n={gi + 1}>
                {groups[group].label}
              </ChapterTitle>
              <p className="-mt-3 mb-6 max-w-3xl text-ink-muted">{groups[group].summary}</p>
              <ul className="scroll-row -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 xl:grid-cols-3">
                {list.map((p, i) => (
                  <li key={p.slug} className="w-[82%] shrink-0 snap-start sm:w-auto">
                    <Link
                      href={peoplePath(p.slug)}
                      style={{ "--i": i % 3 } as React.CSSProperties}
                      className="mm-card-rise group flex h-full gap-4 rounded-xl border border-line bg-paper-raised p-5 transition-[translate,border-color] duration-150 hover:-translate-y-1 hover:border-saffron-icon"
                    >
                      <span
                        aria-hidden="true"
                        lang="hi"
                        className={`flex size-14 shrink-0 items-center justify-center rounded-xl font-serif text-2xl font-bold ${tone.surface}`}
                      >
                        {firstLetter(p.nameHi)}
                      </span>
                      <span className="min-w-0 flex-1">
                        {p.history && <span className="eyebrow block text-saffron-text">{p.history.when}</span>}
                        <span className="flex items-start justify-between gap-2 font-serif text-xl leading-tight font-bold text-ink">
                          {p.name}
                          <Icon
                            icon={ArrowRight01Icon}
                            size={20}
                            className="flip-rtl mt-0.5 shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5"
                          />
                        </span>
                        <span className="block text-sm text-ink-subtle">
                          {locale === "hi" ? <span lang="en">{peopleHubEnName(p.slug)}</span> : <span lang="hi">{p.nameHi}</span>}
                        </span>
                        <span className="mt-2 block text-sm leading-relaxed text-ink-muted">{p.summary}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              {list.length > 1 && (
                <p aria-hidden="true" className="mt-2 text-xs text-ink-subtle sm:hidden">
                  {s.swipeHint} →
                </p>
              )}
            </section>
          );
        })}

        {/* Timeline: a centre line with cards alternating left and right from 768 px. */}
        <section id="timeline" aria-labelledby="timeline-h" className="scroll-mt-32 py-6">
          <ChapterTitle id="timeline-h" n={groupList.length + 1}>
            {ui.timeline}
          </ChapterTitle>
          <p className="-mt-3 mb-8 max-w-3xl text-ink-muted">{ui.timelineIntro}</p>
          <ol className="relative mx-auto max-w-5xl space-y-4 before:absolute before:inset-y-0 before:start-[0.6875rem] before:w-0.5 before:bg-line md:before:start-1/2 md:before:-translate-x-1/2 rtl:md:before:translate-x-1/2">
            {timeline(locale, timelineEvents).map((t, i) => {
              const right = i % 2 === 1;
              return (
                <li
                  key={`${t.sortYear}-${t.when}-${t.name ?? t.text.slice(0, 12)}`}
                  className={`relative ps-10 md:w-1/2 md:ps-0 ${right ? "md:ms-auto md:ps-10" : "md:pe-10"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-5 start-0 size-6 rounded-full border-4 border-paper ${t.href ? "bg-saffron-icon" : "bg-line"} ${
                      right ? "md:-start-3" : "md:start-auto md:-end-3"
                    }`}
                  />
                  <div className={`mm-rise rounded-xl border p-4 ${t.href ? "border-line bg-paper-raised" : "border-dashed border-line bg-transparent"}`}>
                    <p className="font-serif text-lg font-bold text-saffron-text">{t.when}</p>
                    <p className="mt-1 leading-relaxed text-ink-muted">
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
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Who's who: one card per kind of person, with what to look for. */}
        <section id="whos-who" aria-labelledby="whos-who-h" className="scroll-mt-32 rounded-xl bg-sand/55 px-5 py-8 md:px-10 md:py-12">
          <ChapterTitle id="whos-who-h" n={groupList.length + 2}>
            {ui.whosWho}
          </ChapterTitle>
          <p className="-mt-3 mb-6 max-w-3xl text-ink-muted">{ui.whosWhoIntro}</p>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {recogniseRows.map(([who, look, role], i) => (
              <li key={i} style={{ "--i": i % 3 } as React.CSSProperties} className="mm-card-rise flex flex-col rounded-xl border border-line bg-paper-raised p-5">
                <p className="font-serif text-xl font-bold text-ink">
                  <InlineText text={who} />
                </p>
                <p className="mt-0.5 text-sm text-ink-subtle">
                  <InlineText text={role} />
                </p>
                <p className="mt-4 flex gap-3 rounded-xl bg-sand px-3 py-2.5 text-sm text-ink">
                  <Icon icon={ViewIcon} size={18} className="mt-0.5 shrink-0 text-saffron-icon" />
                  <span>
                    <span className="sr-only">{s.lookFor}: </span>
                    <InlineText text={look} />
                  </span>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm text-ink-muted">
            <InlineText text={ui.fakesNote} />
          </p>
        </section>

        {/* Who to go to: situation → who helps. */}
        <section id="who-to-ask" aria-labelledby="who-to-ask-h" className="scroll-mt-32 py-6">
          <ChapterTitle id="who-to-ask-h" n={groupList.length + 3}>
            {ui.whoToAsk}
          </ChapterTitle>
          <p className="-mt-3 mb-6 max-w-3xl text-ink-muted">{ui.whoToAskIntro}</p>
          <ul className="grid gap-3 md:grid-cols-2">
            {whoToAskRows.map(([need, who], i) => (
              <li key={i} className={`flex flex-col gap-3 rounded-xl border p-5 ${i === 0 ? "border-saffron-icon/50 bg-saffron/10" : "border-line bg-paper-raised"}`}>
                <p className="font-semibold text-ink">
                  <InlineText text={need} />
                </p>
                <p className="flex gap-3 text-ink-muted">
                  <Icon icon={ArrowRight01Icon} size={18} className="flip-rtl mt-1 shrink-0 text-saffron-icon" />
                  <span>
                    <span className="sr-only">{s.goTo}: </span>
                    <InlineText text={who} />
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="glossary" className="py-2">
          <h2 id="glossary" className="sr-only">
            {ui.glossary}
          </h2>
          <Link
            href={PEOPLE_TITLES_PATH}
            className="story-motif group flex items-start gap-4 rounded-xl bg-forest-deep p-6 text-forest-ink transition-[translate] duration-150 hover:-translate-y-1 md:p-8"
          >
            <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/12">
              <Icon icon={BookOpen01Icon} size={26} />
            </span>
            <span>
              <span className="flex items-center gap-2 font-serif text-2xl font-bold">
                {ui.glossaryTitle}
                <Icon icon={ArrowRight01Icon} size={22} className="flip-rtl shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1 block text-forest-ink/90">{ui.glossaryBody}</span>
            </span>
          </Link>
        </section>

        <section id="sources" aria-labelledby="sources-h" className="scroll-mt-32 border-t border-line pt-8">
          <h2 id="sources-h" className="font-serif text-2xl font-bold text-ink">
            {s.sources}
          </h2>
          <div className="max-w-3xl">
            <FactCheckNote factCheck={peopleHubFactCheck} labels={labels} />
            <h3 className="eyebrow mt-8 text-saffron-text">{ui.comingTitle}</h3>
            <p className="mt-3 text-ink-muted">{comingSoon.join(" · ")}</p>
            <p className="mt-4 text-sm text-ink-muted">
              <InlineText text={ui.privacyNote} />
            </p>
          </div>
        </section>
      </div>
    </ContentInLanguages>
  );
}
