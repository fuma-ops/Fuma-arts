import { useEffect, useState } from 'react';
import { bySku, Product } from '../data/catalog';

const KEY = 'fuma-cart-v1';
const subs = new Set<() => void>();

function load(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((s: string) => bySku(s)) : [];
  } catch {
    return [];
  }
}
let skus: string[] = load();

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

export function useCart() {
  const [, force] = useState(0);
  useEffect(() => {
    const f = () => force(n => n + 1);
    subs.add(f);
    return () => {
      subs.delete(f);
    };
  }, []);
  const items = skus.map(bySku).filter(Boolean) as Product[];
  return { skus, items, total: items.reduce((s, p) => s + p.price, 0) };
}

export const money = (n: number) => `$${n.toFixed(2)}`;
