import React, { useState } from 'react';
import { PRODUCTS, Product } from '../data/products';
import { PosterVisual } from './PosterVisual';
import { ShoppingBag, Eye, Heart, Download, Printer, Award, Sparkles, Check, ArrowRight, Star } from 'lucide-react';

interface ProductCatalogProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, ratio: string) => void;
  selectedCollectionFilter?: string;
  onSelectCollectionFilter: (col: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  searchQuery?: string;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onSelectProduct,
  onAddToCart,
  selectedCollectionFilter = 'All',
  onSelectCollectionFilter,
  wishlistIds,
  onToggleWishlist,
  searchQuery = ''
}) => {
  const [addedId, setAddedId] = useState<string | null>(null);
  const [heroSlide, setHeroSlide] = useState(0);

  const collectionsList = [
    {
      id: 'Modern Wall Arts',
      title: 'Modern Wall Arts',
      count: '12 Prints',
      svgType: 'modern-woman',
      imageSrc: '/assets/aistudio/modern-wall-arts_69297297.jpg',
      bgClass: 'bg-[#FFF2E6]'
    },
    {
      id: 'Botanical Wall Arts',
      title: 'Botanical Wall Arts',
      count: '12 Prints',
      svgType: 'botanical-hibiscus',
      imageSrc: '/assets/aistudio/botanical-wall-arts_71cb54f5.jpg',
      bgClass: 'bg-[#F2F8F4]'
    },
    {
      id: 'Abstract Wall Arts',
      title: 'Abstract Wall Arts',
      count: '12 Prints',
      svgType: 'abstract-dunes',
      imageSrc: '/assets/aistudio/abstract-wall-arts_0f8e6ffc.jpg',
      bgClass: 'bg-[#FFF5EB]'
    },
    {
      id: 'Kids Wall Arts',
      title: 'Kids Wall Arts',
      count: '12 Prints',
      svgType: 'kids-bunny',
      imageSrc: '/assets/aistudio/kids-wall-arts_ceca4144.jpg',
      bgClass: 'bg-[#FFF0F7]'
    },
    {
      id: 'Nursery Wall Arts',
      title: 'Nursery Wall Arts',
      count: '12 Prints',
      svgType: 'nursery-rainbow',
      imageSrc: '/assets/aistudio/nursery-wall-arts_58939f70.jpg',
      bgClass: 'bg-[#F4F7FF]'
    },
    {
      id: 'Gallery Bundles',
      title: 'Gallery Bundles',
      count: '4-Room Set',
      svgType: 'modern-woman',
      imageSrc: '/assets/aistudio/gallery-wall-bundles_781bb3bb.jpg',
      bgClass: 'bg-[#FFF0F5]'
    }
  ];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCollection = selectedCollectionFilter === 'All' || p.collection === selectedCollectionFilter;
    const matchesSearch = !searchQuery || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.collection.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCollection && matchesSearch;
  });

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, product.aspectRatios[0]);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10 relative z-10">
      
      {/* ============================================================== */}
      {/* HERO SECTION MATCHING EXACT DESIGN IN HANDOVER PACKAGE         */}
      {/* ============================================================== */}
      <div className="relative z-10 rounded-3xl bg-gradient-to-br from-[#FFF7FB] via-[#FFF3F8] to-[#FFF8F0] border border-[#FFD5EA] overflow-hidden mb-12 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-6 p-8 md:p-14 lg:p-16 flex flex-col justify-center">
            {/* Kicker with sparkle */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase tracking-[0.25em] text-stone-700 font-bold">
                P R I N T A B L E
              </span>
              <span className="text-[#ED1C80] text-sm font-serif">✦</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif-display font-bold text-stone-900 tracking-tight leading-tight">
              Wall Arts
            </h1>

            {/* Subtitle in elegant script/italic */}
            <p className="font-serif-display italic text-lg md:text-xl text-[#ED1C80] mt-3 font-normal">
              Colorful & Modern Art Prints for Every Space
            </p>

            {/* Bullets: Download • Print • Decorate */}
            <div className="flex items-center gap-2 text-stone-600 text-xs md:text-sm font-medium mt-4">
              <span>Download</span>
              <span className="text-[#ED1C80] font-bold">•</span>
              <span>Print</span>
              <span className="text-[#ED1C80] font-bold">•</span>
              <span>Decorate</span>
            </div>

            {/* Shop Collection CTA Button */}
            <div className="mt-8 flex items-center gap-4">
              <a
                href="#collections-section"
                className="px-8 py-3.5 rounded-full bg-[#ED1C80] hover:bg-[#d41570] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Carousel dots indicator */}
            <div className="flex items-center gap-2 mt-8">
              <button
                onClick={() => setHeroSlide(0)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${heroSlide === 0 ? 'bg-[#ED1C80] w-6' : 'bg-stone-300'}`}
              />
              <button
                onClick={() => setHeroSlide(1)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${heroSlide === 1 ? 'bg-[#ED1C80] w-6' : 'bg-stone-300'}`}
              />
              <button
                onClick={() => setHeroSlide(2)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${heroSlide === 2 ? 'bg-[#ED1C80] w-6' : 'bg-stone-300'}`}
              />
            </div>
          </div>

          {/* Right Visual: Real Living Room Mockup from handoff */}
          <div className="lg:col-span-6 p-4 md:p-8 flex items-center justify-center">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-stone-200/80 bg-white group">
              <img
                src={
                  heroSlide === 1
                    ? '/assets/aistudio/gallery-wall-bundles_781bb3bb.jpg'
                    : heroSlide === 2
                    ? '/assets/aistudio/nursery-wall-arts_58939f70.jpg'
                    : '/assets/aistudio/modern-wall-arts_69297297.jpg'
                }
                alt="Fuma Arts Wall Art Showcase"
                className="w-full h-auto max-h-[440px] object-cover group-hover:scale-[1.01] transition-transform duration-500"
              />
              <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-stone-200 text-[11px] font-semibold text-stone-900 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#ED1C80]" />
                <span>
                  {heroSlide === 1
                    ? '4-Room Gallery Bundles'
                    : heroSlide === 2
                    ? 'Pastel Nursery Sanctuary'
                    : 'Modern Boho Living Room'}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ============================================================== */}
      {/* BENEFITS / VALUE PROPOSITION STRIP (4 ITEMS)                   */}
      {/* ============================================================== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16 bg-white p-6 md:p-8 rounded-2xl border border-[#FFD5EA] shadow-xs relative z-10">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-pink-50 text-[#ED1C80] flex items-center justify-center shrink-0 border border-pink-100">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs md:text-sm font-bold text-stone-900">Instant Download</h4>
            <p className="text-[11px] text-stone-500 mt-0.5">Get your files right away</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-pink-50 text-[#ED1C80] flex items-center justify-center shrink-0 border border-pink-100">
            <Printer className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs md:text-sm font-bold text-stone-900">Print Your Way</h4>
            <p className="text-[11px] text-stone-500 mt-0.5">At home or at a local print shop</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-pink-50 text-[#ED1C80] flex items-center justify-center shrink-0 border border-pink-100">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs md:text-sm font-bold text-stone-900">High-Quality Files</h4>
            <p className="text-[11px] text-stone-500 mt-0.5">Crisp & beautiful (300 DPI)</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-pink-50 text-[#ED1C80] flex items-center justify-center shrink-0 border border-pink-100">
            <Heart className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs md:text-sm font-bold text-stone-900">Decorate with Joy</h4>
            <p className="text-[11px] text-stone-500 mt-0.5">Unique designs for every space</p>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* SECTION 04: STARTER COLLECTIONS (READY TO LAUNCH)              */}
      {/* ============================================================== */}
      <div id="collections-section" className="mb-16 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="bg-[#ED1C80] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">04</span>
            <h2 className="text-2xl md:text-3xl font-serif-display font-bold text-stone-900">
              Starter Collections (Ready to Launch)
            </h2>
          </div>
          {selectedCollectionFilter !== 'All' && (
            <button
              onClick={() => onSelectCollectionFilter('All')}
              className="text-xs text-[#ED1C80] font-semibold hover:underline"
            >
              Reset to All Prints
            </button>
          )}
        </div>

        {/* 6 Collections Grid displaying real user photos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {collectionsList.map(col => {
            const isSelected = selectedCollectionFilter === col.id;
            return (
              <button
                key={col.id}
                onClick={() => onSelectCollectionFilter(col.id)}
                className={`p-3.5 rounded-2xl border text-center transition-all duration-300 flex flex-col items-center justify-between bg-white relative z-10 group ${
                  isSelected
                    ? 'border-[#ED1C80] ring-3 ring-[#ED1C80]/20 shadow-md transform -translate-y-1'
                    : 'border-[#FFD5EA] hover:border-[#ED1C80] hover:shadow-sm'
                }`}
              >
                {/* Real Collection Artwork Box */}
                <div className="w-full aspect-[3/4] rounded-xl overflow-hidden mb-2.5 bg-stone-100 relative z-10 border border-stone-200/60 shadow-inner">
                  <img
                    src={col.imageSrc}
                    alt={col.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-stone-900 leading-tight line-clamp-1">
                    {col.title}
                  </h3>
                  <p className="text-[10px] text-stone-500 mt-0.5">
                    ({col.count})
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================== */}
      {/* PRODUCT CATALOG & BESTSELLERS GRID                             */}
      {/* ============================================================== */}
      <div id="shop-catalog" className="pt-4 mb-20 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <h3 className="text-2xl font-serif-display font-bold text-stone-900">
              {selectedCollectionFilter === 'All' ? 'Our Printable Wall Arts & Bestsellers' : selectedCollectionFilter}
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Showing {filteredProducts.length} high-resolution art prints ready for instant download
            </p>
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-full border border-[#FFD5EA]">
            {['All', 'Modern Wall Arts', 'Botanical Wall Arts', 'Abstract Wall Arts', 'Kids Wall Arts', 'Nursery Wall Arts', 'Gallery Bundles'].map(c => (
              <button
                key={c}
                onClick={() => onSelectCollectionFilter(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedCollectionFilter === c
                    ? 'bg-[#ED1C80] text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {c === 'Gallery Bundles' ? 'Bundles' : c.replace(' Wall Arts', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredProducts.map(product => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-[#FFD5EA] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative z-10"
              >
                {/* Poster Artwork Showcase */}
                <div className="relative z-10 aspect-[3/4] overflow-hidden bg-stone-50 p-2">
                  <div className="w-full h-full rounded-xl overflow-hidden shadow-inner bg-white">
                    {product.imageSrc ? (
                      <img
                        src={product.imageSrc}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <PosterVisual
                        svgType={product.imageSvgType}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                  </div>

                  {/* Badges */}
                  {product.tags && product.tags.length > 0 && (
                    <div className="absolute top-4 left-4 bg-[#ED1C80] text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold shadow-xs">
                      {product.tags[0]}
                    </div>
                  )}

                  {/* Wishlist Heart Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id);
                    }}
                    className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-all shadow-xs ${
                      isWishlisted
                        ? 'bg-[#ED1C80] text-white'
                        : 'bg-white/80 hover:bg-white text-stone-700 hover:text-[#ED1C80]'
                    }`}
                    title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-white' : ''}`} />
                  </button>

                  {/* Quick Action Overlay on Hover */}
                  <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProduct(product);
                      }}
                      className="flex-1 py-2.5 bg-white/95 backdrop-blur-md text-stone-900 rounded-xl text-xs font-semibold hover:bg-white transition-colors flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Details
                    </button>
                    <button
                      onClick={(e) => handleQuickAdd(product, e)}
                      className="px-3.5 py-2.5 bg-[#ED1C80] text-white rounded-xl text-xs font-semibold hover:bg-[#d41570] transition-colors flex items-center justify-center shadow-md"
                      title="Quick Add to Cart"
                    >
                      {addedId === product.id ? <Check className="w-4 h-4 text-white" /> : <ShoppingBag className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Metadata & Purchase Details */}
                <div className="p-5 flex flex-col flex-grow justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">
                      {product.collection}
                    </span>
                    <h4 className="text-base font-serif-display font-bold text-stone-900 mt-1 line-clamp-1">
                      {product.title}
                    </h4>

                    {/* Star Rating */}
                    <div className="flex items-center gap-1.5 mt-2">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-[11px] text-stone-500 font-medium">
                        ({product.reviewsCount} reviews)
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-stone-900 font-mono">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-stone-400 line-through ml-2 font-mono">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-[#ED1C80] font-semibold group-hover:underline">
                      Add to Cart →
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
