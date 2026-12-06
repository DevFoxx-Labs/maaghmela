"use client";

import { useRef, useState } from "react";
import { Cancel01Icon, GlobeIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { format } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locales";
import { rememberLocale } from "@/lib/i18n/remember-locale";
import { switchLocalePath } from "@/lib/i18n/paths";

type Language = { code: Locale; native: string; english: string; dir: "ltr" | "rtl" };
type Strings = { button: string; title: string; intro: string; close: string; current: string };

/**
 * Header language switcher (DESIGN.md §2.2): a globe button that opens a native modal <dialog>
 * listing every language in its own script. Choosing one remembers it in the `mm_lang` cookie
 * (strictly necessary: the visitor asked for it; Cookie Policy) and opens the same page in that
 * language. The links are built only when the dialog opens, from the browser's own URL, so the
 * server render never depends on the path (no hydration mismatch behind the proxy rewrite).
 */
export function LanguageSwitcher({
  current,
  languages,
  strings: t,
}: {
  current: Locale;
  languages: Language[];
  strings: Strings;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [path, setPath] = useState<string | null>(null);
  const currentLang = languages.find((l) => l.code === current)!;

  const open = () => {
    setPath(window.location.pathname + window.location.search);
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();

  const hrefFor = (code: Locale) => {
    if (!path) return undefined;
    const [pathname, search = ""] = path.split("?");
    return switchLocalePath(pathname, code) + (search ? `?${search}` : "");
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={format(t.button, { language: currentLang.native })}
        className="flex h-11 items-center gap-1.5 rounded-full px-2 text-sm font-medium text-ink hover:bg-sand"
      >
        <Icon icon={GlobeIcon} size={20} />
        <span aria-hidden="true" className="hidden max-w-[7rem] truncate sm:inline">
          {currentLang.native}
        </span>
      </button>

      <dialog
        ref={ref}
        aria-labelledby="language-title"
        className="m-auto max-h-[min(90dvh,40rem)] w-[min(40rem,calc(100vw-1.5rem))] overflow-hidden rounded-xl border border-line bg-paper-raised p-0 text-ink backdrop:bg-black/50"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="flex max-h-[inherit] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
            <div>
              <h2 id="language-title" className="font-serif text-xl font-bold">
                {t.title}
              </h2>
              <p className="mt-1 text-sm text-ink-muted">{t.intro}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={t.close}
              className="-me-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-sand"
            >
              <Icon icon={Cancel01Icon} size={20} />
            </button>
          </div>

          {/* Only the body scrolls. Plain <a>: a full load picks up the new <html lang> and fonts. */}
          <ul className="grid flex-1 grid-cols-2 gap-2 overflow-y-auto px-5 py-4 sm:grid-cols-3">
            {languages.map((l) => {
              const isCurrent = l.code === current;
              return (
                <li key={l.code}>
                  <a
                    href={hrefFor(l.code)}
                    hrefLang={l.code}
                    lang={l.code}
                    dir={l.dir}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => rememberLocale(l.code)}
                    className={`flex min-h-14 items-center justify-between gap-2 rounded-lg border px-3 py-2 hover:bg-sand ${
                      isCurrent ? "border-forest bg-sand" : "border-line"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug">{l.native}</span>
                      <span lang="en" dir="ltr" className="block text-xs text-ink-subtle">
                        {l.english}
                      </span>
                    </span>
                    {isCurrent && (
                      <span className="shrink-0 text-forest dark:text-saffron-text">
                        <Icon icon={Tick02Icon} size={18} />
                        <span className="sr-only">{t.current}</span>
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </dialog>
    </>
  );
}
