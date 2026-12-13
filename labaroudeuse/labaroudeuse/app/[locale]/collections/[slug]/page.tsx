import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Sketch from "@/components/Sketch";
import Breadcrumb from "@/components/Breadcrumb";
import { ProductCard } from "@/components/Cards";
import { ArrowIcon } from "@/components/Icons";
import { collections, getCollection, placeOfCollection, productsOf } from "@/lib/content";
import { readParams } from "@/lib/params";
import { isLocale, locales, tr } from "@/lib/i18n";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) => collections.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = getCollection(slug);
  return c && isLocale(locale) ? { title: tr(c.name, locale), description: tr(c.description, locale) } : {};
}

export default async function CollectionPage({ params }: { params: Params }) {
  const { locale, t, slug } = await readParams(params);
  const collection = getCollection(slug);
  if (!collection) notFound();
  const { country, city, place } = placeOfCollection(collection);
  return (
    <div className="page">
      <Breadcrumb items={[{ href: `/${locale}/collections`, label: t.collections.title }, { label: tr(collection.name, locale) }]} />
      <section className="featured flat">
        <div className="featured-photo">
          <div className="polaroid tilt-l"><Sketch seed={collection.slug} image={place?.image} /></div>
          <div className="tag hand">{tr(collection.name, locale)}<br />{t.common.collection} {collection.number}</div>
        </div>
        <div className="featured-text">
          <span className="eyebrow">{t.common.collection} {collection.number} · {tr(collection.theme, locale)}</span>
          <h1>{tr(collection.name, locale)}</h1>
          <p>{tr(collection.description, locale)}</p>
          {country && city && place && (
            <Link href={`/${locale}/journeys/${country.slug}/${city.slug}/${place.slug}`} className="btn btn-outline">
              {t.common.theStory}: {tr(place.name, locale)} <ArrowIcon />
            </Link>
          )}
        </div>
      </section>
      <div className="product-row wide">
        {productsOf(collection.slug).map((p) => <ProductCard key={p.slug} product={p} locale={locale} t={t} />)}
      </div>
    </div>
  );
}
