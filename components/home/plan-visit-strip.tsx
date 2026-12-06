import type { CSSProperties } from "react";
import Link from "@/components/i18n/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import type { HomeContent } from "@/lib/content/home";
import { SplitWords } from "@/components/ui/split-words";

/** "Plan Your Visit" strip (DESIGN.md §4.7). */
export function PlanVisitStrip({ plan: planVisit }: { plan: HomeContent["planVisit"] }) {
  return (
    <section aria-labelledby="plan-title" className="container-mela pb-10 md:pb-12">
      <div className="flex flex-col gap-6 border-t border-line pt-8 xl:flex-row xl:items-center xl:gap-0 xl:pt-6">
        <div className="xl:w-60 xl:shrink-0 xl:border-e xl:border-line xl:pe-6">
          <h2 id="plan-title" className="font-serif text-[1.75rem] leading-tight font-bold text-ink">
            <SplitWords text={planVisit.title} />
          </h2>
          <p className="mt-1 text-[0.8125rem] leading-snug text-ink-muted">{planVisit.body}</p>
        </div>

        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:flex xl:flex-1 xl:gap-0">
          {planVisit.items.map((item, i) => (
            <li
              key={item.href}
              style={{ "--i": i } as CSSProperties}
              className="mm-rise xl:flex-1 xl:border-e xl:border-line xl:last:border-e-0">
              <Link
                href={item.href}
                className="group flex min-h-16 items-center gap-3 rounded-lg px-2 py-2 hover:bg-sand xl:justify-center xl:rounded-none xl:px-5"
              >
                <span className="mm-pop text-saffron-icon">
                  <Icon icon={item.icon} size={30} />
                </span>
                <span>
                  <span className="block text-[0.9375rem] font-semibold text-ink group-hover:underline">
                    {item.title}
                  </span>
                  <span className="block text-[0.8125rem] text-ink-muted">{item.body}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <ButtonLink href={planVisit.cta.href} className="mm-shine w-full sm:w-auto sm:self-start xl:ms-6 xl:self-center">
          {planVisit.cta.label}
        </ButtonLink>
      </div>
    </section>
  );
}
