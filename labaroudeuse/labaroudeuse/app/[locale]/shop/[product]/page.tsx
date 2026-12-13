import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import { ProductCard, ProductVisual } from "@/components/Cards";
import { formatPrice, getCollection, getProduct, placeOfCollection, products, productsOf } from "@/lib/content";
import { readParams } from "@/lib/params";
import { isLocale, locales, tr } from "@/lib/i18n";

type Params = Promise<{ locale: string; product: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) => products.map((p) => ({ locale, product: p.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, product } = await params;
  const p = getProduct(product);
  return p && isLocale(locale) ? { title: tr(p.name, locale), description: tr(p.description, locale) } : {};
}

export default async function ProductPage({ params }: { params: Params }) {
  const { locale, t, product: slug } = await readParams(params);
  const product = getProduct(slug);
  if (!product) notFound();
  const collection = getCollection(product.collection);
  const origin = collection ? placeOfCollection(collection) : undefined;
  const others = productsOf(product.collection).filter((p) => p.slug !== product.slug);

  return (
    <div className="page">
      <Breadcrumb items={[
        { href: `/${locale}/shop`, label: t.shop.title },
        ...(collection ? [{ href: `/${locale}/collections/${collection.slug}`, label: tr(collection.name, locale) }] : []),
        { label: tr(product.name, locale) },
      ]} />
      <article className="product-detail">
        <ProductVisual product={product} locale={locale} />
        <div>
          {collection && <span className="eyebrow">{t.common.collection} {collection.number} · {tr(collection.name, locale)}</span>}
          <h1>{tr(product.name, locale)}</h1>
          <p className="price">{product.priceFrom ? `${t.common.from} ` : ""}{formatPrice(product.price)}</p>
          <p>{tr(product.description, locale)}</p>
          {product.buyUrl ? (
            <a href={product.buyUrl} className="btn btn-dark">{t.common.buy}</a>
          ) : (
            <span className="btn btn-disabled" aria-disabled>{t.common.comingSoon}</span>
          )}
          <p className="small muted">{t.shop.info}</p>
          {origin?.country && origin.city && origin.place && (
            <p>
              <span className="hand date">{t.common.theStory}: </span>
              <Link href={`/${locale}/journeys/${origin.country.slug}/${origin.city.slug}/${origin.place.slug}`}>
                {tr(origin.place.name, locale)}, {tr(origin.city.name, locale)}
              </Link>
            </p>
          )}
        </div>
      </article>
      {others.length > 0 && (
        <div className="product-row wide">
          {others.map((p) => <ProductCard key={p.slug} product={p} locale={locale} t={t} />)}
        </div>
      )}
    </div>
  );
}
