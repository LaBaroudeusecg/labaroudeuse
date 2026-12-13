"use client";

// Interactive travel map with zoom controls and drag-to-explore navigation.
import { useRef, useState } from "react";
import { geoEqualEarth, geoPath, geoCentroid } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import Link from "next/link";
import { countries } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";

const W = 1200;
const H = 550;
const MIN_ZOOM = 1;
const MAX_ZOOM = 5;

const instructions: Record<Locale, string> = {
  it: "Clicca su una puntina o un Paese e viaggia con me!",
  fr: "Cliquez sur une épingle ou un pays et voyagez avec moi !",
  en: "Click a pin or a country and travel with me!",
};

const controls: Record<Locale, { zoomIn: string; zoomOut: string; reset: string; hint: string }> = {
  it: { zoomIn: "Ingrandisci la mappa", zoomOut: "Riduci la mappa", reset: "Reimposta la mappa", hint: "Trascina la mappa per esplorare" },
  fr: { zoomIn: "Zoom avant", zoomOut: "Zoom arrière", reset: "Réinitialiser la carte", hint: "Faites glisser la carte pour explorer" },
  en: { zoomIn: "Zoom in", zoomOut: "Zoom out", reset: "Reset map", hint: "Drag the map to explore" },
};

export default function WorldMap({ locale }: { locale: Locale }) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; panX: number; panY: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const zoomBy = (factor: number) => {
    setZoom((current) => {
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, current * factor));
      const ratio = next / current;
      setPan((currentPan) => ({
        x: W / 2 - (W / 2 - currentPan.x) * ratio,
        y: H / 2 - (H / 2 - currentPan.y) * ratio,
      }));
      return next;
    });
  };

  const resetMap = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
  const all = feature(topo, topo.objects.countries);
  const land = { ...all, features: all.features.filter((f) => f.id !== "010") };
  const projection = geoEqualEarth().fitExtent([[10, 10], [W - 10, H - 10]], land);
  const path = geoPath(projection);
  const visited = new Map(countries.map((c) => [c.isoNumeric, c]));
  const countryFeatures = new Map(land.features.map((f) => [String(f.id ?? "").padStart(3, "0"), f]));
  const pins = countries.flatMap((country) => {
    const countryFeature = countryFeatures.get(country.isoNumeric);
    if (!countryFeature) return [];
    const point = projection(geoCentroid(countryFeature));
    return point ? [{ country, x: point[0], y: point[1] }] : [];
  });
  const countryList = [...countries].sort((a, b) =>
    tr(a.name, locale).localeCompare(tr(b.name, locale), locale)
  );
  const labels = controls[locale];

  return (
    <div className="map-visual">
      <p className="map-instruction"><span aria-hidden="true">📍</span> {instructions[locale]}</p>
      <div className="map-explorer">
        <div className="map-zoom-controls" role="group" aria-label="Map zoom controls">
          <button type="button" onClick={() => zoomBy(1.5)} disabled={zoom >= MAX_ZOOM} aria-label={labels.zoomIn} title={labels.zoomIn}>＋</button>
          <button type="button" onClick={() => zoomBy(1 / 1.5)} disabled={zoom <= MIN_ZOOM} aria-label={labels.zoomOut} title={labels.zoomOut}>−</button>
          <button type="button" onClick={resetMap} disabled={zoom === 1 && pan.x === 0 && pan.y === 0} aria-label={labels.reset} title={labels.reset}>↺</button>
        </div>
        <svg
          className={`worldmap${zoom > 1 ? " is-zoomed" : ""}`}
          viewBox={`0 0 ${W} ${H}`}
          role="group"
          aria-label="Interactive world map of visited countries"
          onPointerDown={(event) => {
            if (event.button !== 0 || zoom <= 1) return;
            drag.current = { x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y, moved: false };
          }}
          onPointerMove={(event) => {
            if (!drag.current) return;
            const rect = event.currentTarget.getBoundingClientRect();
            const dx = (event.clientX - drag.current.x) * (W / rect.width);
            const dy = (event.clientY - drag.current.y) * (H / rect.height);
            if (Math.abs(dx) + Math.abs(dy) > 4) drag.current.moved = true;
            if (drag.current.moved) setPan({ x: drag.current.panX + dx, y: drag.current.panY + dy });
          }}
          onPointerUp={() => {
            suppressClick.current = Boolean(drag.current?.moved);
            drag.current = null;
          }}
          onPointerLeave={() => { drag.current = null; }}
          onClickCapture={(event) => {
            if (suppressClick.current) {
              event.preventDefault();
              event.stopPropagation();
              suppressClick.current = false;
            }
          }}
        >
          <defs>
            <filter id="wm-rough">
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="3" />
              <feDisplacementMap in="SourceGraphic" scale="4" />
            </filter>
          </defs>
          <g transform={`translate(${pan.x} ${pan.y}) translate(${W / 2} ${H / 2}) scale(${zoom}) translate(${-W / 2} ${-H / 2})`}>
            <g filter="url(#wm-rough)">
              {land.features.map((f, i) => {
                const id = String(f.id ?? "").padStart(3, "0");
                const c = visited.get(id);
                const d = path(f) ?? "";
                if (c) {
                  return (
                    <Link key={i} href={`/${locale}/journeys/${c.slug}`} aria-label={tr(c.name, locale)}>
                      <path d={d} className="wm-country wm-visited">
                        <title>{tr(c.name, locale)} — {instructions[locale]}</title>
                      </path>
                    </Link>
                  );
                }
                return <path key={i} d={d} className="wm-country" />;
              })}
            </g>
            {pins.map(({ country, x, y }) => (
              <Link key={country.slug} href={`/${locale}/journeys/${country.slug}`} aria-label={`${tr(country.name, locale)} — ${instructions[locale]}`}>
                <g className="wm-map-pin" transform={`translate(${x},${y})`}>
                  <circle className="wm-pin-target" r="15" />
                  <text className="wm-pin-emoji" textAnchor="middle" dominantBaseline="central">📍</text>
                  <title>{tr(country.name, locale)}</title>
                </g>
              </Link>
            ))}
          </g>
        </svg>
        <p className="map-drag-hint">{labels.hint}</p>
      </div>
      <nav className="country-index" aria-label="Visited countries">
        {countryList.map((country) => (
          <Link key={country.slug} href={`/${locale}/journeys/${country.slug}`}>
            <span className="country-index-pin" aria-hidden="true">📍</span>
            {tr(country.name, locale)}
            <span className="country-index-arrow" aria-hidden="true">↗</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
