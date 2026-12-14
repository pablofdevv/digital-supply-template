import type { Locale } from '@/config/site';
import { site } from '@/config/site';

/** Format an amount in cents for the given locale. */
export const formatMoney = (cents: number, locale: Locale): string =>
  new Intl.NumberFormat(locale === 'es' ? 'es-ES' : 'en-GB', {
    style: 'currency',
    currency: site.currency,
  }).format(cents / 100);
