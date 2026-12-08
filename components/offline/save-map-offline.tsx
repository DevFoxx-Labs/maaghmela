"use client";

import { useEffect, useState } from "react";
import { CheckmarkCircle02Icon, Delete02Icon, Download04Icon, WifiDisconnected01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { format } from "@/lib/i18n/format";
import { sendToWorker, swSupported } from "./sw-client";

export type SaveMapStrings = {
  mapTitle: string;
  mapBody: string;
  mapSave: string;
  mapSaving: string;
  mapSaved: string;
  mapRemove: string;
  mapRetry: string;
};

type State =
  | { kind: "checking" }
  | { kind: "idle" }
  | { kind: "saving"; percent: number }
  | { kind: "saved" }
  | { kind: "partial" };

/**
 * "Save map for offline" (WP-01): the service worker downloads every Mela map tile (size shown
 * first) into the phone's storage, so the Mela Atlas draws with no signal. Public map data only.
 */
export function SaveMapOffline({ sizeLabel, strings }: { sizeLabel: string; strings: SaveMapStrings }) {
  const [state, setState] = useState<State>({ kind: "checking" });

  useEffect(() => {
    // Unsupported browsers stay in "checking", which renders nothing.
    if (!swSupported()) return;
    let cancelled = false;
    void sendToWorker({ type: "tiles-status" }, (r) => {
      if (cancelled || r.type !== "tiles-status") return;
      setState(r.saved >= r.total ? { kind: "saved" } : r.saved > 0 ? { kind: "partial" } : { kind: "idle" });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const save = () => {
    setState({ kind: "saving", percent: 0 });
    void sendToWorker(
      { type: "tiles-download" },
      (r) => {
        if (r.type === "tiles-progress") setState({ kind: "saving", percent: Math.floor((r.done / r.total) * 100) });
        else if (r.type === "tiles-done") setState(r.saved >= r.total ? { kind: "saved" } : { kind: "partial" });
        else if (r.type === "tiles-error" || r.type === "error") setState({ kind: "partial" });
      },
      (r) => r.type !== "tiles-progress",
    ).then((sent) => {
      if (!sent) setState({ kind: "partial" });
    });
  };

  const remove = () => {
    void sendToWorker({ type: "tiles-remove" }, (r) => {
      if (r.type === "tiles-status") setState({ kind: "idle" });
    });
  };

  // Browsers without service workers: say nothing (the map page already suggests a screenshot).
  if (state.kind === "checking") return null;

  const btn =
    "inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold disabled:cursor-wait disabled:opacity-80";

  return (
    <section aria-labelledby="offline-map-h" className="rounded-xl border border-line bg-paper-raised p-5">
      <h2 id="offline-map-h" className="flex items-center gap-2 font-serif text-lg font-bold text-ink">
        <Icon icon={WifiDisconnected01Icon} size={20} className="text-saffron-icon" />
        {strings.mapTitle}
      </h2>
      <p className="mt-2 text-sm text-ink-muted">{format(strings.mapBody, { size: sizeLabel })}</p>

      <div className="mt-4 flex flex-wrap items-center gap-3" aria-live="polite">
        {state.kind === "saved" ? (
          <>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-forest dark:text-saffron-icon">
              <Icon icon={CheckmarkCircle02Icon} size={18} />
              {strings.mapSaved}
            </span>
            <button type="button" onClick={remove} className={`${btn} border border-line text-ink hover:border-saffron-icon`}>
              <Icon icon={Delete02Icon} size={16} />
              {strings.mapRemove}
            </button>
          </>
        ) : state.kind === "saving" ? (
          <div className="w-full max-w-sm">
            <p className="text-sm font-semibold text-ink">{format(strings.mapSaving, { percent: state.percent })}</p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={state.percent}>
              <div className="h-full rounded-full bg-forest transition-transform dark:bg-saffron-icon" style={{ width: `${state.percent}%` }} />
            </div>
          </div>
        ) : (
          <>
            <button type="button" onClick={save} className={`${btn} bg-forest text-white hover:brightness-110`}>
              <Icon icon={Download04Icon} size={16} />
              {strings.mapSave}
            </button>
            {state.kind === "partial" && <span className="text-sm text-maroon dark:text-saffron-icon">{strings.mapRetry}</span>}
          </>
        )}
      </div>
    </section>
  );
}
