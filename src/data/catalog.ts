// Catalog: products, collections, styles and rooms come from a JSON "store" editable in /admin.
// - The build ships store.json as the default.
// - Live edits are saved to R2 (data/store.json); the Worker loads them for prices, and published
//   pages embed them as window.__STORE__ so the browser renders exactly the same data.
// Imported by the storefront, the admin and the Worker: keep this file free of React / browser code.
import DEFAULT_STORE from './store.json';

export type Collection = string;

export interface Product {
  sku: string;
  slug: string;
  title: string; // keyword-rich product name (also the page <title>)
  name: string; // short name for tight spaces
  collection: Collection;
  kind: 'print' | 'bundle';
  price: number; // USD
  short: string;
  description: string;
  image: string; // web preview (public)
  gallery: string[]; // extra public images (mockups)
  includes?: string[]; // bundle -> skus
  keywords: string[];
  landscape?: boolean;
  styles: string[]; // category keys (type 'style')
  rooms: string[]; // category keys (type 'room')
  hidden?: boolean; // not shown / not for sale (kept for earlier buyers' downloads)
}

export interface Category {
  key: string;
  slug: string; // URL: /collections/<slug> or /rooms/<slug>
  name: string; // short menu label
  h1: string;
  title: string; // <title>
  description: string; // meta description
  intro: string[];
  image: string; // hero scene ('' = none)
  faq: { q: string; a: string }[];
}

/** A green-screen room mockup from the library: each opening is a quad (tl, tr, br, bl) in image pixels. */
export interface MockupTemplate {
  id: string;
  name: string;
  url: string; // /img/... or /media/mockups/...
  w: number;
  h: number;
  openings: { quad: number[][]; gain: number[] }[];
}

export interface HomeSettings {
  hero?: string; // big photo at the top of the home page
  heroAlt?: string;
  featured?: string[]; // SKUs shown first ("Our picks")
  featuredTitle?: string;
}

export interface Store {
  version: number;
  updatedAt: string;
  collections: Collection[];
  styles: Category[];
  rooms: Category[];
  products: Product[];
  home?: HomeSettings;
  settings?: { gaId?: string };
  mockups?: MockupTemplate[];
}

export const CURRENCY = 'USD';
export const SITE_URL = 'https://wallarts.fumaops.com';
export const SITE_NAME = 'Wall Arts by Fuma';
export const SUPPORT_EMAIL = 'fumaops@gmail.com';

/** Files every buyer receives for each print (generated from the upscaled master). */
export const FILE_FORMATS = [
  { ratio: '2:3', sizes: '4×6, 8×12, 12×18, 16×24, 20×30 in' },
  { ratio: '3:4', sizes: '6×8, 9×12, 12×16, 18×24 in' },
  { ratio: '4:5', sizes: '8×10, 12×15, 16×20 in' },
  { ratio: '11:14', sizes: '11×14 in' },
  { ratio: 'ISO', sizes: 'A5, A4, A3, A2' },
];

// ---- live data (ES module live bindings: importers always see the current values) ----
export let STORE: Store;
export let COLLECTIONS: Collection[];
export let PRINTS: Product[];
export let BUNDLES: Product[];
export let ALL_PRODUCTS: Product[];

const listeners: (() => void)[] = [];
/** Run fn now and after every setStore (used by derived data such as categories). */
export const onStore = (fn: () => void) => {
  listeners.push(fn);
  if (STORE) fn();
};
export function setStore(s: Store) {
  STORE = s;
  COLLECTIONS = s.collections;
  const visible = s.products.filter(p => !p.hidden);
  PRINTS = visible.filter(p => p.kind === 'print');
  BUNDLES = visible.filter(p => p.kind === 'bundle');
  ALL_PRODUCTS = [...PRINTS, ...BUNDLES];
  listeners.forEach(fn => fn());
}

declare global {
  // eslint-disable-next-line no-var
  var __STORE__: Store | undefined;
}
setStore(globalThis.__STORE__ || (DEFAULT_STORE as unknown as Store));

/** Best image for a product card: a single-frame mockup where the print is clearly identifiable. */
export const cardScene = (p: Product) => p.gallery.find(g => /\/(pompom|framed|shelf|carry)-/.test(g)) || p.gallery[0];

/** Zoom / 100% detail / size-guide images of a print (static /img/... or imported /media/...). */
export const extraImage = (p: Product, kind: 'zoom' | 'detail' | 'sizes') =>
  p.image.startsWith('/media/products/') ? p.image.replace('/media/products/', `/media/${kind}/`) : `/img/${kind}/${p.slug}.webp`;

/** Retired bundles: not sold any more, kept so earlier download links keep working. */
const LEGACY: Record<string, string> = {
  'FUMA-SET-RETRO-12': 'Retro Eclectic',
  'FUMA-SET-KIDS-6': 'Retro Kids',
  'FUMA-SET-COOL-7': 'Cool Animals',
  'FUMA-SET-DOG-6': 'Dog Portraits',
};

/** Products for sale (visible). */
export const bySku = (sku: string) => ALL_PRODUCTS.find(p => p.sku === sku);
export const bySlug = (slug: string) => ALL_PRODUCTS.find(p => p.slug === slug);
/** Any product, hidden ones included (downloads keep working after a product is hidden). */
export const anyBySku = (sku: string) => STORE.products.find(p => p.sku === sku);
/** Sets that contain a given print (for "complete the look"). */
export const setsWith = (p: Product) => BUNDLES.filter(b => b.includes!.includes(p.sku));

/** Expand a list of purchased SKUs to the individual print SKUs the buyer may download. */
export function downloadableSkus(skus: string[]): string[] {
  const out = new Set<string>();
  for (const s of skus) {
    if (LEGACY[s]) {
      STORE.products.filter(p => p.kind === 'print' && p.collection === LEGACY[s]).forEach(p => out.add(p.sku));
      continue;
    }
    const p = anyBySku(s);
    if (!p) continue;
    if (p.kind === 'bundle') p.includes!.forEach(i => out.add(i));
    else out.add(p.sku);
  }
  return [...out];
}
