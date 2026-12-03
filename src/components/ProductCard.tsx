import React, { useRef, useState } from 'react';
import { Product, cardScene } from '../data/catalog';
import { linkProps } from '../lib/router';
import { cart, money, useCart } from '../lib/cart';

/** Product card: room mockup AND the plain artwork. Swipe (mobile), hover or tap the dots to switch. */
export function ProductCard({ p, onAdded }: { p: Product; onAdded?: () => void }) {
  const { skus } = useCart();
  const inCart = skus.includes(p.sku);
  const scene = cardScene(p);
  const views = scene
    ? [
        { src: scene, alt: `${p.title} framed on a wall`, label: /framed-/.test(scene) ? 'Framed' : /carry-/.test(scene) ? 'Full set' : 'On the wall' },
        { src: p.image, alt: `${p.title} — ${p.collection} printable wall art`, label: p.kind === 'bundle' ? 'All prints' : 'The artwork' },
      ]
    : [{ src: p.image, alt: `${p.title} — ${p.collection} printable wall art`, label: '' }];
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const go = (k: number) => {
    setI(k);
    track.current?.scrollTo({ left: k * track.current.clientWidth, behavior: 'smooth' });
  };

  return (
    <article className="group bg-white rounded-2xl border border-[#FFD5EA] overflow-hidden flex flex-col">
      <div
        className="relative aspect-[2/3] bg-stone-100"
        onMouseEnter={() => views.length > 1 && go(1)}
        onMouseLeave={() => views.length > 1 && go(0)}
      >
        <div
          ref={track}
          onScroll={e => {
            const el = e.currentTarget;
            const k = Math.round(el.scrollLeft / el.clientWidth);
            if (k !== i) setI(k);
          }}
          className="absolute inset-0 flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {views.map((v, k) => (
            <a key={v.src} {...linkProps(`/p/${p.slug}`)} className="shrink-0 w-full h-full snap-center">
              <img src={v.src} alt={v.alt} loading="lazy" decoding="async" width={600} height={900} className="w-full h-full object-cover" />
            </a>
          ))}
        </div>
        {views.length > 1 && (
          <>
            <span className="pointer-events-none absolute top-2 left-2 bg-white/90 text-[10px] font-semibold px-2 py-0.5 rounded-full">
              {views[i].label}
            </span>
            <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
              {views.map((_, k) => (
                <button
                  key={k}
                  onClick={() => go(k)}
                  aria-label={`Show ${views[k].label}`}
                  className={`w-2 h-2 rounded-full ${k === i ? 'bg-[#ED1C80]' : 'bg-white/90 border border-stone-300'}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
      <div className="p-4 flex flex-col gap-1 flex-1">
        <span className="text-[11px] uppercase tracking-wider text-stone-500">{p.kind === 'bundle' ? 'Bundle' : p.collection}</span>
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
