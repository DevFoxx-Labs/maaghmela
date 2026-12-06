"use client";

import Link from "next/link";
import { useRef } from "react";
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";

type NavItem = { label: string; href: string };

/** Full-height menu for < 1024 px, built on the native modal <dialog> (focus trap + Esc for free). */
export function MobileNav({
  items,
  discover,
  essentials,
}: {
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
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className="grid size-11 place-items-center rounded-full text-ink hover:bg-sand lg:hidden"
      >
        <Icon icon={Menu01Icon} size={24} />
      </button>

      <dialog
        ref={ref}
        aria-label="Main menu"
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,100vw)] bg-paper p-0 text-ink backdrop:bg-black/50"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="font-serif text-lg font-bold">Menu</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="grid size-11 place-items-center rounded-full hover:bg-sand"
            >
              <Icon icon={Cancel01Icon} size={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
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
            <p className="eyebrow mb-2 text-saffron-text">Discover</p>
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
          </nav>
        </div>
      </dialog>
    </>
  );
}
