// Legge i contenuti del sito dalla cartella content/.
// Per modificare testi, viaggi, collezioni e prodotti basta cambiare i file JSON lì dentro.
import countriesData from "@/content/countries.json";
import collectionsData from "@/content/collections.json";
import productsData from "@/content/products.json";
import shopsData from "@/content/shops.json";
import siteData from "@/content/site.json";
import type { Localized } from "./i18n";

export type Place = {
  slug: string;
  name: Localized;
  date: string;
  image: string;
  story: Localized;
  collection: string;
};
export type City = {
  slug: string;
  name: Localized;
  lat: number;
  lon: number;
  year: string;
  intro: Localized;
  places: Place[];
  postcardFrontImage?: string;
  postcardBackImage?: string;
};
export type Country = {
  slug: string;
  isoNumeric: string;
  name: Localized;
  intro: Localized;
  period?: string;
  cities: City[];
};
export type Collection = {
  slug: string;
  number: string;
  country: string;
  city: string;
  theme: Localized;
  name: Localized;
  description: Localized;
  featured: boolean;
};
export type ProductType = "print" | "postcards" | "tote" | "sticker" | string;
export type Product = {
  slug: string;
  collection: string;
  type: ProductType;
  name: Localized;
  description: Localized;
  price: number;
  priceFrom: boolean;
  image: string;
  buyUrl: string;
};
export type PartnerShop = {
  name: string;
  city: string;
  country: string;
  address: string;
  website?: string;
  lat?: number;
  lon?: number;
};

export const site = siteData as { brand: string; signature: string; email: string; instagram: string; quote: Localized };
export const countries = countriesData as Country[];
const countryAlpha2: Record<string, string> = {
  "233": "EE", "578": "NO", "246": "FI", "752": "SE", "428": "LV",
  "208": "DK", "440": "LT", "348": "HU", "276": "DE", "703": "SK",
  "040": "AT", "124": "CA", "528": "NL", "203": "CZ", "705": "SI",
  "250": "FR", "356": "IN", "616": "PL", "642": "RO", "840": "US",
  "826": "GB", "372": "IE",
};

/** Drapeau emoji du pays à partir de son code ISO numérique. */
export function countryFlag(country: Pick<Country, "isoNumeric">): string {
  const code = countryAlpha2[country.isoNumeric];
  return code
    ? String.fromCodePoint(...[...code].map((letter) => 127397 + letter.charCodeAt(0)))
    : "";
}

export const collections = collectionsData as Collection[];
export const products = productsData as Product[];
export const partnerShops = shopsData as PartnerShop[];

export const getCountry = (slug: string) => countries.find((c) => c.slug === slug);
export const getCity = (country: string, city: string) => getCountry(country)?.cities.find((c) => c.slug === city);
export const getPlace = (country: string, city: string, place: string) =>
  getCity(country, city)?.places.find((p) => p.slug === place);
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsOf = (collection: string) => products.filter((p) => p.collection === collection);

/** Converte una data di viaggio o una période de pays en valeur chronologique. */
function dateScore(value: string): number {
  const exact = value.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (exact) return Date.UTC(Number(exact[3]), Number(exact[2]) - 1, Number(exact[1]));

  const monthYear = value.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{4})$/i);
  if (monthYear) {
    const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
    return Date.UTC(Number(monthYear[2]), months.indexOf(monthYear[1].slice(0, 3).toLowerCase()), 1);
  }

  const range = value.match(/^(\d{4})[–-](\d{4})$/);
  if (range) return Date.UTC(Number(range[2]), 11, 31);

  const year = value.match(/^(\d{4})$/);
  if (year) return Date.UTC(Number(year[1]), 11, 31);

  return Number.NEGATIVE_INFINITY;
}

/** Date à afficher : dernière visite détaillée, sinon période du pays. */
export function latestTripDate(country: Country, city: City): string {
  const datedPlaces = city.places.filter((place) => place.date && dateScore(place.date) !== Number.NEGATIVE_INFINITY);
  if (datedPlaces.length) {
    return datedPlaces.reduce((latest, place) =>
      dateScore(place.date) > dateScore(latest) ? place.date : latest, datedPlaces[0].date);
  }
  return country.period || city.year || "";
}

/** Toutes les villes, triées de la plus ancienne à la plus récente pour la liste de la page d'accueil. */
export function allCities() {
  return countries
    .flatMap((country) => country.cities.map((city) => ({ country, city })))
    .sort((a, b) => dateScore(latestTripDate(b.country, b.city)) - dateScore(latestTripDate(a.country, a.city)));
}

/** Il primo luogo (disegno) di una collezione, per collegare collezione e viaggio. */
export function placeOfCollection(collection: Collection) {
  const city = getCity(collection.country, collection.city);
  const place = city?.places.find((p) => p.collection === collection.slug);
  return { country: getCountry(collection.country), city, place };
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(value);
}
