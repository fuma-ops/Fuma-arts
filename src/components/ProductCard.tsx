import React from 'react';
import { Product } from '../data/catalog';
import { linkProps } from '../lib/router';
import { cart, money, useCart } from '../lib/cart';

export function ProductCard({ p, onAdded }: { p: Product; onAdded?: () => void }) {
  const { skus } = useCart();
  const inCart = skus.includes(p.sku);
  return (
    <article className="group bg-white rounded-2xl border border-[#FFD5EA] overflow-hidden flex flex-col">
      <a {...linkProps(`/p/${p.slug}`)} className="block aspect-[2/3] bg-stone-100 overflow-hidden">
        <img
          src={p.image}
          alt={`${p.title} — ${p.collection} printable wall art`}
          loading="lazy"
          decoding="async"
          width={600}
          height={900}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
      </a>
      <div className="p-4 flex flex-col gap-1 flex-1">
        <span className="text-[11px] uppercase tracking-wider text-stone-500">
          {p.kind === 'bundle' ? 'Bundle' : p.collection}
        </span>
        <h3 className="font-serif-display font-bold text-stone-900 leading-snug">
          <a {...linkProps(`/p/${p.slug}`)}>{p.title}</a>
        </h3>
        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="font-bold">{money(p.price)}</span>
          <button
            onClick={() => {
              cart.add(p.sku);
              onAdded?.();
            }}
            disabled={inCart}
            className="text-xs font-semibold px-3 py-2 rounded-full bg-[#ED1C80] text-white hover:bg-[#d41570] disabled:bg-stone-200 disabled:text-stone-600"
          >
            {inCart ? 'In cart' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
