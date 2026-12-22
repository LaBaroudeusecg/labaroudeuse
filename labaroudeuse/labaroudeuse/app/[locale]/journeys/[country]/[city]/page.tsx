import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Sketch from "@/components/Sketch";
import Breadcrumb from "@/components/Breadcrumb";
import { CollectionCard } from "@/components/Cards";
import { allCities, collections, getCity, getCountry } from "@/lib/content";
import { readParams } from "@/lib/params";
import { isLocale, locales, tr } from "@/lib/i18n";

type Params = Promise<{ locale: string; country: string; city: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) => allCities().map(({ country, city }) => ({ locale, country: country.slug, city: city.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, country, city } = await params;
  const c = getCity(country, city);
  return c && isLocale(locale) ? { title: tr(c.name, locale), description: tr(c.intro, locale) } : {};
}

export default async function CityPage({ params }: { params: Params }) {
  const { locale, t, country: cSlug, city: citySlug } = await readParams(params);
  const country = getCountry(cSlug);
  const city = getCity(cSlug, citySlug);
  if (!country || !city) notFound();
  const cityCollections = collections.filter((c) => c.country === country.slug && c.city === city.slug);
  return (
    <div className="page">
      <Breadcrumb items={[
        { href: `/${locale}/journeys`, label: t.journeys.title },
        { href: `/${locale}/journeys/${country.slug}`, label: tr(country.name, locale) },
        { label: tr(city.name, locale) },
      ]} />
      <header className="page-head">
        <span className="hand date">{tr(country.name, locale)}{city.year ? ` · ${city.year}` : ""}</span>
        <h1>{tr(city.name, locale)}</h1>
        <p className="lead">{tr(city.intro, locale)}</p>
      </header>
      {city.postcardFrontImage && city.postcardBackImage && (
        <section className="ny-postcard" aria-label="New York City postcard">
          <div className="ny-postcard-side">
            <Image src={city.postcardFrontImage} alt="Illustrated front of the New York City postcard" width={251} height={354} priority />
            <span className="small muted">New York City · illustrated front</span>
          </div>
          <div className="ny-postcard-side">
            <Image src={city.postcardBackImage} alt="Back of the New York City postcard" width={247} height={335} />
            <span className="small muted">Postcard back</span>
          </div>
        </section>
      )}
      {city.places.length > 0 && <h2 className="hand big">{t.common.places}</h2>}
      {city.places.length > 0 && <div className="grid-cards">
        {city.places.map((p) => (
          <Link key={p.slug} href={`/${locale}/journeys/${country.slug}/${city.slug}/${p.slug}`} className="collection-card">
            <div className="polaroid"><Sketch seed={p.collection || p.slug} label={tr(p.name, locale)} sublabel={p.date} image={p.image} /></div>
            <h3>{tr(p.name, locale)}</h3>
            <p>{tr(p.story, locale).slice(0, 120)}…</p>
          </Link>
        ))}
      </div>}
      {cityCollections.length > 0 && (
        <>
          <h2 className="hand big">{t.nav.collections}</h2>
          <div className="grid-cards">
            {cityCollections.map((c) => <CollectionCard key={c.slug} collection={c} locale={locale} t={t} />)}
          </div>
        </>
      )}
    </div>
  );
}
