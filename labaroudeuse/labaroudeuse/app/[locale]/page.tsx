import Link from "next/link";
import Image from "next/image";
import Sketch from "@/components/Sketch";
import WorldMap from "@/components/WorldMap";
import { ProductCard } from "@/components/Cards";
import { AirplaneIcon, ArrowIcon, CompassIcon, HeartIcon, LeafIcon, ShopIcon, SproutIcon } from "@/components/Icons";
import { allCities, collections, latestTripDate, placeOfCollection, productsOf } from "@/lib/content";
import { readParams } from "@/lib/params";
import { tr } from "@/lib/i18n";

const featureIcons = [LeafIcon, SproutIcon, HeartIcon, AirplaneIcon, ShopIcon];

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await readParams(params);
  const latest = allCities().slice(0, 4);
  const featured = collections.find((c) => c.featured) ?? collections[0];
  const { country, city, place } = placeOfCollection(featured);

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1 className="hand">{t.home.heroTitle}</h1>
          <p>{t.home.heroText}</p>
          <Link href={`/${locale}/about`} className="btn btn-light">{t.home.heroCta} <ArrowIcon /></Link>
        </div>
        <div className="hero-book">
          <div className="book">
            <Sketch seed="hero" image={place?.image} label={city ? tr(city.name, locale) : ""} sublabel={country ? `${tr(country.name, locale)} ${city?.year ?? ""}` : ""} sizes="50vw" />
          </div>
          <p className="hand hero-note">{t.home.heroNote} ♡</p>
        </div>
      </section>

      <section className="story-intro paper">
        <div className="story-intro-art">
          <div className="polaroid tilt-l">
            <Sketch seed="about" label={t.home.storyEyebrow} sublabel="laBaroudeuse.cg" />
          </div>
        </div>
        <div className="story-intro-copy">
          <span className="eyebrow">{t.home.storyEyebrow}</span>
          <h2 className="hand big">{t.home.storyTitle}</h2>
          <p>{t.home.storyText}</p>
          <Link href={`/${locale}/about`} className="btn btn-outline">{t.home.storyCta} <ArrowIcon /></Link>
        </div>
      </section>

      <section className="map-section paper">
        <div className="map-intro">
          <h2 className="hand big">{t.home.mapTitle}</h2>
          <p>{t.home.mapText}</p>
          <Link href={`/${locale}/journeys`} className="btn btn-outline">{t.home.mapCta} <ArrowIcon /></Link>
        </div>
        <WorldMap locale={locale} />
        <aside className="latest">
          <h3 className="hand"><CompassIcon size={22} /> {t.home.latest}</h3>
          <ul>
            {latest.map(({ country, city }) => {
              const col = collections.find((c) => c.city === city.slug);
              return (
                <li key={city.slug}>
                  <Link href={`/${locale}/journeys/${country.slug}/${city.slug}`}>
                    {city.postcardFrontImage ? <Image src={city.postcardFrontImage} alt={`${tr(city.name, locale)} postcard illustration`} width={251} height={354} className="thumb" unoptimized /> : <Sketch seed={col?.slug ?? city.slug} className="thumb" image={city.places[0]?.image} />}
                    <span>
                      <strong>{tr(city.name, locale)}, {tr(country.name, locale)}</strong>
                      {latestTripDate(country, city) && <small>{latestTripDate(country, city)}</small>}
                      {col && <small className="collection-label">{t.common.collection} {col.number}</small>}
                    </span>
                    <span aria-hidden>›</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>
      </section>

      <section className="featured">
        <div className="featured-photo">
          <div className="polaroid tilt-l"><Sketch seed={featured.slug} image={place?.image} /></div>
          <div className="tag hand">{tr(featured.name, locale)}<br />{t.common.collection} {featured.number}</div>
        </div>
        <div className="featured-text">
          <span className="eyebrow">{t.home.featured}</span>
          <h2>{tr(featured.name, locale)}</h2>
          <p>{tr(featured.description, locale)}</p>
          <Link href={`/${locale}/collections/${featured.slug}`} className="btn btn-outline">{t.home.discover} <ArrowIcon /></Link>
        </div>
        <div className="product-row">
          {productsOf(featured.slug).slice(0, 4).map((p) => (
            <ProductCard key={p.slug} product={p} locale={locale} t={t} />
          ))}
        </div>
      </section>

      <section className="features paper">
        {t.features.map((f, i) => {
          const Icon = featureIcons[i] ?? LeafIcon;
          const inner = (
            <>
              <Icon size={34} />
              <span><strong>{f.title}</strong><small>{f.text}</small></span>
            </>
          );
          return i === 4 ? (
            <Link key={i} href={`/${locale}/find-a-shop`} className="feature">{inner}</Link>
          ) : (
            <div key={i} className="feature">{inner}</div>
          );
        })}
      </section>
    </>
  );
}
