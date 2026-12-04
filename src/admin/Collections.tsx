import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { Store } from '../data/catalog';
import { Card, btnPrimary, inputCls } from './ui';

type Update = (fn: (s: Store) => Store) => void;

export function Collections({ store, update }: { store: Store; update: Update }) {
  const count = (c: string) => store.products.filter(p => p.collection === c && !p.hidden).length;
  const rename = (from: string, to: string) =>
    update(s => ({
      ...s,
      collections: s.collections.map(c => (c === from ? to : c)),
      products: s.products.map(p => (p.collection === from ? { ...p, collection: to } : p)),
    }));
  return (
    <div className="space-y-4">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold mr-auto">Collections</h1>
        <button
          className={btnPrimary}
          onClick={() => {
            const n = prompt('Nom de la nouvelle collection')?.trim();
            if (n && !store.collections.includes(n)) update(s => ({ ...s, collections: [...s.collections, n] }));
          }}
        >
          <Plus size={16} /> Ajouter
        </button>
      </div>
      <p className="text-sm text-stone-600">Les collections forment les sections de la page d’accueil et les filtres de la boutique, dans cet ordre.</p>
      {store.collections.map((c, i) => (
        <Card key={c} className="flex items-center gap-2 !p-3">
          <input
            className={`${inputCls} flex-1`}
            defaultValue={c}
            onBlur={e => {
              const v = e.target.value.trim();
              if (v && v !== c && !store.collections.includes(v)) rename(c, v);
              else e.target.value = c;
            }}
          />
          <span className="text-sm text-stone-500 w-24 text-right">{count(c)} produits</span>
          <button
            onClick={() =>
              update(s => {
                const a = s.collections;
                if (i > 0) [a[i - 1], a[i]] = [a[i], a[i - 1]];
                return s;
              })
            }
            className="p-1 text-stone-400"
            aria-label="Monter"
          >
            <ArrowUp size={16} />
          </button>
          <button
            onClick={() =>
              update(s => {
                const a = s.collections;
                if (i < a.length - 1) [a[i + 1], a[i]] = [a[i], a[i + 1]];
                return s;
              })
            }
            className="p-1 text-stone-400"
            aria-label="Descendre"
          >
            <ArrowDown size={16} />
          </button>
          <button
            disabled={count(c) > 0}
            title={count(c) > 0 ? 'Déplace d’abord ses produits dans une autre collection' : 'Supprimer'}
            onClick={() => update(s => ({ ...s, collections: s.collections.filter(x => x !== c) }))}
            className="p-1 text-red-600 disabled:text-stone-300"
            aria-label="Supprimer"
          >
            <Trash2 size={16} />
          </button>
        </Card>
      ))}
    </div>
  );
}
