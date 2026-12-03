// Single source of truth for products and prices.
// Imported by the storefront AND by the Cloudflare Worker (server-side price check),
// so keep this file free of React / browser code.

export type Collection =
  | 'Christmas'
  | 'Retro Eclectic'
  | 'Retro Kids'
  | 'Cool Animals'
  | 'Dog Portraits'
  | 'Cat Portraits'
  | 'Kitchen Art'
  | 'Red Polka Dot'
  | 'Pink & Orange Pop';
export const COLLECTIONS: Collection[] = [
  'Christmas',
  'Retro Eclectic',
  'Dog Portraits',
  'Cat Portraits',
  'Kitchen Art',
  'Red Polka Dot',
  'Pink & Orange Pop',
  'Cool Animals',
  'Retro Kids',
];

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
  // lot 3 — Christmas
  'vintage-santa-teddy-bear': ['mantel-christmas-a', 'christmas-trio-a', 'framed-vintage-santa-teddy-bear', 'gallery-christmas', 'carry-vintage-santa-teddy-bear'],
  'vintage-santa-lantern-gifts': ['mantel-christmas-c', 'christmas-trio-b', 'framed-vintage-santa-lantern-gifts', 'carry-vintage-santa-lantern-gifts'],
  'vintage-santa-with-sack': ['mantel-christmas-c', 'christmas-trio-b', 'framed-vintage-santa-with-sack', 'gallery-christmas', 'carry-vintage-santa-with-sack'],
  'vintage-christmas-tree': ['mantel-christmas-a', 'christmas-trio-a', 'framed-vintage-christmas-tree', 'gallery-christmas', 'carry-vintage-christmas-tree'],
  'mrs-claus-cookies': ['mantel-christmas-a', 'christmas-trio-a', 'framed-mrs-claus-cookies', 'gallery-christmas', 'carry-mrs-claus-cookies'],
  'christmas-geese-parade': ['farmhouse-geese', 'carry-christmas-geese-parade'],
  'christmas-village-square': ['mantel-christmas-d', 'christmas-village-pair', 'framed-christmas-village-square', 'carry-christmas-village-square'],
  'christmas-train-snowman': ['mantel-christmas-d', 'christmas-village-pair', 'framed-christmas-train-snowman', 'carry-christmas-train-snowman'],
  'vintage-christmas-wreath': ['mantel-christmas-b', 'christmas-trio-c', 'framed-vintage-christmas-wreath', 'gallery-christmas', 'carry-vintage-christmas-wreath'],
  'vintage-mistletoe': ['mantel-christmas-b', 'christmas-trio-c', 'framed-vintage-mistletoe', 'gallery-christmas', 'carry-vintage-mistletoe'],
  'candlelit-christmas-tree': ['mantel-christmas-c', 'christmas-trio-d', 'framed-candlelit-christmas-tree', 'christmas-trio-b', 'carry-candlelit-christmas-tree'],
  'vintage-christmas-bow': ['mantel-christmas-b', 'christmas-trio-c', 'framed-vintage-christmas-bow', 'gallery-christmas', 'carry-vintage-christmas-bow'],
  'vintage-christmas-sleigh': ['christmas-trio-d', 'framed-vintage-christmas-sleigh', 'christmas-deer-pair', 'carry-vintage-christmas-sleigh'],
  'christmas-deer-red-bow': ['mantel-christmas-d', 'christmas-deer-pair', 'framed-christmas-deer-red-bow', 'christmas-trio-d', 'carry-christmas-deer-red-bow'],
  'gingerbread-milk-dunk': ['gingerbread-pair', 'framed-gingerbread-milk-dunk', 'carry-gingerbread-milk-dunk'],
  'gingerbread-skillet': ['gingerbread-pair', 'framed-gingerbread-skillet', 'carry-gingerbread-skillet'],
  // lot 3 — Kitchen
  'strawberry-jam-jar': ['kitchen-breakfast-a', 'framed-strawberry-jam-jar', 'kitchen-breakfast-b', 'carry-strawberry-jam-jar'],
  'toast-triangles': ['kitchen-breakfast-a', 'framed-toast-triangles', 'carry-toast-triangles'],
  'toast-on-scalloped-plate': ['kitchen-breakfast-b', 'framed-toast-on-scalloped-plate', 'carry-toast-on-scalloped-plate'],
  'glossy-croissant': ['kitchen-breakfast-a', 'framed-glossy-croissant', 'kitchen-breakfast-b', 'carry-glossy-croissant'],
  // lot 3 — Red polka dot
  'red-polka-dot-bow': ['nursery-red-polka', 'living-polka', 'pompom-red-polka-dot-bow', 'kidsroom-polka', 'framed-red-polka-dot-bow', 'carry-red-polka-dot-bow'],
  'red-dog-bowl-bone': ['dog-bowls-pair', 'framed-red-dog-bowl-bone', 'kitchen-polka', 'carry-red-dog-bowl-bone'],
  'dog-bowl-with-bow': ['dog-bowls-pair', 'framed-dog-bowl-with-bow', 'kitchen-polka', 'carry-dog-bowl-with-bow'],
  'polka-dot-heart-bow': ['nursery-red-polka', 'living-polka', 'pompom-polka-dot-heart-bow', 'nursery-sweet', 'kidsroom-polka', 'framed-polka-dot-heart-bow', 'carry-polka-dot-heart-bow'],
  'storytime-teddy-bear': ['nursery-red-polka', 'nursery-sweet', 'pompom-storytime-teddy-bear', 'kidsroom-polka', 'framed-storytime-teddy-bear', 'carry-storytime-teddy-bear'],
  'polka-dot-teacup-daisies': ['kitchen-polka', 'pompom-polka-dot-teacup-daisies', 'living-polka', 'kidsroom-polka', 'framed-polka-dot-teacup-daisies', 'carry-polka-dot-teacup-daisies'],
  // lot 3 — Pink & orange pop
  'better-together': ['bedroom-pink-pop-a', 'living-pop-a', 'pompom-better-together', 'framed-better-together', 'carry-better-together'],
  'pop-art-love': ['bedroom-pink-pop-a', 'living-pop-a', 'pompom-pop-art-love', 'bedroom-pop-a', 'framed-pop-art-love', 'carry-pop-art-love'],
  'orange-flowers-pink-hearts': ['bedroom-pink-pop-b', 'living-pop-a', 'pompom-orange-flowers-pink-hearts', 'framed-orange-flowers-pink-hearts', 'carry-orange-flowers-pink-hearts'],
  'hot-pink-heart': ['bedroom-pink-pop-b', 'bedroom-pop-a', 'pompom-hot-pink-heart', 'framed-hot-pink-heart', 'carry-hot-pink-heart'],
  'pink-hearts-nursery': ['bedroom-pink-pop-c', 'nursery-sweet', 'pompom-pink-hearts-nursery', 'bedroom-pink-b', 'framed-pink-hearts-nursery', 'carry-pink-hearts-nursery'],
  'floral-pink-glasses': ['bedroom-pink-pop-c', 'bedroom-pink-b', 'pompom-floral-pink-glasses', 'framed-floral-pink-glasses', 'carry-floral-pink-glasses'],
};

const COPY: Record<Collection, string> = {
  Christmas:
    'A warm, nostalgic Christmas print with rich red, gold and evergreen tones — easy holiday decor for the living room, entryway, kitchen or mantel, and a lovely last-minute Christmas gift.',
  'Retro Eclectic':
    'Part of the Retro Eclectic collection: warm sunset palette, organic curves and botanical shapes with a soft gouache paper texture.',
  'Retro Kids': 'Bright retro colors with a hand-painted gouache look — a cheerful accent for bedrooms and living rooms.',
  'Cool Animals': 'Bold, flat colors and clean shapes with a fun attitude — perfect for kids’ rooms, playrooms and nurseries.',
  'Dog Portraits':
    'A whimsical painted dog portrait with lots of personality — a happy gift for dog lovers and a fun piece for living rooms, entryways and kids’ rooms.',
  'Cat Portraits': 'A cozy, hand-painted cat portrait with soft colors — lovely for cat lovers, bedrooms, nurseries and reading corners.',
  'Kitchen Art':
    'Glossy, thick-paint food art on a black and cream checkerboard — a fun, trendy pop of color for the kitchen, breakfast nook, café corner or dining room.',
  'Red Polka Dot':
    'Textured red and cream polka dots with a hand-piped, embroidered look — sweet coquette decor for kitchens, nurseries, girls’ rooms and dog lovers’ homes.',
  'Pink & Orange Pop':
    'Hot pink and orange in bold, simple shapes — a happy, trendy statement for bedrooms, dorms, living rooms and Valentine’s decor.',
};

const print = (
  sku: string,
  slug: string,
  name: string,
  title: string,
  collection: Collection,
  short: string,
  keywords: string[] = [],
  landscape = false,
): Product => ({
  sku,
  slug,
  name,
  title,
  collection,
  kind: 'print',
  price: 1,
  short,
  description: `${short} ${COPY[collection]} Instant digital download — print at home, at a local print shop or with an online printing service.`,
  image: `/img/products/${slug}.webp`,
  gallery: (SCENES[slug] || []).map(s => `/img/scenes/${s}.webp`),
  keywords,
  ...(landscape ? { landscape } : {}),
});
const R = (n: string, slug: string, name: string, title: string, short: string) =>
  print(`FUMA-RETRO-${n}`, slug, name, title, 'Retro Eclectic', short, ['retro wall art', 'boho poster', 'botanical print']);
const K = (n: string, slug: string, name: string, title: string, short: string) =>
  print(`FUMA-KIDS-${n}`, slug, name, title, 'Retro Kids', short, ['retro wall art', 'retro animal print']);
const X =
  (prefix: string, collection: Collection) =>
  (n: string, slug: string, name: string, title: string, short: string, kw: string[] = [], land = false) =>
    print(`FUMA-${prefix}-${n}`, slug, name, title, collection, short, kw, land);
const COOL = X('COOL', 'Cool Animals');
const DOG = X('DOG', 'Dog Portraits');
const CAT = X('CAT', 'Cat Portraits');
const XMAS = X('XMAS', 'Christmas');
const KIT = X('KITCHEN', 'Kitchen Art');
const DOT = X('POLKA', 'Red Polka Dot');
const POP = X('POP', 'Pink & Orange Pop');

export const PRINTS: Product[] = [
  // ---- Christmas (seasonal, shown first) ----
  XMAS('01', 'vintage-santa-teddy-bear', 'Vintage Santa with Teddy Bear', 'Vintage Santa Claus with Gifts & Teddy Bear — Victorian Christmas Wall Art Print', 'A jolly old-world Santa Claus carrying a stack of wrapped presents, a teddy bear and a toy sack with a glowing lantern.', ['vintage santa print', 'christmas wall art']),
  XMAS('02', 'vintage-santa-lantern-gifts', 'Vintage Santa with Lantern', 'Vintage Santa Claus with Lantern & Gifts — Antique Christmas Wall Art Print', 'A smiling Santa in a gold-embroidered red coat, holding presents with a teddy bear, a burlap sack and a warm lantern.', ['vintage santa print', 'christmas decor']),
  XMAS('03', 'vintage-santa-with-sack', 'Vintage Santa with Toy Sack', 'Vintage Santa Claus with Toy Sack & Lantern — Old-World Christmas Wall Art', 'Santa Claus with rosy cheeks and little glasses, carrying a sack of gifts and a starry brass lantern.', ['vintage santa claus', 'christmas wall art']),
  XMAS('04', 'mrs-claus-cookies', 'Mrs. Claus with Cookies', 'Mrs. Claus with Christmas Cookies — Vintage Holiday Kitchen Wall Art Print', 'A smiling Mrs. Claus in a red velvet cape and lace apron, holding a tray of gingerbread and sugar cookies.', ['mrs claus print', 'christmas kitchen decor']),
  XMAS('05', 'vintage-christmas-tree', 'Vintage Christmas Tree', 'Vintage Christmas Tree with Presents & Lantern — Antique Holiday Wall Art', 'A decorated Christmas tree with red velvet bows, gold ornaments, poinsettias, wrapped presents and a candle lantern.', ['vintage christmas tree print']),
  XMAS('06', 'candlelit-christmas-tree', 'Candlelit Christmas Tree', 'Candlelit Victorian Christmas Tree with Red Bow — Vintage Holiday Wall Art', 'A snowy fir tree lit with real candles, gold baubles, red berries and a big velvet bow, on aged parchment.', ['victorian christmas art']),
  XMAS('07', 'vintage-christmas-wreath', 'Vintage Christmas Wreath', 'Vintage Christmas Wreath with Red Velvet Bow — Antique Holiday Wall Art Print', 'A snowy evergreen wreath with pinecones, holly berries and a red velvet ribbon, framed by an antique border.', ['christmas wreath print']),
  XMAS('08', 'vintage-mistletoe', 'Vintage Mistletoe', 'Vintage Mistletoe with Red Velvet Bow — Christmas Wall Art Print', 'A hanging bunch of frosted mistletoe tied with a red velvet bow, on antique parchment with ornate corners.', ['mistletoe print', 'christmas decor']),
  XMAS('09', 'vintage-christmas-bow', 'Vintage Christmas Bow', 'Vintage Red Christmas Bow with Pinecones — Antique Holiday Wall Art Print', 'A large red velvet Christmas bow on fir branches with pinecones and red berries, on aged paper.', ['christmas bow print']),
  XMAS('10', 'vintage-christmas-sleigh', 'Vintage Christmas Sleigh', 'Vintage Christmas Sleigh with Gifts & Lantern — Antique Holiday Wall Art', 'A red and gold sleigh filled with presents, a knit blanket, a lantern and evergreen branches in the snow.', ['christmas sleigh print']),
  XMAS('11', 'christmas-deer-red-bow', 'Christmas Deer with Red Bow', 'Christmas Deer with Red Bow — Vintage Woodland Holiday Wall Art Print', 'A gentle deer with berry-decked antlers and a red velvet bow, beside snowy pines, presents and a candle lantern.', ['christmas deer print', 'woodland christmas']),
  XMAS('12', 'christmas-village-square', 'Christmas Village Square', 'Christmas Village Square in the Snow — Festive Holiday Wall Art Print', 'Colorful snowy townhouses around a giant Christmas tree, with skaters, carolers and Santa’s sleigh in the sky.', ['christmas village print']),
  XMAS('13', 'christmas-train-snowman', 'Christmas Train & Snowman', 'Christmas Train & Snowman Winter Scene — Holiday Wall Art Print', 'A red steam train with a wreath, a snowman, a deer and a glowing toy shop in a snowy mountain village.', ['christmas train print', 'winter wonderland']),
  XMAS('14', 'christmas-geese-parade', 'Christmas Geese Parade', 'Christmas Geese Parade — Vintage Farmhouse Holiday Wall Art (Landscape)', 'Five white geese marching with a wreath, a scarf, a gift basket, a little tree, a lantern and a bell. Landscape format.', ['farmhouse christmas print'], true),
  XMAS('15', 'gingerbread-milk-dunk', 'Gingerbread Milk Dunk', 'Santa Dunking a Gingerbread Man in Milk — Funny Christmas Kitchen Wall Art', 'Santa’s hand dips a very surprised gingerbread man into a glass of milk — a funny painted Christmas kitchen print.', ['funny christmas print', 'christmas kitchen decor']),
  XMAS('16', 'gingerbread-skillet', 'Gingerbread Man in a Skillet', 'Gingerbread Man Relaxing in a Skillet — Funny Christmas Kitchen Wall Art', 'A happy gingerbread man lounging in a cast-iron skillet, held by Santa’s hand — a cozy, funny Christmas kitchen print.', ['gingerbread print', 'christmas kitchen decor']),
  // ---- Retro Eclectic ----
  R('01', 'sunset-garden', 'Sunset Garden', 'Sunset Garden Retro Hibiscus Print — Boho Abstract Wall Art', 'A bold retro-inspired abstract print with warm sunset tones, hibiscus flowers and organic shapes.'),
  R('02', 'groovy-botanicals', 'Groovy Botanicals', 'Groovy Botanicals Print — Retro 70s Checkerboard Plant Wall Art', 'A playful botanical print with arches, a checkerboard and a groovy retro composition.'),
  R('03', 'organic-curves', 'Organic Curves', 'Organic Curves Abstract Print — Mid-Century Retro Wall Art', 'A modern abstract print with flowing organic curves, arches and a retro palette.'),
  R('04', 'sunlit-botanicals', 'Sunlit Botanicals', 'Sunlit Botanicals Print — Retro Sun & Monstera Boho Wall Art', 'A cheerful botanical wall art print with a sunburst, monstera leaves and a striped vase.'),
  R('05', 'desert-muse', 'Desert Muse', 'Desert Muse Woman Portrait — Retro Boho Hibiscus Wall Art', 'A warm, desert-inspired retro portrait of a woman with hibiscus flowers and checkerboard shapes.'),
  R('06', 'retro-portrait', 'Retro Portrait', 'Retro Woman Portrait with Headscarf — Vintage Boho Wall Art', 'A stylized portrait of a woman in a red headscarf with a bold vintage-inspired aesthetic.'),
  R('07', 'modern-foliage', 'Modern Foliage', 'Modern Foliage Print — Retro Arch Plant Mid-Century Wall Art', 'A contemporary foliage print with arches, steps and a bold retro mood.'),
  R('08', 'citrus-picnic', 'Citrus Picnic', 'Citrus Picnic Still Life — Retro Vase & Oranges Kitchen Wall Art', 'A playful, colorful still life with a blue vase, flowers and a bowl of oranges.'),
  R('09', 'bold-plant-shapes', 'Bold Plant Shapes', 'Bold Plant Shapes Print — Retro Botanical Rainbow Wall Art', 'A graphic botanical print built around bold, sculptural plant forms and rainbow arches.'),
  R('10', 'sculptural-vase', 'Sculptural Vase', 'Sculptural Vase Still Life — Retro Sun Boho Wall Art', 'A modern still life featuring a striped sculptural vase under a retro sun.'),
  R('11', 'coral-bloom', 'Coral Bloom', 'Coral Bloom Floral Print — Retro Sun & Leaves Boho Wall Art', 'A vibrant floral print with a bold coral color story and a sunburst.'),
  R('12', 'sun-garden', 'Sun Garden', 'Sun Garden Hibiscus Print — Retro Sunburst Botanical Wall Art', 'A cheerful retro botanical print with hibiscus flowers and a sunny, colorful mood.'),
  // ---- Retro Kids ----
  K('01', 'pink-daisy-confetti', 'Pink Daisy Confetti', 'Pink Daisy Confetti Print — Retro Groovy Flower Wall Art', 'A joyful pattern of pink daisies, confetti and little rainbows.'),
  K('06', 'floral-cat', 'Floral Cat', 'Black Cat with Daisies — Retro Floral Cat Wall Art Print', 'A black cat covered in daisies, sitting in a checkerboard flower garden.'),
  K('07', 'rainbow-garden', 'Rainbow Garden', 'Retro Rainbow Garden Print — Groovy Flower Checkerboard Wall Art', 'A bright rainbow rising over flowers and a checkerboard ground.'),
  K('08', 'smiling-sun', 'Smiling Sun', 'Smiling Sun Print — Retro Groovy Sunshine Wall Art', 'A happy smiling sun with groovy pink and orange rays.'),
  K('09', 'floral-zebra', 'Floral Zebra', 'Floral Zebra Print — Retro Safari Animal Wall Art', 'A striped zebra peeking through oversized retro flowers.'),
  K('10', 'giraffe-among-flowers', 'Giraffe Among Flowers', 'Giraffe Among Flowers — Retro Safari Animal Wall Art Print', 'A sweet giraffe among big orange and pink blooms.'),
  // ---- Cool Animals ----
  COOL('01', 'cool-panda', 'Cool Panda', 'Cool Panda in Sunglasses — Kids Room Animal Wall Art Print', 'A smiling panda in black sunglasses and a red star bandana on a sky-blue background.'),
  COOL('02', 'cool-giraffe', 'Cool Giraffe', 'Cool Giraffe in Sunglasses — Kids Room Animal Wall Art Print', 'A laid-back giraffe in sunglasses with a red star bandana on a bright blue sky.'),
  COOL('03', 'scooter-ducks', 'Scooter Ducks', 'Ducks Riding a Scooter — Funny Kids Room Wall Art Print', 'Two happy ducks in baseball caps riding a blue kick scooter together.'),
  COOL('04', 'vintage-convertibles', 'Vintage Convertibles', 'Vintage Convertible Cars Print — Boys Room Wall Art', 'Three vintage convertible cars stacked in red, blue and green on a cream background.'),
  COOL('05', 'brothers-best-friends', 'Brothers Make the Best Friends', 'Brothers Make the Best Friends — Boys Room Quote Wall Art Print', 'Colorful hand-lettered quote “Brothers make the best friends” with stars and blue stripes.'),
  COOL('06', 'scooter-cats', 'Scooter Cats', 'Cool Cats on a Vintage Scooter — Funny Cat Wall Art Print', 'Two cool cats in sunglasses and scarves riding a cream vintage scooter on blue wavy stripes.'),
  COOL('07', 'scooter-dachshunds', 'Scooter Dachshunds', 'Dachshunds on a Vintage Scooter — Funny Dog Wall Art Print', 'Two dachshunds in sunglasses and red scarves cruising on a vintage scooter over blue wavy stripes.'),
  // ---- Dog Portraits ----
  DOG('01', 'lavender-frenchie', 'Lavender Frenchie', 'Lavender French Bulldog in Sunglasses — Funny Dog Portrait Wall Art', 'A lavender French bulldog in round pink sunglasses, pearls and a polka-dot top.'),
  DOG('02', 'corgi-in-beret', 'Corgi in a Beret', 'Corgi in a Beret Painting — Whimsical Dog Portrait Wall Art Print', 'A smiling corgi in a teal beret and striped scarf, with a thick painted texture.'),
  DOG('03', 'teal-dachshund', 'Teal Dachshund', 'Teal Dachshund in Sunglasses — Quirky Dog Portrait Wall Art Print', 'A teal dachshund in yellow round sunglasses and a pink polka-dot sweater, in profile.'),
  DOG('04', 'curly-poodle', 'Curly Poodle', 'Curly Poodle in Flower Glasses — Funny Dog Portrait Wall Art Print', 'A curly red poodle with yellow flower-print glasses and a playful pink tongue.'),
  DOG('05', 'dachshund-with-bow', 'Dachshund with a Bow', 'Dachshund with Red Bow & Floral Sunglasses — Preppy Dog Portrait Wall Art', 'An elegant dachshund in floral sunglasses, a ruffled polka-dot sweater and a red bow.'),
  DOG('06', 'flower-dalmatian', 'Flower Dalmatian', 'Dalmatian with Daisy Bandana — Floral Dog Portrait Wall Art Print', 'A sweet dalmatian with a daisy bandana and painted tulips, in a thick textured style.'),
  // ---- Cat Portraits ----
  CAT('01', 'cat-in-mustard-scarf', 'Cat in a Mustard Scarf', 'Grey Cat in a Mustard Scarf — Cozy Cat Portrait Wall Art Print', 'A fluffy grey cat with teal ears, dreaming in a cozy mustard scarf.'),
  CAT('02', 'cat-in-pink-beret', 'Cat in a Pink Beret', 'Ginger Cat in a Pink Beret — Cute Cat Portrait Wall Art Print', 'A ginger tabby in a pink beret and a striped teal scarf, eyes softly closed.'),
  CAT('03', 'cat-with-polka-bow', 'Cat with a Polka Bow', 'Kitten with Pink Polka Dot Bow — Cute Nursery Cat Wall Art Print', 'A cream kitten with a pink polka-dot bow, a dotted scarf and a heart sweater.'),
  CAT('04', 'cat-in-daisy-glasses', 'Cat in Daisy Glasses', 'Grey Cat in Daisy Glasses — Funny Cat Portrait Wall Art Print', 'A grey cat in yellow daisy glasses, a heart scarf and a flowery green sweater.'),
  // ---- Kitchen Art ----
  KIT('01', 'strawberry-jam-jar', 'Strawberry Jam Jar', 'Strawberry Jam Jar on Checkerboard — Retro Kitchen Wall Art Print', 'A glossy jar of red strawberry jam with a golden lid, painted in thick strokes on a black and cream checkerboard.', ['kitchen wall art', 'checkered print']),
  KIT('02', 'toast-triangles', 'Toast Triangles', 'Golden Toast Triangles on Checkerboard — Retro Kitchen Wall Art Print', 'Two golden toast triangles with a crisp crust, painted in a glossy impasto style on a checkerboard.', ['kitchen wall art', 'food print']),
  KIT('03', 'toast-on-scalloped-plate', 'Toast on a Scalloped Plate', 'Toast on a Scalloped Plate — Retro Breakfast Kitchen Wall Art Print', 'Two slices of golden toast on a red-rimmed scalloped plate with a striped napkin, on a checkerboard.', ['breakfast print', 'kitchen wall art']),
  KIT('04', 'glossy-croissant', 'Glossy Croissant', 'Glossy Croissant on Checkerboard — French Bakery Kitchen Wall Art Print', 'A buttery, glossy croissant painted in thick strokes on a black and cream checkerboard.', ['croissant print', 'bakery wall art']),
  // ---- Red Polka Dot ----
  DOT('01', 'red-polka-dot-bow', 'Red Polka Dot Bow', 'Red Polka Dot Bow Print — Textured Coquette Wall Art', 'A big textured red bow and ribbon under a pattern of red polka dots, with little green leaf sprigs.', ['coquette bow print']),
  DOT('02', 'polka-dot-heart-bow', 'Polka Dot Heart with Bow', 'Red Polka Dot Heart with Bow — Coquette Valentine Wall Art Print', 'A red heart with cream polka dots and a big red bow, on a cream background with red dots and leaves.', ['valentine print', 'coquette wall art']),
  DOT('03', 'polka-dot-teacup-daisies', 'Polka Dot Teacup with Daisies', 'Polka Dot Teacup with Daisies — Cottagecore Kitchen Wall Art Print', 'A red polka-dot teacup with a bow, filled with red flowers and cream daisies.', ['cottagecore print', 'kitchen wall art']),
  DOT('04', 'storytime-teddy-bear', 'Storytime Teddy Bear', 'Teddy Bear Reading a Book — Cute Nursery & Kids Room Wall Art Print', 'A smiling teddy bear in flower glasses, a red bow and a polka-dot dress, reading next to a stack of books and an apple.', ['teddy bear print', 'nursery wall art']),
  DOT('05', 'red-dog-bowl-bone', 'Red Dog Bowl & Bone', 'Red Polka Dot Dog Bowl & Bone — Cute Dog Lover Wall Art Print', 'A red polka-dot dog bowl full of kibble with a chew bone, under textured red dots.', ['dog lover gift', 'dog wall art']),
  DOT('06', 'dog-bowl-with-bow', 'Dog Bowl with Bow', 'Dog Bowl with Red Bow & Paw Print — Cute Dog Lover Wall Art Print', 'A red dog bowl with a paw print and a big bow, plus a polka-dot bone, under textured red dots.', ['dog lover gift', 'dog wall art']),
  // ---- Pink & Orange Pop ----
  POP('01', 'better-together', 'Better Together', 'Better Together Script Print — Pink & Orange Love Quote Wall Art', 'Hot pink hand-lettered “Better Together” with a heart line on a bright orange background.', ['love quote print', 'couple wall art']),
  POP('02', 'pop-art-love', 'Pop Art LOVE', 'Pop Art LOVE Typography — Pink & Orange Retro Wall Art Print', 'Giant bubbly pink LOVE letters with a heart-shaped V on an orange background.', ['love print', 'typography poster']),
  POP('03', 'orange-flowers-pink-hearts', 'Orange Flowers & Pink Hearts', 'Orange Flowers with Pink Hearts — Groovy Retro Pattern Wall Art Print', 'Big orange groovy flowers with heart centers on a hot pink background.', ['groovy flower print', 'danish pastel']),
  POP('04', 'hot-pink-heart', 'Hot Pink Heart', 'Hot Pink Heart Print — Minimalist Valentine Wall Art', 'Two cream hearts on a hot pink background — simple, bold and modern.', ['heart print', 'valentine decor']),
  POP('05', 'pink-hearts-nursery', 'Pink Hearts Nursery', 'Pink Hearts Nursery Print — Cute Girls Room Wall Art', 'Hand-painted pink hearts, some with smiling faces and cream bows, on soft cream paper.', ['nursery print', 'girls room decor']),
  POP('06', 'floral-pink-glasses', 'Floral Pink Glasses', 'Floral Pink Glasses Print — Preppy Coquette Girly Wall Art', 'Yellow oval glasses filled with pink flowers and green leaves, painted in a thick textured style.', ['preppy wall art', 'girly print']),
];

// every portrait print also gets its own single-frame mockup (used on product cards)
for (const p of PRINTS) {
  const f = `/img/scenes/framed-${p.slug}.webp`;
  if (!p.landscape && !p.gallery.includes(f)) p.gallery.push(f);
}
/** Best image for a product card: a single-frame mockup where the print is clearly identifiable. */
export const cardScene = (p: Product) => p.gallery.find(g => /\/(pompom|framed|shelf|carry)-/.test(g)) || p.gallery[0];

/** Matching sets of 3–5 prints, $3 each. */
const SETS: { sku: string; slug: string; title: string; collection: Collection; short: string; items: string[]; scenes: string[] }[] = [
  { sku: 'FUMA-SET-XMAS-TRIO-3', slug: 'vintage-christmas-trio-set', collection: 'Christmas', title: 'Vintage Santa, Mrs. Claus & Christmas Tree — Set of 3 Christmas Wall Art Prints', short: 'Santa with gifts, a decorated tree and Mrs. Claus with cookies — a matching vintage Christmas trio for the mantel or living room.', items: ['vintage-santa-teddy-bear', 'vintage-christmas-tree', 'mrs-claus-cookies'], scenes: ['mantel-christmas-a', 'christmas-trio-a', 'gallery-christmas'] },
  { sku: 'FUMA-SET-SANTA-3', slug: 'vintage-santa-claus-set', collection: 'Christmas', title: 'Vintage Santa Claus — Set of 3 Victorian Christmas Wall Art Prints', short: 'Three old-world Santa Claus portraits with gifts, sacks and lanterns — a classic Christmas gallery wall.', items: ['vintage-santa-with-sack', 'vintage-santa-lantern-gifts', 'vintage-santa-teddy-bear'], scenes: ['mantel-christmas-c', 'christmas-trio-b', 'gallery-christmas'] },
  { sku: 'FUMA-SET-XMAS-5', slug: 'vintage-christmas-ephemera-set', collection: 'Christmas', title: 'Vintage Christmas Wreath, Mistletoe, Bow, Sleigh & Deer — Set of 5 Holiday Prints', short: 'Five matching antique-parchment Christmas prints with ornate red corners — wreath, mistletoe, bow, sleigh and deer.', items: ['vintage-christmas-wreath', 'vintage-mistletoe', 'vintage-christmas-bow', 'vintage-christmas-sleigh', 'christmas-deer-red-bow'], scenes: ['mantel-christmas-b', 'christmas-trio-c', 'christmas-deer-pair', 'gallery-christmas'] },
  { sku: 'FUMA-SET-XMAS-COZY-3', slug: 'cozy-christmas-tree-set', collection: 'Christmas', title: 'Candlelit Tree, Christmas Deer & Sleigh — Set of 3 Vintage Christmas Prints', short: 'A candlelit Victorian tree, a deer with a red bow and a gift-filled sleigh — a cozy matching Christmas trio.', items: ['candlelit-christmas-tree', 'christmas-deer-red-bow', 'vintage-christmas-sleigh'], scenes: ['christmas-trio-d', 'christmas-deer-pair'] },
  { sku: 'FUMA-SET-KITCHEN-4', slug: 'checkerboard-kitchen-set', collection: 'Kitchen Art', title: 'Checkerboard Breakfast Kitchen Prints — Set of 4: Croissant, Toast & Jam', short: 'Croissant, toast triangles, toast on a plate and strawberry jam on a black and cream checkerboard — a trendy kitchen gallery wall.', items: ['glossy-croissant', 'toast-triangles', 'toast-on-scalloped-plate', 'strawberry-jam-jar'], scenes: ['kitchen-breakfast-a', 'kitchen-breakfast-b'] },
  { sku: 'FUMA-SET-POLKA-4', slug: 'red-polka-dot-coquette-set', collection: 'Red Polka Dot', title: 'Red Polka Dot Coquette Prints — Set of 4: Bow, Heart, Teacup & Teddy', short: 'Four textured red and cream polka-dot prints — bow, heart, teacup with daisies and a reading teddy bear.', items: ['red-polka-dot-bow', 'polka-dot-heart-bow', 'polka-dot-teacup-daisies', 'storytime-teddy-bear'], scenes: ['nursery-red-polka', 'kidsroom-polka', 'living-polka'] },
  { sku: 'FUMA-SET-DOGBOWL-3', slug: 'dog-lover-polka-dot-set', collection: 'Red Polka Dot', title: 'Dog Bowl & Bone Red Polka Dot Prints — Set of 3 Dog Lover Wall Art', short: 'Two red polka-dot dog bowls with bones and a matching red bow — a sweet set for dog lovers, kitchens and pet corners.', items: ['red-dog-bowl-bone', 'dog-bowl-with-bow', 'red-polka-dot-bow'], scenes: ['dog-bowls-pair', 'kitchen-polka'] },
  { sku: 'FUMA-SET-POP-4', slug: 'pink-orange-love-set', collection: 'Pink & Orange Pop', title: 'Pink & Orange Love Prints — Set of 4: Better Together, LOVE & Hearts', short: 'Better Together, pop-art LOVE, groovy flowers with hearts and a hot pink heart — a bold matching set.', items: ['better-together', 'pop-art-love', 'orange-flowers-pink-hearts', 'hot-pink-heart'], scenes: ['bedroom-pink-pop-a', 'living-pop-a', 'bedroom-pop-a'] },
  { sku: 'FUMA-SET-RETRO-ARCH-5', slug: 'retro-arch-botanical-set', collection: 'Retro Eclectic', title: 'Retro Arch & Botanical Prints — Set of 5 Mid-Century Boho Wall Art', short: 'Five matching retro prints with arches, checkerboards, vases and plants in warm sunset colors.', items: ['groovy-botanicals', 'organic-curves', 'modern-foliage', 'citrus-picnic', 'bold-plant-shapes'], scenes: ['living-retro-c', 'living-retro-e', 'living-retro-a'] },
  { sku: 'FUMA-SET-RETRO-SUN-4', slug: 'retro-sunshine-botanical-set', collection: 'Retro Eclectic', title: 'Retro Sunshine Botanical Prints — Set of 4 Boho Sun & Flower Wall Art', short: 'Four sunburst prints with hibiscus, monstera and striped vases — a warm, sunny boho set.', items: ['sunlit-botanicals', 'sun-garden', 'coral-bloom', 'sculptural-vase'], scenes: ['living-retro-d', 'bedroom-retro-a', 'bedroom-retro-b'] },
  { sku: 'FUMA-SET-RETRO-MUSE-3', slug: 'retro-boho-portrait-set', collection: 'Retro Eclectic', title: 'Retro Boho Woman Portrait Prints — Set of 3 Hibiscus Wall Art', short: 'Two retro woman portraits and a matching hibiscus garden print — a bold boho trio.', items: ['desert-muse', 'retro-portrait', 'sunset-garden'], scenes: ['bedroom-retro-c', 'living-retro-b', 'console-retro'] },
  { sku: 'FUMA-SET-SAFARI-3', slug: 'retro-safari-animals-set', collection: 'Retro Kids', title: 'Retro Safari Animal Prints — Set of 3: Zebra, Giraffe & Floral Cat', short: 'A floral zebra, a giraffe among flowers and a black cat with daisies — a cheerful matching animal trio.', items: ['floral-zebra', 'giraffe-among-flowers', 'floral-cat'], scenes: ['kidsroom-kids', 'bedroom-kids-b'] },
  { sku: 'FUMA-SET-SUNSHINE-3', slug: 'groovy-sunshine-set', collection: 'Retro Kids', title: 'Groovy Sunshine Prints — Set of 3: Smiling Sun, Rainbow & Daisies', short: 'A smiling sun, a rainbow garden and pink daisy confetti — a happy, groovy matching trio.', items: ['smiling-sun', 'rainbow-garden', 'pink-daisy-confetti'], scenes: ['bedroom-kids-a', 'nursery-kids'] },
  { sku: 'FUMA-SET-COOL-SHADES-4', slug: 'cool-animals-sunglasses-set', collection: 'Cool Animals', title: 'Cool Animals in Sunglasses — Set of 4 Kids Room Wall Art Prints', short: 'A panda, a giraffe, scooter cats and scooter dachshunds, all in sunglasses — a cool kids’ room set.', items: ['cool-panda', 'cool-giraffe', 'scooter-cats', 'scooter-dachshunds'], scenes: ['kidsroom-cool', 'bedroom-cool-a', 'bedroom-cool-b'] },
  { sku: 'FUMA-SET-BOYS-3', slug: 'boys-room-set', collection: 'Cool Animals', title: 'Boys Room Prints — Set of 3: Brothers Quote, Vintage Cars & Scooter Ducks', short: '“Brothers make the best friends”, vintage convertibles and scooter ducks — a fun matching boys’ room trio.', items: ['brothers-best-friends', 'vintage-convertibles', 'scooter-ducks'], scenes: ['nursery-cool', 'gallery-kids'] },
  { sku: 'FUMA-SET-DOG-GLASSES-4', slug: 'dogs-in-glasses-set', collection: 'Dog Portraits', title: 'Dogs in Sunglasses Portrait Prints — Set of 4 Funny Dog Wall Art', short: 'A frenchie, a teal dachshund, a curly poodle and a dachshund with a bow — all in fun glasses.', items: ['lavender-frenchie', 'teal-dachshund', 'curly-poodle', 'dachshund-with-bow'], scenes: ['living-dogs-a', 'gallery-pets'] },
  { sku: 'FUMA-SET-DOG-PAINT-3', slug: 'painted-dog-portraits-set', collection: 'Dog Portraits', title: 'Whimsical Painted Dog Portraits — Set of 3: Corgi, Dalmatian & Frenchie', short: 'A corgi in a beret, a flower dalmatian and a lavender frenchie — three textured painted dog portraits.', items: ['corgi-in-beret', 'flower-dalmatian', 'lavender-frenchie'], scenes: ['living-dogs-b', 'gallery-pets'] },
  { sku: 'FUMA-SET-CAT-4', slug: 'cat-portraits-set', collection: 'Cat Portraits', title: 'Cozy Cat Portrait Prints — Set of 4 Cute Cat Wall Art', short: 'Four cozy painted cat portraits in scarves, berets, bows and daisy glasses — a sweet gallery wall for cat lovers.', items: ['cat-in-mustard-scarf', 'cat-in-pink-beret', 'cat-with-polka-bow', 'cat-in-daisy-glasses'], scenes: ['bedroom-cats-a', 'bedroom-cats-b', 'gallery-pets'] },
];

const slugToPrint = (s: string) => PRINTS.find(p => p.slug === s)!;
export const BUNDLES: Product[] = SETS.map(s => {
  const items = s.items.map(slugToPrint);
  return {
    sku: s.sku,
    slug: s.slug,
    name: s.title.split(' — ')[0],
    title: s.title,
    collection: s.collection,
    kind: 'bundle',
    price: 3,
    short: s.short,
    description: `${s.short} Includes ${items.length} prints: ${items.map(p => p.name).join(', ')}. Each print comes in all the sizes listed below.`,
    image: `/img/bundles/${s.slug}.webp`,
    gallery: [...s.scenes, `carry-${s.items[0]}`].map(n => `/img/scenes/${n}.webp`),
    includes: items.map(p => p.sku),
    keywords: ['wall art set', 'gallery wall set', 'printable wall art bundle'],
  };
});

/** Retired bundles: not sold any more, kept so earlier download links keep working. */
const LEGACY: Product[] = (
  [
    ['FUMA-SET-RETRO-12', 'Retro Eclectic'],
    ['FUMA-SET-KIDS-6', 'Retro Kids'],
    ['FUMA-SET-COOL-7', 'Cool Animals'],
    ['FUMA-SET-DOG-6', 'Dog Portraits'],
  ] as [string, Collection][]
).map(([sku, c]) => ({
  sku,
  slug: sku.toLowerCase(),
  name: `${c} set`,
  title: `${c} set`,
  collection: c,
  kind: 'bundle' as const,
  price: 3,
  short: '',
  description: '',
  image: '',
  gallery: [],
  includes: PRINTS.filter(p => p.collection === c).map(p => p.sku),
  keywords: [],
}));

export const ALL_PRODUCTS: Product[] = [...PRINTS, ...BUNDLES];

export const bySku = (sku: string) => ALL_PRODUCTS.find(p => p.sku === sku);
export const bySlug = (slug: string) => ALL_PRODUCTS.find(p => p.slug === slug);
/** Sets that contain a given print (for "complete the look"). */
export const setsWith = (p: Product) => BUNDLES.filter(b => b.includes!.includes(p.sku));

/** Expand a list of purchased SKUs to the individual print SKUs the buyer may download. */
export function downloadableSkus(skus: string[]): string[] {
  const out = new Set<string>();
  for (const s of skus) {
    const p = bySku(s) || LEGACY.find(l => l.sku === s);
    if (!p) continue;
    if (p.kind === 'bundle') p.includes!.forEach(i => out.add(i));
    else out.add(p.sku);
  }
  return [...out];
}
