import React, { useEffect, useState } from 'react';
import { Download as DlIcon, CheckCircle2 } from 'lucide-react';
import { SUPPORT_EMAIL } from '../data/catalog';
import { useSeo } from '../lib/seo';

interface OrderInfo {
  order: string;
  expires: number;
  items: { sku: string; title: string; image: string }[];
}

export function DownloadPage({ search }: { search: string }) {
  useSeo('Your downloads', 'Download your purchased prints.', '/download');
  const token = new URLSearchParams(search).get('t') || '';
  const [info, setInfo] = useState<OrderInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Keep download pages out of search engines.
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex, nofollow';
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  useEffect(() => {
    if (!token) {
      setError('Missing download link.');
      return;
    }
    fetch(`/api/order?t=${encodeURIComponent(token)}`)
      .then(async r => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.error);
        setInfo(d);
      })
      .catch(e => setError(e.message || 'This link is invalid.'));
  }, [token]);

  return (
    <section className="max-w-3xl mx-auto px-4 pt-10">
      {error && (
        <div className="bg-white border border-red-200 rounded-2xl p-6">
          <h1 className="font-serif-display text-2xl font-bold">Download link problem</h1>
          <p className="mt-2 text-stone-700">{error}</p>
          <p className="mt-2 text-sm text-stone-600">
            Paid already? Email <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with your PayPal transaction ID and we will send you a new link.
          </p>
        </div>
      )}
      {info && (
        <>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-8 h-8 text-green-600 shrink-0" />
            <div>
              <h1 className="font-serif-display text-3xl font-bold">Thank you! Your prints are ready</h1>
              <p className="mt-1 text-sm text-stone-600">
                Order {info.order} · Link valid until {new Date(info.expires).toLocaleDateString()}.{' '}
                <strong>Bookmark this page</strong> to download again later.
              </p>
            </div>
          </div>
          <ul className="mt-8 space-y-3">
            {info.items.map(i => (
              <li key={i.sku} className="flex items-center gap-4 bg-white border border-[#FFD5EA] rounded-2xl p-3">
                <img src={i.image} alt="" className="w-14 h-20 object-cover rounded" />
                <div className="flex-1">
                  <p className="font-semibold">{i.title}</p>
                  <p className="text-xs text-stone-500">ZIP · 5 JPG files (2:3, 3:4, 4:5, 11×14, A-sizes)</p>
                </div>
                <a
                  href={`/api/download?t=${encodeURIComponent(token)}&sku=${encodeURIComponent(i.sku)}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#ED1C80] text-white text-sm font-semibold hover:bg-[#d41570]"
                >
                  <DlIcon className="w-4 h-4" /> Download
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-stone-600">
            Problem with a file? Email <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> — we reply as soon as possible.
          </p>
        </>
      )}
      {!info && !error && <p className="text-stone-600">Loading your order…</p>}
    </section>
  );
}
