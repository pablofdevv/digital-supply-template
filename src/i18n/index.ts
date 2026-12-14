import { DEFAULT_LOCALE, LOCALES, type Locale } from '@/config/site';
import { en } from './en';
import { es, type Dictionary } from './es';

const dictionaries: Record<Locale, Dictionary> = { es, en };

export const isLocale = (value: string | undefined): value is Locale =>
  !!value && (LOCALES as readonly string[]).includes(value);

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

/** Build a localized internal path such as `/es/catalog/`. */
export const localePath = (locale: Locale, path = ''): string => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\/|\/$/g, '');
  return `${base}/${locale}/${clean ? `${clean}/` : ''}`;
};

export const otherLocale = (locale: Locale): Locale => (locale === 'es' ? 'en' : 'es');
export { DEFAULT_LOCALE, LOCALES };
