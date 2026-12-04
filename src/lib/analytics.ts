// Google Analytics 4 with consent: nothing is loaded and no cookie is set until the visitor clicks "Accept".
// The measurement ID (G-XXXX) comes from the store (admin > Réglages), so it can be changed without code.
import { Product, STORE } from '../data/catalog';

const KEY = 'fuma-consent-v1';
type Consent = 'granted' | 'denied' | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const gaId = () => {
  const id = STORE.settings?.gaId?.trim() || '';
  return /^(G|GTM)-[A-Z0-9]{4,20}$/.test(id) ? id : '';
};

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

let loaded = false;
function load() {
  const id = gaId();
  if (loaded || !id || typeof window === 'undefined') return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  if (id.startsWith('GTM-')) {
    // Google Tag Manager: the GA4 tags are configured inside the GTM container
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const g = document.createElement('script');
    g.async = true;
    g.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
    document.head.appendChild(g);
    pageView();
    return;
  }
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: false, anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
  pageView();
}

export function setConsent(v: 'granted' | 'denied') {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* ignore */
  }
  if (v === 'granted') load();
}

/** Call once on the client. */
export function initAnalytics() {
  if (getConsent() === 'granted') load();
}

const send = (name: string, params: Record<string, unknown>) => {
  if (!loaded) return;
  if (gaId().startsWith('GTM-')) {
    // GA4 e-commerce dataLayer format (clear the previous ecommerce object first)
    const { items, value, currency, transaction_id, ...rest } = params;
    if (items) window.dataLayer!.push({ ecommerce: null });
    window.dataLayer!.push({ event: name, ...rest, ...(items ? { ecommerce: { items, value, currency, transaction_id } } : {}) });
  } else if (window.gtag) window.gtag('event', name, params);
};

export function pageView() {
  send('page_view', { page_location: location.href, page_path: location.pathname + location.search, page_title: document.title });
}

const item = (p: Product) => ({ item_id: p.sku, item_name: p.name, item_category: p.collection, item_variant: p.kind, price: p.price, quantity: 1 });
const value = (ps: Product[]) => Math.round(ps.reduce((s, p) => s + p.price, 0) * 100) / 100;

export const track = {
  viewItem: (p: Product) => send('view_item', { currency: 'USD', value: p.price, items: [item(p)] }),
  addToCart: (p: Product) => send('add_to_cart', { currency: 'USD', value: p.price, items: [item(p)] }),
  beginCheckout: (ps: Product[]) => send('begin_checkout', { currency: 'USD', value: value(ps), items: ps.map(item) }),
  purchase: (orderId: string, ps: Product[]) => send('purchase', { transaction_id: orderId, currency: 'USD', value: value(ps), items: ps.map(item) }),
  share: (p: Product) => send('share', { method: 'Pinterest', content_type: 'product', item_id: p.sku }),
};
