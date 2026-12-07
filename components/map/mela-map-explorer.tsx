"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import Link from "@/components/i18n/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { Map as MlMap, Marker as MlMarker } from "maplibre-gl";
import {
  Airplane01Icon,
  ArrowRight01Icon,
  ArrowUp02Icon,
  BellIcon,
  Bus01Icon,
  Cancel01Icon,
  Copy01Icon,
  Delete02Icon,
  LocationUser01Icon,
  Navigation03Icon,
  Share08Icon,
  StairsIcon,
  TentIcon,
  Train01Icon,
  WavesIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Icon } from "@/components/ui/icon";
import { MAP_BOUNDS, MAP_CENTER, MAP_MIN_ZOOM } from "@/lib/map/bounds";
import { MAP_ATTRIBUTION, MAP_WORKER_URL } from "@/lib/map/config";
import { MAP_CATEGORY_ORDER, mapCategories, type MapCategory, type MapPoint } from "@/lib/map/points";
import { melaMapStyle } from "@/lib/map/style";
import {
  CAMP_EVENT,
  CAMP_LABEL_MAX,
  campFromRaw,
  readCampRaw,
  removeCamp,
  saveCamp,
  subscribeCamp,
} from "@/lib/map/camp-store";
import { bearingDeg, compassWord, distanceKm, insideBounds, walkDistance, type LatLng } from "@/lib/geo";
import { campMessage } from "@/lib/location-message";
import { currentTheme, subscribeTheme } from "@/lib/theme/color-scheme";

type River = { id: string; name: string; nameHi: string; lat: number; lng: number };

const categoryIcon: Record<MapCategory, IconSvgElement> = {
  sangam: WavesIcon,
  ghat: StairsIcon,
  temple: BellIcon,
  rail: Train01Icon,
  bus: Bus01Icon,
  air: Airplane01Icon,
};

const isTransport = (c: MapCategory) => c === "rail" || c === "bus" || c === "air";

/** Further than this outside the map area, "where am I" can't help (you're not at the Mela). */
const [W, S, E, N] = MAP_BOUNDS;
const NEAR_BOUNDS = [W - 0.05, S - 0.05, E + 0.05, N + 0.05] as const;

function directionsUrl(query: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

function geoErrorText(err: GeolocationPositionError) {
  return err.code === err.PERMISSION_DENIED
    ? "Location permission was refused. You can allow it in your browser settings and try again."
    : "Your location could not be found. Try again in the open, away from tall tents.";
}

/**
 * The interactive Mela map. MapLibre (≈300 KB gz) is imported only after this component mounts,
 * so the page's text, filters and list render first and work without it. Tiles come from our
 * own site. Location and "My camp" never leave the device.
 */
export function MelaMapExplorer({ points, rivers }: { points: MapPoint[]; rivers: readonly River[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const markers = useRef<{ points: Record<string, MlMarker>; me?: MlMarker; camp?: MlMarker }>({ points: {} });
  const watchId = useRef<number | null>(null);
  const firstFix = useRef(true);

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [els, setEls] = useState<{
    points: Record<string, HTMLElement>;
    rivers: Record<string, HTMLElement>;
    me: HTMLElement;
    camp: HTMLElement;
  } | null>(null);
  const [labels, setLabels] = useState(false);
  const [active, setActive] = useState<MapCategory[]>(MAP_CATEGORY_ORDER);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [me, setMe] = useState<(LatLng & { acc: number }) | null>(null);
  const [locating, setLocating] = useState<"off" | "finding" | "on">("off");
  const [geoMsg, setGeoMsg] = useState<string | null>(null);

  const campRaw = useSyncExternalStore(subscribeCamp, readCampRaw, () => null);
  const camp = useMemo(() => campFromRaw(campRaw), [campRaw]);
  const [picking, setPicking] = useState(false);
  const [pending, setPending] = useState<LatLng | null>(null);
  const [label, setLabel] = useState("");
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [shareText, setShareText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [announce, setAnnounce] = useState("");

  const selected = points.find((p) => p.id === selectedId) ?? null;
  const visible = points.filter((p) => active.includes(p.category));

  // ── Load MapLibre after first paint ─────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;
    // Follows the theme switch and the device setting (docs/features/theme-switch.md).
    const style = () => melaMapStyle(currentTheme(), window.location.origin);
    let unsubscribeTheme = () => {};

    import("maplibre-gl")
      .then((ml) => {
        if (cancelled || !containerRef.current) return;
        ml.setWorkerUrl(MAP_WORKER_URL);
        const map = new ml.Map({
          container: containerRef.current,
          style: style(),
          center: MAP_CENTER,
          zoom: 13.6,
          minZoom: MAP_MIN_ZOOM,
          maxZoom: 18,
          maxBounds: [
            [W - 0.03, S - 0.03],
            [E + 0.03, N + 0.03],
          ],
          attributionControl: { compact: true, customAttribution: MAP_ATTRIBUTION },
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
        });
        map.touchZoomRotate.disableRotation();
        map.keyboard.disableRotation();
        map.addControl(new ml.NavigationControl({ showCompass: false }), "top-right");
        map.addControl(new ml.ScaleControl({ unit: "metric" }), "bottom-left");
        mapRef.current = map;

        const div = () => document.createElement("div");
        const pointEls: Record<string, HTMLElement> = {};
        for (const p of points) {
          const el = div();
          pointEls[p.id] = el;
          markers.current.points[p.id] = new ml.Marker({ element: el, anchor: "bottom" }).setLngLat([p.lng, p.lat]).addTo(map);
        }
        const riverEls: Record<string, HTMLElement> = {};
        for (const r of rivers) {
          const el = div();
          el.style.pointerEvents = "none";
          riverEls[r.id] = el;
          new ml.Marker({ element: el }).setLngLat([r.lng, r.lat]).addTo(map);
        }
        const meEl = div();
        const campEl = div();
        markers.current.me = new ml.Marker({ element: meEl });
        markers.current.camp = new ml.Marker({ element: campEl, anchor: "bottom" });

        const syncLabels = () => setLabels(map.getZoom() >= 14.5);
        map.on("zoomend", syncLabels);
        map.once("load", () => {
          if (cancelled) return;
          syncLabels();
          setStatus("ready");
        });
        unsubscribeTheme = subscribeTheme(() => map.setStyle(style()));
        setEls({ points: pointEls, rivers: riverEls, me: meEl, camp: campEl });
      })
      .catch(() => {
        // No WebGL, old browser or the script failed on a weak network: the list still works.
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
      unsubscribeTheme();
      mapRef.current?.remove();
      mapRef.current = null;
      markers.current = { points: {} };
    };
  }, [points, rivers]);

  // Stop watching the position when leaving the page.
  useEffect(
    () => () => {
      if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
    },
    [],
  );

  // ── Keep markers in sync with state (DOM only, no React state here) ─────────
  useEffect(() => {
    if (!els) return;
    for (const p of points) {
      const el = markers.current.points[p.id]?.getElement();
      if (el) el.style.display = active.includes(p.category) ? "" : "none";
    }
  }, [active, els, points]);

  useEffect(() => {
    const map = mapRef.current;
    const m = markers.current.me;
    if (!map || !m) return;
    if (me) m.setLngLat([me.lng, me.lat]).addTo(map);
    else m.remove();
  }, [me, els]);

  const campShown = pending ?? camp;
  useEffect(() => {
    const map = mapRef.current;
    const m = markers.current.camp;
    if (!map || !m) return;
    if (campShown) m.setLngLat([campShown.lng, campShown.lat]).addTo(map);
    else m.remove();
  }, [campShown, els]);

  // Tap-to-place mode for the camp.
  useEffect(() => {
    const map = mapRef.current;
    if (!picking || !map) return;
    const canvas = map.getCanvas();
    canvas.style.cursor = "crosshair";
    const onClick = (e: { lngLat: { lat: number; lng: number } }) => {
      const spot = { lat: e.lngLat.lat, lng: e.lngLat.lng };
      if (!insideBounds(spot, MAP_BOUNDS)) {
        setAnnounce("That spot is outside the Mela map area. Tap closer to the Sangam.");
        return;
      }
      setPending(spot);
      setPicking(false);
      setAnnounce("Spot chosen. Add a label if you like, then save.");
    };
    map.on("click", onClick);
    return () => {
      map.off("click", onClick);
      canvas.style.cursor = "";
    };
  }, [picking]);

  // ── Actions ─────────────────────────────────────────────────────────────────
  function toggleCategory(c: MapCategory) {
    setActive((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : MAP_CATEGORY_ORDER.filter((x) => x === c || prev.includes(x))));
  }

  function reveal(center: LatLng, zoom = 16) {
    const map = mapRef.current;
    if (!map) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map[reduce ? "jumpTo" : "flyTo"]({ center: [center.lng, center.lat], zoom: Math.max(map.getZoom(), zoom) });
    containerRef.current?.parentElement?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }

  function select(p: MapPoint, move: boolean) {
    setSelectedId(p.id);
    if (move) reveal(p);
    if (!active.includes(p.category)) setActive((prev) => [...prev, p.category]);
  }

  function startLocating() {
    if (!("geolocation" in navigator)) {
      setGeoMsg("This browser can't share your location.");
      return;
    }
    setGeoMsg(null);
    setLocating("finding");
    firstFix.current = true;
    watchId.current = navigator.geolocation.watchPosition(
      (pos) => {
        const here = { lat: pos.coords.latitude, lng: pos.coords.longitude, acc: pos.coords.accuracy };
        if (!insideBounds(here, NEAR_BOUNDS)) {
          stopLocating();
          setGeoMsg("You seem to be far from the Mela, so the map can't show you. See how to reach Prayagraj in our guides.");
          return;
        }
        setMe(here);
        setLocating("on");
        if (firstFix.current) {
          firstFix.current = false;
          reveal(here, 15);
          setAnnounce("Your position is shown on the map as a blue dot.");
        }
      },
      (err) => {
        stopLocating();
        setGeoMsg(geoErrorText(err));
      },
      { enableHighAccuracy: true, maximumAge: 10_000, timeout: 20_000 },
    );
  }

  function stopLocating() {
    if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
    watchId.current = null;
    setMe(null);
    setLocating("off");
  }

  function notifyCampChange() {
    window.dispatchEvent(new Event(CAMP_EVENT));
  }

  function storeCamp(spot: LatLng) {
    const saved = saveCamp({ ...spot, label });
    if (!saved) {
      setAnnounce("Could not save on this phone. Private browsing may block storage; take a screenshot instead.");
      return;
    }
    notifyCampChange();
    setPending(null);
    setPicking(false);
    setLabel("");
    setShareText(null);
    setAnnounce("Camp saved on this phone.");
  }

  function deleteCamp() {
    removeCamp();
    notifyCampChange();
    setConfirmRemove(false);
    setShareText(null);
    setAnnounce("Camp removed from this phone.");
  }

  async function shareCamp() {
    if (!camp) return;
    const text = campMessage(camp.lat, camp.lng, camp.label);
    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch (e) {
        if ((e as DOMException).name === "AbortError") return;
      }
    }
    setCopied(false);
    setShareText(text);
  }

  async function copyShare() {
    if (!shareText) return;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const toCamp = me && camp ? { km: distanceKm(me, camp), deg: bearingDeg(me, camp) } : null;
  const mapReady = status === "ready";

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-8">
      <div role="group" aria-label="Show on the map" className="flex flex-wrap gap-2">
        {MAP_CATEGORY_ORDER.map((c) => {
          const on = active.includes(c);
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => toggleCategory(c)}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-4 text-sm font-medium transition-colors ${
                on ? "border-forest bg-forest text-white" : "border-line bg-paper-raised text-ink hover:bg-sand"
              }`}
            >
              <Icon icon={categoryIcon[c]} size={16} />
              {mapCategories[c].plural}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          <div className="relative h-[62vh] max-h-[40rem] min-h-[22rem] scroll-mt-20 overflow-hidden rounded-xl border border-line bg-sand">
            <div
              ref={containerRef}
              // h-full/w-full, not absolute: MapLibre's CSS sets position: relative on this element.
              className="h-full w-full"
              data-labels={labels ? "on" : "off"}
              role="region"
              aria-label="Map of the Magh Mela area. Use the list below the map for the same places."
            />
            {status !== "ready" && (
              <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-ink-muted">
                {status === "loading" ? (
                  <p>Loading the map…</p>
                ) : (
                  <p>
                    The map could not load on this device or network. All places are listed below, each with Google Maps
                    directions.
                  </p>
                )}
              </div>
            )}
            {picking && (
              <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-3 rounded-lg bg-ink/90 px-4 py-2.5 text-sm text-paper shadow-lg">
                <span>Tap the map where your camp is.</span>
                <button type="button" onClick={() => setPicking(false)} className="min-h-11 rounded-lg px-3 font-medium underline">
                  Cancel
                </button>
              </div>
            )}
            {/* Selected place */}
            {selected && (
              <section aria-labelledby="sel-h" className="absolute inset-x-2 bottom-2 z-10 max-h-[70%] overflow-y-auto rounded-xl border border-line bg-paper-raised p-4 shadow-xl sm:inset-x-auto sm:left-3 sm:bottom-3 sm:w-80">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-saffron-text uppercase">{mapCategories[selected.category].label}</p>
                    <h2 id="sel-h" className="font-serif text-xl font-bold text-ink">
                      {selected.name}
                    </h2>
                    <p lang="hi" className="text-sm text-ink-subtle">
                      {selected.nameHi}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    aria-label="Close details"
                    className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-sand"
                  >
                    <Icon icon={Cancel01Icon} size={18} />
                  </button>
                </div>
                <p className="mt-2 text-sm text-ink-muted">{selected.summary}</p>
                {me && (
                  <p className="mt-2 text-sm text-ink">
                    {walkDistance(distanceKm(me, selected))} to the {compassWord(bearingDeg(me, selected))} of you (straight line).
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-2 text-sm">
                  <a
                    href={directionsUrl(selected.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-forest px-4 font-medium text-white hover:bg-forest-deep"
                  >
                    <Icon icon={Navigation03Icon} size={16} />
                    Directions
                  </a>
                  <Link href={selected.href} className="inline-flex min-h-11 items-center gap-1 px-2 font-medium text-ink underline underline-offset-4">
                    {isTransport(selected.category) ? "Getting there" : "About this place"}
                    <Icon icon={ArrowRight01Icon} size={16} />
                  </Link>
                </div>
                <p className="mt-2 text-xs text-ink-subtle">
                  Pin position: {selected.source === "osm" ? "OpenStreetMap" : "our estimate"}, not yet checked on the ground.
                </p>
              </section>
            )}
          </div>
          <p className="mt-2 text-xs text-ink-subtle">
            Pins are approximate. Directions open Google Maps by the place name. On snan days some roads and bridges are
            closed or one-way: follow the police and the signs.
          </p>
        </div>

        <aside className="space-y-4">
          {/* Where am I */}
          <section aria-labelledby="me-h" className="rounded-xl border border-line bg-paper-raised p-5">
            <h2 id="me-h" className="font-serif text-lg font-bold text-ink">
              Where am I?
            </h2>
            <p className="mt-1 text-sm text-ink-muted">Shows you as a blue dot. Your location stays on your phone.</p>
            <button
              type="button"
              disabled={!mapReady || locating === "finding"}
              onClick={locating === "off" ? startLocating : stopLocating}
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep disabled:opacity-60"
            >
              <Icon icon={LocationUser01Icon} size={18} />
              {locating === "finding" ? "Finding you…" : locating === "on" ? "Stop showing me" : "Show where I am"}
            </button>
            {me && <p className="mt-2 text-xs text-ink-subtle">Accurate to about {Math.round(me.acc)} m.</p>}
            {geoMsg && <p className="mt-2 text-sm text-ink">{geoMsg}</p>}
          </section>

          {/* My camp */}
          <section aria-labelledby="camp-h" className="rounded-xl border border-line bg-sand p-5">
            <h2 id="camp-h" className="flex items-center gap-2 font-serif text-lg font-bold text-ink">
              <Icon icon={TentIcon} size={20} className="text-saffron-icon" />
              My camp
            </h2>

            {pending ? (
              <form
                className="mt-3 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  storeCamp(pending);
                }}
              >
                <label className="block text-sm text-ink" htmlFor="camp-label">
                  Label (optional), e.g. sector, block, tent number
                </label>
                <input
                  id="camp-label"
                  value={label}
                  maxLength={CAMP_LABEL_MAX}
                  onChange={(e) => setLabel(e.target.value)}
                  autoComplete="off"
                  className="min-h-11 w-full rounded-lg border border-line bg-paper-raised px-3 text-ink"
                />
                <div className="flex flex-wrap gap-2">
                  <button type="submit" className="inline-flex min-h-11 items-center rounded-lg bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep">
                    Save as my camp
                  </button>
                  <button
                    type="button"
                    onClick={() => setPending(null)}
                    className="inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-medium text-ink underline"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : camp ? (
              <div className="mt-2 space-y-3 text-sm">
                {camp.label && <p className="font-medium text-ink">{camp.label}</p>}
                {toCamp ? (
                  <div className="flex items-center gap-3 rounded-lg bg-paper-raised p-3">
                    <span
                      className="grid size-12 shrink-0 place-items-center rounded-full bg-forest text-white"
                      style={{ transform: `rotate(${toCamp.deg}deg)` }}
                      aria-hidden="true"
                    >
                      <Icon icon={ArrowUp02Icon} size={24} />
                    </span>
                    <p className="text-ink">
                      Your camp is <strong>{walkDistance(toCamp.km)}</strong> to the <strong>{compassWord(toCamp.deg)}</strong>{" "}
                      <span lang="hi">({compassWord(toCamp.deg, "hi")})</span>.
                      <span className="block text-xs text-ink-subtle">Straight line; the arrow points as on the map (north is up).</span>
                    </p>
                  </div>
                ) : (
                  <p className="text-ink-muted">Tap &ldquo;Show where I am&rdquo; to see how far your camp is and in which direction.</p>
                )}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!mapReady}
                    onClick={() => reveal(camp, 16)}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-ink/70 px-4 font-medium text-ink hover:bg-ink hover:text-paper disabled:opacity-60"
                  >
                    <Icon icon={TentIcon} size={16} />
                    Show on map
                  </button>
                  <button
                    type="button"
                    onClick={shareCamp}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-ink/70 px-4 font-medium text-ink hover:bg-ink hover:text-paper"
                  >
                    <Icon icon={Share08Icon} size={16} />
                    Share with family
                  </button>
                </div>
                {shareText && (
                  <div className="rounded-lg border border-line bg-paper-raised p-3">
                    <p className="break-words text-ink">{shareText}</p>
                    <button type="button" onClick={copyShare} className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline">
                      <Icon icon={Copy01Icon} size={16} />
                      {copied ? "Copied" : "Copy message"}
                    </button>
                  </div>
                )}
                <div className="flex flex-wrap gap-2 border-t border-line pt-3">
                  <button
                    type="button"
                    disabled={!mapReady}
                    onClick={() => {
                      setLabel(camp.label);
                      setPicking(true);
                    }}
                    className="inline-flex min-h-11 items-center px-2 font-medium text-ink underline disabled:opacity-60"
                  >
                    Move
                  </button>
                  {confirmRemove ? (
                    <span className="flex flex-wrap items-center gap-2" role="group" aria-label="Confirm removing your camp">
                      <span className="text-ink">Remove the saved camp?</span>
                      <button type="button" onClick={deleteCamp} className="inline-flex min-h-11 items-center rounded-lg bg-maroon px-4 font-medium text-white">
                        Yes, remove
                      </button>
                      <button type="button" onClick={() => setConfirmRemove(false)} className="inline-flex min-h-11 items-center px-2 font-medium text-ink underline">
                        Keep
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmRemove(true)}
                      className="inline-flex min-h-11 items-center gap-1.5 px-2 font-medium text-ink underline"
                    >
                      <Icon icon={Delete02Icon} size={16} />
                      Remove my camp
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-2 space-y-3 text-sm">
                <p className="text-ink-muted">
                  Save where you are staying, and the map shows how far it is and which way to walk. Saved only on this
                  phone; we never receive it.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!mapReady}
                    onClick={() => setPicking(true)}
                    className="inline-flex min-h-11 items-center rounded-lg bg-forest px-4 font-medium text-white hover:bg-forest-deep disabled:opacity-60"
                  >
                    Pick on the map
                  </button>
                  {me && (
                    <button
                      type="button"
                      onClick={() => setPending({ lat: me.lat, lng: me.lng })}
                      className="inline-flex min-h-11 items-center rounded-lg border border-ink/70 px-4 font-medium text-ink hover:bg-ink hover:text-paper"
                    >
                      I&apos;m at my camp now
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>

        </aside>
      </div>

      {/* The same places as a list: works without the map, for screen readers and on weak networks. */}
      <section aria-labelledby="list-h">
        <h2 id="list-h" className="font-serif text-2xl font-bold text-ink">
          Places on the map
        </h2>
        {visible.length === 0 ? (
          <p className="mt-3 text-sm text-ink-muted">Nothing selected. Switch on a category above.</p>
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((p) => (
              <li key={p.id} className="flex flex-col rounded-xl border border-line bg-paper-raised p-4">
                <span className="flex items-center gap-2 text-xs font-medium text-saffron-text">
                  <Icon icon={categoryIcon[p.category]} size={16} />
                  {mapCategories[p.category].label}
                </span>
                <Link href={p.href} className="mt-1 font-serif text-lg font-bold text-ink underline-offset-4 hover:underline">
                  {p.name}
                </Link>
                <span lang="hi" className="text-sm text-ink-subtle">
                  {p.nameHi}
                </span>
                <span className="mt-1 flex-1 text-sm text-ink-muted">{p.summary}</span>
                <span className="mt-3 flex flex-wrap gap-2 text-sm">
                  {mapReady && (
                    <button
                      type="button"
                      onClick={() => select(p, true)}
                      className="inline-flex min-h-11 items-center rounded-lg border border-ink/70 px-4 font-medium text-ink hover:bg-ink hover:text-paper"
                    >
                      Show on map
                    </button>
                  )}
                  <a
                    href={directionsUrl(p.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Directions to ${p.name} in Google Maps`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 font-medium text-ink hover:bg-sand"
                  >
                    <Icon icon={Navigation03Icon} size={16} />
                    Directions
                  </a>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p aria-live="polite" className="sr-only">
        {announce}
      </p>

      {/* Marker contents, rendered by React into MapLibre's marker elements. */}
      {els &&
        points.map((p) =>
          createPortal(
            <button
              type="button"
              onClick={() => select(p, false)}
              aria-label={`${p.name}, ${mapCategories[p.category].label}`}
              aria-pressed={selectedId === p.id}
              className="flex flex-col items-center"
            >
              <span
                className={`flex items-center gap-1 rounded-full border-2 border-white px-1.5 py-1 text-white shadow-md ${
                  isTransport(p.category) ? "bg-[#47566b]" : "bg-forest"
                } ${selectedId === p.id ? "ring-4 ring-saffron" : ""}`}
              >
                <Icon icon={categoryIcon[p.category]} size={16} />
                {(labels || selectedId === p.id) && (
                  <span className="max-w-[10rem] truncate pr-1 text-xs font-semibold">{p.name}</span>
                )}
              </span>
              <span className={`h-2 w-0.5 ${isTransport(p.category) ? "bg-[#47566b]" : "bg-forest"}`} />
            </button>,
            els.points[p.id],
            p.id,
          ),
        )}
      {els &&
        rivers.map((r) =>
          createPortal(
            <span
              aria-hidden="true"
              className="font-serif text-base font-bold tracking-[0.25em] text-[#2c6683] uppercase italic [text-shadow:0_0_3px_#fff,0_0_3px_#fff] dark:text-[#9cc7dc] dark:[text-shadow:0_0_3px_#000,0_0_3px_#000]"
            >
              {r.name}
            </span>,
            els.rivers[r.id],
            r.id,
          ),
        )}
      {els &&
        createPortal(
          <span aria-hidden="true" className="relative grid size-5 place-items-center">
            <span className="absolute inset-0 rounded-full bg-[#2a7ae2]/40 motion-safe:animate-ping" />
            <span className="relative size-4 rounded-full border-2 border-white bg-[#2a7ae2] shadow" />
          </span>,
          els.me,
        )}
      {els &&
        createPortal(
          <span aria-hidden="true" className="flex flex-col items-center">
            <span
              className={`grid size-9 place-items-center rounded-full border-2 border-white bg-saffron-icon text-white shadow-md ${
                pending ? "opacity-70 outline-2 outline-offset-2 outline-saffron-icon outline-dashed" : ""
              }`}
            >
              <Icon icon={TentIcon} size={20} />
            </span>
            <span className="h-2 w-0.5 bg-saffron-icon" />
          </span>,
          els.camp,
        )}
    </div>
  );
}
