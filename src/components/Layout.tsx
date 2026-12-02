import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { linkProps, navigate } from '../lib/router';
import { useCart } from '../lib/cart';
import { SUPPORT_EMAIL } from '../data/catalog';

const NAV = [
  { href: '/shop', label: 'Shop all' },
  { href: '/shop?c=retro', label: 'Retro Eclectic' },
  { href: '/shop?c=kids', label: 'Kids & Nursery' },
  { href: '/shop?c=bundles', label: 'Bundles' },
  { href: '/faq', label: 'FAQ' },
];

export function Header({ onOpenCart }: { onOpenCart: () => void }) {
  const { items } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-[#FFF7FB]/95 backdrop-blur border-b border-[#FFD5EA]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <BrandLogo onClick={() => navigate('/')} />
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium" aria-label="Main">
          {NAV.map(n => (
            <a key={n.href} {...linkProps(n.href)} className="text-stone-700 hover:text-[#ED1C80]">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full hover:bg-pink-100"
            aria-label={`Open cart (${items.length} items)`}
          >
            <ShoppingBag className="w-5 h-5" />
            {items.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#ED1C80] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {items.length}
              </span>
            )}
          </button>
          <button className="md:hidden p-2.5 rounded-full hover:bg-pink-100" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-[#FFD5EA] px-4 py-3 flex flex-col gap-1" aria-label="Mobile">
          {NAV.map(n => (
            <a key={n.href} {...linkProps(n.href)} onClickCapture={() => setOpen(false)} className="py-2 text-stone-800">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#FFD5EA] bg-white">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 sm:grid-cols-3 text-sm">
        <div>
          <BrandLogo onClick={() => navigate('/')} />
          <p className="mt-3 text-stone-600">Colorful printable wall art. Instant digital download — no physical item is shipped.</p>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-semibold">Shop</span>
          <a {...linkProps('/shop?c=retro')} className="text-stone-600 hover:text-[#ED1C80]">Retro Eclectic</a>
          <a {...linkProps('/shop?c=kids')} className="text-stone-600 hover:text-[#ED1C80]">Kids &amp; Nursery</a>
          <a {...linkProps('/shop?c=bundles')} className="text-stone-600 hover:text-[#ED1C80]">Bundles</a>
          <a {...linkProps('/faq')} className="text-stone-600 hover:text-[#ED1C80]">FAQ &amp; printing guide</a>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-semibold">Help &amp; legal</span>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-stone-600 hover:text-[#ED1C80]">{SUPPORT_EMAIL}</a>
          <a {...linkProps('/terms')} className="text-stone-600 hover:text-[#ED1C80]">Terms of sale</a>
          <a {...linkProps('/refunds')} className="text-stone-600 hover:text-[#ED1C80]">Refund policy</a>
          <a {...linkProps('/privacy')} className="text-stone-600 hover:text-[#ED1C80]">Privacy policy</a>
        </div>
      </div>
      <p className="text-center text-xs text-stone-500 pb-6">© {new Date().getFullYear()} Wall Arts by Fuma · Prices in USD · Secure payment by PayPal</p>
    </footer>
  );
}
