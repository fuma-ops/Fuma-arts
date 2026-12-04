// "Save to Pinterest" links (official pin-create URL): opens Pinterest's save dialog with the image,
// link and description pre-filled. No API key needed; the pin goes to the account logged in on Pinterest.
// Pinterest's share window only accepts image + link + description: the title comes from the page itself
// (rich pin: og:title of /p/<slug>), the board is chosen in the window.
import { Product, SITE_URL, extraImage } from '../data/catalog';

/** Pinterest-friendly JPG for a public image (feed copies of /img/... and /media/...). */
const jpgOf = (u: string) => {
  const m = u.match(/^\/img\/(\w+)\/(.+)\.webp$/);
  if (m) return `/img/feed/${m[1]}-${m[2]}.jpg`;
  if (u.startsWith('/media/') && u.endsWith('.webp')) return u.slice(0, -5) + '.jpg';
  return u;
};

export interface PinImage {
  src: string;
  label: string;
}

/** Every image a product can be pinned with: the artwork, then each mockup / room photo. */
export function pinImages(p: Product): PinImage[] {
  const art = p.kind === 'print' ? extraImage(p, 'zoom') : p.image;
  const label = (g: string) =>
    /\/framed-/.test(g) ? 'Mockup encadré' : /\/carry-/.test(g) ? 'Mockup porté' : /\/pompom-/.test(g) ? 'Mockup pompons' : /gallery|collage/.test(g) ? 'Mur galerie' : 'Mockup pièce';
  return [{ src: art, label: p.kind === 'bundle' ? 'Image du set' : 'Œuvre seule' }, ...p.gallery.filter(Boolean).map(g => ({ src: g, label: label(g) }))];
}

export interface PinTags {
  styles: string[]; // style names, e.g. ["Christmas", "Vintage"]
  rooms: string[]; // room names, e.g. ["Living room", "Entryway"]
}

export function pinDescription(p: Product, t: PinTags = { styles: [], rooms: [] }) {
  const price = p.kind === 'bundle' ? `Set of ${p.includes?.length || ''} prints for $${p.price.toFixed(2)}` : `Only $${p.price.toFixed(2)}`;
  const cats = [t.styles.length ? `Style: ${t.styles.join(', ')}` : '', t.rooms.length ? `Perfect for: ${t.rooms.join(', ').toLowerCase()}` : ''].filter(Boolean).join(' · ');
  const tags = [...new Set([...t.styles.map(s => `${s} wall art`), ...t.rooms.map(r => `${r} decor`), ...p.keywords, 'printable wall art', 'digital download'])]
    .map(k => '#' + k.replace(/[^a-z0-9]+/gi, ''))
    .slice(0, 10)
    .join(' ');
  const parts = [`${p.title}`, p.short, cats, `${price} · Instant download · 5 print sizes.`, tags].filter(Boolean);
  const text = parts.join('\n');
  return text.length > 500 ? text.slice(0, 497) + '…' : text;
}

export function pinUrl(p: Product, image: string, t?: PinTags) {
  const q = new URLSearchParams({
    url: `${SITE_URL}/p/${p.slug}`,
    media: SITE_URL + jpgOf(image),
    description: pinDescription(p, t),
  });
  return `https://www.pinterest.com/pin/create/button/?${q}`;
}

export const openPin = (url: string) => window.open(url, 'pinterest', 'width=760,height=640');
