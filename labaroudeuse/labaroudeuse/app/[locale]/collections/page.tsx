import { CollectionCard } from "@/components/Cards";
import { collections } from "@/lib/content";
import { readParams } from "@/lib/params";
import { pageMeta } from "@/lib/meta";
import { tr } from "@/lib/i18n";

export const generateMetadata = pageMeta((t) => t.collections.title);

export default async function Collections({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await readParams(params);
  const themes = [...new Set(collections.map((c) => tr(c.theme, locale)))];
  return (
    <div className="page">
      <header className="page-head">
        <h1>{t.collections.title}</h1>
        <p className="lead">{t.collections.intro}</p>
      </header>
      {themes.map((theme) => (
        <section key={theme}>
          <h2 className="hand big">{theme}</h2>
          <div className="grid-cards">
            {collections.filter((c) => tr(c.theme, locale) === theme).map((c) => (
              <CollectionCard key={c.slug} collection={c} locale={locale} t={t} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
