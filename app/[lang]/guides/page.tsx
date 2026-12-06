import type { Metadata } from "next";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { getLocale } from "@/lib/i18n/server";
import Link from "@/components/i18n/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Breadcrumbs } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { guideIndex } from "@/lib/content/guides";
import { melaEdition } from "@/lib/content/edition";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { sections } from "@/lib/content/sections";

const title = sections.handbook.label;
const description = `Practical guides for Magh Mela ${melaEdition.year} in Prayagraj: snan dates, how to reach, Kalpvas, safety, packing list and emergency help.`;

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: `Magh Mela ${melaEdition.year} Visitor Guides: the Pilgrim’s Handbook`,
    description,
    path: "/guides",
    lang: await getLocale(),
  });
}

export default function GuidesPage() {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: title, href: "/guides" },
  ];
  return (
    <ContentInLanguages>
    <div className="container-mela py-8 md:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <header className="mt-4 max-w-3xl">
        <Eyebrow>Magh Mela {melaEdition.year}</Eyebrow>
        <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold text-ink">{title}</h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">
          Considered, practical counsel for a safe and meaningful pilgrimage to the Magh Mela at Triveni Sangam,
          from the great bathing days to the journey home.
        </p>
      </header>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guideIndex.map((g) => (
          <li key={g.href}>
            {g.available ? (
              <Link
                href={g.href}
                className="group flex h-full flex-col rounded-xl border border-line bg-paper-raised p-5 hover:border-saffron-icon"
              >
                <span className="flex items-center justify-between gap-2 font-serif text-xl font-bold text-ink">
                  {g.title}
                  <Icon
                    icon={ArrowRight01Icon}
                    size={20}
                    className="shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="mt-1 text-sm text-ink-muted">{g.body}</span>
              </Link>
            ) : (
              <div className="flex h-full flex-col rounded-xl border border-dashed border-line p-5">
                <span className="flex items-center justify-between gap-2 font-serif text-xl font-bold text-ink-muted">
                  {g.title}
                  <span className="eyebrow rounded-full bg-sand px-2 py-1 text-[0.625rem] tracking-[0.15em] text-ink-subtle">
                    Coming soon
                  </span>
                </span>
                <span className="mt-1 text-sm text-ink-subtle">{g.body}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
    </ContentInLanguages>
  );
}
