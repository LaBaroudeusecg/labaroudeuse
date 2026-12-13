import type { Metadata } from "next";
import { getDictionary, type Dictionary } from "./dictionary";
import { isLocale } from "./i18n";

/** Titolo della pagina preso dai testi dell'interfaccia. */
export function pageMeta(pick: (t: Dictionary) => string) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    return isLocale(locale) ? { title: pick(getDictionary(locale)) } : {};
  };
}
