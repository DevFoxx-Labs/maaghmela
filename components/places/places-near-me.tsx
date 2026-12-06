"use client";

import Link from "@/components/i18n/link";
import { useState } from "react";
import { Location01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { roughDistance, sortByDistance, type LatLng } from "@/lib/geo";

type NearPlace = { slug: string; name: string; href: string; kindLabel: string; coords: LatLng };

type State =
  | { kind: "idle" }
  | { kind: "locating" }
  | { kind: "done"; list: (NearPlace & { km: number })[]; far: boolean }
  | { kind: "error"; text: string };

/** Further than this from the Sangam, "near me" is not useful (you're not at the Mela). */
const MAX_USEFUL_KM = 25;

/**
 * Sorts places by straight-line distance from the visitor. The position is read only after a
 * tap and used only in this browser tab: it is never sent to our server or stored.
 */
export function PlacesNearMe({ places }: { places: NearPlace[] }) {
  const [state, setState] = useState<State>({ kind: "idle" });

  function locate() {
    if (!("geolocation" in navigator)) {
      setState({ kind: "error", text: "This browser can't share your location." });
      return;
    }
    setState({ kind: "locating" });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const here = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const list = sortByDistance(places, here);
        setState({ kind: "done", list, far: list[0].km > MAX_USEFUL_KM });
      },
      (err) =>
        setState({
          kind: "error",
          text:
            err.code === err.PERMISSION_DENIED
              ? "Location permission was refused. You can allow it in your browser settings and try again."
              : "Your location could not be found. Try again in the open.",
        }),
      { enableHighAccuracy: false, timeout: 15_000, maximumAge: 60_000 },
    );
  }

  return (
    <section aria-labelledby="near-me-h" className="rounded-xl border border-line bg-sand p-5">
      <h2 id="near-me-h" className="font-serif text-xl font-bold text-ink">
        Places near me
      </h2>
      <p className="mt-1 text-sm text-ink-muted">
        Sort the list by how far each place is from you. Your location stays on your phone; we never receive it.
      </p>
      <button
        type="button"
        onClick={locate}
        disabled={state.kind === "locating"}
        className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep disabled:opacity-60"
      >
        <Icon icon={Location01Icon} size={18} />
        {state.kind === "locating" ? "Finding your location…" : state.kind === "done" ? "Update" : "Show places near me"}
      </button>

      <div aria-live="polite" className="mt-4 text-sm">
        {state.kind === "error" && <p className="text-ink">{state.text}</p>}
        {state.kind === "done" &&
          (state.far ? (
            <p className="text-ink">
              You seem to be far from Prayagraj, so distances wouldn&apos;t help. See{" "}
              <Link href="/guides/getting-there" className="font-medium underline underline-offset-2">
                how to reach the Mela
              </Link>
              .
            </p>
          ) : (
            <>
              <ol className="divide-y divide-line rounded-lg border border-line bg-paper-raised">
                {state.list.map((p) => (
                  <li key={p.slug}>
                    <Link href={p.href} className="flex min-h-12 items-center justify-between gap-3 px-4 py-2 hover:bg-sand">
                      <span>
                        <span className="block font-medium text-ink">{p.name}</span>
                        <span className="block text-xs text-ink-subtle">{p.kindLabel}</span>
                      </span>
                      <span className="shrink-0 text-ink-muted">{roughDistance(p.km)}</span>
                    </Link>
                  </li>
                ))}
              </ol>
              <p className="mt-2 text-xs text-ink-subtle">
                Approximate straight-line distances. Walking routes are longer, and on snan days some roads and bridges
                are one-way. Follow the signs and the police.
              </p>
            </>
          ))}
      </div>
    </section>
  );
}
