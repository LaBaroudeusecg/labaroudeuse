// Interactive travel map: visited countries are highlighted and marked with clickable vintage-style pins.
import { geoEqualEarth, geoPath, geoCentroid } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import Link from "next/link";
import { countries } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";

const W = 1200;
const H = 550;

const instructions: Record<Locale, string> = {
  it: "Clicca su una puntina o su un Paese per esplorare il viaggio.",
  fr: "Cliquez sur une épingle ou un pays pour découvrir le voyage.",
  en: "Click a pin or a country to explore the journey.",
};

export default function WorldMap({ locale }: { locale: Locale }) {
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

  return (
    <div className="map-visual">
      <p className="map-instruction"><span aria-hidden="true">📍</span> {instructions[locale]}</p>
      <svg className="worldmap" viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Interactive world map of visited countries">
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
      </svg>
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
