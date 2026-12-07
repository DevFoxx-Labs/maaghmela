import type { Metadata } from "next";
import { Suspense } from "react";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { Breadcrumbs } from "@/components/guide/guide-article";
import { SearchForm, SiteSearch } from "@/components/search/site-search";
import { getLocale } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { buildSearchIndex } from "@/lib/search";

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...pageMetadata({
      title: "Search",
      description: "Search the Magh Mela guide: sacred sites, snan days, akharas, people, stories and practical guides for your visit to Prayagraj.",
      path: "/search",
      lang: await getLocale(),
    }),
    // Search results are not pages of their own: keep them out of the index, follow the links.
    robots: { index: false, follow: true },
  };
}

const SUGGESTED = ["/snan-dates", "/guides/getting-there", "/discover/kalpvas", "/places/triveni-sangam", "/guides/stay", "/help"];

/**
 * Site search. The page is static: the index is built here at build time and the query
 * (`?q=`) is read and matched in the browser (components/search/site-search.tsx).
 */
export default function SearchPage() {
  const index = buildSearchIndex();
  const suggestions = SUGGESTED.flatMap((href) => index.filter((e) => e.href === href));
  return (
    <ContentInLanguages>
      <div className="container-mela py-8 md:py-12">
        <Breadcrumbs
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Search", href: "/search" },
          ]}
        />
        <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold text-ink">Search</h1>
        {/* The query is only known in the browser; the fallback is the server HTML (no-JS view). */}
        <Suspense
          fallback={
            <>
              <SearchForm />
              <noscript>
                <p className="mt-6 text-ink-muted">Search needs JavaScript. You can browse the sections from the menu instead.</p>
              </noscript>
            </>
          }
        >
          <SiteSearch index={index} suggestions={suggestions} />
        </Suspense>
      </div>
    </ContentInLanguages>
  );
}
