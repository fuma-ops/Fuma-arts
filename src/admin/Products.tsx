import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, EyeOff, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import type { Product, Store } from '../data/catalog';
import { api } from './api';
import { Card, Chips, Field, btnGhost, btnPrimary, inputCls, slugify } from './ui';
import { canvas, feedJpg, loadImage, resize, setCard, toBlob } from './pipeline';
import { openPin, pinDescription, pinImages, pinUrl } from '../lib/pinterest';

type Update = (fn: (s: Store) => Store) => void;

export function Products({ store, update, kind }: { store: Store; update: Update; kind: 'print' | 'bundle' }) {
  const [q, setQ] = useState('');
  const [col, setCol] = useState('');
  const [showHidden, setShowHidden] = useState(true);
  const [edit, setEdit] = useState<string | null>(null);
  const [bulk, setBulk] = useState('');
  const [pin, setPin] = useState<string | null>(null);
  const pinning = store.products.find(p => p.sku === pin) || null;

  const list = useMemo(
    () =>
      store.products.filter(
        p =>
          p.kind === kind &&
          (showHidden || !p.hidden) &&
          (!col || p.collection === col) &&
          (!q || `${p.name} ${p.title} ${p.sku}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [store, kind, q, col, showHidden],
  );
  const editing = store.products.find(p => p.sku === edit) || null;

  const move = (sku: string, dir: -1 | 1) =>
    update(s => {
      const i = s.products.findIndex(p => p.sku === sku);
      let j = i + dir;
      while (j >= 0 && j < s.products.length && s.products[j].kind !== kind) j += dir;
      if (j < 0 || j >= s.products.length) return s;
      [s.products[i], s.products[j]] = [s.products[j], s.products[i]];
      return s;
    });

  function newSet() {
    const n = store.products.filter(p => p.kind === 'bundle').length + 1;
    let sku = `FUMA-SET-${String(n).padStart(2, '0')}`;
    while (store.products.some(p => p.sku === sku)) sku += 'X';
    const p: Product = {
      sku,
      slug: `new-set-${Date.now().toString(36)}`,
      name: 'New set',
      title: 'New Set of 3 — Matching Wall Art Prints',
      collection: store.collections[0] || '',
      kind: 'bundle',
      price: 3,
      short: '',
      description: '',
      image: '',
      gallery: [],
      includes: [],
      keywords: ['wall art set', 'gallery wall set', 'printable wall art bundle'],
      styles: [],
      rooms: [],
      hidden: true,
    };
    update(s => ({ ...s, products: [...s.products, p] }));
    setEdit(sku);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-bold mr-auto">{kind === 'print' ? 'Produits' : 'Sets'}</h1>
        {kind === 'bundle' && (
          <button onClick={newSet} className={btnPrimary}>
            <Plus size={16} /> Nouveau set
          </button>
        )}
      </div>
      <Card className="flex flex-wrap gap-2 items-center">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={16} className="absolute left-2.5 top-2.5 text-stone-400" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher…" className={`${inputCls} pl-8`} />
        </div>
        <select value={col} onChange={e => setCol(e.target.value)} className={`${inputCls} w-auto`}>
          <option value="">Toutes les collections</option>
          {store.collections.map(c => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <label className="text-sm flex items-center gap-1.5">
          <input type="checkbox" checked={showHidden} onChange={e => setShowHidden(e.target.checked)} /> masqués
        </label>
        <span className="text-sm text-stone-500">{list.length} éléments</span>
      </Card>
      <Card className="flex flex-wrap gap-2 items-center text-sm">
        <span className="font-semibold">Prix en masse :</span>
        <span>mettre les {list.length} éléments affichés à</span>
        <input value={bulk} onChange={e => setBulk(e.target.value)} placeholder="ex : 1.50" className={`${inputCls} w-24`} inputMode="decimal" />
        <span>$</span>
        <button
          className={btnGhost}
          disabled={!(Number(bulk) > 0)}
          onClick={() => {
            const v = Math.round(Number(bulk) * 100) / 100;
            const skus = new Set(list.map(p => p.sku));
            update(s => ({ ...s, products: s.products.map(p => (skus.has(p.sku) ? { ...p, price: v } : p)) }));
            setBulk('');
          }}
        >
          Appliquer
        </button>
      </Card>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {list.map(p => (
          <div key={p.sku} className={`bg-white rounded-2xl border p-3 flex gap-3 ${p.hidden ? 'border-stone-200 opacity-60' : 'border-[#FFD5EA]'}`}>
            <button onClick={() => setEdit(p.sku)} className="shrink-0">
              {p.image ? <img src={p.image} alt="" loading="lazy" className="w-16 h-24 object-cover rounded-lg" /> : <div className="w-16 h-24 rounded-lg bg-stone-100" />}
            </button>
            <div className="min-w-0 flex-1">
              <button onClick={() => setEdit(p.sku)} className="text-left">
                <p className="font-semibold text-sm leading-snug line-clamp-2">{p.name}</p>
              </button>
              <p className="text-xs text-stone-500 truncate">
                {p.collection} · {p.sku}
              </p>
              <div className="mt-1 flex items-center gap-2">
                <span className="font-bold">${p.price.toFixed(2)}</span>
                {!p.hidden && (
                  <button
                    onClick={() => setPin(p.sku)}
                    className="ml-auto text-[11px] font-semibold text-white bg-[#E60023] px-2 py-0.5 rounded-full"
                    title="Enregistrer sur Pinterest"
                  >
                    Pinterest
                  </button>
                )}
                {p.hidden && (
                  <span className="text-[10px] bg-stone-200 px-1.5 py-0.5 rounded inline-flex items-center gap-1">
                    <EyeOff size={10} /> masqué
                  </span>
                )}
              </div>
              <div className="mt-1 flex gap-1">
                <button onClick={() => move(p.sku, -1)} className="p-1 text-stone-400 hover:text-stone-800" aria-label="Monter">
                  <ArrowUp size={14} />
                </button>
                <button onClick={() => move(p.sku, 1)} className="p-1 text-stone-400 hover:text-stone-800" aria-label="Descendre">
                  <ArrowDown size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {pinning && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/40 p-4" onClick={() => setPin(null)}>
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFF7FB] rounded-2xl p-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center mb-2">
              <p className="font-bold flex-1 truncate">{pinning.name}</p>
              <button onClick={() => setPin(null)} className="p-1" aria-label="Fermer">
                <X />
              </button>
            </div>
            <PinShare p={pinning} store={store} />
          </div>
        </div>
      )}

      {editing && <Editor key={editing.sku} p={editing} store={store} update={update} onClose={() => setEdit(null)} />}
    </div>
  );
}

function Editor({ p, store, update, onClose }: { p: Product; store: Store; update: Update; onClose: () => void }) {
  const set = (patch: Partial<Product>) => update(s => ({ ...s, products: s.products.map(x => (x.sku === p.sku ? { ...x, ...patch } : x)) }));
  const [busy, setBusy] = useState('');
  const prints = store.products.filter(x => x.kind === 'print');
  const usedBySets = store.products.filter(x => x.kind === 'bundle' && x.includes?.includes(p.sku));

  async function uploadImage(file: File) {
    setBusy('Envoi de l’image…');
    try {
      const im = await loadImage(file);
      const k = Math.min(1, 1600 / im.width, 1600 / im.height);
      const c = k < 1 ? resize(im, Math.round(im.width * k), Math.round(im.height * k)) : (() => {
        const t = canvas(im.width, im.height);
        t.getContext('2d')!.drawImage(im, 0, 0);
        return t;
      })();
      const base = `media/scenes/${p.slug}-${Date.now().toString(36)}`;
      await api.putMedia(`${base}.jpg`, await feedJpg(c));
      const r = await api.putMedia(`${base}.webp`, await toBlob(c, 'image/webp', 0.86));
      set({ gallery: [...p.gallery, r.url] });
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setBusy('');
    }
  }

  async function regenerateSetCard() {
    const imgs = (p.includes || []).map(k => store.products.find(x => x.sku === k)?.image).filter(Boolean) as string[];
    if (imgs.length < 2) return alert('Choisis d’abord au moins 2 œuvres.');
    setBusy('Création de l’image du set…');
    try {
      const c = await setCard(imgs);
      const base = `media/bundles/${p.slug}-${Date.now().toString(36)}`;
      await api.putMedia(`${base}.jpg`, await feedJpg(c));
      const r = await api.putMedia(`${base}.webp`, await toBlob(c, 'image/webp', 0.84));
      set({ image: r.url });
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setBusy('');
    }
  }

  const allScenes = useMemo(() => [...new Set(store.products.flatMap(x => x.gallery))].sort(), [store]);
  const [pick, setPick] = useState(false);

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/30" onClick={onClose}>
      <div className="w-full max-w-2xl h-full overflow-y-auto bg-[#FFF7FB] p-5 space-y-4" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          {p.image && <img src={p.image} alt="" className="w-14 h-20 object-cover rounded-lg" />}
          <div className="min-w-0 flex-1">
            <p className="font-bold truncate">{p.name}</p>
            <a href={`/p/${p.slug}`} target="_blank" rel="noreferrer" className="text-xs text-[#ED1C80]">
              /p/{p.slug}
            </a>
          </div>
          <button onClick={onClose} className="p-2" aria-label="Fermer">
            <X />
          </button>
        </div>
        {busy && <p className="text-sm text-amber-700">{busy}</p>}

        <Card className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Nom court" hint="Panier, fil d’Ariane, listes">
              <input className={inputCls} value={p.name} onChange={e => set({ name: e.target.value })} />
            </Field>
            <Field label="Prix (USD)">
              <input
                className={inputCls}
                type="number"
                min="0.5"
                step="0.5"
                value={p.price}
                onChange={e => set({ price: Math.max(0.5, Math.round(Number(e.target.value) * 100) / 100 || 0.5) })}
              />
            </Field>
          </div>
          <Field label="Titre SEO (H1 et titre Google)" hint={`${p.title.length} caractères — vise 50 à 80, mots-clés en premier`}>
            <input className={inputCls} value={p.title} onChange={e => set({ title: e.target.value })} />
          </Field>
          <Field label="Adresse (slug)" hint="Changer l’adresse casse les liens déjà partagés — à éviter pour un produit en ligne.">
            <input className={inputCls} value={p.slug} onChange={e => set({ slug: slugify(e.target.value) })} />
          </Field>
          <Field label="Collection">
            <select className={inputCls} value={p.collection} onChange={e => set({ collection: e.target.value })}>
              {store.collections.map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="Styles">
            <Chips options={store.styles} value={p.styles} onChange={v => set({ styles: v })} />
          </Field>
          <Field label="Pièces">
            <Chips options={store.rooms} value={p.rooms} onChange={v => set({ rooms: v })} />
          </Field>
          <Field label="Description courte (1 phrase)">
            <textarea className={inputCls} rows={2} value={p.short} onChange={e => set({ short: e.target.value })} />
          </Field>
          <Field label="Description complète">
            <textarea className={inputCls} rows={4} value={p.description} onChange={e => set({ description: e.target.value })} />
          </Field>
          <Field label="Mots-clés (séparés par des virgules)">
            <input
              className={inputCls}
              value={p.keywords.join(', ')}
              onChange={e => set({ keywords: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
            />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!p.hidden} onChange={e => set({ hidden: e.target.checked })} />
            Masquer (retiré de la boutique, les anciens acheteurs gardent leur téléchargement)
          </label>
        </Card>

        {p.kind === 'bundle' && (
          <Card className="space-y-3">
            <p className="font-semibold">
              Œuvres du set ({p.includes?.length || 0}) <span className="text-xs text-stone-500 font-normal">— idéal : 3 à 5 œuvres assorties</span>
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-80 overflow-y-auto">
              {prints.map(x => {
                const on = p.includes?.includes(x.sku);
                return (
                  <button
                    key={x.sku}
                    onClick={() => set({ includes: on ? p.includes!.filter(k => k !== x.sku) : [...(p.includes || []), x.sku] })}
                    className={`relative rounded-lg overflow-hidden border-2 ${on ? 'border-[#ED1C80]' : 'border-transparent opacity-70'}`}
                    title={x.name}
                  >
                    <img src={x.image} alt={x.name} loading="lazy" className="aspect-[2/3] object-cover w-full" />
                    {on && <span className="absolute top-1 right-1 bg-[#ED1C80] text-white text-[10px] rounded-full w-5 h-5 grid place-items-center">{p.includes!.indexOf(x.sku) + 1}</span>}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={regenerateSetCard} className={btnGhost}>
                Créer l’image du set
              </button>
              <button
                onClick={() => {
                  const items = (p.includes || []).map(k => store.products.find(x => x.sku === k)!).filter(Boolean);
                  set({ description: `${p.short} Includes ${items.length} prints: ${items.map(x => x.name).join(', ')}. Each print comes in all the sizes listed below.` });
                }}
                className={btnGhost}
              >
                Régénérer la description
              </button>
            </div>
          </Card>
        )}

        {!p.hidden && <PinShare p={p} store={store} />}

        <Card className="space-y-3">
          <p className="font-semibold">Images</p>
          <Field label="Image principale (l’œuvre)">
            <input className={inputCls} value={p.image} onChange={e => set({ image: e.target.value })} />
          </Field>
          <p className="text-xs text-stone-500">Mockups / photos (dans l’ordre d’affichage ; la 1re photo « encadrée » sert aussi sur les cartes produit) :</p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {p.gallery.map((g, i) => (
              <div key={g + i} className="relative group">
                <img src={g} alt="" loading="lazy" className="w-full aspect-square object-cover rounded-lg" />
                <div className="absolute inset-x-0 bottom-0 flex justify-between p-1 bg-black/40 rounded-b-lg">
                  <button
                    onClick={() => {
                      const a = [...p.gallery];
                      if (i > 0) [a[i - 1], a[i]] = [a[i], a[i - 1]];
                      set({ gallery: a });
                    }}
                    className="text-white p-0.5"
                    aria-label="Avant"
                  >
                    <ArrowUp size={14} className="-rotate-90" />
                  </button>
                  <button onClick={() => set({ gallery: p.gallery.filter((_, k) => k !== i) })} className="text-white p-0.5" aria-label="Retirer">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <label className={`${btnGhost} cursor-pointer`}>
              <Upload size={15} /> Ajouter une photo
              <input type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && uploadImage(e.target.files[0])} />
            </label>
            <button onClick={() => setPick(!pick)} className={btnGhost}>
              Choisir une scène existante
            </button>
          </div>
          {pick && (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-72 overflow-y-auto">
              {allScenes
                .filter(g => !p.gallery.includes(g))
                .map(g => (
                  <button key={g} onClick={() => set({ gallery: [...p.gallery, g] })} title={g}>
                    <img src={g} alt="" loading="lazy" className="w-full aspect-square object-cover rounded" />
                  </button>
                ))}
            </div>
          )}
        </Card>

        <Card className="space-y-2">
          <p className="font-semibold text-red-700">Zone sensible</p>
          {usedBySets.length > 0 && <p className="text-xs text-stone-600">Cette œuvre est dans {usedBySets.length} set(s) : {usedBySets.map(x => x.name).join(', ')}.</p>}
          <button
            onClick={() => {
              if (!confirm('Supprimer définitivement ce produit du catalogue ? (Préfère « Masquer » si quelqu’un a pu l’acheter.)')) return;
              update(s => ({
                ...s,
                products: s.products.filter(x => x.sku !== p.sku).map(x => (x.includes ? { ...x, includes: x.includes.filter(k => k !== p.sku) } : x)),
              }));
              onClose();
            }}
            className={`${btnGhost} text-red-700`}
          >
            <Trash2 size={15} /> Supprimer
          </button>
        </Card>
      </div>
    </div>
  );
}

function PinShare({ p, store }: { p: Product; store: Store }) {
  const imgs = pinImages(p);
  const tags = {
    styles: p.styles.map(k => store.styles.find(c => c.key === k)?.name || k),
    rooms: p.rooms.map(k => store.rooms.find(c => c.key === k)?.name || k),
  };
  const [done, setDone] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const pinIt = (src: string) => {
    // the share window has no title field: copy the SEO title so it can be pasted if Pinterest shows one
    navigator.clipboard?.writeText(p.title).then(() => setCopied(true), () => {});
    openPin(pinUrl(p, src, tags));
    setDone(d => [...d, src]);
  };
  return (
    <Card className="space-y-3">
      <p className="font-semibold">Partager sur Pinterest</p>
      <p className="text-xs text-stone-500">
        Clique « Épingler » sous l’image voulue (l’œuvre seule ou un mockup). Pinterest s’ouvre avec l’image, le lien et la description. Tu choisis le tableau et tu
        valides. Tu peux épingler plusieurs images du même produit.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {imgs.map(g => (
          <div key={g.src} className="bg-white rounded-xl border border-[#FFD5EA] p-2 space-y-1.5">
            <img src={g.src} alt="" loading="lazy" className="w-full aspect-[4/5] object-cover rounded-lg" />
            <p className="text-xs font-semibold">{g.label}</p>
            <button
              onClick={() => pinIt(g.src)}
              className={`w-full py-1.5 rounded-lg text-sm font-semibold text-white ${done.includes(g.src) ? 'bg-stone-400' : 'bg-[#E60023]'}`}
            >
              {done.includes(g.src) ? 'Épinglé ✓ (refaire)' : 'Épingler'}
            </button>
          </div>
        ))}
      </div>
      <div className="text-xs bg-stone-50 border rounded p-2 text-stone-700 whitespace-pre-line">
        <span className="font-semibold">Titre :</span> {p.title}
        {'\n'}
        <span className="font-semibold">Description envoyée :</span>
        {'\n'}
        {pinDescription(p, tags)}
      </div>
      {copied && <p className="text-xs text-green-700">Titre copié — s’il y a un champ « Titre » dans Pinterest, colle-le (Ctrl+V).</p>}
    </Card>
  );
}
