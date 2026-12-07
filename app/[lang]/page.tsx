import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { QuickAccess } from "@/components/home/quick-access";
import { MelaCountdown } from "@/components/home/mela-countdown";
import { WorldsSection } from "@/components/home/worlds-section";
import { InterestBand } from "@/components/home/interest-band";
import { DayAtTheMela } from "@/components/home/day-at-the-mela";
import { FeatureTrio } from "@/components/home/feature-trio";
import { PlanVisitStrip } from "@/components/home/plan-visit-strip";
import { ClosingBanner } from "@/components/home/closing-banner";
import { JsonLd } from "@/components/guide/json-ld";
import { TranslationReviewNote } from "@/components/i18n/translation-notes";
import { homeContent, melaEdition } from "@/lib/content/home";
import { melaEventJsonLd } from "@/lib/snan-calendar";
import { organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";
import { format } from "@/lib/i18n/format";
import { LOCALE_CODES } from "@/lib/i18n/locales";
import { getI18n } from "@/lib/i18n/server";

const year = melaEdition.year;

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({
    title: format(t.meta.homeTitle, { year }),
    absoluteTitle: true,
    description: format(t.meta.homeDescription, { year }),
    path: "/",
    lang: locale,
    // The home page and its navigation are translated into every language.
    translated: LOCALE_CODES,
  });
}

/** Home page — section order follows docs/design/DESIGN.md §4. Fully translated. */
export default async function HomePage() {
  const { locale, info, t } = await getI18n();
  const home = homeContent(t);
  // Structured data stays English-only (one entity graph); the English page carries it.
  const structuredData =
    locale === "en" ? [websiteJsonLd(), organizationJsonLd(), melaEventJsonLd()].filter(Boolean) : [];
  return (
    <>
      {structuredData.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <TranslationReviewNote />
      {/* Page scroll progress (CSS scroll timeline; absent without support or with reduced motion). */}
      <div aria-hidden="true" className="mm-progress" />
      <HeroSection hero={home.hero} />
      <QuickAccess items={home.quickAccess} label={t.home.quickAccessLabel} />
      <MelaCountdown t={t} intl={info.intl} plan={home.planVisit} />
      <WorldsSection intro={home.worldsIntro} worlds={home.worlds} listLabel={t.chrome.worldsOfMela} />
      <InterestBand
        interests={home.interests}
        titleStart={t.home.interests.titleStart}
        titleEnd={t.home.interests.titleEnd}
      />
      <DayAtTheMela day={home.day} />
      <div className="pt-10 md:pt-14">
        <FeatureTrio home={home} t={t.home} intl={info.intl} />
      </div>
      <PlanVisitStrip plan={home.planVisit} />
      <ClosingBanner banner={home.closingBanner} />
    </>
  );
}
