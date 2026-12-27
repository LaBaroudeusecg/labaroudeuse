import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Dancing_Script, La_Belle_Aurore, Cormorant_Garamond, Jost } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/content";
import "../globals.css";

const hand = Dancing_Script({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-hand" });
const belleAurore = La_Belle_Aurore({ subsets: ["latin"], weight: "400", variable: "--font-belle" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-serif" });
const sans = Jost({ subsets: ["latin"], variable: "--font-sans" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: { default: `${site.brand} · ${site.signature}`, template: `%s · ${site.brand}` },
    description: t.home.heroText,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])) },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <html lang={locale} className={`${hand.variable} ${belleAurore.variable} ${serif.variable} ${sans.variable}`}>
      <body>
        <Header locale={locale} t={t} />
        <main>{children}</main>
        <Footer locale={locale} t={t} />
      </body>
    </html>
  );
}
