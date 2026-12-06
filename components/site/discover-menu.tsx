"use client";

import Link from "@/components/i18n/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";

type Item = { label: string; href: string; description?: string };

type DiscoverMenuProps = { label: string; worldsTitle: string; interestsTitle: string; worlds: Item[]; interests: Item[] };

/** "Discover ▾" disclosure menu: Esc and outside-click close it, focus returns to the button. */
export function DiscoverMenu({ label, worldsTitle, interestsTitle, worlds, interests }: DiscoverMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 items-center gap-1 text-sm font-medium whitespace-nowrap text-ink hover:text-saffron-text xl:text-[0.9375rem]"
      >
        {label}
        <Icon
          icon={ArrowDown01Icon}
          size={16}
          className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-1/2 z-50 mt-2 w-[min(40rem,90vw)] -translate-x-1/2 rounded-xl border border-line bg-paper-raised p-6 shadow-[0_16px_40px_-16px_rgb(43_26_18/0.35)]"
      >
        <div className="grid grid-cols-2 gap-8">
          <MenuColumn title={worldsTitle} items={worlds} onNavigate={() => setOpen(false)} />
          <MenuColumn title={interestsTitle} items={interests} onNavigate={() => setOpen(false)} />
        </div>
      </div>
    </div>
  );
}

function MenuColumn({
  title,
  items,
  onNavigate,
}: {
  title: string;
  items: Item[];
  onNavigate: () => void;
}) {
  return (
    <div>
      <p className="eyebrow mb-3 text-saffron-text">{title}</p>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              className="block rounded-lg px-3 py-2 hover:bg-sand"
            >
              <span className="block font-serif text-base font-bold text-ink">{item.label}</span>
              {item.description && (
                <span className="block text-sm text-ink-muted">{item.description}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
