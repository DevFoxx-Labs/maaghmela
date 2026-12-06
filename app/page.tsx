import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { QuickAccess } from "@/components/home/quick-access";
import { WorldsSection } from "@/components/home/worlds-section";
import { InterestBand } from "@/components/home/interest-band";
import { FeatureTrio } from "@/components/home/feature-trio";
import { PlanVisitStrip } from "@/components/home/plan-visit-strip";
import { ClosingBanner } from "@/components/home/closing-banner";
import { JsonLd } from "@/components/guide/json-ld";
import { melaEdition } from "@/lib/content/edition";
import { melaEventJsonLd } from "@/lib/snan-calendar";
import { organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";

const year = melaEdition.year;

export const metadata: Metadata = pageMetadata({
  title: `Magh Mela ${year} Prayagraj: Snan Dates, Places & Visitor Guide`,
  absoluteTitle: true,
  description: `Plan your Magh Mela ${year} visit to Triveni Sangam, Prayagraj: main snan dates, Kalpvas, places to visit, how to reach, safety tips and emergency help.`,
  path: "/",
});

/** Home page — section order follows docs/design/DESIGN.md §4. */
export default function HomePage() {
  const structuredData = [websiteJsonLd(), organizationJsonLd(), melaEventJsonLd()].filter(Boolean);
  return (
    <>
      {structuredData.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <HeroSection />
      <QuickAccess />
      <WorldsSection />
      <InterestBand />
      <div className="pt-10 md:pt-14">
        <FeatureTrio />
      </div>
      <PlanVisitStrip />
      <ClosingBanner />
    </>
  );
}
