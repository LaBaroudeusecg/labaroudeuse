import Link from "next/link";
import type { Collection, Product } from "@/lib/content";
import { formatPrice, getCollection } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionary";
import Sketch from "./Sketch";

/** Immagine del prodotto: foto vera se presente, altrimenti un'anteprima con il disegno. */
export function ProductVisual({ product, locale }: { product: Product; locale: Locale }) {
  const col = getCollection(product.collection);
  const label = col ? tr(col.name, locale) : "";
  if (product.image) {
    return <div className="pv"><Sketch seed={product.slug} image={product.image} alt={tr(product.name, locale)} /></div>;
  }
  return (
    <div className={`pv pv-${product.type}`}>
      <div className="pv-item">
        <Sketch seed={product.collection} label={product.type === "sticker" ? undefined : label} />
        {product.type === "postcards" && <Sketch seed={product.collection + "b"} className="pv-second" />}
      </div>
    </div>
  );
}

export function ProductCard({ product, locale, t }: { product: Product; locale: Locale; t: Dictionary }) {
  return (
    <Link href={`/${locale}/shop/${product.slug}`} className="product-card">
      <ProductVisual product={product} locale={locale} />
      <span className="product-name">{tr(product.name, locale)}</span>
      <span className="product-price">
        {product.priceFrom ? `${t.common.from} ` : ""}
        {formatPrice(product.price)}
      </span>
    </Link>
  );
}

export function CollectionCard({ collection, locale, t }: { collection: Collection; locale: Locale; t: Dictionary }) {
  return (
    <Link href={`/${locale}/collections/${collection.slug}`} className="collection-card">
      <div className="polaroid">
        <Sketch seed={collection.slug} label={tr(collection.name, locale)} sublabel={`${t.common.collection} ${collection.number}`} />
      </div>
      <span className="eyebrow">{tr(collection.theme, locale)}</span>
      <h3>{tr(collection.name, locale)}</h3>
      <p>{tr(collection.description, locale)}</p>
    </Link>
  );
}
