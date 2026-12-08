import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Clock01Icon, LanguageSkillIcon, Location01Icon, MapsLocation01Icon, ShoppingBag01Icon } from "@hugeicons/core-free-icons";
import { Breadcrumbs, formatLongDate } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import Link from "@/components/i18n/link";
import { ReportShop } from "@/components/shops/report-shop";
import { ShopContact } from "@/components/shops/shop-contact";
import { VerificationBadge } from "@/components/shops/verification-badge";
import { Icon } from "@/components/ui/icon";
import { getLocale } from "@/lib/i18n/server";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { LANGUAGE_NAMES, shopLabels, shopLang, type ShopLang } from "@/lib/shops/labels";
import { loadShop } from "@/lib/shops/load";
import type { PublicShop } from "@/lib/shops/types";

const SHOP_LOCALES = ["en", "hi"] as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/shops/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const result = await loadShop(slug);
  if (result.kind !== "ok" || !result.data) return { title: shopLabels[shopLang(locale)].metaTitle, robots: { index: false, follow: true } };
  const s = result.data;
  const where = [s.sector, s.landmark].filter(Boolean).join(", ");
  return pageMetadata({
    title: `${s.name} — ${s.categoryEn}, Magh Mela`,
    description: `${s.categoryEn} at the Magh Mela, Prayagraj${where ? ` (${where})` : ""}. ${s.itemsText || s.description}`.slice(0, 160),
    path: `/shops/${s.slug}`,
    lang: locale,
    translated: SHOP_LOCALES,
  });
}

export default async function ShopPage({ params }: PageProps<"/[lang]/shops/[slug]">) {
  const locale = await getLocale();
  const lang = shopLang(locale);
  return (
    <ContentInLanguages available={SHOP_LOCALES}>
      <div className="container-mela py-8 md:py-12">
        <Suspense fallback={<div className="h-96 rounded-xl bg-sand" aria-hidden="true" />}>
          <ShopBody params={params} lang={lang} />
        </Suspense>
      </div>
    </ContentInLanguages>
  );
}

async function ShopBody({ params, lang }: { params: PageProps<"/[lang]/shops/[slug]">["params"]; lang: ShopLang }) {
  const t = shopLabels[lang];
  const { slug } = await params;
  const result = await loadShop(slug);
  if (result.kind === "off") notFound();
  if (result.kind === "error") return <p role="status" className="rounded-xl border border-line bg-sand p-5 text-ink">{t.unavailable}</p>;
  const shop = result.data;
  if (!shop) notFound();

  const crumbs = [
    { label: "Home", href: "/" },
    { label: shopLabels[lang].section, href: "/shops" },
    { label: shop.name, href: `/shops/${shop.slug}` },
  ];
  const where = [shop.sector, shop.landmark].filter(Boolean).join(" · ");

  return (
    <article>
      <JsonLd data={storeJsonLd(shop)} />
      <Breadcrumbs crumbs={crumbs} />
      <header className="mt-4 max-w-3xl">
        <Link href={`/shops?category=${shop.categorySlug}`} className="text-sm font-medium tracking-wide text-saffron-text uppercase hover:underline">
          {lang === "hi" ? shop.categoryHi : shop.categoryEn}
        </Link>
        <h1 className="mt-2 font-serif text-[clamp(2rem,4vw,2.75rem)] leading-[1.1] font-bold break-words text-ink">{shop.name}</h1>
        <div className="mt-3">
          <VerificationBadge level={shop.verificationLevel} on={shop.verifiedOn} lang={lang} />
        </div>
        <p className="mt-2 text-xs text-ink-subtle">{t.levelHelp}</p>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          {shop.description ? <p className="text-[1.0625rem] leading-relaxed whitespace-pre-line text-ink">{shop.description}</p> : null}
          <dl className="space-y-4">
            {shop.itemsText ? <Fact icon={ShoppingBag01Icon} term={t.sells}><span className="whitespace-pre-line">{shop.itemsText}</span></Fact> : null}
            {where ? <Fact icon={Location01Icon} term={t.where}>{where}</Fact> : null}
            {shop.hours ? <Fact icon={Clock01Icon} term={t.hours}>{shop.hours}</Fact> : null}
            {shop.languages.length ? (
              <Fact icon={LanguageSkillIcon} term={t.languages}>{shop.languages.map((l) => LANGUAGE_NAMES[l]?.[lang] ?? l).join(", ")}</Fact>
            ) : null}
          </dl>
          <p className="text-xs text-ink-subtle">{t.updated}: {formatLongDate(shop.updatedOn, lang === "hi" ? "hi-IN" : "en-IN")}</p>
        </div>

        <aside className="space-y-5 rounded-xl border border-line bg-paper-raised p-5 lg:sticky lg:top-24 lg:self-start">
          {shop.hasPhone ? (
            <ShopContact slug={shop.slug} whatsapp={shop.whatsapp} labels={{ showNumber: t.showNumber, call: t.call, whatsapp: t.whatsapp, unavailable: t.unavailable }} />
          ) : (
            <p className="text-sm text-ink-muted">{t.noPhone}</p>
          )}
          {shop.lat !== null && shop.lng !== null ? (
            <Link href={`/map?shop=${shop.slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline underline-offset-4">
              <Icon icon={MapsLocation01Icon} size={18} />
              {t.onMap}
            </Link>
          ) : null}
          <p className="rounded-lg bg-sand p-3 text-sm text-ink">{t.noAdvance}</p>
          <ReportShop slug={shop.slug} lang={lang} />
        </aside>
      </div>
    </article>
  );
}

function Fact({ icon, term, children }: { icon: Parameters<typeof Icon>[0]["icon"]; term: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <Icon icon={icon} size={20} className="mt-0.5 shrink-0 text-saffron-icon" />
      <div className="min-w-0">
        <dt className="text-sm font-medium text-ink-muted">{term}</dt>
        <dd className="break-words text-ink">{children}</dd>
      </div>
    </div>
  );
}

/** Store schema with only the facts we hold. No phone (shown only on tap), no geo, no ratings. */
function storeJsonLd(s: PublicShop) {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: s.name,
    description: s.itemsText || s.description || undefined,
    url: absoluteUrl(`/shops/${s.slug}`),
    address: {
      "@type": "PostalAddress",
      streetAddress: [s.sector, s.landmark].filter(Boolean).join(", ") || undefined,
      addressLocality: "Prayagraj",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
  };
}
