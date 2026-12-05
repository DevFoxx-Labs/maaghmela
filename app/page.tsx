import { HeroSection } from "@/components/home/hero-section";
import { QuickAccess } from "@/components/home/quick-access";
import { WorldsSection } from "@/components/home/worlds-section";
import { InterestBand } from "@/components/home/interest-band";
import { FeatureTrio } from "@/components/home/feature-trio";
import { PlanVisitStrip } from "@/components/home/plan-visit-strip";
import { ClosingBanner } from "@/components/home/closing-banner";

/** Home page — section order follows docs/design/DESIGN.md §4. */
export default function HomePage() {
  return (
    <>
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
