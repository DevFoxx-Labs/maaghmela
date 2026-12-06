"use client";

import { usePathname } from "next/navigation";
import { activeTabHref } from "@/lib/nav";
import { stripLocale } from "@/lib/i18n/paths";
import { BottomTabsView, type Tab } from "./bottom-tabs-view";

/**
 * Highlights the current tab. Must be rendered inside <Suspense> (Cache Components).
 * The language prefix is removed first: the server sees `/en/map` after the proxy rewrite while
 * the browser sees `/map`, and both must give the same answer (no hydration mismatch).
 */
export function BottomTabsLive({ tabs, label }: { tabs: Tab[]; label: string }) {
  const pathname = usePathname();
  return <BottomTabsView tabs={tabs} active={activeTabHref(tabs, pathname ? stripLocale(pathname) : pathname)} label={label} />;
}
