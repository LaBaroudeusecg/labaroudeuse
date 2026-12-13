import Link from "next/link";
import { site } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionary";
import { navItems } from "./Header";
import { PlaneIcon } from "./Icons";

export default function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="footer">
      <div className="quote-band">
        <p className="hand">“{tr(site.quote, locale)}”</p>
        <PlaneIcon size={36} />
      </div>
      <div className="footer-inner">
        <div>
          <p className="brand-name">{site.brand}</p>
          <p className="brand-sig">{site.signature}</p>
        </div>
        <nav aria-label="Footer navigation">
          {navItems(locale, t).map((i) => (
            <Link key={i.href} href={i.href}>{i.label}</Link>
          ))}
          <Link href={`/${locale}/for-shops`}>{t.nav.forShops}</Link>
          <Link href={`/${locale}/find-a-shop`}>{t.nav.findShop}</Link>
        </nav>
        <div>
          <p>{t.footer.contact}: <a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a></p>
        </div>
      </div>
      <p className="footer-legal">© {new Date().getFullYear()} {site.brand}. {t.footer.rights}</p>
    </footer>
  );
}
