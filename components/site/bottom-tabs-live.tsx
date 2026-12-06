"use client";

import { usePathname } from "next/navigation";
import { activeTabHref } from "@/lib/nav";
import { BottomTabsView, type Tab } from "./bottom-tabs-view";

/** Highlights the current tab. Must be rendered inside <Suspense> (Cache Components). */
export function BottomTabsLive({ tabs }: { tabs: Tab[] }) {
  const pathname = usePathname();
  return <BottomTabsView tabs={tabs} active={activeTabHref(tabs, pathname)} />;
}
