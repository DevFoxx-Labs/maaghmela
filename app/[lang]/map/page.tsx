import type { Metadata } from "next";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { getLocale } from "@/lib/i18n/server";
import Link from "@/components/i18n/link";
import { AlertCircleIcon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import { Breadcrumbs, formatLongDate } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { MelaMapExplorer } from "@/components/map/mela-map-explorer";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { melaEdition } from "@/lib/content/edition";
import { MAP_PAGE as mapPage, MAP_TILES } from "@/lib/map/config";
import { mapPoints, riverLabels } from "@/lib/map/points";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { sections } from "@/lib/content/sections";

const year = melaEdition.year;

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: mapPage.metaTitle,
    description: mapPage.description,
    path: mapPage.path,
    lang: await getLocale(),
  });
}

export default function MapPage() {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: sections.map.label, href: sections.map.href },
  ];
  return (
    <ContentInLanguages>
    <div className="container-mela py-8 md:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <header className="mt-4 max-w-3xl">
        <Eyebrow>Magh Mela {year}</Eyebrow>
        <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold text-ink">{sections.map.label}</h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">
          The Sangam, ghats, temples, railway and bus stations around the Mela. See where you are, save your camp, and
          find your way back to it, even when the crowd hides every landmark.
        </p>
        <p className="mt-3 text-sm">
          <Link href="/places" className="font-semibold text-saffron-text underline underline-offset-2">
            Read about each place and find the ones near you
          </Link>
        </p>
      </header>

      <div className="mt-8">
        <MelaMapExplorer points={mapPoints()} rivers={riverLabels} />
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <section aria-labelledby="coming-h" className="rounded-xl border border-line bg-sand p-5 text-sm">
          <h2 id="coming-h" className="flex items-center gap-2 font-serif text-lg font-bold text-ink">
            <Icon icon={InformationCircleIcon} size={20} className="text-saffron-icon" />
            Not on the map yet
          </h2>
          <p className="mt-2 text-ink">
            Sectors, pontoon bridges, toilets, medical camps, police posts, lost &amp; found centres and parking change
            every year. We will add them from the official {year} Mela layout as soon as the Mela administration
            publishes it. We don&apos;t copy them from other websites.
          </p>
        </section>
        <section aria-labelledby="tips-h" className="rounded-xl border border-line bg-paper-raised p-5 text-sm">
          <h2 id="tips-h" className="font-serif text-lg font-bold text-ink">
            Before a snan day
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-ink">
            <li>Save your camp while you still have signal, and share it with your family.</li>
            <li>Open this map once at your stay and look around the areas you need: your browser keeps the map pieces it has shown.</li>
            <li>Take a screenshot as a backup. Phone networks are very slow in big crowds.</li>
            <li>Agree a meeting point with your group, such as a sign, temple or sector gate.</li>
          </ul>
        </section>
      </div>

      <p className="mt-6 flex items-start gap-2 text-sm text-ink">
        <Icon icon={AlertCircleIcon} size={18} className="mt-0.5 shrink-0 text-maroon dark:text-saffron-icon" />
        <span>
          Lost someone or need help? Call <a href="tel:112" className="font-semibold underline">112</a> and see{" "}
          <Link href="/help" className="font-semibold underline underline-offset-2">
            Help &amp; SOS
          </Link>
          .
        </span>
      </p>

      <p className="mt-6 text-xs text-ink-subtle">
        Map data © OpenStreetMap contributors (ODbL), as of {formatLongDate(MAP_TILES.dataDate)}, served from this website.
        Your location and your saved camp stay on your device; see the{" "}
        <Link href="/legal/privacy" className="underline">
          Privacy Notice
        </Link>
        .
      </p>
    </div>
    </ContentInLanguages>
  );
}
