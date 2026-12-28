import Link from "next/link";
import Image from "next/image";
import Sketch from "@/components/Sketch";
import { allCities } from "@/lib/content";
import { readParams } from "@/lib/params";
import { pageMeta } from "@/lib/meta";
import { tr } from "@/lib/i18n";

export const generateMetadata = pageMeta((t) => t.sketchbook.title);

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await readParams(params);
  const pages = allCities().flatMap(({ country, city }) => city.places.map((place) => ({ country, city, place })));
  return (
    <div className="page">
      <section className="journal-story-layout" id="my-story">
        <header className="page-head left">
          <span className="eyebrow">{t.home.storyEyebrow}</span>
          <h1>{t.sketchbook.title}</h1>
          <h2 className="hand big">{t.sketchbook.storyTitle}</h2>
        </header>
        <div className="journal-story-paper">
          <div className="story journal-story-copy">
            <div className="polaroid tilt-l journal-story-photo">
              <img src="/images/journal-sketch.webp" alt="Dessin de carnet représentant une voyageuse avec son sac à dos et sa valise" width={620} height={827} className="personal-photo" loading="eager" />
            </div>
            {t.sketchbook.story.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </div>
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
    </div>
  );
}
