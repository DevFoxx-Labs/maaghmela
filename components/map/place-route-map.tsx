"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { GeoJSONSource, Map as MlMap, Marker as MlMarker } from "maplibre-gl";
import {
  Car01Icon,
  LocationUser01Icon,
  MapPinIcon,
  MapsLocation01Icon,
  WalkingIcon,
} from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { MAP_BOUNDS, MAP_MIN_ZOOM } from "@/lib/map/bounds";
import { MAP_WORKER_URL } from "@/lib/map/config";
import { melaMapStyle } from "@/lib/map/style";
import { bearingDeg, compassWord, distanceKm, insideBounds, walkDistance, type LatLng } from "@/lib/geo";
import { currentTheme, subscribeTheme } from "@/lib/theme/color-scheme";

export type RouteOption = {
  id: string;
  from: string;
  profile: "car" | "foot";
  km: number;
  origin: [number, number];
  line: [number, number][];
};

const [W, S, E, N] = MAP_BOUNDS;
const NEAR_BOUNDS = [W - 0.05, S - 0.05, E + 0.05, N + 0.05] as const;
const ROUTE_SOURCE = "place-route";

/**
 * Small map on a place page: the place's pin, the chosen route drawn from a fixed start point
 * (station, bus stand, airport, Sangam) and, if the visitor asks, their own position with the
 * straight-line distance and direction. MapLibre and our own tiles load only when the map
 * scrolls near the screen. The visitor's position never leaves the phone; routes are prebuilt.
 */
export function PlaceRouteMap({
  name,
  dest,
  routes,
}: {
  name: string;
  dest: LatLng;
  routes: RouteOption[];
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const markers = useRef<{ dest?: MlMarker; origin?: MlMarker; me?: MlMarker }>({});
  const watchId = useRef<number | null>(null);

  const [near, setNear] = useState(false);
  // "idle" covers both "not near the screen yet" and "loading": the same placeholder shows.
  const [status, setStatus] = useState<"idle" | "ready" | "error">("idle");
  const [els, setEls] = useState<{ dest: HTMLElement; origin: HTMLElement; me: HTMLElement } | null>(null);
  const [routeId, setRouteId] = useState(routes[0]?.id ?? "");
  const [me, setMe] = useState<LatLng | null>(null);
  const [locating, setLocating] = useState<"off" | "finding" | "on">("off");
  const [geoMsg, setGeoMsg] = useState<string | null>(null);

  const route = routes.find((r) => r.id === routeId) ?? routes[0];

  // Load the map only when it comes near the screen (keeps the page's first load light).
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      queueMicrotask(() => setNear(true));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    let cancelled = false;
    let unsubscribeTheme = () => {};
    const style = () => melaMapStyle(currentTheme(), window.location.origin);

    import("maplibre-gl")
      .then((ml) => {
        if (cancelled || !containerRef.current) return;
        ml.setWorkerUrl(MAP_WORKER_URL);
        const map = new ml.Map({
          container: containerRef.current,
          style: style(),
          center: [dest.lng, dest.lat],
          zoom: 14,
          minZoom: MAP_MIN_ZOOM,
          maxZoom: 18,
          maxBounds: [
            [W - 0.03, S - 0.03],
            [E + 0.03, N + 0.03],
          ],
          // Credits are shown as text under the map (always visible, never covering the route).
          attributionControl: false,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
          cooperativeGestures: true,
        });
        map.touchZoomRotate.disableRotation();
        map.keyboard.disableRotation();
        map.addControl(new ml.NavigationControl({ showCompass: false }), "top-right");
        map.addControl(new ml.ScaleControl({ unit: "metric" }), "bottom-left");
        mapRef.current = map;

        const div = () => document.createElement("div");
        const destEl = div();
        const originEl = div();
        const meEl = div();
        markers.current.dest = new ml.Marker({ element: destEl, anchor: "bottom" }).setLngLat([dest.lng, dest.lat]).addTo(map);
        markers.current.origin = new ml.Marker({ element: originEl });
        markers.current.me = new ml.Marker({ element: meEl });

        // The route layer is re-added after every style change (theme switch replaces the style).
        const addRouteLayer = () => {
          if (map.getSource(ROUTE_SOURCE)) return;
          const css = getComputedStyle(document.documentElement);
          const lineColor = css.getPropertyValue("--saffron-icon").trim() || "#b8692a";
          map.addSource(ROUTE_SOURCE, { type: "geojson", data: { type: "FeatureCollection", features: [] } });
          map.addLayer({
            id: "place-route-casing",
            type: "line",
            source: ROUTE_SOURCE,
            layout: { "line-cap": "round", "line-join": "round" },
            paint: { "line-color": "#ffffff", "line-width": 8, "line-opacity": 0.9 },
          });
          map.addLayer({
            id: "place-route-line",
            type: "line",
            source: ROUTE_SOURCE,
            layout: { "line-cap": "round", "line-join": "round" },
            paint: { "line-color": lineColor, "line-width": 4.5 },
          });
          window.dispatchEvent(new Event("mm:place-route-ready"));
        };
        map.on("style.load", addRouteLayer);
        map.once("load", () => {
          if (cancelled) return;
          addRouteLayer();
          setStatus("ready");
        });
        unsubscribeTheme = subscribeTheme(() => map.setStyle(style()));
        setEls({ dest: destEl, origin: originEl, me: meEl });
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
      unsubscribeTheme();
      mapRef.current?.remove();
      mapRef.current = null;
      markers.current = {};
    };
  }, [near, dest.lat, dest.lng]);

  // Draw the chosen route and fit it on screen.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || status !== "ready" || !route) return;
    const draw = () => {
      const src = map.getSource(ROUTE_SOURCE) as GeoJSONSource | undefined;
      if (!src) return;
      src.setData({
        type: "Feature",
        properties: {},
        geometry: { type: "LineString", coordinates: route.line },
      });
      markers.current.origin?.setLngLat(route.origin).addTo(map);
      const lngs = route.line.map((p) => p[0]);
      const lats = route.line.map((p) => p[1]);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      map.fitBounds(
        [
          [Math.min(...lngs), Math.min(...lats)],
          [Math.max(...lngs), Math.max(...lats)],
        ],
        { padding: { top: 72, bottom: 48, left: 40, right: 64 }, maxZoom: 16, duration: reduce ? 0 : 600 },
      );
    };
    draw();
    window.addEventListener("mm:place-route-ready", draw);
    return () => window.removeEventListener("mm:place-route-ready", draw);
  }, [route, status]);

  useEffect(() => {
    const map = mapRef.current;
    const m = markers.current.me;
    if (!map || !m) return;
    if (me) m.setLngLat([me.lng, me.lat]).addTo(map);
    else m.remove();
  }, [me, els]);

  useEffect(
    () => () => {
      if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
    },
    [],
  );

  function startLocating() {
    if (!("geolocation" in navigator)) {
      setGeoMsg("This browser can't share your location.");
      return;
    }
    setGeoMsg(null);
    setLocating("finding");
    watchId.current = navigator.geolocation.watchPosition(
      (pos) => {
        const here = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setMe(here);
        setLocating("on");
        const map = mapRef.current;
        if (map && insideBounds(here, NEAR_BOUNDS)) {
          map.fitBounds(
            [
              [Math.min(here.lng, dest.lng), Math.min(here.lat, dest.lat)],
              [Math.max(here.lng, dest.lng), Math.max(here.lat, dest.lat)],
            ],
            { padding: 60, maxZoom: 16, duration: 0 },
          );
        }
      },
      (err) => {
        stopLocating();
        setGeoMsg(
          err.code === err.PERMISSION_DENIED
            ? "Location permission was refused. You can allow it in your browser settings and try again."
            : "Your location could not be found. Try again in the open.",
        );
      },
      { enableHighAccuracy: true, maximumAge: 15_000, timeout: 20_000 },
    );
  }

  function stopLocating() {
    if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
    watchId.current = null;
    setMe(null);
    setLocating("off");
  }

  const away = me ? distanceKm(me, dest) : null;
  const farAway = me ? !insideBounds(me, NEAR_BOUNDS) : false;

  return (
    <div ref={wrapRef} className="overflow-hidden rounded-xl border border-line bg-paper-raised">
      {routes.length > 0 && (
        <div role="group" aria-label="Show the route from" className="scroll-row flex gap-2 px-3 py-3">
          {routes.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={r.id === route?.id}
              onClick={() => setRouteId(r.id)}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors ${
                r.id === route?.id
                  ? "border-forest bg-forest text-white"
                  : "border-line bg-paper text-ink-muted hover:border-saffron-icon hover:text-ink"
              }`}
            >
              <Icon icon={r.profile === "foot" ? WalkingIcon : Car01Icon} size={16} />
              {r.from}
              <span className={`rounded-md px-1.5 text-xs tabular-nums ${r.id === route?.id ? "bg-white/20" : "bg-sand text-ink"}`}>
                {r.km} km
              </span>
            </button>
          ))}
        </div>
      )}

      <ul aria-hidden="true" className="flex flex-wrap gap-x-4 gap-y-1 border-t border-line px-4 py-2 text-xs text-ink">
        <li className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-forest" />
          {name}
        </li>
        {route && (
          <li className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#47566b]" />
            {route.from}
          </li>
        )}
        <li className="flex items-center gap-1.5">
          <span className="h-1 w-4 rounded-full bg-saffron-icon" />
          {route?.profile === "foot" ? "Walking route" : "Road route"}
        </li>
      </ul>
      <div className="relative aspect-[4/3] border-t border-line bg-sand sm:aspect-[16/9]">
        <div
          ref={containerRef}
          className="h-full w-full"
          role="region"
          aria-label={`Map showing ${name}${route ? ` and the route from ${route.from}` : ""}. The written directions below give the same route.`}
        />
        {status !== "ready" && (
          <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-ink-muted">
            {status === "error" ? (
              <p className="max-w-sm">The map could not load on this device or network. The written directions below give the same routes.</p>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <span className="grid size-12 place-items-center rounded-full bg-paper-raised text-saffron-icon shadow-md">
                  <Icon icon={MapsLocation01Icon} size={24} />
                </span>
                <p>Loading the map…</p>
              </div>
            )}
          </div>
        )}
        {status === "ready" && (
          <button
            type="button"
            disabled={locating === "finding"}
            onClick={locating === "off" ? startLocating : stopLocating}
            aria-pressed={locating !== "off"}
            className={`absolute start-3 top-3 z-[5] inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 text-sm font-medium shadow-md disabled:opacity-60 ${
              locating === "off" ? "border-line bg-paper-raised text-ink hover:bg-sand" : "border-[#2a7ae2] bg-[#2a7ae2] text-white"
            }`}
          >
            <Icon icon={LocationUser01Icon} size={18} />
            {locating === "off" ? "Show where I am" : locating === "finding" ? "Finding you…" : "Stop showing me"}
          </button>
        )}
      </div>

      <p className="border-t border-line px-4 py-1.5 text-[0.6875rem] text-ink-subtle">
        Map data{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">
          © OpenStreetMap contributors
        </a>{" "}
        · Protomaps · MapLibre
      </p>
      <div aria-live="polite" className="px-4 py-3 text-sm text-ink-muted empty:hidden">
        {geoMsg}
        {me && away !== null && (
          <>
            You are <strong className="text-ink">{farAway ? `about ${Math.round(away)} km` : walkDistance(away)}</strong> (straight line)
            from {name}, which is to your <strong className="text-ink">{compassWord(bearingDeg(me, dest))}</strong>.
            {farAway ? " You seem to be outside Prayagraj, so the map can't show you." : " Roads add distance; follow the route or Google Maps."}{" "}
            Your position stays on this phone.
          </>
        )}
      </div>

      {els &&
        createPortal(
          <span role="img" aria-label={name} className="flex flex-col items-center">
            <span className="grid size-9 place-items-center rounded-full border-2 border-white bg-forest text-white shadow-md">
              <Icon icon={MapPinIcon} size={20} />
            </span>
            <span className="h-2 w-0.5 bg-forest" />
          </span>,
          els.dest,
        )}
      {els &&
        createPortal(
          <span aria-hidden="true" className="grid size-7 place-items-center rounded-full border-2 border-white bg-[#47566b] text-white shadow-md">
            <Icon icon={route?.profile === "foot" ? WalkingIcon : Car01Icon} size={14} />
          </span>,
          els.origin,
        )}
      {els &&
        createPortal(
          <span aria-hidden="true" className="relative grid size-5 place-items-center">
            <span className="absolute inset-0 rounded-full bg-[#2a7ae2]/40 motion-safe:animate-ping" />
            <span className="relative size-4 rounded-full border-2 border-white bg-[#2a7ae2] shadow" />
          </span>,
          els.me,
        )}
    </div>
  );
}
