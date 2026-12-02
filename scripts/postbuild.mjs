// Post-build SEO: one pre-rendered HTML shell per product/page (correct <title>, description,
// canonical, Open Graph and Product JSON-LD before JavaScript runs), plus sitemap.xml and robots.txt.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { ALL_PRODUCTS, SITE_URL, SITE_NAME } from '../src/data/catalog.ts';

const dist = new URL('../dist/', import.meta.url);
const shell = readFileSync(new URL('index.html', dist), 'utf8');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function page(path, title, description, image, jsonLd) {
  const url = SITE_URL + path;
  let html = shell
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`);
  if (image) html = html.replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE_URL}${image}`);
  // Pinterest / Open Graph rich product pins
  if (jsonLd && jsonLd['@type'] === 'Product') {
    html = html
      .replace('<meta property="og:type" content="website" />', '<meta property="og:type" content="product" />')
      .replace('</head>', `<meta property="product:price:amount" content="${jsonLd.offers.price}" /><meta property="product:price:currency" content="USD" /><meta property="og:availability" content="instock" /></head>`);
  }
  if (jsonLd) html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script></head>`);
  // /p/slug -> dist/p/slug.html (Cloudflare Pages serves it at /p/slug without redirect)
  const file = new URL(`.${path}.html`, dist);
  mkdirSync(new URL('./', file), { recursive: true });
  writeFileSync(file, html);
}

const urls = ['/', '/shop', '/faq', '/terms', '/refunds', '/privacy'];
for (const p of ALL_PRODUCTS) {
  const path = `/p/${p.slug}`;
  urls.push(path);
  page(path, `${p.title} — Printable Wall Art | ${SITE_NAME}`, `${p.short} Instant digital download, 5 print ratios. $${p.price.toFixed(2)}.`, p.image, {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    description: p.description,
    image: [SITE_URL + p.image, ...p.gallery.map(g => SITE_URL + g)],
    sku: p.sku,
    brand: { '@type': 'Brand', name: SITE_NAME },
    offers: {
      '@type': 'Offer',
      url: SITE_URL + path,
      price: p.price.toFixed(2),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  });
}
page('/shop', `Shop Printable Wall Art | ${SITE_NAME}`, 'Browse retro, botanical and kids printable wall art. Instant digital download, 5 print ratios included.');
page('/faq', `FAQ & Printing Guide | ${SITE_NAME}`, 'How digital wall art downloads work, which sizes are included and how to print them.');
page('/terms', `Terms of Sale | ${SITE_NAME}`, 'Terms of sale for digital wall art downloads.');
page('/refunds', `Refund Policy | ${SITE_NAME}`, 'Refund policy for digital wall art downloads.');
page('/privacy', `Privacy Policy | ${SITE_NAME}`, 'How Wall Arts by Fuma handles your personal data.');

// Product feed for Pinterest Catalogs (and Google Merchant Center): /product-feed.csv
const csv = v => `"${String(v).replace(/"/g, '""')}"`;
const feedCols = ['id', 'item_group_id', 'title', 'description', 'link', 'image_link', 'additional_image_link', 'price', 'availability', 'condition', 'brand', 'google_product_category', 'product_type'];
const jpg = (u) => { const m = u.match(/^\/img\/(\w+)\/(.+)\.webp$/); return m ? `/img/feed/${m[1]}-${m[2]}.jpg` : u; };
const feedRows = ALL_PRODUCTS.map(p => {
  const main = p.kind === 'print' ? `/img/zoom/${p.slug}.webp` : p.image;
  const extra = p.kind === 'print' ? [...p.gallery, `/img/detail/${p.slug}.webp`, `/img/sizes/${p.slug}.webp`] : p.gallery;
  return [
    p.sku,
    p.collection,
    `${p.title} — ${p.kind === 'bundle' ? 'Printable Wall Art Set' : 'Printable Wall Art'} | Digital Download`,
    `${p.description} Digital download — no physical item shipped. 5 print ratios included (2:3, 3:4, 4:5, 11x14, A sizes).`,
    `${SITE_URL}/p/${p.slug}`,
    SITE_URL + jpg(main),
    extra.slice(0, 10).map(g => SITE_URL + jpg(g)).join(','),
    `${p.price.toFixed(2)} USD`,
    'in stock',
    'new',
    SITE_NAME,
    'Home & Garden > Decor > Artwork > Posters, Prints, & Visual Artwork',
    `Printable Wall Art > ${p.collection}${p.kind === 'bundle' ? ' > Sets' : ''}`,
  ].map(csv).join(',');
});
writeFileSync(new URL('product-feed.csv', dist), [feedCols.join(','), ...feedRows].join('\n') + '\n');

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  new URL('sitemap.xml', dist),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(u => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
);
writeFileSync(new URL('robots.txt', dist), `User-agent: *\nDisallow: /download\nDisallow: /api/\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`prerendered ${urls.length} pages + sitemap.xml + robots.txt`);
