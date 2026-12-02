// Post-build SEO. For every public route: full pre-rendered HTML body (React SSR), correct <title>,
// meta description, canonical, Open Graph (+ Pinterest rich-pin product tags). Also writes
// sitemap.xml, robots.txt and the product feed for Pinterest / Google Merchant Center.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { render, ALL_PRODUCTS, CATEGORIES, SITE_URL, SITE_NAME, categoryPath, productHeadline, tagsOf } from '../dist-ssr/entry-server.js';

const dist = new URL('../dist/', import.meta.url);
const shell = readFileSync(new URL('index.html', dist), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const urls = [];

function page(path, title, description, { image, product } = {}) {
  const url = SITE_URL + (path === '/' ? '/' : path);
  const full = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  let html = shell
    .replace(/<title>.*?<\/title>/, `<title>${esc(full)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(full)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace('<div id="root"></div>', `<div id="root" data-ssr="${path}">${render(path)}</div>`);
  if (image) html = html.replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE_URL}${image}`);
  if (product) {
    html = html
      .replace('<meta property="og:type" content="website" />', '<meta property="og:type" content="product" />')
      .replace('</head>', `<meta property="product:price:amount" content="${product.price.toFixed(2)}" /><meta property="product:price:currency" content="USD" /><meta property="og:availability" content="instock" /></head>`);
  }
  const file = path === '/' ? new URL('index.html', dist) : new URL(`.${path}.html`, dist);
  mkdirSync(new URL('./', file), { recursive: true });
  writeFileSync(file, html);
  urls.push(path);
}


page('/', 'Wall Arts by Fuma — Colorful Printable Wall Art', 'Retro, boho, botanical and kids printable wall art. Shop by style or by room. Instant digital download in 5 print ratios. Prints from $1, sets $3.', { image: '/img/scenes/living-retro-a.webp' });
page('/shop', 'Shop Printable Wall Art', 'Browse retro, boho, botanical and kids printable wall art. Instant digital download, 5 print ratios included.');
for (const c of CATEGORIES) page(categoryPath(c), c.title, c.description, { image: c.image || undefined });
for (const p of ALL_PRODUCTS) {
  page(`/p/${p.slug}`, productHeadline(p), `${p.short} Instant digital download, 5 print ratios. $${p.price.toFixed(2)}.`, {
    image: p.kind === 'print' ? `/img/feed/zoom-${p.slug}.jpg` : p.image,
    product: p,
  });
}
page('/faq', 'FAQ & Printing Guide', 'How digital wall art downloads work, which sizes are included and how to print them.');
page('/terms', 'Terms of Sale', 'Terms of sale for digital wall art downloads.');
page('/refunds', 'Refund Policy', 'Refund policy for digital wall art downloads.');
page('/privacy', 'Privacy Policy', 'How Wall Arts by Fuma handles your personal data.');

// Product feed for Pinterest Catalogs (and Google Merchant Center): /product-feed.csv
const csv = v => `"${String(v).replace(/"/g, '""')}"`;
const feedCols = ['id', 'item_group_id', 'title', 'description', 'link', 'image_link', 'additional_image_link', 'price', 'availability', 'condition', 'brand', 'google_product_category', 'product_type'];
const jpg = u => { const m = u.match(/^\/img\/(\w+)\/(.+)\.webp$/); return m ? `/img/feed/${m[1]}-${m[2]}.jpg` : u; };
const feedRows = ALL_PRODUCTS.map(p => {
  const main = p.kind === 'print' ? `/img/zoom/${p.slug}.webp` : p.image;
  const extra = p.kind === 'print' ? [...p.gallery, `/img/detail/${p.slug}.webp`, `/img/sizes/${p.slug}.webp`] : p.gallery;
  const t = tagsOf(p);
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
    `Printable Wall Art > ${t.styles[0] ? t.styles[0][0].toUpperCase() + t.styles[0].slice(1) : p.collection} > ${t.rooms[0] ? t.rooms[0].replace(/-/g, ' ') : 'any room'}`,
  ].map(csv).join(',');
});
writeFileSync(new URL('product-feed.csv', dist), [feedCols.join(','), ...feedRows].join('\n') + '\n');

const today = new Date().toISOString().slice(0, 10);
const prio = u => (u === '/' ? '1.0' : u.startsWith('/collections') || u.startsWith('/rooms') ? '0.9' : u.startsWith('/p/') ? '0.8' : '0.4');
writeFileSync(
  new URL('sitemap.xml', dist),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(u => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod><priority>${prio(u)}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);
writeFileSync(new URL('robots.txt', dist), `User-agent: *\nDisallow: /download\nDisallow: /api/\nSitemap: ${SITE_URL}/sitemap.xml\n`);
rmSync(new URL('../dist-ssr/', import.meta.url), { recursive: true, force: true });
console.log(`prerendered ${urls.length} pages (full HTML) + sitemap.xml + robots.txt + product-feed.csv`);
