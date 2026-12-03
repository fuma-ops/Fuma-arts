// Single source of truth for products and prices.
// Imported by the storefront AND by the Cloudflare Pages Functions (server-side price check),
// so keep this file free of React / browser code.

export type Collection = 'Retro Eclectic' | 'Retro Kids' | 'Cool Animals' | 'Dog Portraits' | 'Cat Portraits';
export const COLLECTIONS: Collection[] = ['Retro Eclectic', 'Retro Kids', 'Cool Animals', 'Dog Portraits', 'Cat Portraits'];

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
  'rainbow-garden': ['bedroom-kids-a', 'nursery-kids'],
  'smiling-sun': ['bedroom-kids-a', 'nursery-kids'],
  'floral-zebra': ['bedroom-kids-c', 'kidsroom-kids'],
  'giraffe-among-flowers': ['shelf-kids', 'bedroom-kids-b', 'kidsroom-kids'],
  // lot 2
  'cool-panda': ['pompom-cool-panda', 'kidsroom-cool', 'bedroom-cool-a', 'gallery-kids', 'carry-cool-panda'],
  'cool-giraffe': ['pompom-cool-giraffe', 'kidsroom-cool', 'bedroom-cool-a', 'gallery-kids', 'carry-cool-giraffe'],
  'scooter-ducks': ['pompom-scooter-ducks', 'kidsroom-cool', 'gallery-kids', 'carry-scooter-ducks'],
  'vintage-convertibles': ['pompom-vintage-convertibles', 'kidsroom-cool', 'gallery-kids', 'carry-vintage-convertibles'],
  'brothers-best-friends': ['pompom-brothers-best-friends', 'nursery-cool', 'gallery-kids', 'carry-brothers-best-friends'],
  'scooter-cats': ['pompom-scooter-cats', 'nursery-cool', 'bedroom-cool-b', 'gallery-kids', 'carry-scooter-cats'],
  'scooter-dachshunds': ['pompom-scooter-dachshunds', 'nursery-cool', 'bedroom-cool-b', 'gallery-kids', 'carry-scooter-dachshunds'],
  'lavender-frenchie': ['living-dogs-a', 'framed-lavender-frenchie', 'gallery-pets', 'carry-lavender-frenchie'],
  'corgi-in-beret': ['living-dogs-b', 'framed-corgi-in-beret', 'pompom-corgi-in-beret', 'gallery-pets', 'carry-corgi-in-beret'],
  'teal-dachshund': ['living-dogs-b', 'framed-teal-dachshund', 'gallery-pets', 'carry-teal-dachshund'],
  'curly-poodle': ['living-dogs-a', 'framed-curly-poodle', 'gallery-pets', 'carry-curly-poodle'],
  'dachshund-with-bow': ['living-dogs-a', 'framed-dachshund-with-bow', 'gallery-pets', 'carry-dachshund-with-bow'],
  'flower-dalmatian': ['living-dogs-b', 'framed-flower-dalmatian', 'pompom-flower-dalmatian', 'gallery-pets', 'carry-flower-dalmatian'],
  'cat-in-mustard-scarf': ['bedroom-cats-a', 'framed-cat-in-mustard-scarf', 'gallery-pets', 'carry-cat-in-mustard-scarf'],
  'cat-in-pink-beret': ['bedroom-cats-a', 'framed-cat-in-pink-beret', 'gallery-pets', 'carry-cat-in-pink-beret'],
  'cat-with-polka-bow': ['bedroom-cats-b', 'framed-cat-with-polka-bow', 'pompom-cat-with-polka-bow', 'gallery-kids', 'carry-cat-with-polka-bow'],
  'cat-in-daisy-glasses': ['bedroom-cats-b', 'framed-cat-in-daisy-glasses', 'pompom-cat-in-daisy-glasses', 'gallery-pets', 'carry-cat-in-daisy-glasses'],
  'cool-animals-set': ['carry-cool-panda', 'gallery-kids', 'kidsroom-cool', 'nursery-cool'],
  'dog-portraits-set': ['carry-lavender-frenchie', 'gallery-pets', 'living-dogs-a', 'living-dogs-b'],
  'cat-portraits-set': ['carry-cat-in-pink-beret', 'gallery-pets', 'bedroom-cats-a', 'bedroom-cats-b'],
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
  collection: 'Retro Kids',
  kind: 'print',
  price: 1,
  short,
  description:
    `${short} Bright retro colors with a hand-painted gouache look — a cheerful accent for bedrooms and living rooms. ` +
    `Instant digital download — print at home, at a local print shop or with an online printing service.`,
  image: `/img/products/${slug}.webp`,
  gallery: (SCENES[slug] || []).map(n => `/img/scenes/${n}.webp`),
  keywords: ['retro wall art', 'retro animal print', 'printable wall art', 'digital download'],
});

const EXTRA_COPY: Record<string, string> = {
  'Cool Animals': 'Bold, flat colors and clean shapes with a fun attitude — perfect for kids’ rooms, playrooms and nurseries.',
  'Dog Portraits': 'A whimsical painted dog portrait with lots of personality — a happy gift for dog lovers and a fun piece for living rooms, entryways and kids’ rooms.',
  'Cat Portraits': 'A cozy, hand-painted cat portrait with soft colors — lovely for cat lovers, bedrooms, nurseries and reading corners.',
};
const extra = (prefix: string, n: string, slug: string, title: string, collection: Collection, short: string): Product => ({
  sku: `FUMA-${prefix}-${n}`,
  slug,
  title,
  collection,
  kind: 'print',
  price: 1,
  short,
  description: `${short} ${EXTRA_COPY[collection]} Instant digital download — print at home, at a local print shop or with an online printing service.`,
  image: `/img/products/${slug}.webp`,
  gallery: (SCENES[slug] || []).map(s => `/img/scenes/${s}.webp`),
  keywords: [],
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
  // ---- Cool Animals (flat, bold, playful) ----
  extra('COOL', '01', 'cool-panda', 'Cool Panda', 'Cool Animals', 'A smiling panda in black sunglasses and a red star bandana on a sky-blue background.'),
  extra('COOL', '02', 'cool-giraffe', 'Cool Giraffe', 'Cool Animals', 'A laid-back giraffe in sunglasses with a red star bandana on a bright blue sky.'),
  extra('COOL', '03', 'scooter-ducks', 'Scooter Ducks', 'Cool Animals', 'Two happy ducks in baseball caps riding a blue kick scooter together.'),
  extra('COOL', '04', 'vintage-convertibles', 'Vintage Convertibles', 'Cool Animals', 'Three vintage convertible cars stacked in red, blue and green on a cream background.'),
  extra('COOL', '05', 'brothers-best-friends', 'Brothers Make the Best Friends', 'Cool Animals', 'Colorful hand-lettered quote “Brothers make the best friends” with stars and blue stripes.'),
  extra('COOL', '06', 'scooter-cats', 'Scooter Cats', 'Cool Animals', 'Two cool cats in sunglasses and scarves riding a cream vintage scooter on blue wavy stripes.'),
  extra('COOL', '07', 'scooter-dachshunds', 'Scooter Dachshunds', 'Cool Animals', 'Two dachshunds in sunglasses and red scarves cruising on a vintage scooter over blue wavy stripes.'),
  // ---- Dog Portraits (painterly, textured) ----
  extra('DOG', '01', 'lavender-frenchie', 'Lavender Frenchie', 'Dog Portraits', 'A lavender French bulldog in round pink sunglasses, pearls and a polka-dot top.'),
  extra('DOG', '02', 'corgi-in-beret', 'Corgi in a Beret', 'Dog Portraits', 'A smiling corgi in a teal beret and striped scarf, with a thick painted texture.'),
  extra('DOG', '03', 'teal-dachshund', 'Teal Dachshund', 'Dog Portraits', 'A teal dachshund in yellow round sunglasses and a pink polka-dot sweater, in profile.'),
  extra('DOG', '04', 'curly-poodle', 'Curly Poodle', 'Dog Portraits', 'A curly red poodle with yellow flower-print glasses and a playful pink tongue.'),
  extra('DOG', '05', 'dachshund-with-bow', 'Dachshund with a Bow', 'Dog Portraits', 'An elegant dachshund in floral sunglasses, a ruffled polka-dot sweater and a red bow.'),
  extra('DOG', '06', 'flower-dalmatian', 'Flower Dalmatian', 'Dog Portraits', 'A sweet dalmatian with a daisy bandana and painted tulips, in a thick textured style.'),
  // ---- Cat Portraits (soft, cozy) ----
  extra('CAT', '01', 'cat-in-mustard-scarf', 'Cat in a Mustard Scarf', 'Cat Portraits', 'A fluffy grey cat with teal ears, dreaming in a cozy mustard scarf.'),
  extra('CAT', '02', 'cat-in-pink-beret', 'Cat in a Pink Beret', 'Cat Portraits', 'A ginger tabby in a pink beret and a striped teal scarf, eyes softly closed.'),
  extra('CAT', '03', 'cat-with-polka-bow', 'Cat with a Polka Bow', 'Cat Portraits', 'A cream kitten with a pink polka-dot bow, a dotted scarf and a heart sweater.'),
  extra('CAT', '04', 'cat-in-daisy-glasses', 'Cat in Daisy Glasses', 'Cat Portraits', 'A grey cat in yellow daisy glasses, a heart scarf and a flowery green sweater.'),
];

// every print also gets its own single-frame mockup (used on product cards)
for (const p of PRINTS) {
  const f = `/img/scenes/framed-${p.slug}.webp`;
  if (!p.gallery.includes(f)) p.gallery.push(f);
}
/** Best image for a product card: a single-frame mockup where the print is clearly identifiable. */
export const cardScene = (p: Product) =>
  p.gallery.find(g => /\/(pompom|framed|shelf|carry)-/.test(g)) || p.gallery[0];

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
    title: 'Retro Kids — Complete Set of 6',
    collection: 'Retro Kids',
    kind: 'bundle',
    price: 3,
    short: 'All 6 Retro Kids prints in one download — a cheerful retro gallery wall.',
    description:
      'Every print of the Retro Kids collection in one bundle: Pink Daisy Confetti, Floral Cat, Rainbow Garden, Smiling Sun, ' +
      'Floral Zebra and Giraffe Among Flowers. Each print comes in all the sizes listed below.',
    image: '/img/bundles/kids-nursery-set.webp',
    gallery: ['kidsroom-kids', 'nursery-kids', 'bedroom-kids-a', 'bedroom-kids-b', 'bedroom-kids-c'].map(n => `/img/scenes/${n}.webp`),
    includes: PRINTS.filter(p => p.collection === 'Retro Kids').map(p => p.sku),
    keywords: ['nursery print set', 'kids gallery wall', 'printable nursery bundle'],
  },
  setOf('COOL', 'cool-animals-set', 'Cool Animals', 'Cool Animals — Complete Set', 'All the Cool Animals prints in one download — a bold, fun gallery wall for a kids’ room or playroom.'),
  setOf('DOG', 'dog-portraits-set', 'Dog Portraits', 'Dog Portraits — Complete Set', 'All the painted dog portraits in one download — a happy gallery wall for dog lovers.'),
  setOf('CAT', 'cat-portraits-set', 'Cat Portraits', 'Cat Portraits — Complete Set', 'All the cozy cat portraits in one download — a sweet gallery wall for cat lovers.'),
];

function setOf(prefix: string, slug: string, collection: Collection, title: string, short: string): Product {
  const items = PRINTS.filter(p => p.collection === collection);
  return {
    sku: `FUMA-SET-${prefix}-${items.length}`,
    slug,
    title: `${title} of ${items.length}`,
    collection,
    kind: 'bundle',
    price: 3,
    short,
    description: `${short} Includes: ${items.map(p => p.title).join(', ')}. Each print comes in all the sizes listed below.`,
    image: `/img/bundles/${slug}.webp`,
    gallery: (SCENES[slug] || []).map(s => `/img/scenes/${s}.webp`),
    includes: items.map(p => p.sku),
    keywords: [],
  };
}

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
