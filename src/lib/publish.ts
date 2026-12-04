// Builds every public file of the site from a store: pre-rendered HTML pages (SEO), sitemap, robots,
// product feed. Used at build time (scripts/postbuild.mjs) AND in the admin "Publish" button,
// which renders in the browser and uploads the result to R2.
import { ALL_PRODUCTS, SITE_NAME, SITE_URL, STORE, Store, setStore } from '../data/catalog';
import { CATEGORIES, categoryPath, productHeadline, tagsOf } from '../data/taxonomy';

export interface PublishedFile {
  path: string; // URL path, e.g. "/", "/p/slug", "/sitemap.xml"
  type: string;
  body: string;
}

const esc = (s: string) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** Feed/OG images must be JPG: /img/x/name.webp -> /img/feed/x-name.jpg ; /media/... .webp -> .jpg */
export const jpg = (u: string) => {
  const m = u.match(/^\/img\/(\w+)\/(.+)\.webp$/);
  if (m) return `/img/feed/${m[1]}-${m[2]}.jpg`;
  if (u.startsWith('/media/') && u.endsWith('.webp')) return u.slice(0, -5) + '.jpg';
  return u;
};
const zoomOf = (slug: string, image: string) => (image.startsWith('/media/') ? image.replace('/products/', '/zoom/') : `/img/zoom/${slug}.webp`);

export function publishSite(store: Store, shell: string, render: (path: string) => string): PublishedFile[] {
  setStore(store);
  const files: PublishedFile[] = [];
  const urls: string[] = [];
  const storeScript = `<script>window.__STORE__=${JSON.stringify(STORE).replace(/</g, '\\u003c')}</script>`;

  const page = (path: string, title: string, description: string, opts: { image?: string; product?: { price: number } } = {}) => {
    const url = SITE_URL + (path === '/' ? '/' : path);
    const full = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    let html = shell
      .replace(/<title>.*?<\/title>/, `<title>${esc(full)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
      .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(full)}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
      .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
      .replace('<div id="root"></div>', () => `<div id="root" data-ssr="${path}">${render(path)}</div>${storeScript}`);
    if (opts.image) html = html.replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE_URL}${opts.image}`);
    if (opts.product) {
      html = html
        .replace('<meta property="og:type" content="website" />', '<meta property="og:type" content="product" />')
        .replace(
          '</head>',
          `<meta property="product:price:amount" content="${opts.product.price.toFixed(2)}" /><meta property="product:price:currency" content="USD" /><meta property="og:availability" content="instock" /></head>`,
        );
    }
    files.push({ path, type: 'text/html; charset=utf-8', body: html });
    urls.push(path);
  };

  const home = STORE.home?.hero || CATEGORIES.find(c => c.image)?.image;
  page('/', 'Wall Arts by Fuma — Colorful Printable Wall Art', 'Christmas, retro, kitchen, pet portrait and kids printable wall art. Shop by style or by room. Instant digital download in 5 print ratios. Prints from $1, sets $3.', { image: home });
  page('/shop', 'Shop Printable Wall Art', 'Browse Christmas, retro, kitchen, pet portrait and kids printable wall art. Instant digital download, 5 print ratios included.');
  for (const c of CATEGORIES) page(categoryPath(c), c.title, c.description, { image: c.image || undefined });
  for (const p of ALL_PRODUCTS) {
    page(`/p/${p.slug}`, productHeadline(p), `${p.short} Instant digital download, 5 print ratios. $${p.price.toFixed(2)}.`, {
      image: p.kind === 'print' ? jpg(zoomOf(p.slug, p.image)) : jpg(p.image),
      product: p,
    });
  }
  page('/faq', 'FAQ & Printing Guide', 'How digital wall art downloads work, which sizes are included and how to print them.');
  page('/terms', 'Terms of Sale', 'Terms of sale for digital wall art downloads.');
  page('/refunds', 'Refund Policy', 'Refund policy for digital wall art downloads.');
  page('/privacy', 'Privacy Policy', 'How Wall Arts by Fuma handles your personal data.');

  // Product feed for Pinterest Catalogs / Google Merchant Center
  const csv = (v: string) => `"${String(v).replace(/"/g, '""')}"`;
  const cols = ['id', 'item_group_id', 'title', 'description', 'link', 'image_link', 'additional_image_link', 'price', 'availability', 'condition', 'brand', 'google_product_category', 'product_type'];
  const rows = ALL_PRODUCTS.map(p => {
    const main = p.kind === 'print' ? zoomOf(p.slug, p.image) : p.image;
    const media = p.image.startsWith('/media/');
    const extra = p.kind === 'print' ? [...p.gallery, media ? p.image.replace('/products/', '/detail/') : `/img/detail/${p.slug}.webp`, media ? p.image.replace('/products/', '/sizes/') : `/img/sizes/${p.slug}.webp`] : p.gallery;
    const t = tagsOf(p);
    const style = CATEGORIES.find(c => c.type === 'style' && c.key === t.styles[0])?.name || p.collection;
    const room = CATEGORIES.find(c => c.type === 'room' && c.key === t.rooms[0])?.name || 'any room';
    return [
      p.sku,
      p.collection,
      `${productHeadline(p)} | Printable Digital Download`,
      `${p.description} Digital download — no physical item shipped. 5 print ratios included (2:3, 3:4, 4:5, 11x14, A sizes).`,
      `${SITE_URL}/p/${p.slug}`,
      SITE_URL + jpg(main),
      extra.slice(0, 10).map(g => SITE_URL + jpg(g)).join(','),
      `${p.price.toFixed(2)} USD`,
      'in stock',
      'new',
      SITE_NAME,
      'Home & Garden > Decor > Artwork > Posters, Prints, & Visual Artwork',
      `Printable Wall Art > ${style} > ${room}`,
    ]
      .map(csv)
      .join(',');
  });
  files.push({ path: '/product-feed.csv', type: 'text/csv; charset=utf-8', body: [cols.join(','), ...rows].join('\n') + '\n' });

  const today = new Date().toISOString().slice(0, 10);
  const prio = (u: string) => (u === '/' ? '1.0' : u.startsWith('/collections') || u.startsWith('/rooms') ? '0.9' : u.startsWith('/p/') ? '0.8' : '0.4');
  files.push({
    path: '/sitemap.xml',
    type: 'application/xml',
    body: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(u => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod><priority>${prio(u)}</priority></url>`)
      .join('\n')}\n</urlset>\n`,
  });
  files.push({ path: '/robots.txt', type: 'text/plain', body: `User-agent: *\nDisallow: /download\nDisallow: /api/\nDisallow: /admin\nSitemap: ${SITE_URL}/sitemap.xml\n` });
  return files;
}
