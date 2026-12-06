import { Suspense } from "react";
import {
  BookOpen01Icon,
  Calendar03Icon,
  Home01Icon,
  MapsLocation01Icon,
  AlertCircleIcon,
} from "@hugeicons/core-free-icons";
import { BottomTabsLive } from "./bottom-tabs-live";
import { BottomTabsView, type Tab } from "./bottom-tabs-view";
import type { SectionKey } from "@/lib/content/sections";
import { getI18n } from "@/lib/i18n/server";

/**
 * One list for the mobile bottom bar. Only built pages; Help is always reachable in one tap.
 * Map replaced Places (owner decision 2026-12-06): Places stays one tap away from the map and
 * menu, and the Map tab is highlighted on place pages too. Labels are the short section names
 * in the page language (`key`); "home" is the Home tab.
 */
const bottomTabs: (Omit<Tab, "label"> & { key: SectionKey | "home" })[] = [
  { key: "home", href: "/", icon: Home01Icon },
  { key: "snan", href: "/snan-dates", icon: Calendar03Icon },
  { key: "map", href: "/map", icon: MapsLocation01Icon, also: ["/places"] },
  { key: "handbook", href: "/guides", icon: BookOpen01Icon },
  { key: "safety", href: "/help", icon: AlertCircleIcon, emphasis: true },
];

/**
 * Fixed bottom tab bar on phones and tablets (< 1024 px). The static shell shows it without a
 * highlighted tab; the live version fills in the active tab after hydration (no layout shift).
 */
export async function BottomTabs() {
  const { t } = await getI18n();
  const tabs: Tab[] = bottomTabs.map(({ key, ...tab }) => ({
    ...tab,
    label: key === "home" ? t.chrome.home : t.sections[key].short,
  }));
  return (
    <Suspense fallback={<BottomTabsView tabs={tabs} active={null} label={t.chrome.quickLinks} />}>
      <BottomTabsLive tabs={tabs} label={t.chrome.quickLinks} />
    </Suspense>
  );
}
