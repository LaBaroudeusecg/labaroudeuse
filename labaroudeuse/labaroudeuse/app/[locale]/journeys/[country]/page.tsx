import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Sketch from "@/components/Sketch";
import Breadcrumb from "@/components/Breadcrumb";
import { countries, getCountry, countryFlagCode } from "@/lib/content";
import { readParams } from "@/lib/params";
import { isLocale, locales, tr } from "@/lib/i18n";

type Params = Promise<{ locale: string; country: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) => countries.map((c) => ({ locale, country: c.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, country } = await params;
  const c = getCountry(country);
  return c && isLocale(locale) ? { title: tr(c.name, locale), description: tr(c.intro, locale) } : {};
}

export default async function CountryPage({ params }: { params: Params }) {
  const { locale, t, country: slug } = await readParams(params);
  const country = getCountry(slug);
  if (!country) notFound();
  return (
    <div className="page">
      <Breadcrumb items={[{ href: `/${locale}/journeys`, label: t.journeys.title }, { label: `${countryFlagCode(country)} ${tr(country.name, locale)}` }]} />
      <header className="page-head">
        <h1><img src={`https://flagcdn.com/w40/${countryFlagCode(country).toLowerCase()}.png`} alt="" width="24" height="18" className="country-flag" /> {tr(country.name, locale)}</h1>
        {country.period && <p className="small muted">{country.period}</p>}
        <p className="lead">{tr(country.intro, locale)}</p>
      </header>
      <h2 className="hand big">{t.common.cities}</h2>
      <div className="grid-cards">
        {country.cities.map((city) => (
          <Link key={city.slug} href={`/${locale}/journeys/${country.slug}/${city.slug}`} className="collection-card">
            {city.postcardFrontImage && city.postcardBackImage ? (<div className="ny-postcard-preview"><Image src={city.postcardFrontImage} alt="New York City postcard front" width={251} height={354} /><Image src={city.postcardBackImage} alt="New York City postcard back" width={247} height={335} /></div>) : (<div className="polaroid"><Sketch seed={city.slug} label={tr(city.name, locale)} sublabel={city.year} image={city.places[0]?.image} /></div>)}
            <h3>{tr(city.name, locale)}</h3>
            <p>{tr(city.intro, locale)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
