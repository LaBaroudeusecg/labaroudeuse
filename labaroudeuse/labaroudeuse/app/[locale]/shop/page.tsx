import { ProductCard } from "@/components/Cards";
import { collections, productsOf } from "@/lib/content";
import { readParams } from "@/lib/params";
import { pageMeta } from "@/lib/meta";
import { tr } from "@/lib/i18n";

export const generateMetadata = pageMeta((t) => t.shop.title);

export default async function Shop({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await readParams(params);
  return (
    <div className="page">
      <header className="page-head">
        <h1>{t.shop.title}</h1>
        <p className="lead">{t.shop.intro}</p>
        <p className="notice">{t.shop.shopNotice}</p>
      </header>
      <nav className="chips">
        {collections.map((c) => <a key={c.slug} href={`#${c.slug}`}>{tr(c.name, locale)}</a>)}
      </nav>
      {collections.map((c) => (
        <section key={c.slug} id={c.slug}>
          <h2 className="hand big">{t.common.collection} {c.number} · {tr(c.name, locale)}</h2>
          <div className="product-row wide">
            {productsOf(c.slug).map((p) => <ProductCard key={p.slug} product={p} locale={locale} t={t} />)}
          </div>
        </section>
      ))}
      <p className="small muted center">{t.shop.info}</p>
    </div>
  );
}
