'use client';

export type CartLine = { slug: string; qty: number };

const KEY = 'dukkan-cart';
export const CART_EVENT = 'dukkan-cart-change';

export function readCart(): CartLine[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as CartLine[]) : [];
    return Array.isArray(parsed) ? parsed.filter((l) => l && typeof l.slug === 'string') : [];
  } catch {
    return [];
  }
}

export function cartCount(): number {
  return readCart().reduce((n, line) => n + (Number(line.qty) || 0), 0);
}

export function addToCart(slug: string, qty = 1): void {
  const cart = readCart();
  const line = cart.find((l) => l.slug === slug);
  if (line) line.qty += qty;
  else cart.push({ slug, qty });
  try {
    window.localStorage.setItem(KEY, JSON.stringify(cart));
  } catch {
    /* storage can be unavailable in private mode; the button still responds */
  }
  window.dispatchEvent(new Event(CART_EVENT));
}
