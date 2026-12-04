// "Save to Pinterest" links (official pin-create URL): opens Pinterest's save dialog with the image,
// link and description pre-filled. No API key needed; the pin goes to the account logged in on Pinterest.
import { Product, SITE_URL, extraImage } from '../data/catalog';

/** Pinterest-friendly JPG for a public image (feed copies of /img/... and /media/...). */
const jpgOf = (u: string) => {
  const m = u.match(/^\/img\/(\w+)\/(.+)\.webp$/);
  if (m) return `/img/feed/${m[1]}-${m[2]}.jpg`;
  if (u.startsWith('/media/') && u.endsWith('.webp')) return u.slice(0, -5) + '.jpg';
  return u;
};

/** Images a product can be pinned with: the artwork first, then its mockups. */
export const pinImages = (p: Product) => [p.kind === 'print' ? extraImage(p, 'zoom') : p.image, ...p.gallery].filter(Boolean);

export function pinDescription(p: Product, styleNames: string[] = []) {
  const tags = [...new Set([...styleNames.map(s => `${s} wall art`), ...p.keywords, 'printable wall art', 'digital download'])]
    .map(k => '#' + k.replace(/[^a-z0-9]+/gi, ''))
    .slice(0, 8)
    .join(' ');
  const price = p.kind === 'bundle' ? `Set of ${p.includes?.length || ''} prints for $${p.price.toFixed(2)}` : `Only $${p.price.toFixed(2)}`;
  const text = `${p.title}. ${p.short} ${price} · Instant download · 5 print sizes. ${tags}`;
  return text.length > 500 ? text.slice(0, 497) + '…' : text;
}

export function pinUrl(p: Product, image = pinImages(p)[0], styleNames: string[] = []) {
  const q = new URLSearchParams({
    url: `${SITE_URL}/p/${p.slug}`,
    media: SITE_URL + jpgOf(image),
    description: pinDescription(p, styleNames),
  });
  return `https://www.pinterest.com/pin/create/button/?${q}`;
}

export const openPin = (url: string) => window.open(url, 'pinterest', 'width=760,height=640');
