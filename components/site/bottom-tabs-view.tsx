import Link from "@/components/i18n/link";
import type { IconSvgElement } from "@hugeicons/react";
import { Icon } from "@/components/ui/icon";

export type Tab = {
  label: string;
  href: string;
  icon: IconSvgElement;
  emphasis?: boolean;
  /** Other sections this tab is highlighted for. */
  also?: readonly string[];
};

/** Presentational bottom bar (< 1024 px). Used by the static fallback and the live version. */
export function BottomTabsView({ tabs, active, label }: { tabs: Tab[]; active: string | null; label: string }) {
  return (
    <nav
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur supports-[backdrop-filter]:bg-paper/85 lg:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-xl" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
        {tabs.map((t) => {
          const isActive = active === t.href;
          return (
            <li key={t.href} className="min-w-0 overflow-hidden">
              <Link
                href={t.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-full min-w-0 flex-col items-center justify-center gap-0.5 text-[0.6875rem] font-medium ${
                  isActive ? "text-saffron-text" : t.emphasis ? "text-maroon dark:text-saffron-text" : "text-ink-muted"
                }`}
              >
                <Icon icon={t.icon} size={22} strokeWidth={isActive ? 2 : 1.5} />
                <span className="max-w-full truncate px-1">{t.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
