"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import Link from "@/components/i18n/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { Map as MlMap, Marker as MlMarker } from "maplibre-gl";
import {
  Airplane01Icon,
  DropletIcon,
  FirstAidKitIcon,
  ParkingAreaSquareIcon,
  UserSearch01Icon,
  ArrowRight01Icon,
  ArrowUp02Icon,
  BellIcon,
  Bus01Icon,
  Cancel01Icon,
  Compass01Icon,
  Copy01Icon,
  Delete02Icon,
  InformationCircleIcon,
  Location01Icon,
  LocationUser01Icon,
  LockIcon,
  MapsLocation01Icon,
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
import { MAP_CATEGORY_ORDER, isFacilityCategory, mapCategories, type MapCategory, type MapPoint } from "@/lib/map/points";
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
  "f-help": UserSearch01Icon,
  "f-health": FirstAidKitIcon,
  "f-basics": DropletIcon,
  "f-getting-around": ParkingAreaSquareIcon,
};

const isTransport = (c: MapCategory) => c === "rail" || c === "bus" || c === "air";

/** Pin colour: green for sacred places, slate for transport, maroon (safety colour) for Mela facilities. */
const pinColour = (c: MapCategory) => (isTransport(c) ? "bg-[#47566b]" : isFacilityCategory(c) ? "bg-maroon" : "bg-forest");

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

  // Filter chips only for kinds that have pins (no empty "0" chips before the official layout).
  const categories = MAP_CATEGORY_ORDER.filter((c) => points.some((p) => p.category === c));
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
          // "Show on map" from the Essentials finder links here as /map?f=<facility id>.
          const wanted = new URLSearchParams(window.location.search).get("f");
          const p = wanted ? points.find((x) => x.id === wanted) : undefined;
          if (p) {
            setSelectedId(p.id);
            map.jumpTo({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), 15) });
          }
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

  /** "Show on map" in the list: reads the point from the button, then moves the map (event time only). */
  function showOnMap(e: React.MouseEvent<HTMLButtonElement>) {
    const p = points.find((x) => x.id === e.currentTarget.dataset.pointId);
    if (p) select(p, true);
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

  function resetView() {
    const map = mapRef.current;
    if (!map) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map[reduce ? "jumpTo" : "flyTo"]({ center: MAP_CENTER, zoom: 13.6 });
  }

  const toCamp = me && camp ? { km: distanceKm(me, camp), deg: bearingDeg(me, camp) } : null;
  const mapReady = status === "ready";
  // With the blue dot on, the list shows the nearest places first.
  const ordered = me ? [...visible].sort((a, b) => distanceKm(me, a) - distanceKm(me, b)) : visible;
  const groups = [
    { id: "facilities", title: "Mela facilities", items: ordered.filter((p) => isFacilityCategory(p.category)) },
    { id: "sacred", title: "Sacred places", items: ordered.filter((p) => !isTransport(p.category) && !isFacilityCategory(p.category)) },
    { id: "transport", title: "Arriving and leaving", items: ordered.filter((p) => isTransport(p.category)) },
  ].filter((g) => g.items.length > 0);

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-10">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-paper-raised shadow-[0_8px_24px_-12px_rgb(43_26_18/0.35)]">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-4 pt-3 pb-2">
            <h2 className="font-serif text-lg font-bold text-ink">Show on the map</h2>
            <p className="text-xs text-ink-subtle" aria-live="polite">
              {visible.length} of {points.length} places
            </p>
          </div>
          <div role="group" aria-label="Show on the map" className="scroll-row flex gap-2 px-4 py-3">
            {categories.map((c) => {
              const on = active.includes(c);
              const count = points.filter((p) => p.category === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleCategory(c)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium transition-colors ${
                    on
                      ? isTransport(c)
                        ? "border-[#47566b] bg-[#47566b] text-white"
                        : "border-forest bg-forest text-white"
                      : "border-line bg-paper text-ink-muted hover:border-saffron-icon hover:text-ink"
                  }`}
                >
                  <Icon icon={categoryIcon[c]} size={16} />
                  {mapCategories[c].plural}
                  <span
                    className={`grid min-w-5 place-items-center rounded-md px-1 text-xs tabular-nums ${on ? "bg-white/20" : "bg-sand text-ink"}`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="relative h-[66vh] max-h-[42rem] min-h-[24rem] scroll-mt-20 overflow-hidden border-t border-line bg-sand">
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
                  <div className="flex flex-col items-center gap-3">
                    <span className="relative grid size-14 place-items-center rounded-full bg-paper-raised text-saffron-icon shadow-md">
                      <span aria-hidden="true" className="absolute inset-0 rounded-full bg-saffron-icon/25 motion-safe:animate-ping" />
                      <Icon icon={MapsLocation01Icon} size={26} />
                    </span>
                    <p>Loading the map…</p>
                  </div>
                ) : (
                  <p className="max-w-sm">
                    The map could not load on this device or network. All places are listed below, each with Google Maps
                    directions.
                  </p>
                )}
              </div>
            )}

            {/* Legend (decorative; every pin has its own accessible name). */}
            {mapReady && !picking && (
              <ul
                aria-hidden="true"
                className="pointer-events-none absolute start-3 top-3 z-[5] hidden flex-wrap gap-x-3 gap-y-1 rounded-lg bg-paper-raised/90 px-3 py-2 text-xs text-ink shadow-md backdrop-blur-sm sm:flex"
              >
                <li className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-forest" />
                  Sacred place
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#47566b]" />
                  Transport
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-saffron-icon" />
                  My camp
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#2a7ae2]" />
                  You
                </li>
              </ul>
            )}

            {/* Floating map buttons. */}
            {mapReady && (
              <div className={`absolute end-3 bottom-12 z-[5] flex flex-col gap-2 ${selected ? "max-sm:hidden" : ""}`}>
                <button
                  type="button"
                  onClick={resetView}
                  aria-label="Back to the Sangam"
                  title="Back to the Sangam"
                  className="grid size-11 place-items-center rounded-full border border-line bg-paper-raised text-ink shadow-md hover:bg-sand"
                >
                  <Icon icon={Compass01Icon} size={20} />
                </button>
                <button
                  type="button"
                  disabled={locating === "finding"}
                  onClick={locating === "off" ? startLocating : stopLocating}
                  aria-pressed={locating !== "off"}
                  aria-label={locating === "off" ? "Show where I am" : "Stop showing me"}
                  title={locating === "off" ? "Show where I am" : "Stop showing me"}
                  className={`grid size-11 place-items-center rounded-full border shadow-md disabled:opacity-60 ${
                    locating === "off"
                      ? "border-line bg-paper-raised text-ink hover:bg-sand"
                      : "border-[#2a7ae2] bg-[#2a7ae2] text-white"
                  }`}
                >
                  <Icon icon={LocationUser01Icon} size={20} />
                </button>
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
              <section aria-labelledby="sel-h" className="absolute inset-x-2 bottom-2 z-10 max-h-[70%] overflow-y-auto rounded-xl border border-line bg-paper-raised p-4 shadow-xl sm:inset-x-auto sm:start-3 sm:bottom-3 sm:w-80">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-lg text-white ${isTransport(selected.category) ? "bg-[#47566b]" : "bg-forest"}`}
                  >
                    <Icon icon={categoryIcon[selected.category]} size={22} />
                  </span>
                  <div className="min-w-0 flex-1">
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
          <p className="flex items-start gap-2 border-t border-line px-4 py-3 text-xs text-ink-subtle">
            <Icon icon={InformationCircleIcon} size={16} className="mt-px shrink-0 text-saffron-icon" />
            <span>
              Pins are approximate. Directions open Google Maps by the place name. On snan days some roads and bridges are
              closed or one-way: follow the police and the signs.
            </span>
          </p>
        </div>

        <aside className="space-y-4">
          {/* Where am I */}
          <section aria-labelledby="me-h" className="rounded-xl bg-forest-deep p-5 text-white">
            <div className="flex items-center gap-3">
              <span className="relative grid size-11 shrink-0 place-items-center rounded-lg bg-white/12 text-forest-ink">
                {locating === "on" && (
                  <span aria-hidden="true" className="absolute -end-1 -top-1 size-3 rounded-full border-2 border-forest-deep bg-[#2a7ae2]" />
                )}
                <Icon icon={LocationUser01Icon} size={22} />
              </span>
              <div>
                <h2 id="me-h" className="font-serif text-lg font-bold">
                  Where am I?
                </h2>
                <p className="text-sm text-forest-ink">
                  {locating === "on" ? "Following you on the map." : "Shows you as a blue dot."}
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={!mapReady || locating === "finding"}
              onClick={locating === "off" ? startLocating : stopLocating}
              className={`mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium disabled:opacity-60 ${
                locating === "off" ? "mm-shine bg-paper-raised text-ink hover:bg-white" : "border border-white/70 text-white hover:bg-white hover:text-ink"
              }`}
            >
              <Icon icon={LocationUser01Icon} size={18} />
              {locating === "finding" ? "Finding you…" : locating === "on" ? "Stop showing me" : "Show where I am"}
            </button>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-forest-ink">
              <Icon icon={LockIcon} size={14} />
              {me ? `Accurate to about ${Math.round(me.acc)} m. ` : ""}Your location stays on your phone.
            </p>
            {geoMsg && <p className="mt-2 rounded-lg bg-white/10 p-3 text-sm">{geoMsg}</p>}
          </section>

          {/* My camp */}
          <section aria-labelledby="camp-h" className="rounded-xl border-2 border-dashed border-saffron-icon/45 bg-sand p-5">
            <h2 id="camp-h" className="flex items-center gap-3 font-serif text-lg font-bold text-ink">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-saffron-icon text-white dark:text-paper">
                <Icon icon={TentIcon} size={22} />
              </span>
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
                {camp.label && (
                  <p className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-paper-raised px-3 py-1.5 font-medium text-ink ring-1 ring-line">
                    <Icon icon={Location01Icon} size={16} className="shrink-0 text-saffron-icon" />
                    <span className="truncate">{camp.label}</span>
                  </p>
                )}
                {toCamp ? (
                  <div className="flex items-center gap-4 rounded-lg bg-paper-raised p-3">
                    {/* A small compass: N stays up (the map doesn't rotate), the needle points to the camp. */}
                    <span aria-hidden="true" className="relative grid size-16 shrink-0 place-items-center rounded-full border-2 border-line bg-paper">
                      <span className="absolute top-0.5 text-[0.625rem] font-bold text-ink-subtle">N</span>
                      <span
                        className="grid size-10 place-items-center rounded-full bg-forest text-white transition-transform duration-500 ease-mela"
                        style={{ transform: `rotate(${toCamp.deg}deg)` }}
                      >
                        <Icon icon={ArrowUp02Icon} size={22} />
                      </span>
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
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <p className="eyebrow text-saffron-text">{me ? "Nearest first" : "Every pin, as a list"}</p>
            <h2 id="list-h" className="mt-1 font-serif text-[clamp(1.6rem,2.8vw,2.25rem)] leading-tight font-bold text-ink">
              Places on the map
            </h2>
          </div>
          {!me && <p className="text-sm text-ink-muted">Turn on &ldquo;Show where I am&rdquo; to sort them by distance.</p>}
        </div>
        {visible.length === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed border-line p-6 text-center text-sm text-ink-muted">
            Nothing selected. Switch on a kind of place above the map.
          </p>
        ) : (
          groups.map((g) => (
            <div key={g.id} className="mt-6">
              <h3 className="flex items-center gap-3 text-sm font-semibold tracking-wide text-ink-muted uppercase">
                {g.title}
                <span className="rounded-md bg-sand px-1.5 text-xs tabular-nums text-ink">{g.items.length}</span>
                <span aria-hidden="true" className="h-px flex-1 bg-line" />
              </h3>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {g.items.map((p, i) => {
                  const transport = isTransport(p.category);
                  const isSel = selectedId === p.id;
                  return (
                    <li
                      key={p.id}
                      style={{ "--i": i % 3 } as React.CSSProperties}
                      className={`mm-card-rise group flex flex-col rounded-xl border bg-paper-raised p-4 transition-[translate,border-color] duration-150 hover:-translate-y-1 hover:border-saffron-icon ${
                        isSel ? "border-saffron-icon ring-2 ring-saffron-icon/40" : "border-line"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`grid size-11 shrink-0 place-items-center rounded-lg ${
                            transport ? "bg-[#47566b]/12 text-[#47566b] dark:bg-white/10 dark:text-ink" : "bg-sand text-saffron-icon"
                          }`}
                        >
                          <Icon icon={categoryIcon[p.category]} size={22} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center justify-between gap-x-2 text-xs font-medium text-saffron-text">
                            {mapCategories[p.category].label}
                            {me && (
                              <span className="rounded-md bg-sand px-1.5 py-0.5 font-semibold text-ink tabular-nums">
                                {walkDistance(distanceKm(me, p))}
                              </span>
                            )}
                          </span>
                          <Link href={p.href} className="mt-0.5 block font-serif text-lg leading-snug font-bold text-ink underline-offset-4 hover:underline">
                            {p.name}
                          </Link>
                          <span lang="hi" className="text-sm text-ink-subtle">
                            {p.nameHi}
                          </span>
                        </div>
                      </div>
                      <span className="mt-2 flex-1 text-sm text-ink-muted">{p.summary}</span>
                      <span className="mt-3 flex flex-wrap gap-2 border-t border-line pt-3 text-sm">
                        {mapReady && (
                          <button
                            type="button"
                            data-point-id={p.id}
                            onClick={showOnMap}
                            aria-label={`Show ${p.name} on the map`}
                            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-forest px-4 font-medium text-white hover:bg-forest-deep"
                          >
                            <Icon icon={MapsLocation01Icon} size={16} />
                            Show on map
                          </button>
                        )}
                        <a
                          href={directionsUrl(p.mapsQuery)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Directions to ${p.name} in Google Maps`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line px-3 font-medium text-ink hover:bg-sand"
                        >
                          <Icon icon={Navigation03Icon} size={16} />
                          Directions
                        </a>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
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
                className={`flex origin-bottom items-center gap-1 rounded-full border-2 border-white px-1.5 py-1 text-white shadow-md transition-[scale] duration-150 hover:scale-110 ${
                  pinColour(p.category)
                } ${selectedId === p.id ? "scale-110 ring-4 ring-saffron" : ""}`}
              >
                <Icon icon={categoryIcon[p.category]} size={16} />
                {(labels || selectedId === p.id) && (
                  <span className="max-w-[10rem] truncate pr-1 text-xs font-semibold">{p.name}</span>
                )}
              </span>
              <span className={`h-2 w-0.5 ${pinColour(p.category)}`} />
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
