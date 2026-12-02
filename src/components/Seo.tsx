import React from 'react';
import { SITE_URL } from '../data/catalog';
import { linkProps } from '../lib/router';

/** JSON-LD block (rendered into pre-rendered HTML). */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** Visible breadcrumb trail + BreadcrumbList structured data. */
export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: 'Home', href: '/' }, ...items];
  return (
    <>
      <nav className="text-xs text-stone-500 mb-4" aria-label="Breadcrumb">
        <ol className="flex flex-wrap gap-1">
          {all.map((it, i) => (
            <li key={it.href} className="flex gap-1">
              {i > 0 && <span aria-hidden>/</span>}
              {i < all.length - 1 ? (
                <a {...linkProps(it.href)} className="hover:underline">{it.name}</a>
              ) : (
                <span aria-current="page" className="text-stone-700">{it.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: all.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE_URL + it.href })),
        }}
      />
    </>
  );
}

export function FaqBlock({ faq }: { faq: { q: string; a: string }[] }) {
  if (!faq.length) return null;
  return (
    <section className="mt-14">
      <h2 className="font-serif-display text-2xl font-bold mb-4">Questions</h2>
      <div className="space-y-3">
        {faq.map(f => (
          <details key={f.q} className="bg-white rounded-2xl border border-[#FFD5EA] p-4">
            <summary className="font-semibold cursor-pointer">{f.q}</summary>
            <p className="mt-2 text-sm text-stone-700">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
    </section>
  );
}
