import { writable, derived, get } from 'svelte/store';

export interface CartLine {
  variantId: string;
  productSlug: string;
  name: string;
  variantName: string;
  priceCents: number;
  quantity: number;
}

const STORAGE_KEY = 'ds-cart-v2';

/** Pure helpers, kept separate from the store so they are easy to test. */
export const addLine = (lines: CartLine[], line: Omit<CartLine, 'quantity'>, qty = 1): CartLine[] => {
  const existing = lines.find((l) => l.variantId === line.variantId);
  if (existing) return lines.map((l) => (l === existing ? { ...l, quantity: l.quantity + qty } : l));
  return [...lines, { ...line, quantity: qty }];
};

export const removeLine = (lines: CartLine[], variantId: string): CartLine[] =>
  lines.filter((l) => l.variantId !== variantId);

export const setQuantity = (lines: CartLine[], variantId: string, quantity: number): CartLine[] =>
  quantity <= 0 ? removeLine(lines, variantId) : lines.map((l) => (l.variantId === variantId ? { ...l, quantity } : l));

export const totalCents = (lines: CartLine[]): number => lines.reduce((sum, l) => sum + l.priceCents * l.quantity, 0);
export const countItems = (lines: CartLine[]): number => lines.reduce((sum, l) => sum + l.quantity, 0);

const load = (): CartLine[] => {
  if (typeof localStorage === 'undefined') return [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(parsed) ? (parsed as CartLine[]) : [];
  } catch {
    return [];
  }
};

export const cart = writable<CartLine[]>(load());
export const cartOpen = writable(false);
export const cartTotal = derived(cart, totalCents);
export const cartCount = derived(cart, countItems);

if (typeof localStorage !== 'undefined') {
  cart.subscribe((lines) => localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)));
}

export const addToCart = (line: Omit<CartLine, 'quantity'>) => {
  cart.update((lines) => addLine(lines, line));
  cartOpen.set(true);
};
export const removeFromCart = (variantId: string) => cart.update((lines) => removeLine(lines, variantId));
export const updateQuantity = (variantId: string, quantity: number) =>
  cart.update((lines) => setQuantity(lines, variantId, quantity));
export const clearCart = () => cart.set([]);
export const snapshot = () => get(cart);
