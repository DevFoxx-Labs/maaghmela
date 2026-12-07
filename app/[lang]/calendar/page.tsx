import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { GuideArticle } from "@/components/guide/guide-article";
import { guidePhotos } from "@/lib/content/photos";
import { calendarGuide } from "@/lib/content/mela-calendar";
import { SnanTable } from "@/components/snan/snan-table";
import { getSnanDays } from "@/lib/content/snan";
import { melaEventJsonLd } from "@/lib/snan-calendar";

const guide = calendarGuide;

export async function generateMetadata(): Promise<Metadata> {
  return guideMetadata(guide, await getLocale());
}

export default function CalendarPage() {
  // Only the whole-Mela Event (official start/end). Snan-day Events stay on /snan-dates and only once official.
  const mela = melaEventJsonLd();
  return (
    <GuideArticle
      guide={guide}
      photo={guidePhotos[guide.path]}
      slots={{ "snan-table": <SnanTable days={getSnanDays()} /> }}
      structuredData={mela ? [mela] : []}
    />
  );
}
