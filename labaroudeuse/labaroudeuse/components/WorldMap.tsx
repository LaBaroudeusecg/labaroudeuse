// Mappa del mondo disegnata al momento della pubblicazione (nessun servizio esterno).
// I Paesi presenti in content/countries.json sono colorati e cliccabili.
import { geoEqualEarth, geoPath, geoCentroid } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import Link from "next/link";
import { countries } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";

const W = 960;
const H = 440;
const FONT = 22;

type Box = { x: number; y: number; w: number; h: number };
const overlaps = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** Sceglie per ogni etichetta una posizione libera (destra, sinistra, sopra, sotto) per evitare sovrapposizioni. */
function placeLabels(pins: { x: number; y: number; text: string }[]) {
  const taken: Box[] = pins.map((p) => ({ x: p.x - 6, y: p.y - 6, w: 12, h: 12 }));
  return pins.map((p) => {
    const w = p.text.length * FONT * 0.42 + 4;
    const options = [
      { dx: 10, dy: -8, anchor: "start" },
      { dx: -10, dy: -8, anchor: "end" },
      { dx: 10, dy: 18, anchor: "start" },
      { dx: -10, dy: 18, anchor: "end" },
      { dx: 0, dy: -14, anchor: "middle" },
      { dx: 0, dy: 26, anchor: "middle" },
    ] as const;
    const box = (o: (typeof options)[number]): Box => ({
      x: o.anchor === "start" ? p.x + o.dx : o.anchor === "end" ? p.x + o.dx - w : p.x - w / 2,
      y: p.y + o.dy - FONT * 0.75,
      w,
      h: FONT * 0.9,
    });
    const choice = options.find((o) => !taken.some((t) => overlaps(t, box(o)))) ?? options[0];
    taken.push(box(choice));
    return choice;
  });
}

export default function WorldMap({ locale }: { locale: Locale }) {
  const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
  const all = feature(topo, topo.objects.countries);
  // Senza l'Antartide la mappa resta più grande e leggibile.
  const land = { ...all, features: all.features.filter((f) => f.id !== "010") };
  const projection = geoEqualEarth().fitExtent([[10, 10], [W - 10, H - 10]], land);
  const path = geoPath(projection);
  // Una sola etichetta per Paese, posizionata vicino al centro geografico del suo territorio.
  const countryFeatures = new Map(land.features.map((f) => [String(f.id ?? "").padStart(3, "0"), f]));
  const pins = countries.flatMap((country) => {
    const countryFeature = countryFeatures.get(country.isoNumeric);
    if (!countryFeature) return [];
    const p = projection(geoCentroid(countryFeature));
    return p ? [{
      key: country.slug,
      href: `/${locale}/journeys/${country.slug}`,
      x: p[0],
      y: p[1],
      text: tr(country.name, locale),
    }] : [];
  });
  const labels = placeLabels(pins);
  const visited = new Map(countries.map((c) => [c.isoNumeric, c]));

  return (
    <svg className="worldmap" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="World map">
      <defs>
        <filter id="wm-rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="4" />
        </filter>
      </defs>
      <g filter="url(#wm-rough)">
        {land.features.map((f, i) => {
          const id = String(f.id ?? "").padStart(3, "0");
          const c = visited.get(id);
          const d = path(f) ?? "";
          if (c) {
            return (
              <Link key={i} href={`/${locale}/journeys/${c.slug}`} aria-label={tr(c.name, locale)}>
                <path d={d} className="wm-country wm-visited">
                  <title>{tr(c.name, locale)}</title>
                </path>
              </Link>
            );
          }
          return <path key={i} d={d} className="wm-country" />;
        })}
      </g>
      {pins.map((pin, i) => (
        <Link key={pin.key} href={pin.href}>
          <g className="wm-pin" transform={`translate(${pin.x},${pin.y})`}>
            <circle r="9" className="wm-pin-halo" />
            <circle r="4.5" />
            <text x={labels[i].dx} y={labels[i].dy} textAnchor={labels[i].anchor} className="wm-pin-label">
              {pin.text}
            </text>
          </g>
        </Link>
      ))}
    </svg>
  );
}
