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
import { historicalPeople, PEOPLE_GROUP_ORDER, PEOPLE_PATH, PEOPLE_TITLES_PATH, people, peopleGroups, peoplePath } from "@/lib/content/people";
import { peopleComingSoon, peopleHubFactCheck, peopleIntro, recogniseRows, timelineEvents, whoToAskRows } from "@/lib/content/people-hub";
import { sections } from "@/lib/content/sections";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: peopleIntro.metaTitle,
    description: peopleIntro.description,
    path: PEOPLE_PATH,
    lang: await getLocale(),
  });
}

const h2 = "font-serif text-[clamp(1.5rem,2.4vw,1.875rem)] leading-tight font-bold text-ink";

type TimelineItem = { sortYear: number; when: string; text: string; href?: string; name?: string };

/** Historical figures (from their pages) and other events, oldest first. */
function timeline(): TimelineItem[] {
  const figures: TimelineItem[] = historicalPeople().map((p) => ({
    sortYear: p.history!.sortYear,
    when: p.history!.when,
    text: p.history!.connection,
    href: peoplePath(p.slug),
    name: p.name,
  }));
  return [...figures, ...timelineEvents].sort((a, b) => a.sortYear - b.sortYear);
}

export default function PeoplePage() {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: sections.people.label, href: PEOPLE_PATH },
  ];
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: peopleIntro.title,
    description: peopleIntro.description,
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
    <ContentInLanguages>
      <div className="container-mela py-8 md:py-12">
        <JsonLd data={breadcrumbJsonLd(crumbs)} />
        <JsonLd data={collectionLd} />
        <Breadcrumbs crumbs={crumbs} />

        <header className="mt-4 max-w-3xl">
          <Eyebrow>{sections.people.label}</Eyebrow>
          <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold break-words text-ink">
            {peopleIntro.title}
          </h1>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">
            <InlineText text={peopleIntro.lead} />
          </p>
          <FactCheckNote factCheck={peopleHubFactCheck} />
        </header>

        <LeadPhoto photo={guidePhotos[PEOPLE_PATH]} />

        <div className="mt-10 space-y-12">
          {PEOPLE_GROUP_ORDER.map((group) => {
            const list = people.filter((p) => p.group === group);
            if (list.length === 0) return null;
            return (
              <section key={group} aria-labelledby={`group-${group}`}>
                <h2 id={`group-${group}`} className={h2}>
                  {peopleGroups[group].label}
                </h2>
                <p className="mt-2 max-w-3xl text-ink-muted">{peopleGroups[group].summary}</p>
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
                        <span lang="hi" className="text-sm text-ink-subtle">
                          {p.nameHi}
                          {p.history && <span lang="en"> · {p.history.when}</span>}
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
              The Mela through time
            </h2>
            <p className="mt-2 mb-5 text-ink-muted">From the sages of Magh to the city of today. Early dates are tradition.</p>
            <ol className="relative space-y-5 border-s-2 border-line ps-6">
              {timeline().map((t) => (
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
              Who&rsquo;s who at a glance
            </h2>
            <p className="mt-2 mb-5 text-ink-muted">What to look for when you walk through the Mela.</p>
            <BlockView
              block={{ type: "table", caption: "How to recognise the people of the Mela", head: ["Who", "What you will see", "Who they are"], rows: recogniseRows }}
            />
            <p className="mt-4 text-sm text-ink-muted">
              <InlineText text="Every Mela also sees people dressed as sadhus who ask for money. Give only at a camp's own counter. See [Mela Etiquette & Packing](/guides/guidelines)." />
            </p>
          </section>

          <section aria-labelledby="who-to-ask" className="max-w-4xl">
            <h2 id="who-to-ask" className={h2}>
              Who to go to for what
            </h2>
            <p className="mt-2 mb-5 text-ink-muted">The right person for the most common needs at the Mela.</p>
            <BlockView block={{ type: "table", caption: "Who to go to for what", head: ["You need", "Go to"], rows: whoToAskRows }} />
          </section>

          <section aria-labelledby="glossary">
            <h2 id="glossary" className="sr-only">
              Glossary
            </h2>
            <Link
              href={PEOPLE_TITLES_PATH}
              className="group flex max-w-4xl items-start gap-4 rounded-xl border border-line bg-paper-raised p-5 hover:border-saffron-icon"
            >
              <Icon icon={BookOpen01Icon} size={28} className="mt-0.5 shrink-0 text-saffron-icon" />
              <span>
                <span className="flex items-center gap-2 font-serif text-xl font-bold text-ink">
                  Titles and terms of the Mela
                  <Icon
                    icon={ArrowRight01Icon}
                    size={20}
                    className="flip-rtl shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="mt-1 block text-sm text-ink-muted">
                  Mahant, Mahamandaleshwar, Jagadguru, Bairagi, danda, dhuni, tilak: what they mean and how to greet saints.
                </span>
              </span>
            </Link>
          </section>

          <section aria-labelledby="coming" className="max-w-4xl border-t border-line pt-8">
            <h2 id="coming" className="eyebrow text-saffron-text">
              Still to come
            </h2>
            <p className="mt-3 text-ink-muted">{peopleComingSoon.join(" · ")}</p>
            <p className="mt-4 text-sm text-ink-muted">
              <InlineText text="These pages describe communities and roles, not individuals, and we don't name living office-bearers. Pictures on this site are illustrative. To correct something or ask for a picture to be removed, use the [rights and grievance page](/legal/grievance)." />
            </p>
          </section>
        </div>
      </div>
    </ContentInLanguages>
  );
}
