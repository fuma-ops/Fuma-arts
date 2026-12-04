import React, { useEffect } from 'react';
import { Download, Printer, Ruler, ShieldCheck, Check } from 'lucide-react';
import { ALL_PRODUCTS, BUNDLES, COLLECTIONS, FILE_FORMATS, PRINTS, Product, SITE_URL, STORE, bySku, bySlug, extraImage, setsWith } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { Gallery, Slide } from '../components/Gallery';
import { Breadcrumbs, JsonLd } from '../components/Seo';
import { CATEGORIES, categoriesOf, categoryPath, primaryCategory, productHeadline, relatedTo, styleLine, ROOMS, STYLES } from '../data/taxonomy';
import { linkProps } from '../lib/router';
import { cart, money, useCart } from '../lib/cart';
import { pinImages, pinUrl } from '../lib/pinterest';
import { track } from '../lib/analytics';
import { useSeo } from '../lib/seo';

const PERKS = [
  { icon: Download, title: 'Instant download', text: 'Your files are ready right after payment.' },
  { icon: Ruler, title: '5 print ratios', text: '2:3, 3:4, 4:5, 11×14 and A-sizes in every purchase.' },
  { icon: Printer, title: 'Print anywhere', text: 'At home, at a print shop or with an online printer.' },
  { icon: ShieldCheck, title: 'Secure checkout', text: 'Pay with PayPal or card through PayPal.' },
];

export function Home({ onAdded }: { onAdded: () => void }) {
  useSeo(
    'Wall Arts by Fuma — Colorful Printable Wall Art',
    'Retro, botanical and kids printable wall art. Instant digital download in 5 print ratios. Prints from $1, complete sets $3.',
    '/',
  );
  return (
    <>
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-12 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="font-serif-display text-4xl md:text-5xl font-bold leading-tight">
            Colorful wall art you can <span className="text-[#ED1C80]">print today</span>
          </h1>
          <p className="mt-4 text-stone-700 text-lg">
            Vintage Christmas, retro, kitchen, pet portraits and kids prints with a hand-painted look. Download instantly, print in the size that
            fits your wall — ready for the holidays.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a {...linkProps('/shop')} className="px-6 py-3 rounded-full bg-[#ED1C80] text-white font-semibold hover:bg-[#d41570]">
              Shop prints — $1 each
            </a>
            <a {...linkProps('/shop?c=bundles')} className="px-6 py-3 rounded-full border border-[#ED1C80] text-[#ED1C80] font-semibold hover:bg-pink-50">
              Matching sets — $3
            </a>
          </div>
        </div>
        <img
          src={STORE.home?.hero || '/img/scenes/mantel-christmas-a.webp'}
          alt={STORE.home?.heroAlt || 'Printable wall art prints framed in a decorated room'}
          className="rounded-3xl shadow-lg w-full aspect-[3/2] object-cover"
          width={1400}
          height={933}
          fetchPriority="high"
        />
      </section>

      <section className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {PERKS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="bg-white rounded-2xl border border-[#FFD5EA] p-4">
            <Icon className="w-5 h-5 text-[#ED1C80]" />
            <h2 className="mt-2 font-semibold text-sm">{title}</h2>
            <p className="text-xs text-stone-600 mt-1">{text}</p>
          </div>
        ))}
      </section>

      {(STORE.home?.featured || []).length > 0 && (
        <section className="max-w-6xl mx-auto px-4 mt-14">
          <h2 className="font-serif-display text-2xl md:text-3xl font-bold mb-5">{STORE.home?.featuredTitle || 'Our favorites'}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STORE.home!.featured!.map(bySku)
              .filter((p): p is Product => !!p)
              .map(p => (
                <ProductCard key={p.sku} p={p} onAdded={onAdded} />
              ))}
          </div>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-4 mt-14">
        <h2 className="font-serif-display text-2xl md:text-3xl font-bold mb-5">Shop by room</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {ROOMS.filter(r => r.image).map(r => (
            <a key={r.slug} {...linkProps(categoryPath(r))} className="group relative block rounded-2xl overflow-hidden aspect-[3/4] bg-stone-100">
              <img src={r.image} alt={r.h1} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
              <span className="absolute bottom-3 left-3 bg-white/90 text-xs font-semibold px-3 py-1 rounded-full">{r.name}</span>
            </a>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {ROOMS.filter(r => !r.image).map(r => (
            <a key={r.slug} {...linkProps(categoryPath(r))} className="px-4 py-2 rounded-full border border-[#FFD5EA] bg-white text-sm hover:border-[#ED1C80]">
              {r.name} wall art
            </a>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 mt-14">
        <h2 className="font-serif-display text-2xl md:text-3xl font-bold mb-5">Shop by style</h2>
        <div className="flex flex-wrap gap-2">
          {STYLES.map(s => (
            <a key={s.slug} {...linkProps(categoryPath(s))} className="px-5 py-2.5 rounded-full bg-white border border-[#FFD5EA] font-medium hover:border-[#ED1C80] hover:text-[#ED1C80]">
              {s.h1}
            </a>
          ))}
        </div>
      </section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Wall Arts by Fuma', url: SITE_URL, logo: `${SITE_URL}/favicon.svg`, email: 'fumaops@gmail.com' },
            { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, name: 'Wall Arts by Fuma', url: SITE_URL, publisher: { '@id': `${SITE_URL}/#org` } },
          ],
        }}
      />

      {COLLECTIONS.map(c => (
        <section key={c} className="max-w-6xl mx-auto px-4 mt-14">
          <div className="flex items-end justify-between mb-5">
            <h2 className="font-serif-display text-2xl md:text-3xl font-bold">{c}</h2>
            <a {...linkProps(`/shop?c=${collectionKey(c)}`)} className="text-sm text-[#ED1C80] font-semibold">
              See all →
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {PRINTS.filter(p => p.collection === c).slice(0, 4).map(p => (
              <ProductCard key={p.sku} p={p} onAdded={onAdded} />
            ))}
          </div>
        </section>
      ))}

      <section className="max-w-6xl mx-auto px-4 mt-14">
        <h2 className="font-serif-display text-2xl md:text-3xl font-bold">Matching sets — 3 to 5 prints for $3</h2>
        <p className="text-sm text-stone-600 mt-1 mb-5">Prints chosen to hang together: same palette, same style. Perfect for a gallery wall.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {BUNDLES.map(p => (
            <ProductCard key={p.sku} p={p} onAdded={onAdded} />
          ))}
        </div>
      </section>
    </>
  );
}

const LEGACY_KEYS: Record<string, string> = { retro: 'retro-eclectic', dogs: 'dog-portraits', cats: 'cat-portraits', kitchen: 'kitchen-art', 'pink-orange': 'pink-orange-pop' };
export const collectionKey = (c: string) =>
  c
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const filters = (): Record<string, { label: string; match: (p: Product) => boolean }> => ({
  all: { label: 'All', match: () => true },
  ...Object.fromEntries(
    COLLECTIONS.map(c => [collectionKey(c), { label: c, match: (p: Product) => p.kind === 'print' && p.collection === c }]),
  ),
  bundles: { label: 'Matching sets', match: p => p.kind === 'bundle' },
});

export function Shop({ search, onAdded }: { search: string; onAdded: () => void }) {
  const raw = new URLSearchParams(search).get('c') || 'all';
  const key = LEGACY_KEYS[raw] || raw;
  const FILTERS = filters();
  const f = FILTERS[key] || FILTERS.all;
  useSeo(
    key === 'all' ? 'Shop Printable Wall Art' : `${f.label} Printable Wall Art`,
    `Browse ${f.label === 'All' ? 'all' : f.label} printable wall art by Fuma. Instant digital download, 5 print ratios included.`,
    key === 'all' ? '/shop' : `/shop?c=${key}`,
  );
  const list = ALL_PRODUCTS.filter(f.match);
  return (
    <section className="max-w-6xl mx-auto px-4 pt-8">
      <h1 className="font-serif-display text-3xl md:text-4xl font-bold">{key === 'all' ? 'All prints' : f.label}</h1>
      <div className="mt-4 flex flex-wrap gap-2" role="tablist">
        {Object.entries(FILTERS).map(([k, v]) => (
          <a
            key={k}
            {...linkProps(k === 'all' ? '/shop' : `/shop?c=${k}`)}
            className={`px-4 py-1.5 rounded-full text-sm border ${k === key ? 'bg-[#ED1C80] text-white border-[#ED1C80]' : 'border-[#FFD5EA] bg-white'}`}
          >
            {v.label}
          </a>
        ))}
      </div>
      <p className="mt-3 text-sm text-stone-600">{list.length} products</p>
      <div className="mt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {list.map(p => (
          <ProductCard key={p.sku} p={p} onAdded={onAdded} />
        ))}
      </div>
    </section>
  );
}

/** Gallery order: room scene → artwork (zoomable) → 100% detail → size guide → more rooms. */
function slidesFor(p: Product): Slide[] {
  const rooms = p.gallery.map(g => ({ src: g, alt: `${p.title} framed in a decorated room`, label: 'In a room' }));
  if (p.kind === 'bundle') {
    return [{ src: p.image, alt: `${p.title} — all prints included`, label: 'All prints included' }, ...rooms];
  }
  return [
    ...rooms.slice(0, 1),
    { src: p.image, full: extraImage(p, 'zoom'), alt: `${p.title} — the artwork you download`, label: 'The artwork' },
    { src: extraImage(p, 'detail'), alt: `${p.title} 100% zoom showing real file detail`, label: '100% zoom' },
    { src: extraImage(p, 'sizes'), alt: `${p.title} print size guide drawn to scale`, label: 'Print sizes' },
    ...rooms.slice(1),
  ];
}

export function ProductPage({ slug, onAdded }: { slug: string; onAdded: () => void }) {
  const p = bySlug(slug);
  const { skus } = useCart();
  useSeo(p ? productHeadline(p) : 'Not found', p ? `${p.short} Instant digital download, 5 print ratios. $${p.price.toFixed(2)}.` : '', `/p/${slug}`);
  useEffect(() => {
    if (p) track.viewItem(p);
  }, [p?.sku]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!p) return <NotFound />;
  const inCart = skus.includes(p.sku);
  const included = p.includes?.map(bySku).filter(Boolean) as Product[] | undefined;
  const related = relatedTo(p);
  const cats = categoriesOf(p);
  const main = primaryCategory(p);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    description: p.description,
    image: [SITE_URL + p.image, ...p.gallery.map(g => SITE_URL + g)],
    category: 'Home & Garden > Decor > Artwork > Posters, Prints, & Visual Artwork',
    sku: p.sku,
    brand: { '@type': 'Brand', name: 'Wall Arts by Fuma' },
    offers: {
      '@type': 'Offer',
      price: p.price.toFixed(2),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/p/${p.slug}`,
    },
  };

  return (
    <article className="max-w-6xl mx-auto px-4 pt-8">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[...(main ? [{ name: main.h1, href: categoryPath(main) }] : [{ name: 'Shop', href: '/shop' }]), { name: p.name, href: `/p/${p.slug}` }]} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 [&>*]:min-w-0">
        <div className="md:sticky md:top-20 self-start">
          <Gallery slides={slidesFor(p)} />
          <p className="mt-2 text-xs text-stone-500">Room photos are styled previews. Frames and decor are not included — you receive the digital artwork files.</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-stone-500">{p.kind === 'bundle' ? 'Bundle' : p.collection}</p>
          <h1 className="font-serif-display text-3xl md:text-4xl font-bold mt-1">{p.title}</h1>
          <p className="text-sm text-stone-600 mt-1">{styleLine(p)} · printable digital download</p>
          <p className="mt-3 text-2xl font-bold">{money(p.price)} <span className="text-sm font-normal text-stone-500">USD</span></p>
          <p className="mt-4 text-stone-700">{p.description}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            {cats.map(c => (
              <a key={c.slug} {...linkProps(categoryPath(c))} className="px-3 py-1 rounded-full bg-white border border-[#FFD5EA] hover:border-[#ED1C80]">
                {c.type === 'room' ? `For ${c.name.toLowerCase()}` : c.name}
              </a>
            ))}
          </div>
          <button
            onClick={() => {
              cart.add(p.sku);
              onAdded();
            }}
            className="mt-6 w-full md:w-auto px-8 py-3.5 rounded-full bg-[#ED1C80] text-white font-semibold hover:bg-[#d41570]"
          >
            {inCart ? 'In cart — view cart' : 'Add to cart'}
          </button>
          <a
            href={pinUrl(p, (pinImages(p)[1] || pinImages(p)[0]).src, { styles: categoriesOf(p).filter(c => c.type === 'style').map(c => c.name), rooms: categoriesOf(p).filter(c => c.type === 'room').map(c => c.name) })}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track.share(p)}
            className="mt-3 ml-0 md:ml-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E60023] text-white text-sm font-semibold hover:bg-[#c8001e]"
          >
            Save on Pinterest
          </a>

          <div className="mt-8 bg-white rounded-2xl border border-[#FFD5EA] p-5">
            <h2 className="font-semibold">What you get</h2>
            <ul className="mt-3 space-y-2 text-sm text-stone-700">
              {[
                p.kind === 'bundle' ? `${p.includes!.length} high-resolution prints` : '1 high-resolution print',
                '5 JPG files per print, one for each ratio below',
                'Sharpest at 300 DPI up to 12×18 in (30×45 cm); up to 20×30 in (50×75 cm) for normal viewing distance',
                'Instant download link after payment (valid 30 days)',
                'Digital product — no physical item is shipped, no frame included',
              ].map(t => (
                <li key={t} className="flex gap-2"><Check className="w-4 h-4 text-[#ED1C80] shrink-0 mt-0.5" />{t}</li>
              ))}
            </ul>
            <h3 className="font-semibold mt-5 text-sm">Print sizes</h3>
            <table className="mt-2 w-full text-sm">
              <tbody>
                {FILE_FORMATS.map(f => (
                  <tr key={f.ratio} className="border-t border-stone-100">
                    <td className="py-1.5 pr-3 font-medium">{f.ratio}</td>
                    <td className="py-1.5 text-stone-600">{f.sizes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-stone-500">
              Colors may vary slightly between screens, printers and papers. See the <a {...linkProps('/faq')} className="underline">printing guide</a>.
            </p>
          </div>

          {!included && setsWith(p).length > 0 && (
            <div className="mt-6 rounded-2xl border border-[#FFD5EA] bg-[#FFF7FB] p-4">
              <h2 className="font-semibold">Complete the look — matching set for $3</h2>
              {setsWith(p).map(set => (
                <a key={set.sku} {...linkProps(`/p/${set.slug}`)} className="mt-3 flex gap-3 items-center group">
                  <img src={set.image} alt={set.name} loading="lazy" className="w-16 aspect-[2/3] object-cover rounded-lg" />
                  <span className="text-sm">
                    <span className="font-semibold group-hover:text-[#ED1C80]">{set.name}</span>
                    <span className="block text-stone-600">{set.includes!.length} matching prints · ${set.price.toFixed(2)}
                      {set.includes!.length > set.price ? ` (save $${set.includes!.length - set.price})` : ''}</span>
                  </span>
                </a>
              ))}
            </div>
          )}

          {included && (
            <div className="mt-6">
              <h2 className="font-semibold">Included prints</h2>
              <ul className="mt-2 grid grid-cols-3 gap-2">
                {included.map(i => (
                  <li key={i.sku}>
                    <a {...linkProps(`/p/${i.slug}`)}>
                      <img src={i.image} alt={i.name} loading="lazy" className="rounded-lg aspect-[2/3] object-cover w-full" />
                      <span className="text-xs">{i.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-[#FFD5EA] px-4 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate">{p.name}</p>
          <p className="text-xs text-stone-500">Instant download · all sizes</p>
        </div>
        <button
          onClick={() => {
            cart.add(p.sku);
            onAdded();
          }}
          className="px-5 py-2.5 rounded-full bg-[#ED1C80] text-white text-sm font-semibold"
        >
          {inCart ? 'View cart' : `Add — ${money(p.price)}`}
        </button>
      </div>

      {p.kind === 'print' && (
        <section className="mt-14 mb-16 md:mb-0">
          <h2 className="font-serif-display text-2xl font-bold mb-4">You may also like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map(r => (
              <ProductCard key={r.sku} p={r} onAdded={onAdded} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export function NotFound() {
  useSeo('Page not found', 'This page does not exist.', '/404');
  return (
    <section className="max-w-xl mx-auto px-4 py-20 text-center">
      <h1 className="font-serif-display text-3xl font-bold">Page not found</h1>
      <a {...linkProps('/shop')} className="inline-block mt-6 text-[#ED1C80] font-semibold">Go to the shop →</a>
    </section>
  );
}
