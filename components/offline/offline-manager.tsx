"use client";

import { useEffect, useState } from "react";
import { CallIcon, WifiDisconnected01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { format } from "@/lib/i18n/format";
import { sendToWorker, swSupported } from "./sw-client";
import { SW_PATH } from "@/lib/offline/paths";

export type OfflineStrings = { banner: string; bannerSaved: string };

/**
 * Registers the offline service worker after the page has loaded and is idle (no cost to
 * LCP/INP), asks it to save the essential pack in this language, and shows an honest banner
 * when the visitor is offline or the page came from the saved copy. Implementation plan WP-01.
 */
export function OfflineManager({
  locale,
  dateLocale,
  essentials,
  strings,
}: {
  locale: string;
  dateLocale: string;
  essentials: string[];
  strings: OfflineStrings;
}) {
  const [offline, setOffline] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    if (!swSupported()) return;
    let cancelled = false;

    const start = async () => {
      try {
        await navigator.serviceWorker.register(SW_PATH, { scope: "/", updateViaCache: "none" });
      } catch {
        return; // e.g. blocked by the browser: the site still works online.
      }
      if (cancelled) return;
      // Was this page served from the saved copy?
      await sendToWorker({ type: "status" }, (r) => {
        if (r.type === "status" && r.fromCache && !cancelled) setSavedAt(r.savedAt);
      });
      // Files this page already loaded, so the offline copy can draw it the same way.
      const assets = performance
        .getEntriesByType("resource")
        .map((e) => new URL(e.name).pathname)
        .filter((p) => p.startsWith("/_next/static/"));
      await sendToWorker({ type: "precache", pages: essentials, assets, locale }, () => {});
    };

    const idle = (fn: () => void) =>
      typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(fn, { timeout: 5000 }) : globalThis.setTimeout(fn, 2000);
    const onLoad = () => idle(() => void start());
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, [essentials, locale]);

  if (!offline && !savedAt) return null;

  let text = strings.banner;
  if (savedAt) {
    const d = new Date(savedAt);
    if (!Number.isNaN(d.getTime())) {
      const date = new Intl.DateTimeFormat(dateLocale, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(d);
      text = format(strings.bannerSaved, { date });
    }
  }

  // A fixed overlay above the mobile tab bar: it never pushes the page (no layout shift).
  return (
    <div
      role="status"
      className="fixed inset-x-2 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-xl items-center gap-3 rounded-xl border border-line bg-ink px-4 py-3 text-sm text-paper shadow-xl lg:bottom-4"
    >
      <Icon icon={WifiDisconnected01Icon} size={20} className="shrink-0" />
      <span className="min-w-0 flex-1">{text}</span>
      <a
        href="tel:112"
        className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg bg-maroon px-3 font-semibold text-white"
      >
        <Icon icon={CallIcon} size={16} />
        112
      </a>
    </div>
  );
}
