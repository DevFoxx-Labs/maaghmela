"use client";

import { useSearchParams } from "next/navigation";
import Link from "@/components/i18n/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { MAX_QUERY, searchEntries, type SearchEntry } from "@/lib/search-match";

/**
 * Results for `?q=`, matched in the browser against the index the page was built with.
 * Nothing is sent anywhere: the query is only read from the address bar.
 */
export function SiteSearch({ index, suggestions }: { index: SearchEntry[]; suggestions: SearchEntry[] }) {
  const q = (useSearchParams().get("q") ?? "").slice(0, MAX_QUERY).trim();
  const results = q ? searchEntries(index, q) : [];

  return (
    <>
      <SearchForm defaultValue={q} />
      <div aria-live="polite" className="mt-8">
        {q ? (
          <>
            <h2 className="font-serif text-2xl font-bold text-ink">
              {results.length === 0
                ? `No results for “${q}”`
                : `${results.length} ${results.length === 1 ? "result" : "results"} for “${q}”`}
            </h2>
            {results.length === 0 ? (
              <>
                <p className="mt-2 text-ink-muted">Try fewer words, another spelling, or one of these pages:</p>
                <ResultList entries={suggestions} />
              </>
            ) : (
              <ResultList entries={results} />
            )}
          </>
        ) : (
          <>
            <h2 className="font-serif text-2xl font-bold text-ink">Popular pages</h2>
            <ResultList entries={suggestions} />
          </>
        )}
      </div>
    </>
  );
}

/** Plain GET form to this same URL (keeps the language prefix); works without JavaScript. */
export function SearchForm({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <form method="get" role="search" className="mt-6 max-w-xl">
      <label htmlFor="site-search" className="sr-only">
        Search the site
      </label>
      <div className="flex h-12 items-center rounded-lg border border-line bg-paper-raised ps-4 pe-1 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-saffron-icon">
        <input
          // Re-mount when the query changes so the box shows the current search.
          key={defaultValue}
          id="site-search"
          name="q"
          type="search"
          defaultValue={defaultValue}
          maxLength={MAX_QUERY}
          autoComplete="off"
          enterKeyHint="search"
          placeholder="Search places, traditions, people…"
          className="h-full w-full min-w-0 bg-transparent text-ink placeholder:text-ink-subtle focus:outline-none"
        />
        <button type="submit" className="h-10 shrink-0 rounded-md bg-forest px-4 text-sm font-medium text-white hover:bg-forest-deep">
          Search
        </button>
      </div>
    </form>
  );
}

function ResultList({ entries }: { entries: SearchEntry[] }) {
  return (
    <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-paper-raised">
      {entries.map((e) => (
        <li key={e.href}>
          <Link href={e.href} className="group flex items-start justify-between gap-4 p-4 hover:bg-sand">
            <span className="min-w-0">
              <span className="eyebrow text-[0.6875rem] text-saffron-text">{e.kind}</span>
              <span className="mt-0.5 block font-serif text-lg leading-snug font-bold text-ink">{e.title}</span>
              <span className="mt-1 block text-sm text-ink-muted">{e.description}</span>
            </span>
            <Icon icon={ArrowRight01Icon} size={18} className="flip-rtl mt-6 shrink-0 text-saffron-icon" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
