import React, { useState } from 'react';
import { Product, PRODUCTS } from './data/products';
import { Navbar } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { ShowroomView } from './components/ShowroomView';
import { BundlesView } from './components/BundlesView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { DownloadsPortal } from './components/DownloadsPortal';
import { AboutPage, FaqPage, ContactPage } from './components/InfoPages';
import { Footer } from './components/Footer';
import { PosterVisual } from './components/PosterVisual';
import { DynamicSparkleBackground } from './components/DynamicSparkleBackground';
import { X, ShoppingBag, Trash2, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'store' | 'showroom' | 'downloads' | 'about' | 'faq' | 'contact' | 'bundles'>('store');
  const [selectedCollectionFilter, setSelectedCollectionFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['fuma-m1', 'fuma-b1']);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [purchases, setPurchases] = useState<any[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddToCart = (product: Product, ratio: string) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id && item.ratio === ratio);
      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].quantity += 1;
        return copy;
      }
      return [...prev, { product, ratio, quantity: 1 }];
    });
    showToast(`Added "${product.title}" (${ratio}) to cart`);
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds(prev => {
      if (prev.includes(productId)) {
        showToast('Removed from Wishlist');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Saved to Wishlist ♡');
        return [...prev, productId];
      }
    });
  };

  const handleUpdateQuantity = (productId: string, ratio: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId && item.ratio === ratio) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (productId: string, ratio: string) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.ratio === ratio)));
    showToast('Item removed from cart');
  };

  const handleCompleteOrder = (orderDetails: { name: string; email: string; address: string; orderId: string }) => {
    const newOrder = {
      ...orderDetails,
      items: [...cart],
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    setPurchases(prev => [newOrder, ...prev]);
    setCart([]);
    setActiveTab('downloads');
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF7FB] text-[#201A24] selection:bg-pink-200 relative overflow-x-hidden">
      
      {/* Floating Dynamic Sparkles Background */}
      <DynamicSparkleBackground />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#201A24] text-white px-5 py-3 rounded-full shadow-2xl text-xs font-semibold animate-bounce flex items-center gap-2 border border-[#FFD5EA]">
          <span className="w-2 h-2 rounded-full bg-[#ED1C80]"></span>
          {toastMessage}
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        wishlistCount={wishlistIds.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onSelectCollectionFilter={(col) => {
          setSelectedCollectionFilter(col);
          setActiveTab('store');
        }}
        onSearchQuery={(q) => setSearchQuery(q)}
      />

      {/* Main Content View */}
      <main className="flex-grow relative z-10">
        {activeTab === 'store' && (
          <ProductCatalog
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToCart={handleAddToCart}
            selectedCollectionFilter={selectedCollectionFilter}
            onSelectCollectionFilter={(col) => setSelectedCollectionFilter(col)}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            searchQuery={searchQuery}
          />
        )}

        {activeTab === 'showroom' && (
          <ShowroomView
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeTab === 'bundles' && (
          <BundlesView
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeTab === 'downloads' && (
          <DownloadsPortal
            purchases={purchases}
            onExploreMore={() => setActiveTab('store')}
          />
        )}

        {activeTab === 'about' && (
          <AboutPage onShopNow={() => setActiveTab('store')} />
        )}

        {activeTab === 'faq' && (
          <FaqPage />
        )}

        {activeTab === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectCollection={(col) => {
          setSelectedCollectionFilter(col);
          setActiveTab('store');
        }}
        onNavigateTab={(tab) => setActiveTab(tab)}
      />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          isWishlisted={wishlistIds.includes(selectedProduct.id)}
          onToggleWishlist={handleToggleWishlist}
        />
      )}

      {/* Wishlist Drawer / Modal */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-stone-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
              <div className="p-6 border-b border-[#FFD5EA] flex items-center justify-between bg-[#FFF7FB]">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-[#ED1C80] fill-[#ED1C80]" />
                  <h2 className="text-lg font-serif-display font-bold text-stone-900">Your Wishlist</h2>
                </div>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="p-2 rounded-full hover:bg-pink-100/60 text-stone-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {wishlistIds.length === 0 ? (
                  <div className="text-center py-20">
                    <Heart className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                    <p className="text-stone-700 font-bold">No saved prints yet</p>
                    <p className="text-xs text-stone-500 mt-1">Tap the heart on any print to save your favorites.</p>
                  </div>
                ) : (
                  wishlistIds.map(id => {
                    const prod = PRODUCTS.find(p => p.id === id);
                    if (!prod) return null;
                    return (
                      <div key={id} className="flex gap-4 p-4 rounded-2xl bg-[#FFF7FB] border border-[#FFD5EA]">
                        <div className="w-16 aspect-[3/4] rounded-lg overflow-hidden bg-white shrink-0 border border-stone-200 p-0.5">
                          <PosterVisual svgType={prod.imageSvgType} className="w-full h-full object-cover rounded" />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="text-sm font-bold text-stone-900 leading-tight">{prod.title}</h4>
                            <p className="text-xs text-stone-500 mt-0.5">{prod.collection}</p>
                            <p className="text-xs font-bold text-[#ED1C80] mt-1">${prod.price.toFixed(2)}</p>
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => {
                                handleAddToCart(prod, prod.aspectRatios[0]);
                                handleToggleWishlist(prod.id);
                              }}
                              className="px-3 py-1.5 bg-[#ED1C80] text-white text-[11px] font-semibold rounded-full hover:bg-[#d41570] transition-colors"
                            >
                              Move to Cart
                            </button>
                            <button
                              onClick={() => handleToggleWishlist(prod.id)}
                              className="p-1 text-stone-400 hover:text-red-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onCompleteOrder={handleCompleteOrder}
      />

    </div>
  );
}
