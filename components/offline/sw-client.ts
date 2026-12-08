"use client";

/**
 * Talks to the offline service worker (public/sw.js) with a MessageChannel, so each request
 * gets its own replies. Browser-only. See docs/features/offline-mode.md.
 */
export type SwReply =
  | { type: "status"; fromCache: boolean; savedAt: string | null }
  | { type: "precache-done"; saved: number; failed: number }
  | { type: "tiles-status"; saved: number; total: number; bytes: number }
  | { type: "tiles-progress"; done: number; total: number }
  | { type: "tiles-done"; saved: number; total: number; bytes: number; failed: number }
  | { type: "tiles-busy" }
  | { type: "tiles-error"; message: string }
  | { type: "error"; message: string };

export function swSupported(): boolean {
  return typeof window !== "undefined" && "serviceWorker" in navigator && "caches" in window && window.isSecureContext;
}

/** The active worker, once one controls or is ready for this page. */
export async function activeWorker(): Promise<ServiceWorker | null> {
  if (!swSupported()) return null;
  const reg = await navigator.serviceWorker.ready;
  return navigator.serviceWorker.controller ?? reg.active;
}

/** Sends one message; `onReply` gets every reply until `isLast` says the exchange is over. */
export async function sendToWorker(
  message: Record<string, unknown>,
  onReply: (reply: SwReply) => void,
  isLast: (reply: SwReply) => boolean = () => true,
): Promise<boolean> {
  const worker = await activeWorker();
  if (!worker) return false;
  const channel = new MessageChannel();
  channel.port1.onmessage = (e: MessageEvent<SwReply>) => {
    onReply(e.data);
    if (isLast(e.data)) channel.port1.close();
  };
  worker.postMessage(message, [channel.port2]);
  return true;
}
