// SEO taxonomy: which styles and rooms each print suits, and the category landing pages.
import { ALL_PRODUCTS, Product } from './catalog';

export type Style = 'christmas' | 'vintage' | 'retro' | 'boho' | 'botanical' | 'abstract' | 'floral' | 'portrait' | 'animal' | 'kids' | 'dog' | 'cat' | 'coquette' | 'typography' | 'food';
export type Room = 'living-room' | 'bedroom' | 'kids-room' | 'nursery' | 'dining-room' | 'kitchen' | 'bathroom' | 'home-office' | 'entryway';

/** Tags chosen from the actual artwork content. */
export const TAGS: Record<string, { styles: Style[]; rooms: Room[] }> = {
  'sunset-garden': { styles: ['retro', 'abstract', 'floral', 'boho'], rooms: ['living-room', 'bedroom', 'entryway'] },
  'groovy-botanicals': { styles: ['retro', 'botanical', 'abstract', 'boho'], rooms: ['living-room', 'home-office', 'dining-room'] },
  'organic-curves': { styles: ['retro', 'abstract', 'botanical'], rooms: ['living-room', 'home-office', 'entryway'] },
  'sunlit-botanicals': { styles: ['retro', 'botanical', 'floral', 'boho'], rooms: ['bedroom', 'living-room', 'bathroom'] },
  'desert-muse': { styles: ['retro', 'portrait', 'boho'], rooms: ['bedroom', 'living-room'] },
  'retro-portrait': { styles: ['retro', 'portrait', 'floral', 'boho'], rooms: ['bedroom', 'living-room', 'entryway'] },
  'modern-foliage': { styles: ['retro', 'botanical', 'abstract'], rooms: ['living-room', 'home-office', 'bathroom'] },
  'citrus-picnic': { styles: ['retro', 'floral', 'botanical'], rooms: ['dining-room', 'kitchen', 'living-room'] },
  'bold-plant-shapes': { styles: ['retro', 'botanical', 'abstract'], rooms: ['home-office', 'living-room', 'bathroom'] },
  'sculptural-vase': { styles: ['retro', 'botanical', 'abstract'], rooms: ['living-room', 'dining-room', 'entryway'] },
  'coral-bloom': { styles: ['retro', 'floral', 'botanical'], rooms: ['bedroom', 'bathroom', 'living-room'] },
  'sun-garden': { styles: ['retro', 'floral', 'botanical', 'boho'], rooms: ['bedroom', 'living-room', 'bathroom'] },
  'pink-daisy-confetti': { styles: ['retro', 'floral'], rooms: ['bedroom', 'living-room'] },
  'floral-cat': { styles: ['retro', 'animal', 'floral', 'cat'], rooms: ['bedroom', 'living-room'] },
  'rainbow-garden': { styles: ['retro', 'floral'], rooms: ['bedroom', 'living-room'] },
  'smiling-sun': { styles: ['retro', 'boho'], rooms: ['bedroom', 'living-room'] },
  'floral-zebra': { styles: ['retro', 'animal', 'floral'], rooms: ['bedroom', 'living-room'] },
  'giraffe-among-flowers': { styles: ['retro', 'animal', 'floral'], rooms: ['bedroom', 'living-room'] },
  'cool-panda': { styles: ['kids', 'animal'], rooms: ['kids-room', 'nursery'] },
  'cool-giraffe': { styles: ['kids', 'animal'], rooms: ['kids-room', 'nursery'] },
  'scooter-ducks': { styles: ['kids', 'animal'], rooms: ['kids-room', 'bathroom', 'nursery'] },
  'vintage-convertibles': { styles: ['kids'], rooms: ['kids-room'] },
  'brothers-best-friends': { styles: ['kids'], rooms: ['kids-room'] },
  'scooter-cats': { styles: ['animal', 'cat', 'kids'], rooms: ['kids-room', 'living-room', 'entryway'] },
  'scooter-dachshunds': { styles: ['animal', 'dog', 'kids'], rooms: ['kids-room', 'living-room', 'entryway'] },
  'lavender-frenchie': { styles: ['dog', 'animal', 'portrait'], rooms: ['living-room', 'bedroom', 'entryway'] },
  'corgi-in-beret': { styles: ['dog', 'animal', 'portrait'], rooms: ['living-room', 'kids-room', 'entryway'] },
  'teal-dachshund': { styles: ['dog', 'animal', 'portrait'], rooms: ['living-room', 'home-office', 'entryway'] },
  'curly-poodle': { styles: ['dog', 'animal', 'portrait'], rooms: ['living-room', 'bedroom', 'bathroom'] },
  'dachshund-with-bow': { styles: ['dog', 'animal', 'portrait'], rooms: ['bedroom', 'living-room', 'entryway'] },
  'flower-dalmatian': { styles: ['dog', 'animal', 'floral'], rooms: ['kids-room', 'living-room', 'nursery'] },
  'cat-in-mustard-scarf': { styles: ['cat', 'animal', 'portrait'], rooms: ['bedroom', 'nursery', 'living-room'] },
  'cat-in-pink-beret': { styles: ['cat', 'animal', 'portrait'], rooms: ['bedroom', 'nursery', 'living-room'] },
  'cat-with-polka-bow': { styles: ['cat', 'animal', 'kids'], rooms: ['nursery', 'kids-room', 'bedroom'] },
  'cat-in-daisy-glasses': { styles: ['cat', 'animal', 'kids'], rooms: ['nursery', 'kids-room', 'bedroom'] },
  // lot 3
  'vintage-santa-teddy-bear': { styles: ['christmas', 'vintage', 'portrait'], rooms: ['living-room', 'entryway', 'kids-room'] },
  'vintage-santa-lantern-gifts': { styles: ['christmas', 'vintage', 'portrait'], rooms: ['living-room', 'entryway'] },
  'vintage-santa-with-sack': { styles: ['christmas', 'vintage', 'portrait'], rooms: ['living-room', 'entryway'] },
  'mrs-claus-cookies': { styles: ['christmas', 'vintage', 'portrait'], rooms: ['kitchen', 'dining-room', 'living-room'] },
  'vintage-christmas-tree': { styles: ['christmas', 'vintage'], rooms: ['living-room', 'entryway', 'bedroom'] },
  'candlelit-christmas-tree': { styles: ['christmas', 'vintage'], rooms: ['living-room', 'entryway'] },
  'vintage-christmas-wreath': { styles: ['christmas', 'vintage', 'botanical'], rooms: ['entryway', 'living-room', 'kitchen'] },
  'vintage-mistletoe': { styles: ['christmas', 'vintage', 'botanical'], rooms: ['entryway', 'living-room', 'bedroom'] },
  'vintage-christmas-bow': { styles: ['christmas', 'vintage', 'coquette'], rooms: ['entryway', 'living-room', 'bedroom'] },
  'vintage-christmas-sleigh': { styles: ['christmas', 'vintage'], rooms: ['living-room', 'entryway'] },
  'christmas-deer-red-bow': { styles: ['christmas', 'vintage', 'animal'], rooms: ['living-room', 'bedroom', 'kids-room'] },
  'christmas-village-square': { styles: ['christmas'], rooms: ['living-room', 'kids-room', 'entryway'] },
  'christmas-train-snowman': { styles: ['christmas', 'kids'], rooms: ['kids-room', 'living-room'] },
  'christmas-geese-parade': { styles: ['christmas', 'vintage', 'animal'], rooms: ['kitchen', 'dining-room', 'living-room'] },
  'gingerbread-milk-dunk': { styles: ['christmas', 'food'], rooms: ['kitchen', 'dining-room'] },
  'gingerbread-skillet': { styles: ['christmas', 'food'], rooms: ['kitchen', 'dining-room'] },
  'strawberry-jam-jar': { styles: ['food', 'retro'], rooms: ['kitchen', 'dining-room'] },
  'toast-triangles': { styles: ['food', 'retro'], rooms: ['kitchen', 'dining-room'] },
  'toast-on-scalloped-plate': { styles: ['food', 'retro'], rooms: ['kitchen', 'dining-room'] },
  'glossy-croissant': { styles: ['food', 'retro'], rooms: ['kitchen', 'dining-room'] },
  'red-polka-dot-bow': { styles: ['coquette'], rooms: ['bedroom', 'nursery', 'kitchen'] },
  'polka-dot-heart-bow': { styles: ['coquette'], rooms: ['nursery', 'bedroom', 'kids-room'] },
  'polka-dot-teacup-daisies': { styles: ['coquette', 'floral'], rooms: ['kitchen', 'dining-room', 'bedroom'] },
  'storytime-teddy-bear': { styles: ['kids', 'coquette', 'animal'], rooms: ['nursery', 'kids-room'] },
  'red-dog-bowl-bone': { styles: ['dog', 'coquette'], rooms: ['kitchen', 'entryway'] },
  'dog-bowl-with-bow': { styles: ['dog', 'coquette'], rooms: ['kitchen', 'entryway'] },
  'better-together': { styles: ['typography', 'retro'], rooms: ['bedroom', 'living-room'] },
  'pop-art-love': { styles: ['typography', 'retro', 'abstract'], rooms: ['bedroom', 'living-room', 'home-office'] },
  'orange-flowers-pink-hearts': { styles: ['retro', 'floral', 'abstract'], rooms: ['bedroom', 'living-room', 'bathroom'] },
  'hot-pink-heart': { styles: ['abstract', 'coquette'], rooms: ['bedroom', 'bathroom', 'home-office'] },
  'pink-hearts-nursery': { styles: ['kids', 'coquette'], rooms: ['nursery', 'kids-room', 'bedroom'] },
  'floral-pink-glasses': { styles: ['coquette', 'floral'], rooms: ['bedroom', 'bathroom', 'home-office'] },
  // sets
  'vintage-christmas-trio-set': { styles: ['christmas', 'vintage'], rooms: ['living-room', 'entryway'] },
  'vintage-santa-claus-set': { styles: ['christmas', 'vintage'], rooms: ['living-room', 'entryway'] },
  'vintage-christmas-ephemera-set': { styles: ['christmas', 'vintage'], rooms: ['living-room', 'entryway'] },
  'cozy-christmas-tree-set': { styles: ['christmas', 'vintage'], rooms: ['living-room', 'bedroom'] },
  'checkerboard-kitchen-set': { styles: ['food', 'retro'], rooms: ['kitchen', 'dining-room'] },
  'red-polka-dot-coquette-set': { styles: ['coquette'], rooms: ['nursery', 'kids-room', 'bedroom'] },
  'dog-lover-polka-dot-set': { styles: ['dog', 'coquette'], rooms: ['kitchen', 'entryway'] },
  'pink-orange-love-set': { styles: ['typography', 'retro'], rooms: ['bedroom', 'living-room'] },
  'retro-arch-botanical-set': { styles: ['retro', 'botanical', 'abstract', 'boho'], rooms: ['living-room', 'home-office'] },
  'retro-sunshine-botanical-set': { styles: ['retro', 'botanical', 'floral', 'boho'], rooms: ['living-room', 'bedroom', 'bathroom'] },
  'retro-boho-portrait-set': { styles: ['retro', 'portrait', 'boho'], rooms: ['bedroom', 'living-room'] },
  'retro-safari-animals-set': { styles: ['retro', 'animal'], rooms: ['bedroom', 'living-room'] },
  'groovy-sunshine-set': { styles: ['retro', 'floral'], rooms: ['bedroom', 'living-room'] },
  'cool-animals-sunglasses-set': { styles: ['kids', 'animal'], rooms: ['kids-room', 'nursery'] },
  'boys-room-set': { styles: ['kids'], rooms: ['kids-room'] },
  'dogs-in-glasses-set': { styles: ['dog', 'animal'], rooms: ['living-room', 'entryway'] },
  'painted-dog-portraits-set': { styles: ['dog', 'animal'], rooms: ['living-room', 'entryway'] },
  'cat-portraits-set': { styles: ['cat', 'animal'], rooms: ['bedroom', 'nursery'] },
};

export const tagsOf = (p: Product) => TAGS[p.slug] || { styles: [], rooms: [] };

export interface Category {
  type: 'style' | 'room';
  key: Style | Room;
  slug: string; // URL: /collections/<slug> or /rooms/<slug>
  name: string; // short menu label
  h1: string;
  title: string; // <title>
  description: string; // meta description
  intro: string[];
  image: string; // hero scene ('' when we have no real photo of that room)
  faq: { q: string; a: string }[];
}

const S = (key: Style, name: string, h1: string, image: string, intro: string[], faq: Category['faq'] = []): Category => ({
  type: 'style', key, slug: `${key}-wall-art`, name, h1,
  title: `${h1} — Printable Digital Download`,
  description: `${h1} by Fuma: colorful printable posters, instant digital download in 5 print ratios. Prints from $1, complete sets $3.`,
  intro, image, faq,
});
const R = (key: Room, name: string, h1: string, image: string, intro: string[], faq: Category['faq'] = []): Category => ({
  type: 'room', key, slug: `${key}-wall-art`, name, h1,
  title: `${h1} — Printable Posters & Prints`,
  description: `${h1} ideas: printable retro, botanical and kids posters, instant download in 5 print ratios. Prints from $1, sets $3.`,
  intro, image, faq,
});

const PRINT_FAQ = { q: 'How do printable wall art downloads work?', a: 'After payment you get a download link with 5 high-resolution JPG files per print (2:3, 3:4, 4:5, 11×14 and A sizes). Print at home, at a local print shop or with an online printer. No physical item is shipped.' };
const SIZE_FAQ = { q: 'How big can I print?', a: 'Each file prints sharpest at 300 DPI up to 12×18 in (30×45 cm). Larger sizes up to 20×30 in (50×75 cm) look good from normal viewing distance. Every product page shows a to-scale size guide.' };

export const CATEGORIES: Category[] = [
  S('christmas', 'Christmas', 'Christmas Wall Art Prints', '/img/scenes/mantel-christmas-a.webp', [
    'Vintage Santa Claus, Mrs. Claus, candlelit trees, wreaths, mistletoe, snowy villages and funny gingerbread — printable Christmas art you can hang today.',
    'Instant download means no shipping delays: print at home or at a local print shop and frame it in minutes. Swap your art for the holidays, then back again in January.',
  ], [PRINT_FAQ, SIZE_FAQ, { q: 'Can I get it in time for Christmas?', a: 'Yes — it is a digital download. You get the files right after payment and can print them the same day. Nothing is shipped.' }]),
  S('vintage', 'Vintage', 'Vintage Christmas Wall Art', '/img/scenes/mantel-christmas-b.webp', [
    'Old-world holiday art on antique parchment: Victorian Santas, velvet bows, mistletoe, sleighs and candlelit trees with ornate red corners.',
    'Frame them in warm wood or brass for a classic, nostalgic look on the mantel, in the entryway or along the stairs.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('food', 'Kitchen & food', 'Kitchen & Food Art Prints', '/img/scenes/kitchen-breakfast-a.webp', [
    'Glossy croissants, golden toast, strawberry jam and funny gingerbread — food art painted in thick, juicy strokes.',
    'A row of three food prints above the counter or the breakfast table is one of the easiest kitchen makeovers.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('coquette', 'Coquette', 'Coquette Wall Art Prints', '/img/scenes/living-polka.webp', [
    'Bows, hearts, polka dots, teacups and pink flowers — sweet coquette decor with a textured, hand-piped look.',
    'Lovely in a girl’s room, a nursery, a vanity corner or a kitchen with a vintage touch.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('typography', 'Typography', 'Typography & Love Quote Prints', '/img/scenes/bedroom-pink-pop-a.webp', [
    'Bold words and happy quotes in hot pink and orange: Better Together, LOVE and more.',
    'Hang a quote print above the bed or the sofa — a simple way to make a room feel personal. Great for Valentine’s Day too.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('boho', 'Boho', 'Boho Wall Art Prints', '/img/scenes/living-retro-a.webp', [
    'Warm, sun-washed colors, hand-painted textures and organic shapes: our boho prints bring a relaxed, collected feel to any room.',
    'Pair terracotta and mustard tones with rattan, linen and plants. Hang two or three prints together above a sofa or bed for an easy gallery wall.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('retro', 'Retro', 'Retro Wall Art Prints', '/img/scenes/living-retro-c.webp', [
    'Groovy curves, sunbursts, checkerboards and arches inspired by 60s and 70s design, painted with a soft gouache texture.',
    'Retro prints shine in bright spaces with natural wood and cream walls. Mix them with botanical pieces for a modern eclectic look.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('botanical', 'Botanical', 'Botanical Wall Art Prints', '/img/scenes/bedroom-retro-a.webp', [
    'Leaves, vases, hibiscus and sculptural plants in bold retro colors — botanical art that stays cheerful all year.',
    'Botanical prints work in almost every room: living rooms, bedrooms, kitchens and even bathrooms, where they echo real plants.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('abstract', 'Abstract', 'Abstract Wall Art Prints', '/img/scenes/living-retro-e.webp', [
    'Mid-century inspired abstract compositions: arches, waves, stripes and organic forms with a warm, painterly finish.',
    'Abstract prints are easy to style in living rooms, offices and entryways. Choose two with a shared color to create a calm, balanced pair.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('floral', 'Floral', 'Floral Wall Art Prints', '/img/scenes/bedroom-retro-c.webp', [
    'Hibiscus, daisies and wild blooms in pink, coral and orange — floral prints that make a room feel fresh and happy.',
    'Floral art suits bedrooms, nurseries and bathrooms. For a soft look, frame with a white mat and a light oak frame.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('portrait', 'Portrait', 'Retro Portrait Wall Art', '/img/scenes/console-retro.webp', [
    'Stylized portraits of women framed by flowers, suns and bold patterns — statement pieces with a vintage poster feel.',
    'A portrait print works beautifully alone above a console or bedside table, or as the centerpiece of a gallery wall.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('animal', 'Animal', 'Animal Wall Art Prints', '/img/scenes/gallery-pets.webp', [
    'Cool pandas and giraffes in sunglasses, scooter-riding ducks, painted dogs and cozy cats — playful animal art with personality.',
    'Mix several animals on one wall for a joyful gallery — in a kids’ room, a nursery or a living room.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('kids', 'Kids', 'Kids Wall Art Prints', '/img/scenes/kidsroom-cool.webp', [
    'Bright, happy prints for kids’ rooms and nurseries: rainbows, smiling suns, daisies and friendly animals with a hand-painted look.',
    'Printable art is perfect for growing kids: change prints as their taste evolves, or print several sizes for a playful gallery wall.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  S('dog', 'Dog', 'Dog Wall Art Prints', '/img/scenes/living-dogs-a.webp', [
    'Whimsical painted dog portraits full of personality: sunglasses, berets, bows and scarves on frenchies, corgis, dachshunds, poodles and dalmatians.',
    'A happy pick for dog lovers — hang one by the entryway, or build a gallery wall of portraits in the living room.',
  ], [PRINT_FAQ, SIZE_FAQ, { q: 'Is it a good gift for a dog lover?', a: 'Yes — it downloads instantly, so it is a perfect last-minute gift: print it at home or at a print shop and frame it.' }]),
  S('cat', 'Cat', 'Cat Wall Art Prints', '/img/scenes/bedroom-cats-a.webp', [
    'Cozy cat portraits in scarves, berets, bows and daisy glasses, painted in soft pinks, teals and warm oranges.',
    'Sweet in a bedroom, nursery or reading corner — and an easy gift for any cat lover.',
  ], [PRINT_FAQ, SIZE_FAQ, { q: 'Is it a good gift for a cat lover?', a: 'Yes — it downloads instantly, so it is a perfect last-minute gift: print it at home or at a print shop and frame it.' }]),
  R('living-room', 'Living room', 'Living Room Wall Art', '/img/scenes/living-retro-b.webp', [
    'Above the sofa is the easiest place to make a statement. A row of three matching prints creates a balanced, gallery-style look.',
    'Tip: leave 15–25 cm (6–10 in) between the top of the sofa and the bottom of the frames, and keep the same spacing between frames.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  R('bedroom', 'Bedroom', 'Bedroom Wall Art', '/img/scenes/bedroom-retro-a.webp', [
    'Two prints side by side above the headboard bring warmth and calm to a bedroom. Soft botanicals and portraits work especially well.',
    'Choose a pair that shares one color with your bedding or cushions to tie the room together.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  R('kids-room', 'Kids room', 'Kids Room Wall Art', '/img/scenes/kidsroom-cool.webp', [
    'Playful animals, rainbows and suns turn a kids’ room into a happy place. A 2×2 grid of prints is a simple, joyful layout.',
    'Printable posters are budget friendly — refresh the wall whenever your child discovers a new favorite.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  R('nursery', 'Nursery', 'Nursery Wall Art', '/img/scenes/nursery-cool.webp', [
    'Gentle, cheerful prints for a baby’s first room: rainbows, daisies, a smiling sun and sweet animals.',
    'Hang a row of three prints above the crib or changing table, securely fixed and out of reach.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  R('dining-room', 'Dining room', 'Dining Room Wall Art', '/img/scenes/kitchen-breakfast-b.webp', [
    'Still lifes with vases, citrus and flowers are a natural fit for the dining area and breakfast nook.',
    'One larger print centered above the table, or two medium prints side by side, keeps the space elegant.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  R('kitchen', 'Kitchen', 'Kitchen Wall Art', '/img/scenes/kitchen-breakfast-a.webp', [
    'Glossy croissants, toast and jam on a checkerboard, red polka-dot teacups, funny gingerbread and bright citrus still lifes add color to the kitchen without clutter.',
    'Print a smaller size (A4 or 8×10 in) for shelves and narrow walls; matte paper avoids reflections from kitchen lights.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  R('bathroom', 'Bathroom', 'Bathroom Wall Art', '', [
    'Botanical and floral prints echo real plants and make a bathroom feel like a small spa.',
    'Use frames with glass or acrylic to protect prints from humidity, and avoid hanging them right above the shower.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  R('home-office', 'Home office', 'Home Office Wall Art', '', [
    'Abstract and graphic botanical prints add energy to a workspace while staying calm enough to focus.',
    'Hang one or two prints in your eye line or behind your desk for a better video-call background.',
  ], [PRINT_FAQ, SIZE_FAQ]),
  R('entryway', 'Entryway', 'Entryway Wall Art', '/img/scenes/console-retro.webp', [
    'Make a great first impression: one bold print above a console or bench sets the tone for your home.',
    'Center the frame about 20 cm (8 in) above the console, at roughly eye level (145–150 cm / 57–60 in to the center).',
  ], [PRINT_FAQ, SIZE_FAQ]),
];

export const STYLES = CATEGORIES.filter(c => c.type === 'style');
export const ROOMS = CATEGORIES.filter(c => c.type === 'room');
export const categoryPath = (c: Category) => `/${c.type === 'style' ? 'collections' : 'rooms'}/${c.slug}`;
export const findCategory = (type: 'style' | 'room', slug: string) => CATEGORIES.find(c => c.type === type && c.slug === slug);
export const productsIn = (c: Category) =>
  ALL_PRODUCTS.filter(p => (c.type === 'style' ? tagsOf(p).styles.includes(c.key as Style) : tagsOf(p).rooms.includes(c.key as Room)))
    // prints first, bundles last
    .sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'print' ? -1 : 1));
export const categoriesOf = (p: Product) => CATEGORIES.filter(c => productsIn(c).some(x => x.sku === p.sku));

const STYLE_NAMES: Record<Style, string> = {
  christmas: 'Christmas', vintage: 'Vintage', coquette: 'Coquette', typography: 'Typography', food: 'Kitchen',
  retro: 'Retro', boho: 'Boho', botanical: 'Botanical', abstract: 'Abstract', floral: 'Floral', portrait: 'Portrait', animal: 'Animal', kids: 'Kids', dog: 'Dog', cat: 'Cat',
};
/** Page <title>: the keyword-rich product title. */
export const productHeadline = (p: Product) => p.title;
/** e.g. "Christmas · Vintage wall art" for the line under the H1. */
export const styleLine = (p: Product) => tagsOf(p).styles.slice(0, 3).map(s => STYLE_NAMES[s]).join(' · ') + ' wall art';
/** Main category for breadcrumbs: first room for kids, first style otherwise. */
export function primaryCategory(p: Product) {
  const t = tagsOf(p);
  return t.styles.includes('kids') ? CATEGORIES.find(c => c.key === t.rooms[0]) : CATEGORIES.find(c => c.key === t.styles[0]);
}
export function relatedTo(p: Product, n = 4) {
  const t = tagsOf(p);
  return ALL_PRODUCTS.filter(x => x.kind === 'print' && x.sku !== p.sku)
    .map(x => ({ x, score: tagsOf(x).styles.filter(s => t.styles.includes(s)).length * 2 + tagsOf(x).rooms.filter(r => t.rooms.includes(r)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map(r => r.x);
}
