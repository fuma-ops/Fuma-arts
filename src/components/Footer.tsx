import React from 'react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC<{
  onSelectCollection: (col: string) => void;
  onNavigateTab: (tab: any) => void;
}> = ({ onSelectCollection, onNavigateTab }) => {
  return (
    <footer className="bg-white border-t border-[#FFD5EA] py-16 mt-20 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Column */}
        <div className="md:col-span-2">
          <BrandLogo />
          <p className="text-stone-600 text-xs md:text-sm max-w-sm mt-4 leading-relaxed font-poppins">
            Fuma Arts is an independent wall art studio curating colorful, modern, and botanical digital print masters. Designed with love for every living space.
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs text-[#ED1C80] font-semibold">
            <span>Download</span>
            <span>•</span>
            <span>Print</span>
            <span>•</span>
            <span>Decorate with Joy ✦</span>
          </div>
        </div>

        {/* Collections Links */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-4 font-poppins">
            Collections
          </h4>
          <ul className="space-y-2.5 text-xs text-stone-600 font-poppins">
            <li>
              <button
                onClick={() => {
                  onSelectCollection('Modern Wall Arts');
                  onNavigateTab('store');
                }}
                className="hover:text-[#ED1C80] transition-colors"
              >
                Modern Wall Arts (12 Prints)
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  onSelectCollection('Botanical Wall Arts');
                  onNavigateTab('store');
                }}
                className="hover:text-[#ED1C80] transition-colors"
              >
                Botanical Wall Arts (12 Prints)
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  onSelectCollection('Abstract Wall Arts');
                  onNavigateTab('store');
                }}
                className="hover:text-[#ED1C80] transition-colors"
              >
                Abstract Wall Arts (12 Prints)
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  onSelectCollection('Kids Wall Arts');
                  onNavigateTab('store');
                }}
                className="hover:text-[#ED1C80] transition-colors"
              >
                Kids Wall Arts (12 Prints)
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  onSelectCollection('Nursery Wall Arts');
                  onNavigateTab('store');
                }}
                className="hover:text-[#ED1C80] transition-colors"
              >
                Nursery Wall Arts (12 Prints)
              </button>
            </li>
          </ul>
        </div>

        {/* Quick Links & Information */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-4 font-poppins">
            Information & Help
          </h4>
          <ul className="space-y-2.5 text-xs text-stone-600 font-poppins">
            <li>
              <button onClick={() => onNavigateTab('about')} className="hover:text-[#ED1C80] transition-colors">
                About Us (Brand Story)
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateTab('showroom')} className="hover:text-[#ED1C80] transition-colors">
                Showroom Mockups
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateTab('bundles')} className="hover:text-[#ED1C80] transition-colors">
                Gallery Wall Bundles
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateTab('faq')} className="hover:text-[#ED1C80] transition-colors">
                Printing & Download Guide
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateTab('contact')} className="hover:text-[#ED1C80] transition-colors">
                Contact & Support
              </button>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Strip */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-[#FFD5EA] flex flex-col md:flex-row items-center justify-between text-xs text-stone-500 gap-4">
        <p>© {new Date().getFullYear()} Fuma Arts. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          <span>Curated Printable Wall Art</span>
          <span>•</span>
          <span className="text-[#ED1C80] font-semibold">Instant 300 DPI Download Delivery</span>
        </p>
      </div>
    </footer>
  );
};
