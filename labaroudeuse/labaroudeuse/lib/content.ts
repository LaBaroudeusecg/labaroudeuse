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

/** Tutte le città con il loro Paese, dalla più recente (ordine del file, ultime in fondo). */
export function allCities() {
  return countries.flatMap((country) => country.cities.map((city) => ({ country, city })));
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
