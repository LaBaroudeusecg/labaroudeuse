import type { Metadata } from "next";
import Link from "next/link";
import WorldMap from "@/components/WorldMap";
import Sketch from "@/components/Sketch";
import { countries, countryFlagCode } from "@/lib/content";
import { readParams } from "@/lib/params";
import { tr, isLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: getDictionary(locale).journeys.title } : {};
}

export default async function Journeys({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await readParams(params);
  return (
    <div className="page">
      <header className="page-head">
        <h1>{t.journeys.title}</h1>
        <p className="lead">{t.journeys.intro}</p>
        {t.journeys.story?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
      </header>
      <div className="paper map-full"><WorldMap locale={locale} /></div>
      <div className="grid-cards">
        {countries.map((c) => (
          <Link key={c.slug} href={`/${locale}/journeys/${c.slug}`} className="collection-card">
            <div className="polaroid"><Sketch seed={c.slug} label={tr(c.name, locale)} image={c.cities[0]?.places[0]?.image} /></div>
            <h3><img src={`https://flagcdn.com/w40/${countryFlagCode(c).toLowerCase()}.png`} alt="" width="24" height="18" className="country-flag" /> {tr(c.name, locale)}</h3>
            {c.period && <p className="small muted">{c.period}</p>}
            <p>{tr(c.intro, locale)}</p>
            <span className="small muted">{c.cities.map((city) => tr(city.name, locale)).join(" · ")}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
