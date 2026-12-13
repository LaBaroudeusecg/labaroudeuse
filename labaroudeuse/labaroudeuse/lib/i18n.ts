// Lingue del sito. Per aggiungerne una:
// 1) aggiungi il codice qui sotto (es. "en", "de")
// 2) crea il file messages/<codice>.json copiando messages/it.json
// 3) aggiungi la traduzione nei file di content/ (campo "<codice>")
export const locales = ["it", "fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "it";

export const localeNames: Record<Locale, string> = {
  it: "Italiano",
  fr: "Français",
  en: "English",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Un testo tradotto: { it: "...", fr: "...", en: "..." } (le lingue mancanti usano l'italiano). */
export type Localized = Partial<Record<Locale, string>> & { it: string };

export function tr(text: Localized | undefined, locale: Locale): string {
  if (!text) return "";
  return text[locale] ?? text[defaultLocale] ?? "";
}
