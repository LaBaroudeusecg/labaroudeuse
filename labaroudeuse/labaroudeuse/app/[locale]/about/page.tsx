import Sketch from "@/components/Sketch";
import { site } from "@/lib/content";
import { readParams } from "@/lib/params";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = pageMeta((t) => t.about.title);

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { t } = await readParams(params);
  return (
    <div className="page two-col">
      <div className="polaroid tilt-l"><Sketch seed="about" image="" label={site.brand} sublabel={site.signature} /></div>
      <div>
        <header className="page-head left">
          <h1>{t.about.title}</h1>
          <p className="lead">{t.about.intro}</p>
        </header>
        {t.about.body.map((p, i) => <p key={i}>{p}</p>)}
        <a href={`mailto:${site.email}`} className="btn btn-outline">{t.about.contact}</a>
      </div>
    </div>
  );
}
