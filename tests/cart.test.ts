import { describe, expect, it } from 'vitest';
import { addLine, countItems, removeLine, setQuantity, totalCents, type CartLine } from '../src/lib/cart';

const base = { variantId: 'a', productSlug: 'p', name: 'P', variantName: '1 month', priceCents: 999 };

describe('cart helpers', () => {
  it('adds a new line', () => {
    expect(addLine([], base)).toEqual([{ ...base, quantity: 1 }]);
  });

  it('increments an existing line instead of duplicating it', () => {
    const lines = addLine(addLine([], base), base);
    expect(lines).toHaveLength(1);
    expect(lines[0]?.quantity).toBe(2);
  });

  it('removes a line when quantity drops to zero', () => {
    const lines: CartLine[] = [{ ...base, quantity: 1 }];
    expect(setQuantity(lines, 'a', 0)).toEqual([]);
  });

  it('computes totals in cents without float errors', () => {
    const lines: CartLine[] = [{ ...base, quantity: 3 }, { ...base, variantId: 'b', priceCents: 649, quantity: 1 }];
    expect(totalCents(lines)).toBe(3646);
    expect(countItems(lines)).toBe(4);
  });

  it('removeLine ignores unknown ids', () => {
    const lines: CartLine[] = [{ ...base, quantity: 1 }];
    expect(removeLine(lines, 'zzz')).toEqual(lines);
  });
});
