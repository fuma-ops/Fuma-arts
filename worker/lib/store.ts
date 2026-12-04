// Live catalog for the Worker: data/store.json in R2 (edited in /admin), falling back to the bundled copy.
import { STORE, Store, setStore } from '../../src/data/catalog';
import type { Env } from './server';

let loadedAt = 0;
let etag = '';

export async function loadStore(env: Env, force = false) {
  if (!force && Date.now() - loadedAt < 15_000) return STORE;
  loadedAt = Date.now();
  const head = await env.FILES.head('data/store.json');
  if (!head) return STORE;
  if (head.etag === etag && !force) return STORE;
  const obj = await env.FILES.get('data/store.json');
  if (!obj) return STORE;
  try {
    const s = (await obj.json()) as Store;
    if (Array.isArray(s.products)) {
      setStore(s);
      etag = head.etag;
    }
  } catch {
    /* keep the previous store */
  }
  return STORE;
}

/** Minimal structural validation before saving an admin edit. */
export function validStore(s: unknown): s is Store {
  const x = s as Store;
  if (!x || !Array.isArray(x.products) || !Array.isArray(x.collections) || !Array.isArray(x.styles) || !Array.isArray(x.rooms)) return false;
  const skus = new Set<string>();
  const slugs = new Set<string>();
  for (const p of x.products) {
    if (!p || typeof p.sku !== 'string' || !/^[A-Z0-9-]{3,40}$/.test(p.sku)) return false;
    if (typeof p.slug !== 'string' || !/^[a-z0-9-]{2,80}$/.test(p.slug)) return false;
    if (skus.has(p.sku) || slugs.has(p.slug)) return false;
    skus.add(p.sku);
    slugs.add(p.slug);
    if (typeof p.price !== 'number' || !(p.price > 0) || p.price > 1000) return false;
    if (p.kind !== 'print' && p.kind !== 'bundle') return false;
    if (typeof p.title !== 'string' || typeof p.name !== 'string') return false;
    if (!Array.isArray(p.gallery) || !Array.isArray(p.styles) || !Array.isArray(p.rooms)) return false;
    if (p.kind === 'bundle' && (!Array.isArray(p.includes) || (!p.includes.length && !p.hidden))) return false;
  }
  for (const c of [...x.styles, ...x.rooms]) if (!c || !/^[a-z0-9-]{1,60}$/.test(c.key) || !/^[a-z0-9-]{1,80}$/.test(c.slug)) return false;
  return true;
}
