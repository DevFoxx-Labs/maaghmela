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
import { sections } from "@/lib/content/sections";

/**
 * One list for the mobile bottom bar. Only built pages; Help is always reachable in one tap.
 * Map replaced Places (owner decision 2026-12-06): Places stays one tap away from the map and the
 * menu, and the Map tab is highlighted on place pages too.
 */
export const bottomTabs: Tab[] = [
  { label: "Home", href: "/", icon: Home01Icon },
  { label: sections.snan.short, href: "/snan-dates", icon: Calendar03Icon },
  { label: sections.map.short, href: "/map", icon: MapsLocation01Icon, also: ["/places"] },
  { label: sections.handbook.short, href: "/guides", icon: BookOpen01Icon },
  { label: sections.safety.short, href: "/help", icon: AlertCircleIcon, emphasis: true },
];

/**
 * Fixed bottom tab bar on phones and tablets (< 1024 px). The static shell shows it without a
 * highlighted tab; the live version fills in the active tab after hydration (no layout shift).
 */
export function BottomTabs() {
  return (
    <Suspense fallback={<BottomTabsView tabs={bottomTabs} active={null} />}>
      <BottomTabsLive tabs={bottomTabs} />
    </Suspense>
  );
}
