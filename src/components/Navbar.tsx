import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, ChevronDown, Download, Sparkles, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeTab: 'store' | 'showroom' | 'downloads' | 'about' | 'faq' | 'contact' | 'bundles';
  setActiveTab: (tab: 'store' | 'showroom' | 'downloads' | 'about' | 'faq' | 'contact' | 'bundles') => void;
  cartCount: number;
  onOpenCart: () => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  onSelectCollectionFilter: (col: string) => void;
  onSearchQuery?: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  wishlistCount,
  onOpenWishlist,
  onSelectCollectionFilter,
  onSearchQuery
}) => {
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
  const [isWallArtsOpen, setIsWallArtsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const collections = [
    'Modern Wall Arts',
    'Botanical Wall Arts',
    'Abstract Wall Arts',
    'Kids Wall Arts',
    'Nursery Wall Arts'
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchQuery) {
      onSearchQuery(searchInput);
      setActiveTab('store');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#FFD5EA] shadow-xs">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        
        {/* Left: Brand Logo Lockup */}
        <BrandLogo onClick={() => setActiveTab('store')} />

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-700">
          <button
            onClick={() => setActiveTab('store')}
            className={`hover:text-[#ED1C80] transition-colors pb-1 relative font-poppins ${
              activeTab === 'store' ? 'text-[#ED1C80] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#ED1C80]' : ''
            }`}
          >
            Home
          </button>

          {/* Wall Arts dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsWallArtsOpen(!isWallArtsOpen);
                setIsCollectionsOpen(false);
              }}
              className="flex items-center gap-1 hover:text-[#ED1C80] transition-colors py-1 font-poppins"
            >
              <span>Wall Arts</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {isWallArtsOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-[#FFD5EA] p-2 z-50">
                <button
                  onClick={() => {
                    onSelectCollectionFilter('All');
                    setActiveTab('store');
                    setIsWallArtsOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs rounded-xl hover:bg-pink-50 hover:text-[#ED1C80] transition-colors font-medium"
                >
                  All Wall Prints
                </button>
                <button
                  onClick={() => {
                    setActiveTab('showroom');
                    setIsWallArtsOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs rounded-xl hover:bg-pink-50 hover:text-[#ED1C80] transition-colors font-medium flex items-center gap-1.5"
                >
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  Showroom Mockups
                </button>
              </div>
            )}
          </div>

          {/* Collections dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsCollectionsOpen(!isCollectionsOpen);
                setIsWallArtsOpen(false);
              }}
              className="flex items-center gap-1 hover:text-[#ED1C80] transition-colors py-1 font-poppins"
            >
              <span>Collections</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {isCollectionsOpen && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#FFD5EA] p-2 z-50">
                {collections.map(col => (
                  <button
                    key={col}
                    onClick={() => {
                      onSelectCollectionFilter(col);
                      setActiveTab('store');
                      setIsCollectionsOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs rounded-xl hover:bg-pink-50 hover:text-[#ED1C80] transition-colors font-medium"
                  >
                    {col}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setActiveTab('bundles')}
            className={`hover:text-[#ED1C80] transition-colors pb-1 relative font-poppins ${
              activeTab === 'bundles' ? 'text-[#ED1C80] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#ED1C80]' : ''
            }`}
          >
            Bundles
          </button>

          <button
            onClick={() => setActiveTab('showroom')}
            className={`hover:text-[#ED1C80] transition-colors pb-1 relative font-poppins flex items-center gap-1 ${
              activeTab === 'showroom' ? 'text-[#ED1C80] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#ED1C80]' : ''
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Showroom
          </button>

          <button
            onClick={() => setActiveTab('about')}
            className={`hover:text-[#ED1C80] transition-colors pb-1 relative font-poppins ${
              activeTab === 'about' ? 'text-[#ED1C80] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#ED1C80]' : ''
            }`}
          >
            About
          </button>

          <button
            onClick={() => setActiveTab('faq')}
            className={`hover:text-[#ED1C80] transition-colors pb-1 relative font-poppins ${
              activeTab === 'faq' ? 'text-[#ED1C80] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#ED1C80]' : ''
            }`}
          >
            FAQ
          </button>

          <button
            onClick={() => setActiveTab('contact')}
            className={`hover:text-[#ED1C80] transition-colors pb-1 relative font-poppins ${
              activeTab === 'contact' ? 'text-[#ED1C80] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#ED1C80]' : ''
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right Actions: Search Pill, Wishlist Heart, Cart with Badge */}
        <div className="flex items-center gap-3">
          {/* Search bar / trigger */}
          <div className="relative">
            {searchOpen ? (
              <form onSubmit={handleSearchSubmit} className="flex items-center">
                <input
                  type="text"
                  autoFocus
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search wall arts..."
                  className="w-44 md:w-56 pl-8 pr-7 py-1.5 text-xs rounded-full border border-[#FFD5EA] bg-pink-50/50 focus:outline-none focus:ring-2 focus:ring-[#ED1C80]"
                />
                <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-stone-400" />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchInput('');
                    if (onSearchQuery) onSearchQuery('');
                  }}
                  className="absolute right-2.5 top-2 text-stone-400 hover:text-stone-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-full hover:bg-pink-50 text-stone-700 transition-colors"
                title="Search Wall Arts"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Wishlist Heart */}
          <button
            onClick={onOpenWishlist}
            className="relative p-2.5 rounded-full hover:bg-pink-50 text-stone-700 transition-colors"
            title="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#ED1C80] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full hover:bg-pink-50 text-stone-800 transition-colors"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 bg-[#ED1C80] text-white text-[10px] min-w-4 h-4 px-1 rounded-full flex items-center justify-center font-bold shadow-xs">
              {cartCount}
            </span>
          </button>
        </div>

      </div>
    </header>
  );
};
