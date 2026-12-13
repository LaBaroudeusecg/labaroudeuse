import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Sketch from "@/components/Sketch";
import Breadcrumb from "@/components/Breadcrumb";
import { ProductCard } from "@/components/Cards";
import { ArrowIcon } from "@/components/Icons";
import { allCities, getCity, getCollection, getCountry, getPlace, productsOf } from "@/lib/content";
import { readParams } from "@/lib/params";
import { isLocale, locales, tr } from "@/lib/i18n";

type Params = Promise<{ locale: string; country: string; city: string; place: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    allCities().flatMap(({ country, city }) => city.places.map((p) => ({ locale, country: country.slug, city: city.slug, place: p.slug })))
  );
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, country, city, place } = await params;
  const p = getPlace(country, city, place);
  return p && isLocale(locale) ? { title: tr(p.name, locale), description: tr(p.story, locale) } : {};
}

export default async function PlacePage({ params }: { params: Params }) {
  const { locale, t, country: cSlug, city: citySlug, place: pSlug } = await readParams(params);
  const country = getCountry(cSlug);
  const city = getCity(cSlug, citySlug);
  const place = getPlace(cSlug, citySlug, pSlug);
  if (!country || !city || !place) notFound();
  const collection = getCollection(place.collection);
  const items = collection ? productsOf(collection.slug) : [];

  return (
    <div className="page">
      <Breadcrumb items={[
        { href: `/${locale}/journeys`, label: t.journeys.title },
        { href: `/${locale}/journeys/${country.slug}`, label: tr(country.name, locale) },
        { href: `/${locale}/journeys/${country.slug}/${city.slug}`, label: tr(city.name, locale) },
        { label: tr(place.name, locale) },
      ]} />
      <article className="place">
        <div className="place-drawing">
          <div className="book"><Sketch seed={place.collection || place.slug} image={place.image} label={tr(city.name, locale)} sublabel={place.date} alt={tr(place.name, locale)} sizes="(max-width: 900px) 100vw, 60vw" /></div>
          {!place.image && <p className="small muted center">{t.common.placeholder}</p>}
        </div>
        <div className="place-text">
          <span className="hand date">{t.common.drawnOn} {place.date}</span>
          <h1>{tr(place.name, locale)}</h1>
          <h2 className="eyebrow">{t.common.theStory}</h2>
          <p className="story">{tr(place.story, locale)}</p>
          {collection && (
            <Link href={`/${locale}/collections/${collection.slug}`} className="btn btn-outline">
              {t.common.collection} {collection.number} · {tr(collection.name, locale)} <ArrowIcon />
            </Link>
          )}
        </div>
      </article>
      {items.length > 0 && (
        <section>
          <h2 className="hand big">{t.common.productsFromDrawing}</h2>
          <div className="product-row wide">
            {items.map((p) => <ProductCard key={p.slug} product={p} locale={locale} t={t} />)}
          </div>
        </section>
      )}
    </div>
  );
}
