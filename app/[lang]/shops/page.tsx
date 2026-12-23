import type { Metadata } from "next";
import { Suspense } from "react";
import { Search01Icon, Store01Icon } from "@hugeicons/core-free-icons";
import { Breadcrumbs } from "@/components/guide/guide-article";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import Link from "@/components/i18n/link";
import { ShopCard } from "@/components/shops/shop-card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { localizeHref } from "@/lib/i18n/paths";
import { getLocale } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { shopLabels, shopLang, type ShopLang } from "@/lib/shops/labels";
import { loadDirectory } from "@/lib/shops/load";
import { PAGE_SIZE } from "@/lib/shops/service";

const SHOP_LOCALES = ["en", "hi"] as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = shopLabels[shopLang(locale)];
  return pageMetadata({ title: t.metaTitle, description: t.metaDescription, path: "/shops", lang: locale, translated: SHOP_LOCALES });
}

type Search = { category?: string | string[]; q?: string | string[]; page?: string | string[] };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ShopsPage({ searchParams }: PageProps<"/[lang]/shops">) {
  const locale = await getLocale();
  const lang = shopLang(locale);
  const t = shopLabels[lang];
  const crumbs = [
    { label: "Home", href: "/" },
    { label: shopLabels[lang].section, href: "/shops" },
  ];
  return (
    <ContentInLanguages available={SHOP_LOCALES}>
      <div className="container-mela py-8 md:py-12">
        <Breadcrumbs crumbs={crumbs} />
        <header className="mt-4 max-w-3xl">
          <Eyebrow>{t.section}</Eyebrow>
          <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold text-ink">{t.title}</h1>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">{t.lead}</p>
          <p className="mt-3 text-sm text-ink-muted">{t.noAdvance}</p>
        </header>
        <Suspense fallback={<DirectorySkeleton />}>
          <Directory searchParams={searchParams as Promise<Search>} lang={lang} action={localizeHref("/shops", locale)} />
        </Suspense>
        <JoinBand lang={lang} />
      </div>
    </ContentInLanguages>
  );
}

async function Directory({ searchParams, lang, action }: { searchParams: Promise<Search>; lang: ShopLang; action: string }) {
  const t = shopLabels[lang];
  const sp = await searchParams;
  const category = one(sp.category);
  const q = one(sp.q)?.slice(0, 60) ?? "";
  const page = Math.min(200, Math.max(1, Number.parseInt(one(sp.page) ?? "1", 10) || 1));
  const safeCategory = category && /^[a-z0-9-]{2,40}$/.test(category) ? category : undefined;
  const result = await loadDirectory({ category: safeCategory, q, page });

  if (result.kind !== "ok") {
    return (
      <p role="status" className="mt-10 rounded-xl border border-line bg-sand p-5 text-ink">
        {result.kind === "off" ? t.off : t.unavailable}
      </p>
    );
  }
  const { categories, shops, total } = result.data;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const href = (p: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries({ category: safeCategory, q: q || undefined, ...p })) if (v !== undefined && v !== "") params.set(k, String(v));
    const s = params.toString();
    return s ? `/shops?${s}` : "/shops";
  };
  const anyShops = categories.some((c) => c.shopCount > 0);

  return (
    <div className="mt-8">
      {/* Plain GET form: works without JavaScript, keeps the search in the URL. */}
      <form role="search" action={action} method="get" className="flex max-w-2xl gap-2">
        {safeCategory ? <input type="hidden" name="category" value={safeCategory} /> : null}
        <label className="sr-only" htmlFor="shop-q">{t.searchLabel}</label>
        <input
          id="shop-q"
          name="q"
          type="search"
          defaultValue={q}
          maxLength={60}
          placeholder={t.searchPlaceholder}
          className="min-h-11 min-w-0 flex-1 rounded-lg border border-line bg-paper-raised px-3 text-base text-ink"
        />
        <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-4 text-sm font-medium text-white hover:bg-forest-deep">
          <Icon icon={Search01Icon} size={18} />
          <span>{t.search}</span>
        </button>
      </form>

      <nav aria-label={lang === "hi" ? "श्रेणियाँ" : "Categories"} className="mt-5 -mx-4 overflow-x-auto px-4">
        <ul className="flex gap-2 pb-2 sm:flex-wrap">
          <li>
            <Link href={href({ category: undefined, page: undefined })} aria-current={!safeCategory ? "page" : undefined}
              className={`inline-flex min-h-10 items-center whitespace-nowrap rounded-lg border px-4 text-sm ${!safeCategory ? "border-forest bg-forest text-white" : "border-line bg-paper-raised text-ink hover:border-saffron-icon"}`}>
              {t.all}
            </Link>
          </li>
          {categories.map((c) => {
            const active = c.slug === safeCategory;
            return (
              <li key={c.slug}>
                <Link href={href({ category: c.slug, page: undefined })} aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border px-4 text-sm ${active ? "border-forest bg-forest text-white" : "border-line bg-paper-raised text-ink hover:border-saffron-icon"}`}>
                  {lang === "hi" ? c.nameHi : c.nameEn}
                  <span className={active ? "text-white/80" : "text-ink-subtle"}>{c.shopCount}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <p className="mt-4 text-sm text-ink-muted" aria-live="polite">{t.results(total)}</p>

      {shops.length === 0 ? (
        <p className="mt-6 rounded-xl border border-line bg-sand p-5 text-ink">{anyShops ? t.none : t.empty}</p>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shops.map((s) => (
            <li key={s.slug}><ShopCard shop={s} lang={lang} /></li>
          ))}
        </ul>
      )}

      {pages > 1 ? (
        <nav aria-label={t.page(page, pages)} className="mt-8 flex items-center justify-between gap-3 text-sm">
          {page > 1 ? <Link href={href({ page: page - 1 })} className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 text-ink hover:border-saffron-icon">{t.prev}</Link> : <span />}
          <span className="text-ink-muted">{t.page(page, pages)}</span>
          {page < pages ? <Link href={href({ page: page + 1 })} className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 text-ink hover:border-saffron-icon">{t.next}</Link> : <span />}
        </nav>
      ) : null}
    </div>
  );
}

function DirectorySkeleton() {
  return (
    <div className="mt-8" aria-hidden="true">
      <div className="h-11 max-w-2xl rounded-lg bg-sand" />
      <div className="mt-5 flex gap-2">{[0, 1, 2, 3].map((i) => <div key={i} className="h-10 w-28 rounded-lg bg-sand" />)}</div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="h-44 rounded-xl bg-sand" />)}</div>
    </div>
  );
}

function JoinBand({ lang }: { lang: ShopLang }) {
  const t = shopLabels[lang];
  return (
    <section aria-labelledby="join-h" className="mt-14 flex flex-col gap-4 rounded-xl border border-line bg-paper-raised p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-3">
        <Icon icon={Store01Icon} size={28} className="mt-1 shrink-0 text-saffron-icon" />
        <div>
          <h2 id="join-h" className="font-serif text-xl font-bold text-ink">{t.forShopOwners}</h2>
          <p className="mt-1 text-sm text-ink-muted">{t.joinLead}</p>
        </div>
      </div>
      {/* The vendor pages (/vendor/join) are not built yet (G-45): a non-linked button, never a dead link. */}
      <span
        aria-disabled="true"
        className="inline-flex min-h-11 shrink-0 cursor-not-allowed flex-col items-center justify-center rounded-lg border border-line bg-sand px-5 text-sm font-medium text-ink-muted"
      >
        {t.joinCta}
        <span className="text-xs font-normal">{t.joinSoon}</span>
      </span>
    </section>
  );
}
