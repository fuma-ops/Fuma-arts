export interface Product {
  id: string;
  title: string;
  subtitle: string;
  collection: 'Modern Wall Arts' | 'Botanical Wall Arts' | 'Abstract Wall Arts' | 'Kids Wall Arts' | 'Nursery Wall Arts' | 'Gallery Bundles';
  price: number;
  originalPrice?: number;
  description: string;
  details: string[];
  aspectRatios: string[];
  dimensions: { [key: string]: string };
  imageSvgType: string;
  imageSrc?: string;
  tags: string[];
  rating: number;
  reviewsCount: number;
}

export const PRODUCTS: Product[] = [
  // Modern Wall Arts Collection
  {
    id: 'fuma-m1',
    title: 'Modern Woman & Boho Living Room Wall Art',
    subtitle: 'Modern Wall Arts Collection № 01',
    collection: 'Modern Wall Arts',
    price: 9.90,
    originalPrice: 14.90,
    description: 'Iconic modern eclectic art piece featuring warm terracotta, arched geometry, and botanical floral elements. Featured in our signature Boho Living Room showroom.',
    details: [
      'Instant Download (immediate access upon payment)',
      'High-Resolution 300 DPI master files',
      'Multiple Sizes Included (A1, A2, A3, A4, 8×10, 11×14, 16×20, 24×36)',
      'Includes printing instruction guide and framing recommendations'
    ],
    aspectRatios: ['2:3 Ratio (up to 24×36 in)', '3:4 Ratio (up to 18×24 in)', '4:5 Ratio (up to 16×20 in)', 'ISO A-Series (A1, A2, A3, A4)'],
    dimensions: {
      '2:3 Ratio (up to 24×36 in)': '4×6, 6×9, 8×12, 10×15, 12×18, 16×24, 20×30, 24×36 inches',
      '3:4 Ratio (up to 18×24 in)': '6×8, 9×12, 12×16, 15×20, 18×24 inches',
      '4:5 Ratio (up to 16×20 in)': '4×5, 8×10, 12×15, 16×20 inches',
      'ISO A-Series (A1, A2, A3, A4)': 'A1, A2, A3, A4, A5 international paper sizes'
    },
    imageSvgType: 'modern-woman',
    imageSrc: '/assets/aistudio/modern-wall-arts_69297297.jpg',
    tags: ['Best Seller', 'Staff Pick'],
    rating: 5.0,
    reviewsCount: 421
  },
  {
    id: 'fuma-m2',
    title: 'Red Retro Swirl & Arch Study',
    subtitle: 'Modern Wall Arts Collection № 02',
    collection: 'Modern Wall Arts',
    price: 9.90,
    originalPrice: 14.90,
    description: '70s psychedelic retro swirl with energetic curves in crimson red, warm ochre, and soft rose cream.',
    details: ['Instant Download', 'High-Quality (300 DPI)', 'Multiple Sizes Included'],
    aspectRatios: ['2:3 Ratio (up to 24×36 in)', '3:4 Ratio (up to 18×24 in)', '4:5 Ratio (up to 16×20 in)', 'ISO A-Series (A1, A2, A3, A4)'],
    dimensions: { '2:3 Ratio (up to 24×36 in)': '24×36 in', '3:4 Ratio (up to 18×24 in)': '18×24 in', '4:5 Ratio (up to 16×20 in)': '16×20 in', 'ISO A-Series (A1, A2, A3, A4)': 'A1-A4' },
    imageSvgType: 'red-swirl',
    imageSrc: '/assets/aistudio/modern-wall-arts_69297297.jpg',
    tags: ['Modern Wall Arts'],
    rating: 4.9,
    reviewsCount: 168
  },

  // Abstract Wall Arts Collection
  {
    id: 'fuma-a1',
    title: 'Arched Geometry & Abstract Botanical',
    subtitle: 'Abstract Wall Arts Collection № 01',
    collection: 'Abstract Wall Arts',
    price: 9.90,
    originalPrice: 14.90,
    description: 'Striking abstract composition with black arch stripes, warm mustard yellow fields, purple half-circle bowl, and delicate botanical silhouette.',
    details: ['Instant Download', 'High-Quality (300 DPI)', 'Multiple Sizes Included'],
    aspectRatios: ['2:3 Ratio (up to 24×36 in)', '3:4 Ratio (up to 18×24 in)', '4:5 Ratio (up to 16×20 in)', 'ISO A-Series (A1, A2, A3, A4)'],
    dimensions: { '2:3 Ratio (up to 24×36 in)': '24×36 in', '3:4 Ratio (up to 18×24 in)': '18×24 in', '4:5 Ratio (up to 16×20 in)': '16×20 in', 'ISO A-Series (A1, A2, A3, A4)': 'A1-A4' },
    imageSvgType: 'abstract-dunes',
    imageSrc: '/assets/aistudio/abstract-wall-arts_0f8e6ffc.jpg',
    tags: ['Best Seller', 'Abstract Wall Arts'],
    rating: 4.9,
    reviewsCount: 304
  },
  {
    id: 'fuma-a2',
    title: 'Yellow Mid-Century Waves',
    subtitle: 'Abstract Wall Arts Collection № 02',
    collection: 'Abstract Wall Arts',
    price: 9.90,
    originalPrice: 14.90,
    description: 'Warm honey and amber retro fluid waves. Brings rhythmic warmth and mid-century aesthetic to any interior space.',
    details: ['Instant Download', 'High-Quality (300 DPI)', 'Multiple Sizes Included'],
    aspectRatios: ['2:3 Ratio (up to 24×36 in)', '3:4 Ratio (up to 18×24 in)', '4:5 Ratio (up to 16×20 in)', 'ISO A-Series (A1, A2, A3, A4)'],
    dimensions: { '2:3 Ratio (up to 24×36 in)': '24×36 in', '3:4 Ratio (up to 18×24 in)': '18×24 in', '4:5 Ratio (up to 16×20 in)': '16×20 in', 'ISO A-Series (A1, A2, A3, A4)': 'A1-A4' },
    imageSvgType: 'yellow-wave',
    imageSrc: '/assets/aistudio/abstract-wall-arts_0f8e6ffc.jpg',
    tags: ['Abstract Wall Arts'],
    rating: 4.8,
    reviewsCount: 188
  },

  // Botanical Wall Arts Collection
  {
    id: 'fuma-b1',
    title: 'Sunburst Botanical & Hibiscus Vase',
    subtitle: 'Botanical Wall Arts Collection № 01',
    collection: 'Botanical Wall Arts',
    price: 9.90,
    originalPrice: 14.90,
    description: 'Radiant orange sunburst with lush tropical monstera leaves, blooming pink hibiscus, and white blossom in a striped ceramic vase.',
    details: [
      'Instant Download (immediate access)',
      'High-Resolution 300 DPI master files',
      'Multiple Sizes (A1, A2, A3, A4, 8×10, 16×20, 24×36)'
    ],
    aspectRatios: ['2:3 Ratio (up to 24×36 in)', '3:4 Ratio (up to 18×24 in)', '4:5 Ratio (up to 16×20 in)', 'ISO A-Series (A1, A2, A3, A4)'],
    dimensions: { '2:3 Ratio (up to 24×36 in)': '24×36 in', '3:4 Ratio (up to 18×24 in)': '18×24 in', '4:5 Ratio (up to 16×20 in)': '16×20 in', 'ISO A-Series (A1, A2, A3, A4)': 'A1-A4' },
    imageSvgType: 'botanical-hibiscus',
    imageSrc: '/assets/aistudio/botanical-wall-arts_71cb54f5.jpg',
    tags: ['Best Seller', 'Botanical Wall Arts'],
    rating: 5.0,
    reviewsCount: 382
  },
  {
    id: 'fuma-b2',
    title: 'Vase with Floral Meadow',
    subtitle: 'Botanical Wall Arts Collection № 02',
    collection: 'Botanical Wall Arts',
    price: 9.90,
    originalPrice: 14.90,
    description: 'Whimsical striped blue porcelain vase filled with bursting coral and golden wildflowers.',
    details: ['Instant Download', 'High-Quality (300 DPI)', 'Multiple Sizes Included'],
    aspectRatios: ['2:3 Ratio (up to 24×36 in)', '3:4 Ratio (up to 18×24 in)', '4:5 Ratio (up to 16×20 in)', 'ISO A-Series (A1, A2, A3, A4)'],
    dimensions: { '2:3 Ratio (up to 24×36 in)': '24×36 in', '3:4 Ratio (up to 18×24 in)': '18×24 in', '4:5 Ratio (up to 16×20 in)': '16×20 in', 'ISO A-Series (A1, A2, A3, A4)': 'A1-A4' },
    imageSvgType: 'vase-bouquet',
    imageSrc: '/assets/aistudio/botanical-wall-arts_71cb54f5.jpg',
    tags: ['Staff Pick'],
    rating: 4.9,
    reviewsCount: 247
  },

  // Kids Wall Arts Collection
  {
    id: 'fuma-k1',
    title: 'Happy Animals & Sunshine Kids Gallery Wall',
    subtitle: 'Kids Wall Arts Collection № 01',
    collection: 'Kids Wall Arts',
    price: 9.90,
    originalPrice: 14.90,
    description: 'Joyful collection featuring cute bunny with flower, floral giraffe, smiling rainbow, smiling sun, zebra, and cool cat with sunglasses.',
    details: ['Instant Download', 'High-Quality (300 DPI)', 'Multiple Sizes Included'],
    aspectRatios: ['2:3 Ratio (up to 24×36 in)', '3:4 Ratio (up to 18×24 in)', '4:5 Ratio (up to 16×20 in)', 'ISO A-Series (A1, A2, A3, A4)'],
    dimensions: { '2:3 Ratio (up to 24×36 in)': '24×36 in', '3:4 Ratio (up to 18×24 in)': '18×24 in', '4:5 Ratio (up to 16×20 in)': '16×20 in', 'ISO A-Series (A1, A2, A3, A4)': 'A1-A4' },
    imageSvgType: 'kids-bunny',
    imageSrc: '/assets/aistudio/kids-wall-arts_ceca4144.jpg',
    tags: ['Best Seller', 'Kids Wall Arts'],
    rating: 5.0,
    reviewsCount: 310
  },

  // Nursery Wall Arts Collection
  {
    id: 'fuma-n1',
    title: 'Sweet Dreams Pastel Nursery Gallery Wall',
    subtitle: 'Nursery Wall Arts Collection № 01',
    collection: 'Nursery Wall Arts',
    price: 9.90,
    originalPrice: 14.90,
    description: 'Enchanting nursery gallery wall collection featuring cheerful floral llama, sweet rainbow arch, baby bunny, pink fairytale castle, and sleeping crescent moon.',
    details: ['Instant Download', 'High-Quality (300 DPI)', 'Multiple Sizes Included'],
    aspectRatios: ['2:3 Ratio (up to 24×36 in)', '3:4 Ratio (up to 18×24 in)', '4:5 Ratio (up to 16×20 in)', 'ISO A-Series (A1, A2, A3, A4)'],
    dimensions: { '2:3 Ratio (up to 24×36 in)': '24×36 in', '3:4 Ratio (up to 18×24 in)': '18×24 in', '4:5 Ratio (up to 16×20 in)': '16×20 in', 'ISO A-Series (A1, A2, A3, A4)': 'A1-A4' },
    imageSvgType: 'nursery-rainbow',
    imageSrc: '/assets/aistudio/nursery-wall-arts_58939f70.jpg',
    tags: ['Best Seller', 'Nursery Wall Arts'],
    rating: 4.9,
    reviewsCount: 345
  },

  // Gallery Bundles
  {
    id: 'fuma-bundle-4rooms',
    title: 'Complete 4-Room Curated Gallery Wall Bundle',
    subtitle: 'Curated 4-Room Master Bundle',
    collection: 'Gallery Bundles',
    price: 34.90,
    originalPrice: 59.90,
    description: 'The complete architectural set covering Living Room, Dining Room, Bedroom, and Hallway Console Table. Perfectly balanced color stories and scale guides.',
    details: [
      'Full Set of Master Art Prints for 4 Interior Rooms',
      'Living Room, Dining Room, Bedroom & Entryway matching themes',
      'All 4 ratio sizes included for each print',
      'Curated spacing and hanging guide included',
      'Instant Download via secure portal'
    ],
    aspectRatios: ['Set (All 4 Room Packs Included)'],
    dimensions: { 'Set (All 4 Room Packs Included)': 'Multiple high-res files' },
    imageSvgType: 'modern-woman',
    imageSrc: '/assets/aistudio/gallery-wall-bundles_781bb3bb.jpg',
    tags: ['Bundle', 'Save 42%'],
    rating: 5.0,
    reviewsCount: 520
  }
];

export interface ShowroomRoom {
  id: string;
  name: string;
  description: string;
  roomType: 'living' | 'bundles' | 'kids' | 'nursery' | 'botanical' | 'abstract';
  imageSrc: string;
  bgGradient: string;
}

export const SHOWROOM_ROOMS: ShowroomRoom[] = [
  {
    id: 'living',
    name: 'Boho Living Room Showcase',
    description: 'Warm modern boho living room with comfortable cream sofa, wooden table, and 5-piece gallery wall.',
    roomType: 'living',
    imageSrc: '/assets/aistudio/modern-wall-arts_69297297.jpg',
    bgGradient: 'from-amber-100/60 via-stone-200/50 to-orange-50/70'
  },
  {
    id: 'bundles',
    name: '4-Room Gallery Wall Bundle',
    description: 'Comprehensive 4-room interior set: living room, dining area, serene bedroom, and entryway console.',
    roomType: 'bundles',
    imageSrc: '/assets/aistudio/gallery-wall-bundles_781bb3bb.jpg',
    bgGradient: 'from-pink-50 via-amber-50 to-rose-50'
  },
  {
    id: 'kids',
    name: 'Joyful Kids Room Gallery',
    description: 'Playful children gallery wall with floral giraffe, happy rainbow, smiling sun, zebra, and cat with sunglasses.',
    roomType: 'kids',
    imageSrc: '/assets/aistudio/kids-wall-arts_ceca4144.jpg',
    bgGradient: 'from-pink-100/70 via-rose-50 to-amber-50'
  },
  {
    id: 'nursery',
    name: 'Pastel Nursery Sanctuary',
    description: 'Gentle dreamscape nursery wall with floral llama, fairy castle, sweet rainbow, moon and stars.',
    roomType: 'nursery',
    imageSrc: '/assets/aistudio/nursery-wall-arts_58939f70.jpg',
    bgGradient: 'from-pink-50 via-amber-50 to-purple-50/40'
  },
  {
    id: 'botanical',
    name: 'Sunburst Botanical Studio',
    description: 'Warm sunburst and tropical hibiscus floral arrangements bringing lush vitality indoors.',
    roomType: 'botanical',
    imageSrc: '/assets/aistudio/botanical-wall-arts_71cb54f5.jpg',
    bgGradient: 'from-stone-200/70 via-neutral-100 to-amber-50/50'
  },
  {
    id: 'abstract',
    name: 'Modern Abstract Wall',
    description: 'Architectural arches, terracotta curves, and botanical silhouettes in bold rhythm.',
    roomType: 'abstract',
    imageSrc: '/assets/aistudio/abstract-wall-arts_0f8e6ffc.jpg',
    bgGradient: 'from-stone-200/70 via-neutral-100 to-amber-50/50'
  }
];
