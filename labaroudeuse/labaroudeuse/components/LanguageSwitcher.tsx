"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() ?? `/${current}`;
  const rest = pathname.split("/").slice(2).join("/");
  return (
    <nav className="lang" aria-label={label}>
      {locales.map((l) => (
        <Link key={l} href={`/${l}${rest ? `/${rest}` : ""}`} className={l === current ? "active" : ""} hrefLang={l} lang={l}>
          {l.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
