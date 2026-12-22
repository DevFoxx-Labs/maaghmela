import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { GuideArticle } from "@/components/guide/guide-article";
import { guidePhotos } from "@/lib/content/photos";
import { helpGuide } from "@/lib/content/help";
import { guideLocales, localizedGuide } from "@/lib/content/guide-i18n";
import { HelplineList } from "@/components/help/helpline-list";
import { ShareLocationButton, SHARE_LOCATION_EN, SHARE_LOCATION_HI } from "@/components/help/share-location-button";
import { ReportRouter } from "@/components/help/report-router";
import { SupportContact } from "@/components/site/support-contact";
import { UrgentBanner } from "@/components/updates/urgent-banner";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { guide } = localizedGuide(helpGuide, lang);
  return guideMetadata(guide, lang, guideLocales(helpGuide.path));
}

export default async function HelpPage() {
  const lang = await getLocale();
  // English and Hindi text (WP-04); other languages show English with a note.
  const { guide, contentLocale } = localizedGuide(helpGuide, lang);
  const ui = contentLocale === "hi" ? "hi" : "en";
  const slots = {
    helplines: (
      <>
        <HelplineList lang={ui} />
        {/* Hidden until SUPPORT_PHONE / SUPPORT_WHATSAPP is set. */}
        <SupportContact />
      </>
    ),
    "report-router": <ReportRouter lang={ui} />,
    "share-location": <ShareLocationButton strings={ui === "hi" ? SHARE_LOCATION_HI : SHARE_LOCATION_EN} />,
  };
  return (
    <GuideArticle
      guide={guide}
      slots={slots}
      photo={guidePhotos[helpGuide.path]}
      contentLocale={contentLocale}
      available={guideLocales(helpGuide.path)}
      notice={<UrgentBanner lang={ui} className="mt-4" />}
    />
  );
}
