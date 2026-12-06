import type { CSSProperties } from "react";
import Link from "@/components/i18n/link";
import { Icon } from "@/components/ui/icon";
import type { HomeContent } from "@/lib/content/home";

/** Six quick links under the hero (DESIGN.md §4.3). */
export function QuickAccess({ items: quickAccess, label }: { items: HomeContent["quickAccess"]; label: string }) {
  return (
    <nav aria-label={label} className="container-mela">
      <ul className="grid grid-cols-3 border-b border-line md:grid-cols-6 md:border-b-0">
        {quickAccess.map((item, i) => (
          <li
            key={item.href}
            style={{ "--i": i } as CSSProperties}
            className={`mm-rise relative min-w-0 ${i < 3 ? "border-b border-line md:border-b-0" : ""} ${i % 3 !== 2 ? "border-e border-line" : ""} md:border-e-0 md:after:absolute md:after:top-1/2 md:after:end-0 md:after:h-12 md:after:w-px md:after:-translate-y-1/2 md:after:bg-line md:last:after:hidden`}
          >
            <Link
              href={item.href}
              className="group flex min-h-24 flex-col items-center justify-center gap-2 px-2 py-4 text-center md:min-h-28"
            >
              <span className="mm-icon-hop text-saffron-icon transition-[translate] duration-150 ease-mela group-hover:-translate-y-0.5">
                <Icon icon={item.icon} size={32} />
              </span>
              <span className="max-w-[8rem] font-serif [overflow-wrap:anywhere] text-[0.95rem] leading-tight font-bold text-ink decoration-saffron-icon decoration-2 underline-offset-4 group-hover:underline md:text-[1.0625rem]">
                {item.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
