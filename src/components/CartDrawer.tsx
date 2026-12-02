import React from 'react';
import { Product } from '../data/products';
import { PosterVisual } from './PosterVisual';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Download } from 'lucide-react';

export interface CartItem {
  product: Product;
  ratio: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, ratio: string, delta: number) => void;
  onRemoveItem: (productId: string, ratio: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          
          {/* Drawer Header */}
          <div className="p-6 border-b border-[#FFD5EA] flex items-center justify-between bg-[#FFF7FB]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#ED1C80]" />
              <h2 className="text-lg font-serif-display font-bold text-stone-900">Your Shopping Cart</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-pink-100/60 text-stone-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center mx-auto text-[#ED1C80] mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="text-stone-800 font-bold">Your cart is empty</p>
                <p className="text-stone-500 text-xs mt-1">Explore our collections to add printable wall art.</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={`${item.product.id}-${item.ratio}`} className="flex gap-4 p-4 rounded-2xl bg-white border border-[#FFD5EA] shadow-xs">
                  <div className="w-20 aspect-[3/4] rounded-xl overflow-hidden bg-stone-50 shrink-0 border border-stone-200 p-1">
                    <PosterVisual svgType={item.product.imageSvgType} className="w-full h-full object-cover rounded" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h3 className="text-sm font-bold text-stone-900 leading-tight">{item.product.title}</h3>
                        <button
                          onClick={() => onRemoveItem(item.product.id, item.ratio)}
                          className="text-stone-400 hover:text-red-600 transition-colors ml-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-stone-500 mt-1">{item.ratio}</p>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-stone-100">
                      <div className="flex items-center gap-2 border border-stone-200 rounded-full bg-stone-50 px-2.5 py-1">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.ratio, -1)}
                          className="text-stone-600 hover:text-stone-900"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-stone-900 font-mono w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.ratio, 1)}
                          className="text-stone-600 hover:text-stone-900"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-stone-900 font-mono">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#FFD5EA] bg-[#FFF7FB]">
              <div className="space-y-2 mb-5">
                <div className="flex justify-between text-xs text-stone-600">
                  <span className="flex items-center gap-1">
                    <Download className="w-3.5 h-3.5 text-emerald-600" />
                    Instant Digital Delivery
                  </span>
                  <span className="text-emerald-700 font-bold">Free Instant</span>
                </div>
                <div className="flex justify-between text-base font-bold text-stone-900 pt-3 border-t border-[#FFD5EA]">
                  <span>Total Due (USD)</span>
                  <span className="font-mono text-xl text-[#ED1C80]">${subtotal.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={onProceedToCheckout}
                className="w-full py-4 bg-[#ED1C80] hover:bg-[#d41570] text-white rounded-full font-semibold text-sm transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
