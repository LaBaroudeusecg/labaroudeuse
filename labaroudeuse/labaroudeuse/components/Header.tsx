import Link from "next/link";
import { site } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionary";
import LanguageSwitcher from "./LanguageSwitcher";
import { PlaneIcon } from "./Icons";

export function navItems(locale: Locale, t: Dictionary) {
  return [
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/sketchbook`, label: t.nav.sketchbook },
    { href: `/${locale}/journeys`, label: t.nav.journeys },
    { href: `/${locale}/collections`, label: t.nav.collections },
    { href: `/${locale}/shop`, label: t.nav.shop },
    { href: `/${locale}/about`, label: t.nav.about },
  ];
}

export default function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const items = navItems(locale, t);
  return (
    <header className="header">
      <Link href={`/${locale}`} className="brand">
        <PlaneIcon size={34} />
        <span>
          <span className="brand-name">{site.brand}</span>
          <span className="brand-sig">{site.signature}</span>
        </span>
      </Link>
      <nav className="nav-desktop" aria-label="Main navigation">
        {items.map((i) => (
          <Link key={i.href} href={i.href}>{i.label}</Link>
        ))}
      </nav>
      <LanguageSwitcher current={locale} label={t.nav.language} />
      <details className="nav-mobile">
        <summary aria-label={t.nav.menu}><span /><span /><span /></summary>
        <nav>
          {items.map((i) => (
            <Link key={i.href} href={i.href}>{i.label}</Link>
          ))}
          <Link href={`/${locale}/for-shops`}>{t.nav.forShops}</Link>
          <Link href={`/${locale}/find-a-shop`}>{t.nav.findShop}</Link>
        </nav>
      </details>
    </header>
  );
}
