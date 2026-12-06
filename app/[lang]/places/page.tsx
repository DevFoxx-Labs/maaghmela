import type { Metadata } from "next";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { getLocale } from "@/lib/i18n/server";
import Link from "@/components/i18n/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Breadcrumbs, FactCheckNote, LeadPhoto } from "@/components/guide/guide-article";
import { guidePhotos } from "@/lib/content/photos";
import { JsonLd } from "@/components/guide/json-ld";
import { PlacesNearMe } from "@/components/places/places-near-me";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { placeKinds, placePath, places, placesFactCheck, placesIntro, type PlaceKind } from "@/lib/content/places";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { sections } from "@/lib/content/sections";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: placesIntro.metaTitle,
    description: placesIntro.description,
    path: "/places",
    lang: await getLocale(),
  });
}

const order: PlaceKind[] = ["sangam", "ghat", "temple"];

export default function PlacesPage() {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: sections.places.label, href: sections.places.href },
  ];
  return (
    <ContentInLanguages>
    <div className="container-mela py-8 md:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <header className="mt-4 max-w-3xl">
        <Eyebrow>{sections.places.label}</Eyebrow>
        <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold text-ink">
          {placesIntro.title}
        </h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">
          <InlineText text={placesIntro.lead} />
        </p>
        <FactCheckNote factCheck={placesFactCheck} />
        <Link href="/map" className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline underline-offset-4">
          See them all in the Mela Atlas
          <Icon icon={ArrowRight01Icon} size={16} />
        </Link>
      </header>

      <LeadPhoto photo={guidePhotos["/places"]} />

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-10">
          {order.map((kind) => {
            const list = places.filter((p) => p.kind === kind);
            if (list.length === 0) return null;
            return (
              <section key={kind} aria-labelledby={`kind-${kind}`}>
                <h2 id={`kind-${kind}`} className="mb-4 font-serif text-2xl font-bold text-ink">
                  {placeKinds[kind].plural}
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {list.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={placePath(p.slug)}
                        className="group flex h-full flex-col rounded-xl border border-line bg-paper-raised p-5 hover:border-saffron-icon"
                      >
                        <span className="flex items-start justify-between gap-2 font-serif text-xl font-bold text-ink">
                          {p.name}
                          <Icon
                            icon={ArrowRight01Icon}
                            size={20}
                            className="mt-1 shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5"
                          />
                        </span>
                        <span lang="hi" className="text-sm text-ink-subtle">
                          {p.nameHi}
                        </span>
                        <span className="mt-2 text-sm text-ink-muted">{p.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
        <aside className="order-first lg:sticky lg:top-24 lg:order-none lg:self-start">
          <PlacesNearMe
            places={places.map((p) => ({
              slug: p.slug,
              name: p.name,
              href: placePath(p.slug),
              kindLabel: placeKinds[p.kind].label,
              coords: p.coords,
            }))}
          />
        </aside>
      </div>
    </div>
    </ContentInLanguages>
  );
}
