import React from 'react';
import { SITE_URL } from '../data/catalog';
import { Category, ROOMS, STYLES, categoryPath, productsIn } from '../data/taxonomy';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumbs, FaqBlock, JsonLd } from '../components/Seo';
import { linkProps } from '../lib/router';
import { useSeo } from '../lib/seo';

export function CategoryPage({ c, onAdded }: { c: Category; onAdded: () => void }) {
  const path = categoryPath(c);
  useSeo(c.title, c.description, path);
  const list = productsIn(c);
  const siblings = (c.type === 'style' ? STYLES : ROOMS).filter(x => x.slug !== c.slug);

  return (
    <section className="max-w-6xl mx-auto px-4 pt-8">
      <Breadcrumbs items={[{ name: c.type === 'style' ? 'Shop by style' : 'Shop by room', href: '/shop' }, { name: c.h1, href: path }]} />
      <div className={`grid gap-8 items-center ${c.image ? 'md:grid-cols-2' : ''}`}>
        <div>
          <h1 className="font-serif-display text-3xl md:text-4xl font-bold">{c.h1}</h1>
          {c.intro.map(t => (
            <p key={t} className="mt-3 text-stone-700">{t}</p>
          ))}
          <p className="mt-3 text-sm text-stone-500">{list.length} printable designs · instant download · 5 print ratios</p>
        </div>
        {c.image && (
          <img src={c.image} alt={`${c.h1} shown in a decorated room`} className="rounded-3xl shadow-md w-full aspect-[3/2] object-cover object-top" width={1400} height={933} />
        )}
      </div>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {list.map(p => (
          <ProductCard key={p.sku} p={p} onAdded={onAdded} />
        ))}
      </div>

      <FaqBlock faq={c.faq} />

      <section className="mt-14">
        <h2 className="font-serif-display text-2xl font-bold mb-4">{c.type === 'style' ? 'More styles' : 'More rooms'}</h2>
        <div className="flex flex-wrap gap-2">
          {siblings.map(s => (
            <a key={s.slug} {...linkProps(categoryPath(s))} className="px-4 py-2 rounded-full border border-[#FFD5EA] bg-white text-sm hover:border-[#ED1C80]">
              {s.h1}
            </a>
          ))}
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: c.h1,
          description: c.description,
          url: SITE_URL + path,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: list.length,
            itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/p/${p.slug}`, name: p.title })),
          },
        }}
      />
    </section>
  );
}
