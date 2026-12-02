// Single source of truth for products and prices.
// Imported by the storefront AND by the Cloudflare Pages Functions (server-side price check),
// so keep this file free of React / browser code.

export type Collection = 'Retro Eclectic' | 'Kids & Nursery';

export interface Product {
  sku: string;
  slug: string;
  title: string;
  collection: Collection;
  kind: 'print' | 'bundle';
  price: number; // USD
  short: string;
  description: string;
  image: string; // web preview (public)
  gallery: string[]; // extra public images (mockups)
  includes?: string[]; // bundle -> skus
  keywords: string[];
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

/** Room scenes (owner's AI-generated empty rooms + the real artwork composited in). */
const SCENES: Record<string, string[]> = {
  'sunset-garden': ['living-retro-b', 'bedroom-retro-c'],
  'groovy-botanicals': ['living-retro-a', 'bedroom-retro-e'],
  'organic-curves': ['living-retro-b', 'living-retro-e'],
  'sunlit-botanicals': ['living-retro-a', 'bedroom-retro-a'],
  'desert-muse': ['bedroom-retro-c', 'living-retro-b'],
  'retro-portrait': ['console-retro', 'living-retro-a', 'bedroom-retro-d'],
  'modern-foliage': ['living-retro-c', 'living-retro-e'],
  'citrus-picnic': ['bedroom-retro-b', 'living-retro-c'],
  'bold-plant-shapes': ['bedroom-retro-d', 'living-retro-c'],
  'sculptural-vase': ['bedroom-retro-b', 'living-retro-d'],
  'coral-bloom': ['bedroom-retro-a', 'living-retro-d'],
  'sun-garden': ['living-retro-d', 'living-retro-e', 'bedroom-retro-e'],
  'pink-daisy-confetti': ['bedroom-kids-c', 'kidsroom-kids'],
  'floral-cat': ['bedroom-kids-b', 'nursery-kids'],
  'rainbow-garden': ['nursery-kids', 'bedroom-kids-a'],
  'smiling-sun': ['bedroom-kids-a', 'kidsroom-kids', 'nursery-kids'],
  'floral-zebra': ['bedroom-kids-c', 'kidsroom-kids'],
  'giraffe-among-flowers': ['shelf-kids', 'bedroom-kids-b', 'kidsroom-kids'],
};

const retro = (n: string, slug: string, title: string, short: string): Product => ({
  sku: `FUMA-RETRO-${n}`,
  slug,
  title,
  collection: 'Retro Eclectic',
  kind: 'print',
  price: 1,
  short,
  description:
    `${short} Part of the Retro Eclectic collection: warm sunset palette, organic curves and botanical shapes ` +
    `with a soft gouache paper texture. Instant digital download — print at home, at a local print shop or with an online printing service.`,
  image: `/img/products/${slug}.webp`,
  gallery: (SCENES[slug] || []).map(n => `/img/scenes/${n}.webp`),
  keywords: ['retro wall art', 'printable wall art', 'boho poster', 'botanical print', 'digital download'],
});

const kids = (n: string, slug: string, title: string, short: string): Product => ({
  sku: `FUMA-KIDS-${n}`,
  slug,
  title,
  collection: 'Kids & Nursery',
  kind: 'print',
  price: 1,
  short,
  description:
    `${short} Bright, cheerful colors with a hand-painted gouache look — made for kids' rooms, nurseries and playrooms. ` +
    `Instant digital download — print at home, at a local print shop or with an online printing service.`,
  image: `/img/products/${slug}.webp`,
  gallery: (SCENES[slug] || []).map(n => `/img/scenes/${n}.webp`),
  keywords: ['kids wall art', 'nursery decor', 'printable nursery art', 'playroom poster', 'digital download'],
});

export const PRINTS: Product[] = [
  retro('01', 'sunset-garden', 'Sunset Garden', 'A bold retro-inspired abstract print with warm sunset tones and organic shapes.'),
  retro('02', 'groovy-botanicals', 'Groovy Botanicals', 'A playful botanical print with a groovy retro composition.'),
  retro('03', 'organic-curves', 'Organic Curves', 'A modern abstract print with flowing organic curves and a retro palette.'),
  retro('04', 'sunlit-botanicals', 'Sunlit Botanicals', 'A cheerful botanical wall art print with a warm, sunlit feel.'),
  retro('05', 'desert-muse', 'Desert Muse', 'A warm, desert-inspired retro art print for colorful contemporary interiors.'),
  retro('06', 'retro-portrait', 'Retro Portrait', 'A stylized portrait artwork with a bold vintage-inspired aesthetic.'),
  retro('07', 'modern-foliage', 'Modern Foliage', 'A contemporary foliage print with bold shapes and a retro mood.'),
  retro('08', 'citrus-picnic', 'Citrus Picnic', 'A playful, colorful still life with a fresh retro feel.'),
  retro('09', 'bold-plant-shapes', 'Bold Plant Shapes', 'A graphic botanical print built around bold, sculptural plant forms.'),
  retro('10', 'sculptural-vase', 'Sculptural Vase', 'A modern still life featuring a decorative sculptural vase.'),
  retro('11', 'coral-bloom', 'Coral Bloom', 'A vibrant floral print with a bold coral color story.'),
  retro('12', 'sun-garden', 'Sun Garden', 'A cheerful retro botanical print with a sunny, colorful mood.'),
  kids('01', 'pink-daisy-confetti', 'Pink Daisy Confetti', 'A joyful pattern of pink daisies, confetti and little rainbows.'),
  kids('06', 'floral-cat', 'Floral Cat', 'A black cat covered in daisies, sitting in a checkerboard flower garden.'),
  kids('07', 'rainbow-garden', 'Rainbow Garden', 'A bright rainbow rising over flowers and a checkerboard ground.'),
  kids('08', 'smiling-sun', 'Smiling Sun', 'A happy smiling sun with groovy pink and orange rays.'),
  kids('09', 'floral-zebra', 'Floral Zebra', 'A striped zebra peeking through oversized retro flowers.'),
  kids('10', 'giraffe-among-flowers', 'Giraffe Among Flowers', 'A sweet giraffe among big orange and pink blooms.'),
];

export const BUNDLES: Product[] = [
  {
    sku: 'FUMA-SET-RETRO-12',
    slug: 'retro-eclectic-set-12',
    title: 'Retro Eclectic — Complete Set of 12',
    collection: 'Retro Eclectic',
    kind: 'bundle',
    price: 3,
    short: 'All 12 Retro Eclectic prints in one download — build a full gallery wall.',
    description:
      'Every print of the Retro Eclectic collection in one bundle: Sunset Garden, Groovy Botanicals, Organic Curves, Sunlit Botanicals, ' +
      'Desert Muse, Retro Portrait, Modern Foliage, Citrus Picnic, Bold Plant Shapes, Sculptural Vase, Coral Bloom and Sun Garden. ' +
      'Each print comes in all the sizes listed below.',
    image: '/img/bundles/retro-eclectic-set.webp',
    gallery: ['living-retro-a', 'living-retro-b', 'living-retro-c', 'living-retro-d', 'bedroom-retro-a'].map(n => `/img/scenes/${n}.webp`),
    includes: PRINTS.filter(p => p.collection === 'Retro Eclectic').map(p => p.sku),
    keywords: ['gallery wall set', 'retro poster set', 'printable wall art bundle'],
  },
  {
    sku: 'FUMA-SET-KIDS-6',
    slug: 'kids-nursery-set-6',
    title: 'Kids & Nursery — Complete Set of 6',
    collection: 'Kids & Nursery',
    kind: 'bundle',
    price: 3,
    short: 'All 6 Kids & Nursery prints in one download — a ready-made playroom gallery wall.',
    description:
      'Every print of the Kids & Nursery collection in one bundle: Pink Daisy Confetti, Floral Cat, Rainbow Garden, Smiling Sun, ' +
      'Floral Zebra and Giraffe Among Flowers. Each print comes in all the sizes listed below.',
    image: '/img/bundles/kids-nursery-set.webp',
    gallery: ['kidsroom-kids', 'nursery-kids', 'bedroom-kids-a', 'bedroom-kids-b', 'bedroom-kids-c'].map(n => `/img/scenes/${n}.webp`),
    includes: PRINTS.filter(p => p.collection === 'Kids & Nursery').map(p => p.sku),
    keywords: ['nursery print set', 'kids gallery wall', 'printable nursery bundle'],
  },
];

export const ALL_PRODUCTS: Product[] = [...PRINTS, ...BUNDLES];

export const bySku = (sku: string) => ALL_PRODUCTS.find(p => p.sku === sku);
export const bySlug = (slug: string) => ALL_PRODUCTS.find(p => p.slug === slug);

/** Expand a list of purchased SKUs to the individual print SKUs the buyer may download. */
export function downloadableSkus(skus: string[]): string[] {
  const out = new Set<string>();
  for (const s of skus) {
    const p = bySku(s);
    if (!p) continue;
    if (p.kind === 'bundle') p.includes!.forEach(i => out.add(i));
    else out.add(p.sku);
  }
  return [...out];
}
