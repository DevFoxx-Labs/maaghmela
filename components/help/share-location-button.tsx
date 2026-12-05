"use client";

import { useState } from "react";
import { Copy01Icon, Location01Icon, Share08Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { locationMessage } from "@/lib/location-message";

type State =
  | { kind: "idle" }
  | { kind: "locating" }
  | { kind: "ready"; message: string; copied: boolean }
  | { kind: "error"; text: string };

/**
 * Gets the position only after a tap, builds a message on the device and hands it to the
 * phone's share sheet (or the clipboard). Nothing is sent to our server or stored.
 * Needs `geolocation=(self)` in the Permissions-Policy header (next.config.ts).
 */
export function ShareLocationButton() {
  const [state, setState] = useState<State>({ kind: "idle" });

  function locate() {
    if (!("geolocation" in navigator)) {
      setState({ kind: "error", text: "This browser can't share location. Tell your group the name of the nearest sign, ghat or sector gate." });
      return;
    }
    setState({ kind: "locating" });
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const message = locationMessage(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy);
        if (navigator.share) {
          try {
            await navigator.share({ text: message });
            setState({ kind: "ready", message, copied: false });
            return;
          } catch {
            // Share sheet closed or unavailable: fall through and show the message to copy.
          }
        }
        setState({ kind: "ready", message, copied: false });
      },
      (err) => {
        const text =
          err.code === err.PERMISSION_DENIED
            ? "Location permission was refused. You can allow it in your browser settings and try again."
            : err.code === err.TIMEOUT
              ? "Finding your location took too long. Move into the open and try again."
              : "Your location could not be found. Try again, or tell your group the name of the nearest sign or gate.";
        setState({ kind: "error", text });
      },
      { enableHighAccuracy: true, timeout: 15_000, maximumAge: 30_000 },
    );
  }

  async function copy(message: string) {
    try {
      await navigator.clipboard.writeText(message);
      setState({ kind: "ready", message, copied: true });
    } catch {
      setState({ kind: "ready", message, copied: false });
    }
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={locate}
        disabled={state.kind === "locating"}
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-medium text-white hover:bg-forest-deep disabled:opacity-60"
      >
        <Icon icon={state.kind === "ready" ? Share08Icon : Location01Icon} size={20} />
        {state.kind === "locating" ? "Finding your location…" : "Share my location"}
      </button>

      <div aria-live="polite" className="text-sm">
        {state.kind === "error" && <p className="text-ink">{state.text}</p>}
        {state.kind === "ready" && (
          <div className="rounded-xl border border-line bg-paper-raised p-4">
            <p className="mb-2 font-medium text-ink">Your message (send it with any app):</p>
            <p className="break-all text-ink-muted">{state.message}</p>
            <button
              type="button"
              onClick={() => copy(state.message)}
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/70 px-4 font-medium text-ink hover:bg-ink hover:text-paper"
            >
              <Icon icon={Copy01Icon} size={18} />
              {state.copied ? "Copied" : "Copy message"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
