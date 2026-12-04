import { useEffect, useState } from 'react';
import { gaId, getConsent, setConsent } from '../lib/analytics';
import { linkProps } from '../lib/router';

/** Cookie consent for analytics. Shown only when analytics is configured and the visitor has not chosen yet. */
export function ConsentBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => setShow(!!gaId() && getConsent() === null), []);
  if (!show) return null;
  const choose = (v: 'granted' | 'denied') => {
    setConsent(v);
    setShow(false);
  };
  return (
    <div role="dialog" aria-label="Cookie consent" className="fixed bottom-3 inset-x-3 md:left-auto md:right-4 md:max-w-sm z-50 bg-white border border-[#FFD5EA] rounded-2xl shadow-lg p-4 text-sm">
      <p className="text-stone-700">
        We use analytics cookies to understand which prints you like and improve the shop. No ads.{' '}
        <a {...linkProps('/privacy')} className="underline">
          Privacy
        </a>
      </p>
      <div className="mt-3 flex gap-2">
        <button onClick={() => choose('granted')} className="flex-1 py-2 rounded-full bg-[#ED1C80] text-white font-semibold">
          Accept
        </button>
        <button onClick={() => choose('denied')} className="flex-1 py-2 rounded-full border border-stone-300 font-semibold">
          Decline
        </button>
      </div>
    </div>
  );
}
