import React, { useEffect, useRef, useState } from 'react';
import { X, Trash2, Lock } from 'lucide-react';
import { cart, money, useCart } from '../lib/cart';
import { linkProps, navigate } from '../lib/router';
import { track } from '../lib/analytics';
import { Product, bySku } from '../data/catalog';

const CLIENT_ID = import.meta.env.VITE_PAYPAL_CLIENT_ID as string | undefined;

declare global {
  interface Window {
    paypal?: any;
  }
}

let sdkPromise: Promise<void> | null = null;
function loadPayPal(): Promise<void> {
  if (!CLIENT_ID) return Promise.reject(new Error('PayPal not configured'));
  if (window.paypal) return Promise.resolve();
  sdkPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(CLIENT_ID)}&currency=USD&intent=capture&components=buttons`;
    s.onload = () => resolve();
    s.onerror = () => {
      sdkPromise = null;
      reject(new Error('PayPal failed to load'));
    };
    document.head.appendChild(s);
  });
  return sdkPromise;
}

function PayPalButtons({ skus }: { skus: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const skusKey = skus.join(',');

  useEffect(() => {
    let buttons: any;
    let cancelled = false;
    loadPayPal()
      .then(() => {
        if (cancelled || !ref.current) return;
        ref.current.innerHTML = '';
        buttons = window.paypal.Buttons({
          style: { layout: 'vertical', shape: 'pill', label: 'pay' },
          createOrder: async () => {
            setError(null);
            track.beginCheckout(skus.map(bySku).filter((p): p is Product => !!p));
            const r = await fetch('/api/create-order', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ skus }),
            });
            const d = await r.json();
            if (!r.ok) throw new Error(d.error || 'Could not start checkout');
            return d.id;
          },
          onApprove: async (data: { orderID: string }) => {
            const r = await fetch('/api/capture-order', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ orderID: data.orderID }),
            });
            const d = await r.json();
            if (!r.ok) {
              setError(`${d.error || 'Payment could not be confirmed'} (order ${data.orderID})`);
              return;
            }
            track.purchase(data.orderID, skus.map(bySku).filter((p): p is Product => !!p));
            cart.clear();
            navigate(`/download?t=${encodeURIComponent(d.token)}`);
          },
          onError: () => setError('Payment could not be completed. You have not been charged — please try again.'),
        });
        buttons.render(ref.current);
      })
      .catch(e => setError(e.message === 'PayPal not configured' ? 'Checkout is not open yet.' : 'PayPal could not load. Check your connection and retry.'));
    return () => {
      cancelled = true;
      buttons?.close?.();
    };
  }, [skusKey]);

  return (
    <div>
      <div ref={ref} />
      {error && <p className="text-xs text-red-700 mt-2" role="alert">{error}</p>}
    </div>
  );
}

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, skus, total } = useCart();
  const [agreed, setAgreed] = useState(false);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Cart">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-[#FFD5EA]">
          <h2 className="font-serif-display text-xl font-bold">Your cart</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-pink-50" aria-label="Close cart">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 && (
            <p className="text-stone-600 text-sm">
              Your cart is empty.{' '}
              <a {...linkProps('/shop')} onClickCapture={onClose} className="text-[#ED1C80] underline">
                Browse the shop
              </a>
            </p>
          )}
          {items.map(p => (
            <div key={p.sku} className="flex gap-3 items-center">
              <img src={p.image} alt="" className="w-14 h-20 object-cover rounded" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{p.name}</p>
                <p className="text-xs text-stone-500">{p.kind === 'bundle' ? `${p.includes!.length} prints · all sizes` : 'Digital download · all sizes'}</p>
              </div>
              <span className="text-sm font-bold">{money(p.price)}</span>
              <button onClick={() => cart.remove(p.sku)} className="p-2 text-stone-400 hover:text-red-600" aria-label={`Remove ${p.name}`}>
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#FFD5EA] p-4 space-y-3">
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>{money(total)} USD</span>
            </div>
            <label className="flex gap-2 items-start text-xs text-stone-700">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-0.5 accent-[#ED1C80]" />
              <span>
                I agree to the{' '}
                <a {...linkProps('/terms')} onClickCapture={onClose} className="underline">terms of sale</a> and understand this is a
                digital download: no physical item is shipped, and access starts immediately after payment.
              </span>
            </label>
            {agreed ? (
              <PayPalButtons skus={skus} />
            ) : (
              <p className="text-xs text-stone-500">Tick the box above to show the payment buttons.</p>
            )}
            <p className="flex items-center gap-1.5 text-[11px] text-stone-500">
              <Lock className="w-3 h-3" /> Secure payment by PayPal — card or PayPal account. We never see your card details.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
