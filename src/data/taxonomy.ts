// SEO taxonomy derived from the store: style pages (/collections/<slug>) and room pages (/rooms/<slug>).
import { ALL_PRODUCTS, Category as StoreCategory, Product, STORE, onStore } from './catalog';

export type CategoryType = 'style' | 'room';
export interface Category extends StoreCategory {
  type: CategoryType;
}

export let STYLES: Category[] = [];
export let ROOMS: Category[] = [];
export let CATEGORIES: Category[] = [];
onStore(() => {
  STYLES = STORE.styles.map(c => ({ ...c, type: 'style' as const }));
  ROOMS = STORE.rooms.map(c => ({ ...c, type: 'room' as const }));
  CATEGORIES = [...STYLES, ...ROOMS];
});

export const tagsOf = (p: Product) => ({ styles: p.styles || [], rooms: p.rooms || [] });
export const categoryPath = (c: Category) => `/${c.type === 'style' ? 'collections' : 'rooms'}/${c.slug}`;
export const findCategory = (type: CategoryType, slug: string) => CATEGORIES.find(c => c.type === type && c.slug === slug);
export const productsIn = (c: Category) =>
  ALL_PRODUCTS.filter(p => (c.type === 'style' ? tagsOf(p).styles : tagsOf(p).rooms).includes(c.key))
    // prints first, bundles last
    .sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'print' ? -1 : 1));
export const categoriesOf = (p: Product) =>
  CATEGORIES.filter(c => (c.type === 'style' ? tagsOf(p).styles : tagsOf(p).rooms).includes(c.key));

const styleName = (key: string) => STYLES.find(s => s.key === key)?.name || key;
/** Page <title>: the keyword-rich product title. */
export const productHeadline = (p: Product) => p.title;
/** e.g. "Christmas · Vintage wall art" for the line under the H1. */
export const styleLine = (p: Product) => tagsOf(p).styles.slice(0, 3).map(styleName).join(' · ') + ' wall art';
/** Main category for breadcrumbs: first room for kids, first style otherwise. */
export function primaryCategory(p: Product) {
  const t = tagsOf(p);
  return t.styles.includes('kids') ? ROOMS.find(c => c.key === t.rooms[0]) : STYLES.find(c => c.key === t.styles[0]) || ROOMS.find(c => c.key === t.rooms[0]);
}
export function relatedTo(p: Product, n = 4) {
  const t = tagsOf(p);
  return ALL_PRODUCTS.filter(x => x.kind === 'print' && x.sku !== p.sku)
    .map(x => ({ x, score: tagsOf(x).styles.filter(s => t.styles.includes(s)).length * 2 + tagsOf(x).rooms.filter(r => t.rooms.includes(r)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map(r => r.x);
}

/** Default SEO texts for a new category created in the admin. */
export function newCategory(type: CategoryType, name: string): StoreCategory {
  const key = name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const h1 = type === 'style' ? `${name} Wall Art Prints` : `${name} Wall Art`;
  return {
    key,
    slug: `${key}-wall-art`,
    name,
    h1,
    title: type === 'style' ? `${h1} — Printable Digital Download` : `${h1} — Printable Posters & Prints`,
    description: `${h1} by Fuma: colorful printable posters, instant digital download in 5 print ratios. Prints from $1, sets $3.`,
    intro: [],
    image: '',
    faq: [],
  };
}
