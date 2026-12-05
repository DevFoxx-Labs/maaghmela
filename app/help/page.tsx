import type { Metadata } from "next";
import { GuideArticle } from "@/components/guide/guide-article";
import { helpGuide } from "@/lib/content/help";
import { HelplineList } from "@/components/help/helpline-list";
import { ShareLocationButton } from "@/components/help/share-location-button";
import { SupportContact } from "@/components/site/support-contact";

const guide = helpGuide;

export const metadata: Metadata = {
  title: guide.metaTitle,
  description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: { title: guide.metaTitle, description: guide.description, url: guide.path },
};

export default function HelpPage() {
  const slots = {
    helplines: (
      <>
        <HelplineList />
        {/* Hidden until SUPPORT_PHONE / SUPPORT_WHATSAPP is set. */}
        <SupportContact />
      </>
    ),
    "share-location": <ShareLocationButton />,
  };
  return <GuideArticle guide={guide} slots={slots} />;
}
