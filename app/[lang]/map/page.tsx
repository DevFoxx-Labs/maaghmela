import type { Metadata } from "next";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { getI18n, getLocale } from "@/lib/i18n/server";
import { SaveMapOffline } from "@/components/offline/save-map-offline";
import { formatMegabytes } from "@/lib/offline/config";
import { MAP_TILE_INDEX } from "@/lib/map/tile-index";
import Link from "@/components/i18n/link";
import { Breadcrumbs, formatLongDate } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { AtlasHero, AtlasSteps, ComingLayers, SnanDayTips, SosCard } from "@/components/map/atlas-sections";
import { MelaMapExplorer } from "@/components/map/mela-map-explorer";
import { melaEdition } from "@/lib/content/edition";
import { MAP_PAGE as mapPage, MAP_TILES } from "@/lib/map/config";
import { MAP_CATEGORY_ORDER, mapPoints, riverLabels } from "@/lib/map/points";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { sections } from "@/lib/content/sections";
import { UrgentBanner } from "@/components/updates/urgent-banner";

const year = melaEdition.year;

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: mapPage.metaTitle,
    description: mapPage.description,
    path: mapPage.path,
    lang: await getLocale(),
  });
}

export default async function MapPage() {
  const { t, locale } = await getI18n();
  const crumbs = [
    { label: "Home", href: "/" },
    { label: sections.map.label, href: sections.map.href },
  ];
  const points = mapPoints();
  return (
    <ContentInLanguages>
      <div className="container-mela py-8 md:py-12">
        <JsonLd data={breadcrumbJsonLd(crumbs)} />
        <Breadcrumbs crumbs={crumbs} />
        <UrgentBanner lang={locale === "hi" ? "hi" : "en"} className="mt-4" />

        <div className="mt-4">
          <AtlasHero year={year} title={sections.map.label} pinCount={points.length} kindCount={MAP_CATEGORY_ORDER.length} />
        </div>

        <div className="mt-6">
          <AtlasSteps />
        </div>

        <div id="atlas" className="mt-10 scroll-mt-20">
          <MelaMapExplorer points={points} rivers={riverLabels} />
        </div>

        {/* WP-01: download the map tiles for use with no signal (renders only where supported). */}
        <div id="offline-map" className="mt-6 scroll-mt-20">
          <SaveMapOffline sizeLabel={formatMegabytes(MAP_TILE_INDEX.bytes)} strings={t.offline} />
        </div>

        <div className="mt-14">
          <SnanDayTips />
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <ComingLayers year={year} />
          <SosCard />
        </div>

        <p className="mt-8 text-xs text-ink-subtle">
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
