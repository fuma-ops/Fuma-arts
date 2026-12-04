import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2, X } from 'lucide-react';
import type { Category, Store } from '../data/catalog';
import { newCategory } from '../data/taxonomy';
import { Card, Field, btnGhost, btnPrimary, inputCls, slugify } from './ui';

type Update = (fn: (s: Store) => Store) => void;
type Kind = 'styles' | 'rooms';

export function Categories({ store, update }: { store: Store; update: Update }) {
  const [kind, setKind] = useState<Kind>('styles');
  const [edit, setEdit] = useState<string | null>(null);
  const list = store[kind];
  const field = kind === 'styles' ? 'styles' : 'rooms';
  const count = (key: string) => store.products.filter(p => !p.hidden && p[field].includes(key)).length;
  const editing = list.find(c => c.key === edit) || null;

  const move = (i: number, d: -1 | 1) =>
    update(s => {
      const a = s[kind];
      const j = i + d;
      if (j < 0 || j >= a.length) return s;
      [a[i], a[j]] = [a[j], a[i]];
      return s;
    });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-bold mr-auto">Styles & pièces</h1>
        <button
          className={btnPrimary}
          onClick={() => {
            const name = prompt(kind === 'styles' ? 'Nom du nouveau style (ex : Boho, Minimalist)' : 'Nom de la nouvelle pièce (ex : Office, Dorm)');
            if (!name?.trim()) return;
            const c = newCategory(kind === 'styles' ? 'style' : 'room', name.trim());
            if (list.some(x => x.key === c.key)) return alert('Existe déjà');
            update(s => ({ ...s, [kind]: [...s[kind], c] }));
            setEdit(c.key);
          }}
        >
          <Plus size={16} /> Ajouter
        </button>
      </div>
      <div className="flex gap-1 bg-white border border-[#FFD5EA] rounded-full p-1 w-fit">
        {(['styles', 'rooms'] as Kind[]).map(k => (
          <button key={k} onClick={() => setKind(k)} className={`px-4 py-1.5 rounded-full text-sm ${kind === k ? 'bg-[#ED1C80] text-white' : ''}`}>
            {k === 'styles' ? `Styles (${store.styles.length})` : `Pièces (${store.rooms.length})`}
          </button>
        ))}
      </div>
      <p className="text-sm text-stone-600">
        Chaque {kind === 'styles' ? 'style' : 'pièce'} a sa propre page Google ({kind === 'styles' ? '/collections/…' : '/rooms/…'}) et apparaît dans le menu, dans l’ordre ci-dessous.
      </p>
      <div className="space-y-2">
        {list.map((c, i) => (
          <Card key={c.key} className="flex items-center gap-3 !p-3">
            {c.image ? <img src={c.image} alt="" className="w-16 h-11 object-cover rounded" /> : <div className="w-16 h-11 rounded bg-stone-100" />}
            <button onClick={() => setEdit(c.key)} className="text-left flex-1 min-w-0">
              <p className="font-semibold">{c.name}</p>
              <p className="text-xs text-stone-500 truncate">
                {c.h1} · {count(c.key)} produits
              </p>
            </button>
            <button onClick={() => move(i, -1)} className="p-1 text-stone-400" aria-label="Monter">
              <ArrowUp size={16} />
            </button>
            <button onClick={() => move(i, 1)} className="p-1 text-stone-400" aria-label="Descendre">
              <ArrowDown size={16} />
            </button>
          </Card>
        ))}
      </div>
      {editing && <CatEditor key={editing.key} c={editing} kind={kind} store={store} update={update} onClose={() => setEdit(null)} />}
    </div>
  );
}

function CatEditor({ c, kind, store, update, onClose }: { c: Category; kind: Kind; store: Store; update: Update; onClose: () => void }) {
  const field = kind === 'styles' ? 'styles' : 'rooms';
  const set = (patch: Partial<Category>) => update(s => ({ ...s, [kind]: s[kind].map(x => (x.key === c.key ? { ...x, ...patch } : x)) }));
  const scenes = useMemo(() => [...new Set(store.products.flatMap(p => p.gallery))].filter(g => !/\/(framed|carry|pompom)-/.test(g)).sort(), [store]);
  const [pick, setPick] = useState(false);
  const prints = store.products.filter(p => !p.hidden);

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/30" onClick={onClose}>
      <div className="w-full max-w-2xl h-full overflow-y-auto bg-[#FFF7FB] p-5 space-y-4" onClick={e => e.stopPropagation()}>
        <div className="flex items-center">
          <p className="font-bold flex-1">{c.name}</p>
          <button onClick={onClose} className="p-2" aria-label="Fermer">
            <X />
          </button>
        </div>
        <Card className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Nom (menu)">
              <input className={inputCls} value={c.name} onChange={e => set({ name: e.target.value })} />
            </Field>
            <Field label="Adresse" hint={`/${kind === 'styles' ? 'collections' : 'rooms'}/${c.slug}`}>
              <input className={inputCls} value={c.slug} onChange={e => set({ slug: slugify(e.target.value) })} />
            </Field>
          </div>
          <Field label="Titre de la page (H1)">
            <input className={inputCls} value={c.h1} onChange={e => set({ h1: e.target.value })} />
          </Field>
          <Field label="Titre Google" hint={`${c.title.length} caractères`}>
            <input className={inputCls} value={c.title} onChange={e => set({ title: e.target.value })} />
          </Field>
          <Field label="Description Google" hint={`${c.description.length} caractères — vise 120 à 160`}>
            <textarea className={inputCls} rows={2} value={c.description} onChange={e => set({ description: e.target.value })} />
          </Field>
          <Field label="Texte d’introduction (un paragraphe par ligne)">
            <textarea className={inputCls} rows={4} value={c.intro.join('\n')} onChange={e => set({ intro: e.target.value.split('\n').filter(l => l.trim()) })} />
          </Field>
        </Card>

        <Card className="space-y-2">
          <p className="font-semibold">Photo d’en-tête</p>
          {c.image ? <img src={c.image} alt="" className="w-full rounded-lg" /> : <p className="text-sm text-stone-500">Aucune — la page s’affiche sans photo.</p>}
          <div className="flex gap-2">
            <button onClick={() => setPick(!pick)} className={btnGhost}>
              Choisir une scène
            </button>
            {c.image && (
              <button onClick={() => set({ image: '' })} className={btnGhost}>
                Retirer
              </button>
            )}
          </div>
          {pick && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-72 overflow-y-auto">
              {scenes.map(g => (
                <button
                  key={g}
                  onClick={() => {
                    set({ image: g });
                    setPick(false);
                  }}
                >
                  <img src={g} alt="" loading="lazy" className="w-full aspect-[3/2] object-cover rounded" />
                </button>
              ))}
            </div>
          )}
        </Card>

        <Card className="space-y-2">
          <p className="font-semibold">Questions fréquentes (FAQ)</p>
          {c.faq.map((f, i) => (
            <div key={i} className="border border-stone-200 rounded-lg p-2 space-y-1">
              <input className={inputCls} value={f.q} onChange={e => set({ faq: c.faq.map((x, k) => (k === i ? { ...x, q: e.target.value } : x)) })} />
              <textarea className={inputCls} rows={2} value={f.a} onChange={e => set({ faq: c.faq.map((x, k) => (k === i ? { ...x, a: e.target.value } : x)) })} />
              <button onClick={() => set({ faq: c.faq.filter((_, k) => k !== i) })} className="text-xs text-red-700">
                Retirer
              </button>
            </div>
          ))}
          <button onClick={() => set({ faq: [...c.faq, { q: 'Question ?', a: 'Réponse.' }] })} className={btnGhost}>
            <Plus size={15} /> Ajouter une question
          </button>
        </Card>

        <Card className="space-y-2">
          <p className="font-semibold">Produits dans « {c.name} »</p>
          <p className="text-xs text-stone-500">Clique pour ajouter / retirer.</p>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-96 overflow-y-auto">
            {prints.map(p => {
              const on = p[field].includes(c.key);
              return (
                <button
                  key={p.sku}
                  title={p.name}
                  onClick={() =>
                    update(s => ({
                      ...s,
                      products: s.products.map(x => (x.sku === p.sku ? { ...x, [field]: on ? x[field].filter(k => k !== c.key) : [...x[field], c.key] } : x)),
                    }))
                  }
                  className={`rounded-lg overflow-hidden border-2 ${on ? 'border-[#ED1C80]' : 'border-transparent opacity-50'}`}
                >
                  <img src={p.image} alt={p.name} loading="lazy" className="aspect-[2/3] object-cover w-full" />
                </button>
              );
            })}
          </div>
        </Card>

        <Card>
          <button
            className={`${btnGhost} text-red-700`}
            onClick={() => {
              if (!confirm(`Supprimer « ${c.name} » ? Les produits sont gardés, seule l’étiquette est retirée. La page Google disparaîtra.`)) return;
              update(s => ({
                ...s,
                [kind]: s[kind].filter(x => x.key !== c.key),
                products: s.products.map(p => ({ ...p, [field]: p[field].filter(k => k !== c.key) })),
              }));
              onClose();
            }}
          >
            <Trash2 size={15} /> Supprimer
          </button>
        </Card>
      </div>
    </div>
  );
}
