import ShopForm from "@/components/ShopForm";
import { collections, site } from "@/lib/content";
import { readParams } from "@/lib/params";
import { pageMeta } from "@/lib/meta";
import { tr } from "@/lib/i18n";

export const generateMetadata = pageMeta((t) => t.forShops.title);

export default async function ForShops({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await readParams(params);
  return (
    <div className="page two-col">
      <div>
        <header className="page-head left">
          <h1>{t.forShops.title}</h1>
          <p className="lead">{t.forShops.intro}</p>
        </header>
        <ul className="ticks">
          {t.forShops.points.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </div>
      <div className="paper card-pad">
        <h2 className="hand big">{t.forShops.formTitle}</h2>
        <ShopForm t={t.forShops} email={site.email} collections={collections.map((c) => ({ slug: c.slug, name: tr(c.name, locale) }))} />
      </div>
    </div>
  );
}
