import it from "@/messages/it.json";
import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import type { Locale } from "./i18n";

export type Dictionary = typeof it;

const dictionaries: Record<Locale, Dictionary> = { it, fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
