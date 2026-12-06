import type { Metadata } from "next";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { getLocale } from "@/lib/i18n/server";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Breadcrumbs, LeadPhoto } from "@/components/guide/guide-article";
import { guidePhotos, type Photo } from "@/lib/content/photos";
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

      <LeadPhoto photo={guidePhotos["/guides"]} />

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guideIndex.map((g) => {
          const photo = guidePhotos[g.href];
          return (
            <li key={g.href}>
              {g.available ? (
                <Link
                  href={g.href}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper-raised hover:border-saffron-icon"
                >
                  {photo && <CardPhoto photo={photo} />}
                  <span className="flex flex-1 flex-col p-5">
                    <span className="flex items-center justify-between gap-2 font-serif text-xl font-bold text-ink">
                      {g.title}
                      <Icon
                        icon={ArrowRight01Icon}
                        size={20}
                        className="shrink-0 text-saffron-icon transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </span>
                    <span className="mt-1 text-sm text-ink-muted">{g.body}</span>
                  </span>
                </Link>
              ) : (
                <div className="flex h-full flex-col overflow-hidden rounded-xl border border-dashed border-line">
                  {photo && <CardPhoto photo={photo} muted />}
                  <div className="flex flex-1 flex-col p-5">
                    <span className="flex items-center justify-between gap-2 font-serif text-xl font-bold text-ink-muted">
                      {g.title}
                      <span className="eyebrow rounded-full bg-sand px-2 py-1 text-[0.625rem] tracking-[0.15em] text-ink-subtle">
                        Coming soon
                      </span>
                    </span>
                    <span className="mt-1 text-sm text-ink-subtle">{g.body}</span>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
    </ContentInLanguages>
  );
}

/** Card thumbnail. Decorative: the card title already names the link. Lazy, below the lead photo. */
function CardPhoto({ photo, muted = false }: { photo: Photo; muted?: boolean }) {
  return (
    <span className="relative block aspect-[16/9] overflow-hidden bg-sand">
      <Image
        src={photo.src}
        alt=""
        fill
        sizes="(min-width: 1400px) 440px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, calc(100vw - 2.5rem)"
        placeholder="blur"
        className={`object-cover transition-transform duration-500 ease-mela group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${muted ? "opacity-70 grayscale-[35%]" : ""}`}
      />
    </span>
  );
}
