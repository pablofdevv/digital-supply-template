/** Edit this file to rebrand the template. Everything else reads from here. */
export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';

export const site = {
  brand: 'YOUR BRAND',
  currency: 'EUR',
  supportEmail: 'support@example.com',
  /** Set to true to require a real payment backend. The template ships in demo mode. */
  demo: true,
} as const;

export const categories = ['ai', 'streaming', 'software', 'gaming'] as const;
export type CategoryId = (typeof categories)[number];
