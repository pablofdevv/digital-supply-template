import { describe, expect, it } from 'vitest';
import { categories } from '../src/config/site';
import { cheapest, getProduct, products } from '../src/data/products';
import { en } from '../src/i18n/en';
import { es } from '../src/i18n/es';

describe('catalogue data', () => {
  it('has unique slugs and variant ids', () => {
    const slugs = products.map((p) => p.slug);
    const variants = products.flatMap((p) => p.variants.map((v) => v.id));
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(variants).size).toBe(variants.length);
  });

  it('uses only declared categories and positive integer prices', () => {
    for (const p of products) {
      expect(categories).toContain(p.category);
      for (const v of p.variants) expect(Number.isInteger(v.priceCents) && v.priceCents > 0).toBe(true);
    }
  });

  it('finds products and the cheapest variant', () => {
    const p = getProduct('ai-assistant-pro');
    expect(p).toBeDefined();
    expect(p && cheapest(p)).toBe(999);
    expect(getProduct('nope')).toBeUndefined();
  });
});

describe('translations', () => {
  it('es and en expose the same keys', () => {
    const keys = (o: object, p = ''): string[] =>
      Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [`${p}${k}`]));
    expect(keys(en).sort()).toEqual(keys(es).sort());
  });
});
