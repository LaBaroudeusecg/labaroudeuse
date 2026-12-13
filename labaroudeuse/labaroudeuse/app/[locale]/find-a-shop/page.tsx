import Link from "next/link";
import { partnerShops } from "@/lib/content";
import { readParams } from "@/lib/params";
import { pageMeta } from "@/lib/meta";
import { ShopIcon } from "@/components/Icons";

export const generateMetadata = pageMeta((t) => t.findShop.title);

export default async function FindShop({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await readParams(params);
  return (
    <div className="page">
      <header className="page-head">
        <h1>{t.findShop.title}</h1>
        <p className="lead">{t.findShop.intro}</p>
      </header>
      {partnerShops.length === 0 ? (
        <div className="paper card-pad center">
          <ShopIcon size={48} />
          <p>{t.findShop.empty}</p>
          <Link href={`/${locale}/for-shops`} className="btn btn-outline">{t.findShop.cta}</Link>
        </div>
      ) : (
        <ul className="shops">
          {partnerShops.map((s) => (
            <li key={s.name} className="paper card-pad">
              <strong>{s.name}</strong>
              <span>{s.address}</span>
              <span>{s.city}, {s.country}</span>
              {s.website && <a href={s.website} target="_blank" rel="noreferrer">{s.website.replace(/^https?:\/\//, "")}</a>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
