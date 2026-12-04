import { useSyncExternalStore } from 'react';
import { bySku, Product } from '../data/catalog';
import { track } from './analytics';

const KEY = 'fuma-cart-v1';
const EMPTY: string[] = [];
const subs = new Set<() => void>();

function load(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((s: string) => bySku(s)) : [];
  } catch {
    return [];
  }
}
let skus: string[] = typeof window === 'undefined' ? EMPTY : load();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(skus));
  } catch {
    /* private mode: cart still works for this visit */
  }
  subs.forEach(f => f());
}

export const cart = {
  add(sku: string) {
    if (!skus.includes(sku)) {
      skus = [...skus, sku];
      save();
      const p = bySku(sku);
      if (p) track.addToCart(p);
    }
  },
  remove(sku: string) {
    skus = skus.filter(s => s !== sku);
    save();
  },
  clear() {
    skus = [];
    save();
  },
};

const subscribe = (f: () => void) => {
  subs.add(f);
  return () => {
    subs.delete(f);
  };
};

export function useCart() {
  // Server / hydration snapshot is always empty so pre-rendered HTML matches the first client render.
  const list = useSyncExternalStore(subscribe, () => skus, () => EMPTY);
  const items = list.map(bySku).filter(Boolean) as Product[];
  return { skus: list, items, total: items.reduce((s, p) => s + p.price, 0) };
}

export const money = (n: number) => `$${n.toFixed(2)}`;
