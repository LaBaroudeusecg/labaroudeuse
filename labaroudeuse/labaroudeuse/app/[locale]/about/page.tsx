import Link from "next/link";
import Sketch from "@/components/Sketch";
import WorldMap from "@/components/WorldMap";
import { site, countries, allCities } from "@/lib/content";
import { readParams } from "@/lib/params";
import { pageMeta } from "@/lib/meta";
import { tr } from "@/lib/i18n";

export const generateMetadata = pageMeta((t) => t.about.title);

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await readParams(params);
  const pages = allCities().flatMap(({ country, city }) => city.places.map((place) => ({ country, city, place })));
  return (
    <div className="page">
      <section className="two-col" id="my-story">
        <div className="polaroid tilt-l"><Sketch seed="about" image="" label={site.brand} sublabel={site.signature} /></div>
        <div>
          <header className="page-head left">
            <span className="eyebrow">{t.home.storyEyebrow}</span>
            <h1>{t.about.title}</h1>
            <p className="lead">{t.about.intro}</p>
          </header>
          {t.about.body.map((p, i) => <p key={i}>{p}</p>)}
          <a href={`mailto:${site.email}`} className="btn btn-outline">{t.about.contact}</a>
        </div>
      </section>

      <section className="journal-section" id="sketchbook">
        <header className="page-head">
          <span className="eyebrow">{t.sketchbook.title}</span>
          <h2 className="hand big">{t.sketchbook.processTitle}</h2>
          <p className="lead">{t.sketchbook.intro}</p>
        </header>
        <ol className="steps">
          {t.sketchbook.steps.map((s, i) => (
            <li key={i}><span className="hand step-n">{i + 1}</span><strong>{s.title}</strong><p>{s.text}</p></li>
          ))}
        </ol>
        <h2 className="hand big center">{t.sketchbook.pagesTitle}</h2>
        <div className="scrapbook">
          {pages.map(({ country, city, place }, i) => (
            <Link key={place.slug} href={`/${locale}/journeys/${country.slug}/${city.slug}/${place.slug}`} className={`polaroid ${i % 2 ? "tilt-r" : "tilt-l"}`}>
              <Sketch seed={place.collection || place.slug} image={place.image} label={tr(city.name, locale)} sublabel={place.date} />
              <span className="hand caption">{tr(place.name, locale)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="journal-section" id="my-journeys">
        <header className="page-head">
          <span className="eyebrow">{t.journeys.title}</span>
          <h2 className="hand big">{t.journeys.title}</h2>
          <p className="lead">{t.journeys.intro}</p>
        </header>
        <div className="paper map-full"><WorldMap locale={locale} /></div>
        <div className="grid-cards">
          {countries.map((c) => (
            <Link key={c.slug} href={`/${locale}/journeys/${c.slug}`} className="collection-card">
              <div className="polaroid"><Sketch seed={c.slug} label={tr(c.name, locale)} image={c.cities[0]?.places[0]?.image} /></div>
              <h3>{tr(c.name, locale)}</h3>
              <p>{tr(c.intro, locale)}</p>
              <span className="small muted">{c.cities.map((city) => tr(city.name, locale)).join(" · ")}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
