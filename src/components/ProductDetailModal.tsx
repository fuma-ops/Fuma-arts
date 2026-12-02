import React, { useState } from 'react';
import { Product } from '../data/products';
import { PosterVisual } from './PosterVisual';
import { X, Check, ShoppingBag, Heart, Star, ShieldCheck, Download, Sparkles, ChevronRight } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, ratio: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenRoomMockup?: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  onOpenRoomMockup
}) => {
  const [selectedRatio, setSelectedRatio] = useState<string>(product.aspectRatios[0]);
  const [activeThumb, setActiveThumb] = useState<number>(0);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedRatio);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-stone-900/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#FFD5EA] flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar & Breadcrumb */}
        <div className="p-4 md:px-8 border-b border-stone-100 flex items-center justify-between bg-stone-50/50">
          <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium">
            <span>Home</span>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-stone-700">{product.collection}</span>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-[#ED1C80] font-semibold truncate max-w-[180px] md:max-w-none">
              {product.title}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-200 text-stone-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Left Gallery + Right Purchase Module */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col md:flex-row gap-8">
          
          {/* Left Gallery: Thumbnails + Main View */}
          <div className="w-full md:w-1/2 flex gap-4">
            {/* 3 Thumbnails matching handoff design */}
            <div className="flex flex-col gap-2.5 w-16 md:w-20 shrink-0">
              {/* Thumb 1: Clean Poster */}
              <button
                onClick={() => setActiveThumb(0)}
                className={`w-full aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all p-0.5 bg-stone-50 ${
                  activeThumb === 0 ? 'border-[#ED1C80] ring-2 ring-[#ED1C80]/20' : 'border-stone-200 opacity-70 hover:opacity-100'
                }`}
              >
                {product.imageSrc ? (
                  <img src={product.imageSrc} alt={product.title} className="w-full h-full object-cover rounded" />
                ) : (
                  <PosterVisual svgType={product.imageSvgType} className="w-full h-full object-cover rounded" />
                )}
              </button>

              {/* Thumb 2: Room Mockup */}
              <button
                onClick={() => setActiveThumb(1)}
                className={`w-full aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all p-0.5 bg-stone-50 relative ${
                  activeThumb === 1 ? 'border-[#ED1C80] ring-2 ring-[#ED1C80]/20' : 'border-stone-200 opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src="/assets/aistudio/modern-wall-arts_69297297.jpg"
                  alt="Living Room Mockup"
                  className="w-full h-full object-cover rounded"
                />
              </button>

              {/* Thumb 3: Gallery Wall Bundle */}
              <button
                onClick={() => setActiveThumb(2)}
                className={`w-full aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all p-0.5 bg-stone-50 ${
                  activeThumb === 2 ? 'border-[#ED1C80] ring-2 ring-[#ED1C80]/20' : 'border-stone-200 opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src="/assets/aistudio/gallery-wall-bundles_781bb3bb.jpg"
                  alt="4-Room Gallery Mockup"
                  className="w-full h-full object-cover rounded"
                />
              </button>
            </div>

            {/* Main Stage Image */}
            <div className="flex-1 bg-stone-50 rounded-2xl overflow-hidden border border-stone-200 flex items-center justify-center p-4 relative group">
              {activeThumb === 1 ? (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src="/assets/aistudio/modern-wall-arts_69297297.jpg"
                    alt="Living Room Mockup"
                    className="w-full h-auto max-h-[420px] object-cover rounded-xl shadow-lg"
                  />
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-stone-800 shadow-sm border border-stone-200">
                    Styled in Living Room Showroom
                  </div>
                </div>
              ) : activeThumb === 2 ? (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src="/assets/aistudio/gallery-wall-bundles_781bb3bb.jpg"
                    alt="4-Room Gallery Mockup"
                    className="w-full h-auto max-h-[420px] object-cover rounded-xl shadow-lg"
                  />
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-stone-800 shadow-sm border border-stone-200">
                    4-Room Interior Styling
                  </div>
                </div>
              ) : (
                <div className="w-full max-w-[280px] aspect-[3/4] bg-white p-2.5 rounded-xl shadow-2xl border border-stone-200">
                  {product.imageSrc ? (
                    <img
                      src={product.imageSrc}
                      alt={product.title}
                      className="w-full h-full object-cover rounded shadow-inner"
                    />
                  ) : (
                    <PosterVisual svgType={product.imageSvgType} className="w-full h-full object-cover rounded shadow-inner" />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Contiguous Purchase Module matching handoff */}
          <div className="w-full md:w-1/2 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#ED1C80] font-bold">
                {product.collection}
              </span>

              <h2 className="text-2xl md:text-3xl font-serif-display font-bold text-stone-900 mt-1">
                {product.title}
              </h2>

              {/* Star Rating & Review Count */}
              <div className="flex items-center gap-2 mt-2.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-stone-600 font-semibold">
                  ({product.reviewsCount} customer reviews)
                </span>
              </div>

              {/* Pricing */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-stone-900 font-mono">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-stone-400 line-through font-mono">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
                <span className="text-xs font-bold text-[#ED1C80] bg-pink-50 px-2.5 py-0.5 rounded-full">
                  Sale - Save 33%
                </span>
              </div>

              {/* Verified Feature Bullet Points matching image */}
              <div className="mt-5 space-y-2 border-y border-stone-100 py-4">
                <div className="flex items-center gap-2 text-xs font-medium text-stone-700">
                  <Check className="w-4 h-4 text-[#ED1C80] stroke-[3]" />
                  <span>Instant Download (immediate access)</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-stone-700">
                  <Check className="w-4 h-4 text-[#ED1C80] stroke-[3]" />
                  <span>High-Quality (300 DPI master files)</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-stone-700">
                  <Check className="w-4 h-4 text-[#ED1C80] stroke-[3]" />
                  <span>Multiple Sizes (A1, A2, A3, A4, 8×10, 11×14, 16×20, 24×36)</span>
                </div>
              </div>

              {/* Aspect Ratio / Print Sizing Options */}
              <div className="mt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-800 mb-2">
                  Select Included Ratio & Master Files:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {product.aspectRatios.map(ratio => (
                    <button
                      key={ratio}
                      onClick={() => setSelectedRatio(ratio)}
                      className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all ${
                        selectedRatio === ratio
                          ? 'border-[#ED1C80] bg-pink-50/60 text-[#ED1C80] font-bold shadow-xs'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      <div className="truncate">{ratio}</div>
                      <div className="text-[10px] text-stone-500 font-normal mt-0.5">
                        {product.dimensions[ratio] || '300 DPI Master'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons: Add to Cart (Pink Pill) + Wishlist Heart */}
            <div className="mt-8 pt-4 border-t border-stone-100 flex items-center gap-3">
              <button
                onClick={handleAdd}
                className="flex-1 py-4 bg-[#ED1C80] hover:bg-[#d41570] text-white rounded-full font-semibold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5 text-white" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add to Cart — ${product.price.toFixed(2)}</span>
                  </>
                )}
              </button>

              <button
                onClick={() => onToggleWishlist(product.id)}
                className={`p-4 rounded-full border border-stone-200 transition-colors shadow-xs ${
                  isWishlisted ? 'bg-pink-50 text-[#ED1C80] border-[#ED1C80]' : 'bg-white hover:bg-stone-50 text-stone-700'
                }`}
                title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#ED1C80]' : ''}`} />
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
