import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, X } from 'lucide-react';
import type { Store } from '../data/catalog';
import { Card, Field, inputCls } from './ui';

type Update = (fn: (s: Store) => Store) => void;

export function HomeEditor({ store, update }: { store: Store; update: Update }) {
  const home = store.home || {};
  const featured = home.featured || [];
  const [q, setQ] = useState('');
  const [col, setCol] = useState('');
  const [pickHero, setPickHero] = useState(false);
  const setHome = (patch: Partial<NonNullable<Store['home']>>) => update(s => ({ ...s, home: { ...(s.home || {}), ...patch } }));
  const scenes = useMemo(() => [...new Set(store.products.flatMap(p => p.gallery))].filter(g => !/\/(framed|carry|pompom)-/.test(g)).sort().reverse(), [store]);
  const pool = store.products.filter(
    p => !p.hidden && !featured.includes(p.sku) && (!col || p.collection === col) && (!q || `${p.name} ${p.title}`.toLowerCase().includes(q.toLowerCase())),
  );
  const moveF = (i: number, d: -1 | 1) => {
    const a = [...featured];
    const j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    setHome({ featured: a });
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Page d’accueil</h1>

      <Card className="space-y-2">
        <p className="font-semibold">Grande photo en haut</p>
        <img src={home.hero || '/img/scenes/mantel-christmas-a.webp'} alt="" className="w-full max-w-xl rounded-lg" />
        <button onClick={() => setPickHero(!pickHero)} className="text-sm text-[#ED1C80] font-semibold">
          {pickHero ? 'Fermer' : 'Changer la photo'}
        </button>
        {pickHero && (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-80 overflow-y-auto">
            {scenes.map(g => (
              <button
                key={g}
                onClick={() => {
                  setHome({ hero: g });
                  setPickHero(false);
                }}
              >
                <img src={g} alt="" loading="lazy" className="w-full aspect-[3/2] object-cover rounded" />
              </button>
            ))}
          </div>
        )}
        <Field label="Description de la photo (pour Google)">
          <input className={inputCls} value={home.heroAlt || ''} placeholder="Ex : Vintage Christmas prints framed above a fireplace" onChange={e => setHome({ heroAlt: e.target.value })} />
        </Field>
      </Card>

      <Card className="space-y-3">
        <p className="font-semibold">Produits mis en avant ({featured.length})</p>
        <p className="text-xs text-stone-500">Affichés juste sous la grande photo, dans cet ordre. Idéal : 4 ou 8. Laisse vide pour ne pas afficher la section.</p>
        <Field label="Titre de la section">
          <input className={inputCls} value={home.featuredTitle || ''} placeholder="Our favorites" onChange={e => setHome({ featuredTitle: e.target.value })} />
        </Field>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {featured.map((sku, i) => {
            const p = store.products.find(x => x.sku === sku);
            if (!p) return null;
            return (
              <div key={sku} className="bg-[#FFF7FB] rounded-lg p-1.5 border border-[#FFD5EA]">
                <img src={p.image} alt="" className="w-full aspect-[2/3] object-cover rounded" />
                <p className="text-xs truncate mt-1">{p.name}</p>
                <div className="flex justify-between">
                  <button onClick={() => moveF(i, -1)} className="p-1" aria-label="Avant">
                    <ArrowUp size={14} className="-rotate-90" />
                  </button>
                  <button onClick={() => setHome({ featured: featured.filter(x => x !== sku) })} className="p-1 text-red-600" aria-label="Retirer">
                    <X size={14} />
                  </button>
                  <button onClick={() => moveF(i, 1)} className="p-1" aria-label="Après">
                    <ArrowDown size={14} className="-rotate-90" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex gap-2 pt-2 border-t">
          <input className={inputCls} placeholder="Rechercher un produit à ajouter…" value={q} onChange={e => setQ(e.target.value)} />
          <select className={`${inputCls} w-auto`} value={col} onChange={e => setCol(e.target.value)}>
            <option value="">Tout</option>
            {store.collections.map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 max-h-80 overflow-y-auto">
          {pool.map(p => (
            <button key={p.sku} title={p.name} onClick={() => setHome({ featured: [...featured, p.sku] })}>
              <img src={p.image} alt={p.name} loading="lazy" className="w-full aspect-[2/3] object-cover rounded" />
            </button>
          ))}
        </div>
      </Card>
      <p className="text-sm text-stone-500">Les sections par collection suivent l’ordre des collections (onglet Collections) et des produits (onglet Produits).</p>
    </div>
  );
}
