// Interactive travel map: visited countries are highlighted and linked.
// Country names live in a clear index below the map, avoiding crowded labels in Europe.
import { geoEqualEarth, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import Link from "next/link";
import { countries } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";

const W = 960;
const H = 440;

export default function WorldMap({ locale }: { locale: Locale }) {
  const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
  const all = feature(topo, topo.objects.countries);
  const land = { ...all, features: all.features.filter((f) => f.id !== "010") };
  const projection = geoEqualEarth().fitExtent([[10, 10], [W - 10, H - 10]], land);
  const path = geoPath(projection);
  const visited = new Map(countries.map((c) => [c.isoNumeric, c]));
  const countryList = [...countries].sort((a, b) =>
    tr(a.name, locale).localeCompare(tr(b.name, locale), locale)
  );

  return (
    <div className="map-visual">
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
                    <title>{tr(c.name, locale)}</title>
                  </path>
                </Link>
              );
            }
            return <path key={i} d={d} className="wm-country" />;
          })}
        </g>
      </svg>
      <nav className="country-index" aria-label="Visited countries">
        {countryList.map((country) => (
          <Link key={country.slug} href={`/${locale}/journeys/${country.slug}`}>
            {tr(country.name, locale)}
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
