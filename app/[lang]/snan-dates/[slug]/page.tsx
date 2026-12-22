import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalizedGuidePage, localizedGuideMetadata } from "@/components/guide/localized-guide-page";
import { snanPhotos } from "@/lib/content/photos";
import { snanDayGuide } from "@/lib/content/snan-day-guide";
import { getSnanDay, getSnanDays, snanDatesProvisional } from "@/lib/content/snan";
import { snanEventJsonLd } from "@/lib/snan-calendar";
import { SnanDateCard } from "@/components/snan/snan-date-card";
import { UrgentBanner } from "@/components/updates/urgent-banner";
import { snanPlanSlots } from "@/components/snan/snan-plan-official";

export function generateStaticParams() {
  return getSnanDays().map((d) => ({ slug: d.slug }));
}

/**
 * All six snan days are prerendered by generateStaticParams, so each page is fully static and
 * production prefetch loads it whole. Opting out of the dev-only instant check keeps `notFound()`
 * a real 404 for unknown slugs instead of moving the page behind a <Suspense> fallback.
 */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/snan-dates/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const day = getSnanDay(slug);
  if (!day) return {};
  return localizedGuideMetadata(snanDayGuide(day));
}

export default async function SnanDayPage({ params }: PageProps<"/[lang]/snan-dates/[slug]">) {
  const { slug } = await params;
  const day = getSnanDay(slug);
  if (!day) notFound();
  const guide = snanDayGuide(day);
  return (
    <LocalizedGuidePage
      guide={guide}
      photo={snanPhotos[day.slug]}
      slots={(lang) => ({ "snan-date": <SnanDateCard day={day} lang={lang} />, ...snanPlanSlots(day.slug, lang) })}
      notice={(lang) => <UrgentBanner lang={lang} className="mt-4" />}
      structuredData={day.date && !snanDatesProvisional() ? [snanEventJsonLd({ ...day, date: day.date })] : []}
    />
  );
}
