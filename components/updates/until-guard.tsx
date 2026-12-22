"use client";

import { useSyncExternalStore, type ReactNode } from "react";

/** Re-check every 30 s while the page is open. */
function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}

/**
 * Shows `children` until `until` (ms since 1970) on the PHONE's clock, then `fallback`.
 * The server already leaves out ended updates, but a page saved for offline use or held in the
 * browser cache can be older: this makes sure an ended alert never stays up there either.
 * The server render always shows `children`, so nothing shifts while the page loads.
 */
export function UntilGuard({ until, children, fallback = null }: { until: number; children: ReactNode; fallback?: ReactNode }) {
  const ended = useSyncExternalStore(
    subscribe,
    () => Date.now() >= until,
    () => false,
  );
  return ended ? fallback : children;
}
