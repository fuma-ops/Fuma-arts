import React, { useState } from 'react';
import { SHOWROOM_ROOMS, PRODUCTS, Product } from '../data/products';
import { PosterVisual } from './PosterVisual';
import { Sparkles, ArrowRight, Eye, ShoppingBag, Check } from 'lucide-react';

interface ShowroomViewProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, ratio: string) => void;
}

export const ShowroomView: React.FC<ShowroomViewProps> = ({ onSelectProduct, onAddToCart }) => {
  const [selectedRoomId, setSelectedRoomId] = useState<string>('living');
  const [selectedProductId, setSelectedProductId] = useState<string>('fuma-m1');
  const [added, setAdded] = useState(false);

  const currentRoom = SHOWROOM_ROOMS.find(r => r.id === selectedRoomId) || SHOWROOM_ROOMS[0];
  const currentProduct = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];

  const handleAddCurrent = () => {
    onAddToCart(currentProduct, currentProduct.aspectRatios[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 bg-pink-50 text-[#ED1C80] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Showroom Mockups</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-serif-display font-bold text-stone-900">
          Visualize Art in Your Living Spaces
        </h1>
        <p className="text-stone-600 mt-3 text-sm leading-relaxed">
          Select an interior space and preview any artwork from our collections. Designed to help you coordinate gallery walls and room decor seamlessly.
        </p>
      </div>

      {/* Room Selector Tabs matching design */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {SHOWROOM_ROOMS.map(room => (
          <button
            key={room.id}
            onClick={() => setSelectedRoomId(room.id)}
            className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all ${
              selectedRoomId === room.id
                ? 'bg-[#ED1C80] text-white shadow-md'
                : 'bg-white border border-[#FFD5EA] text-stone-700 hover:bg-pink-50'
            }`}
          >
            {room.name}
          </button>
        ))}
      </div>

      {/* Main Showroom Display Stage */}
      <div className={`relative w-full rounded-3xl overflow-hidden shadow-xl border border-[#FFD5EA] p-4 md:p-8 flex flex-col items-center justify-center min-h-[480px] md:min-h-[580px] bg-gradient-to-b ${currentRoom.bgGradient}`}>
        <div className="relative w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border border-stone-200 bg-white group">
          <img
            src={currentRoom.imageSrc}
            alt={currentRoom.name}
            className="w-full h-auto max-h-[560px] object-cover group-hover:scale-[1.005] transition-transform duration-500"
          />
          {/* Interactive Badges */}
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-md border border-stone-200 text-xs font-semibold text-stone-900 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ED1C80] animate-pulse"></span>
            <span>{currentRoom.name}</span>
          </div>
          <div className="absolute bottom-4 right-4 bg-stone-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-white text-[11px] font-medium shadow-md flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Fuma Arts Signature Staging</span>
          </div>
        </div>
      </div>

      {/* Artwork Picker Strip */}
      <div className="mt-12">
        <h3 className="text-xs font-bold tracking-wider text-stone-700 uppercase mb-4 text-center">
          Choose Artwork to Test in Showroom:
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
          {PRODUCTS.slice(0, 6).map(product => (
            <button
              key={product.id}
              onClick={() => setSelectedProductId(product.id)}
              className={`p-2.5 rounded-2xl border text-left transition-all bg-white flex flex-col gap-2 ${
                selectedProductId === product.id
                  ? 'border-[#ED1C80] ring-2 ring-[#ED1C80]/20 shadow-md'
                  : 'border-[#FFD5EA] hover:border-stone-300'
              }`}
            >
              <div className="w-full aspect-[3/4] rounded-xl overflow-hidden bg-stone-50 p-1">
                <PosterVisual svgType={product.imageSvgType} className="w-full h-full object-cover rounded" />
              </div>
              <div className="px-1">
                <p className="text-xs font-bold text-stone-900 truncate">{product.title}</p>
                <p className="text-[11px] text-[#ED1C80] font-semibold">${product.price.toFixed(2)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Action Bar for Currently Previewed Item */}
      <div className="mt-8 bg-white p-6 rounded-2xl border border-[#FFD5EA] shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs text-[#ED1C80] uppercase tracking-wider font-bold">Currently Previewing</span>
          <h4 className="text-xl font-serif-display font-bold text-stone-900">{currentProduct.title}</h4>
          <p className="text-xs text-stone-600 mt-0.5">{currentProduct.description}</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
          <button
            onClick={() => onSelectProduct(currentProduct)}
            className="flex-1 md:flex-none px-5 py-3 rounded-full border border-stone-200 text-stone-800 text-xs font-semibold hover:bg-stone-50 transition-colors flex items-center justify-center gap-1.5"
          >
            <Eye className="w-4 h-4" />
            View Details
          </button>
          <button
            onClick={handleAddCurrent}
            className="flex-1 md:flex-none px-7 py-3 rounded-full bg-[#ED1C80] hover:bg-[#d41570] text-white text-xs font-semibold transition-all shadow-md flex items-center justify-center gap-2"
          >
            {added ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>Added to Cart!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart (${currentProduct.price.toFixed(2)})</span>
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
};
