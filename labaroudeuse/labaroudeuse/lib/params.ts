import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./i18n";
import { getDictionary } from "./dictionary";

/** Legge la lingua dall'indirizzo della pagina e restituisce i testi dell'interfaccia. */
export async function readParams<T extends { locale: string }>(params: Promise<T>) {
  const p = await params;
  if (!isLocale(p.locale)) notFound();
  const locale = p.locale as Locale;
  return { ...p, locale, t: getDictionary(locale) };
}
