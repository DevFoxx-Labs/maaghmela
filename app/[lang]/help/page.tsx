import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { GuideArticle } from "@/components/guide/guide-article";
import { guidePhotos } from "@/lib/content/photos";
import { helpGuide } from "@/lib/content/help";
import { HelplineList } from "@/components/help/helpline-list";
import { ShareLocationButton } from "@/components/help/share-location-button";
import { ReportRouter } from "@/components/help/report-router";
import { SupportContact } from "@/components/site/support-contact";

const guide = helpGuide;

export async function generateMetadata(): Promise<Metadata> {
  return guideMetadata(guide, await getLocale());
}

export default function HelpPage() {
  const slots = {
    helplines: (
      <>
        <HelplineList />
        {/* Hidden until SUPPORT_PHONE / SUPPORT_WHATSAPP is set. */}
        <SupportContact />
      </>
    ),
    "report-router": <ReportRouter />,
    "share-location": <ShareLocationButton />,
  };
  return <GuideArticle guide={guide} slots={slots} photo={guidePhotos[guide.path]} />;
}
