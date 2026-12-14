import type { CategoryId, Locale } from '@/config/site';

type Localized = Record<Locale, string>;

export interface Variant {
  id: string;
  name: Localized;
  /** Price in cents to avoid floating-point errors. */
  priceCents: number;
}

export interface Product {
  slug: string;
  category: CategoryId;
  name: Localized;
  description: Localized;
  includes: Localized[];
  stock: number;
  /** Two-letter mark drawn on the generated cover. */
  mark: string;
  variants: Variant[];
}

const l = (es: string, en: string): Localized => ({ es, en });

/** Demo catalogue. Replace with your own products or load them from an API. */
export const products: Product[] = [
  {
    slug: 'ai-assistant-pro',
    category: 'ai',
    name: l('Asistente IA Pro', 'AI Assistant Pro'),
    description: l(
      'Acceso mensual a un asistente de IA para escribir, resumir y programar. Producto de ejemplo.',
      'Monthly access to an AI assistant for writing, summarising and coding. Sample product.',
    ),
    includes: [l('Entrega inmediata', 'Instant delivery'), l('Soporte por email', 'Email support')],
    stock: 99,
    mark: 'AI',
    variants: [
      { id: 'ai-1m', name: l('1 mes', '1 month'), priceCents: 999 },
      { id: 'ai-12m', name: l('12 meses', '12 months'), priceCents: 8990 },
    ],
  },
  {
    slug: 'stream-plus',
    category: 'streaming',
    name: l('Stream Plus', 'Stream Plus'),
    description: l(
      'Suscripción a una plataforma de vídeo bajo demanda. Producto de ejemplo.',
      'Subscription to a video-on-demand platform. Sample product.',
    ),
    includes: [l('Entrega inmediata', 'Instant delivery'), l('Garantía de 30 días', '30-day warranty')],
    stock: 40,
    mark: 'SP',
    variants: [
      { id: 'sp-1m', name: l('1 mes', '1 month'), priceCents: 649 },
      { id: 'sp-6m', name: l('6 meses', '6 months'), priceCents: 3490 },
    ],
  },
  {
    slug: 'design-suite',
    category: 'software',
    name: l('Suite de diseño', 'Design Suite'),
    description: l(
      'Licencia de una suite de diseño para ilustración y maquetación. Producto de ejemplo.',
      'Licence for a design suite covering illustration and layout. Sample product.',
    ),
    includes: [l('Licencia personal', 'Personal licence'), l('Actualizaciones incluidas', 'Updates included')],
    stock: 15,
    mark: 'DS',
    variants: [{ id: 'ds-y', name: l('1 año', '1 year'), priceCents: 4990 }],
  },
  {
    slug: 'game-pass',
    category: 'gaming',
    name: l('Game Pass', 'Game Pass'),
    description: l(
      'Acceso a un catálogo de juegos por suscripción. Producto de ejemplo.',
      'Access to a subscription game library. Sample product.',
    ),
    includes: [l('Entrega inmediata', 'Instant delivery'), l('Soporte por email', 'Email support')],
    stock: 0,
    mark: 'GP',
    variants: [{ id: 'gp-1m', name: l('1 mes', '1 month'), priceCents: 1299 }],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const cheapest = (p: Product) => Math.min(...p.variants.map((v) => v.priceCents));
