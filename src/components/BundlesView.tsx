import React, { useState } from 'react';
import { Product } from '../data/products';
import { PosterVisual } from './PosterVisual';
import { Sparkles, ShoppingBag, Check, ArrowRight, ShieldCheck, Download } from 'lucide-react';

interface BundlesViewProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, ratio: string) => void;
}

export const BundlesView: React.FC<BundlesViewProps> = ({ onSelectProduct, onAddToCart }) => {
  const [addedId, setAddedId] = useState<string | null>(null);

  const bundles = [
    {
      id: 'bundle-4rooms-master',
      title: 'Complete 4-Room Curated Gallery Wall Master Bundle',
      subtitle: 'Living Room, Dining, Bedroom & Hallway',
      price: 34.90,
      originalPrice: 59.90,
      savings: 'Save 42%',
      description: 'The master collection showcasing curated gallery walls across all 4 interior spaces. Features warm boho palettes, modern abstracts, sunburst botanicals, and retro swirls.',
      imageSrc: '/assets/aistudio/gallery-wall-bundles_781bb3bb.jpg',
      itemCount: '4 Complete Room Sets'
    },
    {
      id: 'bundle-warm-boho-5',
      title: 'Warm Modern Boho Living Room Set',
      subtitle: 'Complete 5-Print Gallery Wall',
      price: 29.90,
      originalPrice: 49.50,
      savings: 'Save 40%',
      description: 'The exact curated 5-piece gallery wall featured in our signature living room showcase: Modern Woman with Flower, Yellow Retro Waves, Floral Meadow Vase, Rainbow Arch, and Botanical Stems.',
      imageSrc: '/assets/aistudio/modern-wall-arts_69297297.jpg',
      itemCount: '5 Master Art Prints'
    },
    {
      id: 'bundle-nursery-pastel-3',
      title: 'Sweet Dreams Pastel Nursery Gallery Wall',
      subtitle: 'Delightful Nursery Gallery Wall',
      price: 24.90,
      originalPrice: 39.90,
      savings: 'Save 38%',
      description: 'Enchanting nursery gallery wall collection featuring cheerful floral llama, sweet rainbow arch, baby bunny, pink fairytale castle, and sleeping crescent moon.',
      imageSrc: '/assets/aistudio/nursery-wall-arts_58939f70.jpg',
      itemCount: 'Full Nursery Gallery Wall'
    },
    {
      id: 'bundle-kids-happy-animals',
      title: 'Joyful Kids Room Animals & Sunshine Set',
      subtitle: 'Playful Kids Room Gallery',
      price: 24.90,
      originalPrice: 39.90,
      savings: 'Save 38%',
      description: 'Joyful collection featuring cute bunny with flower, floral giraffe, smiling rainbow, smiling sun, zebra, and cool cat with sunglasses.',
      imageSrc: '/assets/aistudio/kids-wall-arts_ceca4144.jpg',
      itemCount: 'Full Kids Gallery Wall'
    }
  ];

  const handleBuyBundle = (bundle: any) => {
    const bundleProduct: Product = {
      id: bundle.id,
      title: bundle.title,
      subtitle: bundle.subtitle,
      collection: 'Gallery Bundles',
      price: bundle.price,
      originalPrice: bundle.originalPrice,
      description: bundle.description,
      details: [
        `${bundle.itemCount} included (300 DPI high-res masters)`,
        'Includes all standard aspect ratios for each print',
        'Gallery wall hanging and spacing layout guide included',
        'Instant digital delivery via secure portal and email'
      ],
      aspectRatios: ['Set (All 4 Ratios Included)'],
      dimensions: { 'Set (All 4 Ratios Included)': 'Full pack' },
      imageSvgType: 'modern-woman',
      imageSrc: bundle.imageSrc,
      tags: ['Bundle', bundle.savings],
      rating: 5.0,
      reviewsCount: 320
    };

    onAddToCart(bundleProduct, 'Set (All 4 Ratios Included)');
    setAddedId(bundle.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 relative z-10">
      
      {/* Top Banner Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 bg-pink-50 text-[#ED1C80] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curated Gallery Wall Bundles</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-serif-display font-bold text-stone-900">
          Save More with Curated Gallery Wall Sets
        </h1>
        <p className="text-stone-600 mt-3 text-sm leading-relaxed">
          Pre-matched color palettes and harmonious compositions designed to hang together effortlessly. Instant download master packs at up to 42% off.
        </p>
      </div>

      {/* Featured 4-Room Master Showcase Banner */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#FFD5EA] mb-12 bg-white group">
        <img
          src="/assets/aistudio/gallery-wall-bundles_781bb3bb.jpg"
          alt="Fuma Arts 4-Room Gallery Bundles Showcase"
          className="w-full h-auto max-h-[500px] object-cover group-hover:scale-[1.005] transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex items-end p-6 md:p-10">
          <div className="text-white max-w-xl">
            <span className="bg-[#ED1C80] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Signature Collection
            </span>
            <h2 className="text-2xl md:text-3xl font-serif-display font-bold mt-2">
              4-Room Interior Gallery Bundles
            </h2>
            <p className="text-stone-200 text-xs md:text-sm mt-1">
              Curated styling for living rooms, dining nooks, bedrooms, and entryway consoles.
            </p>
          </div>
        </div>
      </div>

      {/* Bundle Cards Grid */}
      <div className="space-y-8">
        {bundles.map(bundle => (
          <div
            key={bundle.id}
            className="bg-white rounded-3xl border border-[#FFD5EA] p-6 md:p-8 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10"
          >
            {/* Visual: Real Photograph Showcase */}
            <div className="w-full lg:w-96 aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-stone-200/80 bg-stone-50 shrink-0 relative group">
              <img
                src={bundle.imageSrc}
                alt={bundle.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-stone-900 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm border border-stone-200">
                {bundle.itemCount}
              </div>
            </div>

            {/* Details & Purchase */}
            <div className="flex-1 flex flex-col justify-between w-full">
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-[#ED1C80] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {bundle.savings}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-stone-500 font-semibold">
                    {bundle.subtitle}
                  </span>
                </div>

                <h3 className="text-2xl font-serif-display font-bold text-stone-900 mt-2">
                  {bundle.title}
                </h3>

                <p className="text-stone-600 text-xs md:text-sm mt-2 leading-relaxed">
                  {bundle.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-stone-600">
                  <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    300 DPI Master Files
                  </span>
                  <span>•</span>
                  <span>All Sizing Ratios Included</span>
                  <span>•</span>
                  <span>Hanging Spacing Guide Included</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold text-stone-900 font-mono">
                    ${bundle.price.toFixed(2)}
                  </span>
                  <span className="text-sm text-stone-400 line-through ml-2 font-mono">
                    ${bundle.originalPrice.toFixed(2)}
                  </span>
                  <span className="text-xs text-stone-500 block">Instant Digital Delivery (USD)</span>
                </div>

                <button
                  onClick={() => handleBuyBundle(bundle)}
                  className="px-8 py-3.5 bg-[#ED1C80] hover:bg-[#d41570] text-white rounded-full font-semibold text-xs md:text-sm transition-all shadow-md flex items-center gap-2"
                >
                  {addedId === bundle.id ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>Added Bundle!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add Bundle to Cart</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
