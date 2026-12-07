"use client";

import Link from "@/components/i18n/link";
import { useRef } from "react";
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { ThemeToggle } from "./theme-toggle";

type NavItem = { label: string; href: string };

/** Full-height menu for < 1024 px, built on the native modal <dialog> (focus trap + Esc for free). */
type Strings = { open: string; close: string; title: string; dialog: string; nav: string; discover: string; darkTheme: string };

export function MobileNav({
  strings: t,
  items,
  discover,
  essentials,
}: {
  strings: Strings;
  items: NavItem[];
  discover: NavItem[];
  /** Pinned first: the links a pilgrim needs fastest (snan calendar, safety desk). */
  essentials: NavItem[];
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label={t.open}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className="grid size-11 place-items-center rounded-full text-ink hover:bg-sand lg:hidden"
      >
        <Icon icon={Menu01Icon} size={24} />
      </button>

      <dialog
        ref={ref}
        aria-label={t.dialog}
        className="m-0 ms-auto h-dvh max-h-none w-[min(22rem,100vw)] bg-paper p-0 text-ink backdrop:bg-black/50"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="font-serif text-lg font-bold">{t.title}</span>
            <button
              type="button"
              aria-label={t.close}
              onClick={close}
              className="grid size-11 place-items-center rounded-full hover:bg-sand"
            >
              <Icon icon={Cancel01Icon} size={22} />
            </button>
          </div>
          <nav aria-label={t.nav} className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="mb-6 grid grid-cols-2 gap-2">
              {essentials.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex min-h-12 items-center rounded-xl border border-line bg-paper-raised px-3 py-2 text-sm font-semibold leading-snug hover:bg-sand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow mb-2 text-saffron-text">{t.discover}</p>
            <ul className="mb-6 space-y-0.5">
              {discover.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={close} className="block rounded-lg px-3 py-2.5 hover:bg-sand">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-0.5 border-t border-line pt-4">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="block rounded-lg px-3 py-2.5 font-serif text-lg font-bold hover:bg-sand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Below 400 px the header has no room for the theme button (site-header.tsx), so it lives here. */}
            <div className="mt-4 border-t border-line pt-4 min-[400px]:hidden">
              <ThemeToggle label={t.darkTheme} variant="row" />
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
