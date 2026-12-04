import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, ImagePlus, Loader2, Trash2, Wand2 } from 'lucide-react';
import { MockupTemplate, Product, Store, extraImage } from '../data/catalog';
import { api } from './api';
import { Card, Field, btnGhost, btnPrimary, inputCls, slugify } from './ui';
import { DEFAULT_FRAME, FrameOpt, artPalette, canvas, compose, detectOpenings, feedJpg, loadImage, needsBackground, resize, toBlob } from './pipeline';

type Update = (fn: (s: Store) => Store) => void;

/** Best source image of a product for a mockup (large zoom version when we have one). */
const artUrl = (p: Product) => (p.kind === 'print' ? extraImage(p, 'zoom') : p.image);

export function Studio({ store, update }: { store: Store; update: Update }) {
  const [sel, setSel] = useState<string | null>(null);
  const tpls = store.mockups || [];
  const tpl = tpls.find(t => t.id === sel) || null;
  if (tpl) return <Compose key={tpl.id} tpl={tpl} store={store} update={update} onBack={() => setSel(null)} />;
  return <Library store={store} update={update} onPick={setSel} />;
}

function Library({ store, update, onPick }: { store: Store; update: Update; onPick: (id: string) => void }) {
  const tpls = store.mockups || [];
  const [busy, setBusy] = useState('');
  const [pending, setPending] = useState<{ file: File; img: HTMLImageElement; name: string; colored: boolean; openings: MockupTemplate['openings']; preview: string } | null>(null);

  async function pick(file: File) {
    setBusy('Recherche des cadres verts…');
    try {
      const raw = await loadImage(file);
      const k = Math.min(1, 2000 / Math.max(raw.width, raw.height));
      const img = k < 1 ? await loadImage(await toBlob(resize(raw, Math.round(raw.width * k), Math.round(raw.height * k)), 'image/png')) : raw;
      const openings = detectOpenings(img);
      setPending({ file, img, name: file.name.replace(/\.[a-z]+$/i, ''), colored: false, openings, preview: drawOverlay(img, openings) });
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setBusy('');
    }
  }

  async function save() {
    if (!pending) return;
    setBusy('Enregistrement du mockup…');
    try {
      const id = `${slugify(pending.name) || 'mockup'}-${Date.now().toString(36)}`;
      const c = canvas(pending.img.width, pending.img.height);
      c.getContext('2d')!.drawImage(pending.img, 0, 0);
      // lossless: the green must stay pure green
      const r = await api.putMedia(`media/mockups/${id}.png`, await toBlob(c, 'image/png'));
      const openings = pending.colored ? detectOpenings(pending.img, true) : pending.openings;
      const t: MockupTemplate = { id, name: pending.name, url: r.url, w: c.width, h: c.height, openings };
      update(s => ({ ...s, mockups: [...(s.mockups || []), t] }));
      setPending(null);
      onPick(id);
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setBusy('');
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Studio mockups</h1>
      <Card className="text-sm text-stone-700">
        Choisis un mockup, puis l’œuvre à mettre dans chaque cadre. Pour ajouter un mockup : génère-le avec ChatGPT avec des cadres remplis de vert pur
        <b> #00FF00</b> (sans rien devant), puis importe-le ici. Les cadres sont détectés automatiquement.
      </Card>

      {!pending ? (
        <label className="block border-2 border-dashed border-[#FFD5EA] rounded-2xl bg-white p-6 text-center cursor-pointer hover:border-[#ED1C80]">
          <ImagePlus className="mx-auto text-[#ED1C80]" />
          <p className="mt-2 font-semibold">Importer un mockup à fond vert</p>
          <input type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && pick(e.target.files[0])} />
        </label>
      ) : (
        <Card className="space-y-3">
          <img src={pending.preview} alt="" className="w-full rounded-lg" />
          <p className={`text-sm font-semibold ${pending.openings.length ? 'text-green-700' : 'text-red-600'}`}>
            {pending.openings.length
              ? `${pending.openings.length} cadre(s) détecté(s), numérotés dans l’ordre de remplissage.`
              : 'Aucun cadre vert détecté : il faut du vert pur #00FF00 dans les cadres.'}
          </p>
          <Field label="Nom du mockup">
            <input className={inputCls} value={pending.name} onChange={e => setPending({ ...pending, name: e.target.value })} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={pending.colored} onChange={e => setPending({ ...pending, colored: e.target.checked })} />
            Cadres colorés sans passe-partout blanc (garde les vraies couleurs de l’œuvre)
          </label>
          <div className="flex gap-2">
            <button onClick={save} disabled={!pending.openings.length || !!busy} className={btnPrimary}>
              <Check size={16} /> Ajouter à la bibliothèque
            </button>
            <button onClick={() => setPending(null)} className={btnGhost}>
              Annuler
            </button>
          </div>
        </Card>
      )}
      {busy && (
        <p className="text-sm text-amber-700 flex items-center gap-2">
          <Loader2 size={15} className="animate-spin" /> {busy}
        </p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
        {tpls.map(t => (
          <div key={t.id} className="bg-white rounded-2xl border border-[#FFD5EA] overflow-hidden">
            <button onClick={() => onPick(t.id)} className="block w-full">
              <img src={t.url} alt={t.name} loading="lazy" className="w-full aspect-[3/2] object-cover" />
            </button>
            <div className="p-2 flex items-center gap-2">
              <span className="text-sm font-semibold truncate flex-1">{t.name}</span>
              <span className="text-xs text-stone-500">
                {t.openings.length} cadre{t.openings.length > 1 ? 's' : ''}
              </span>
              <button
                onClick={() => confirm(`Retirer « ${t.name} » de la bibliothèque ? (les scènes déjà créées restent)`) && update(s => ({ ...s, mockups: (s.mockups || []).filter(x => x.id !== t.id) }))}
                className="p-1 text-stone-400 hover:text-red-600"
                aria-label="Retirer"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function drawOverlay(img: HTMLImageElement, openings: MockupTemplate['openings']) {
  const k = Math.min(1, 900 / img.width);
  const c = canvas(img.width * k, img.height * k);
  const x = c.getContext('2d')!;
  x.drawImage(img, 0, 0, c.width, c.height);
  openings.forEach((o, i) => {
    x.strokeStyle = '#ED1C80';
    x.lineWidth = 3;
    x.beginPath();
    o.quad.forEach((p, j) => (j ? x.lineTo(p[0] * k, p[1] * k) : x.moveTo(p[0] * k, p[1] * k)));
    x.closePath();
    x.stroke();
    const cx = (o.quad.reduce((s, p) => s + p[0], 0) / 4) * k;
    const cy = (o.quad.reduce((s, p) => s + p[1], 0) / 4) * k;
    x.fillStyle = '#ED1C80';
    x.beginPath();
    x.arc(cx, cy, 18, 0, 7);
    x.fill();
    x.fillStyle = '#fff';
    x.font = '700 20px Poppins';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(String(i + 1), cx, cy);
  });
  return c.toDataURL('image/jpeg', 0.85);
}

function Compose({ tpl, store, update, onBack }: { tpl: MockupTemplate; store: Store; update: Update; onBack: () => void }) {
  const [slots, setSlots] = useState<(string | null)[]>(() => tpl.openings.map(() => null));
  const [fits, setFits] = useState<FrameOpt[]>(() => tpl.openings.map(() => ({ ...DEFAULT_FRAME })));
  const setOpt = (patch: Partial<FrameOpt>) => setFits(a => a.map((x, k) => (k === active ? { ...x, ...patch } : x)));
  const [palette, setPalette] = useState<string[]>([]);
  const [artSize, setArtSize] = useState<{ width: number; height: number } | null>(null);
  const [active, setActive] = useState(0);
  const [q, setQ] = useState('');
  const [col, setCol] = useState('');
  const [preview, setPreview] = useState('');
  const [rendering, setRendering] = useState(false);
  const [msg, setMsg] = useState('');
  const [attach, setAttach] = useState<string[]>([]);
  const [first, setFirst] = useState(true);
  const [hero, setHero] = useState('');

  const products = useMemo(
    () =>
      store.products.filter(
        p => !p.hidden && p.kind === 'print' && (!col || p.collection === col) && (!q || `${p.name} ${p.title}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [store, q, col],
  );
  const bySku = (sku: string | null) => (sku ? store.products.find(p => p.sku === sku) || null : null);
  const chosen = [...new Set(slots.filter(Boolean) as string[])];

  useEffect(() => setAttach(chosen), [slots.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let stop = false;
    (async () => {
      setRendering(true);
      try {
        const arts = await Promise.all(slots.map(s => (bySku(s) ? loadImage(artUrl(bySku(s)!)) : Promise.resolve(null))));
        const c = await compose(tpl, arts, fits);
        if (stop) return;
        const k = Math.min(1, 1100 / c.width);
        setPreview(resize(c, Math.round(c.width * k), Math.round(c.height * k)).toDataURL('image/jpeg', 0.88));
      } catch (e) {
        setMsg(`❌ ${(e as Error).message}`);
      } finally {
        if (!stop) setRendering(false);
      }
    })();
    return () => {
      stop = true;
    };
  }, [slots.join('|'), JSON.stringify(fits)]); // eslint-disable-line react-hooks/exhaustive-deps

  // colours that go with the artwork of the active frame
  useEffect(() => {
    const p = bySku(slots[active]);
    if (!p) {
      setPalette([]);
      setArtSize(null);
      return;
    }
    let stop = false;
    loadImage(p.image).then(im => {
      if (stop) return;
      setArtSize({ width: im.width, height: im.height });
      setPalette(artPalette(im));
    });
    return () => {
      stop = true;
    };
  }, [slots[active], active]); // eslint-disable-line react-hooks/exhaustive-deps

  async function saveScene() {
    setMsg('Création de la scène en pleine qualité…');
    try {
      const arts = await Promise.all(slots.map(s => (bySku(s) ? loadImage(artUrl(bySku(s)!)) : Promise.resolve(null))));
      const c = await compose(tpl, arts, fits);
      const name = `${tpl.id}-${Date.now().toString(36)}`;
      await api.putMedia(`media/scenes/${name}.jpg`, await feedJpg(c));
      const { url } = await api.putMedia(`media/scenes/${name}.webp`, await toBlob(c, 'image/webp', 0.86));
      update(s => {
        s.products = s.products.map(p =>
          attach.includes(p.sku) && !p.gallery.includes(url) ? { ...p, gallery: first ? [url, ...p.gallery] : [...p.gallery, url] } : p,
        );
        if (hero === 'home') s.home = { ...(s.home || {}), hero: url };
        else if (hero) {
          s.styles = s.styles.map(c2 => (`style:${c2.key}` === hero ? { ...c2, image: url } : c2));
          s.rooms = s.rooms.map(c2 => (`room:${c2.key}` === hero ? { ...c2, image: url } : c2));
        }
        return s;
      });
      setMsg(`✅ Scène ajoutée à ${attach.length} produit(s)${hero ? ' et en photo d’en-tête' : ''}. Clique « Enregistrer & publier » pour la mettre en ligne.`);
    } catch (e) {
      setMsg(`❌ ${(e as Error).message}`);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={onBack} className={btnGhost}>
          <ArrowLeft size={16} /> Bibliothèque
        </button>
        <h1 className="text-xl font-bold truncate">{tpl.name}</h1>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-4">
        <Card className="space-y-3">
          <div className="relative">
            {preview ? <img src={preview} alt="Aperçu" className="w-full rounded-lg" /> : <div className="aspect-[3/2] bg-stone-100 rounded-lg" />}
            {rendering && (
              <span className="absolute top-2 right-2 bg-white/90 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                <Loader2 size={12} className="animate-spin" /> aperçu…
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {tpl.openings.map((_, i) => {
              const p = bySku(slots[i]);
              return (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border text-sm ${active === i ? 'border-[#ED1C80] bg-pink-50' : 'border-stone-300 bg-white'}`}
                >
                  <span className="w-6 h-6 rounded-full bg-[#ED1C80] text-white grid place-items-center text-xs">{i + 1}</span>
                  {p ? <img src={p.image} alt="" className="w-6 h-8 object-cover rounded" /> : null}
                  <span className="max-w-[140px] truncate">{p ? p.name : 'Vide'}</span>
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="space-y-2">
          <p className="font-semibold">
            Cadre {active + 1} : choisis l’œuvre {slots[active] && <button onClick={() => setSlots(s => s.map((x, k) => (k === active ? null : x)))} className="text-xs text-red-600 ml-2">vider</button>}
          </p>
          <FrameOptions
            o={fits[active]}
            set={setOpt}
            palette={palette}
            needed={artSize ? needsBackground(artSize, tpl.openings[active].quad, fits[active]) : true}
            onAll={() => setFits(a2 => a2.map(() => ({ ...fits[active] })))}
          />
          <div className="flex gap-2">
            <input className={inputCls} placeholder="Rechercher…" value={q} onChange={e => setQ(e.target.value)} />
            <select className={`${inputCls} w-auto`} value={col} onChange={e => setCol(e.target.value)}>
              <option value="">Tout</option>
              {store.collections.map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-4 gap-1.5 max-h-[460px] overflow-y-auto">
            {products.map(p => (
              <button
                key={p.sku}
                title={p.name}
                onClick={() => {
                  setSlots(s => s.map((x, k) => (k === active ? p.sku : x)));
                  if (active < tpl.openings.length - 1) setActive(active + 1);
                }}
                className={`rounded overflow-hidden border-2 ${slots[active] === p.sku ? 'border-[#ED1C80]' : 'border-transparent'}`}
              >
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-[2/3] object-cover w-full" />
              </button>
            ))}
          </div>
          <button
            className={`${btnGhost} w-full justify-center`}
            onClick={() => {
              // quick fill: the next products of the same collection as frame 1
              const f = bySku(slots[0]);
              const pool = store.products.filter(p => p.kind === 'print' && !p.hidden && (!f || p.collection === f.collection) && !slots.includes(p.sku));
              setSlots(s => s.map(x => x || pool.shift()?.sku || null));
            }}
          >
            <Wand2 size={15} /> Remplir les cadres vides (même collection)
          </button>
        </Card>
      </div>

      <Card className="space-y-3">
        <p className="font-semibold">Enregistrer la scène</p>
        <p className="text-xs text-stone-500">Ajouter la scène à la galerie de ces produits :</p>
        <div className="flex flex-wrap gap-2">
          {chosen.map(sku => {
            const p = bySku(sku)!;
            const on = attach.includes(sku);
            return (
              <button key={sku} onClick={() => setAttach(a => (on ? a.filter(x => x !== sku) : [...a, sku]))} className={`flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border text-sm ${on ? 'border-[#ED1C80] bg-pink-50' : 'border-stone-300 opacity-60'}`}>
                <img src={p.image} alt="" className="w-6 h-8 object-cover rounded" /> {p.name}
              </button>
            );
          })}
          {store.products
            .filter(p => p.kind === 'bundle' && !p.hidden && chosen.length && chosen.every(s => p.includes?.includes(s)))
            .map(p => {
              const on = attach.includes(p.sku);
              return (
                <button key={p.sku} onClick={() => setAttach(a => (on ? a.filter(x => x !== p.sku) : [...a, p.sku]))} className={`px-3 py-1 rounded-full border text-sm ${on ? 'border-[#ED1C80] bg-pink-50' : 'border-stone-300 opacity-60'}`}>
                  Set : {p.name}
                </button>
              );
            })}
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={first} onChange={e => setFirst(e.target.checked)} /> Mettre en 1re photo
        </label>
        <Field label="Utiliser aussi comme photo d’en-tête (optionnel)">
          <select className={inputCls} value={hero} onChange={e => setHero(e.target.value)}>
            <option value="">— non —</option>
            <option value="home">Page d’accueil</option>
            {store.styles.map(c => (
              <option key={c.key} value={`style:${c.key}`}>
                Style : {c.name}
              </option>
            ))}
            {store.rooms.map(c => (
              <option key={c.key} value={`room:${c.key}`}>
                Pièce : {c.name}
              </option>
            ))}
          </select>
        </Field>
        <button onClick={saveScene} disabled={!chosen.length || rendering} className={btnPrimary}>
          <Check size={16} /> Créer la scène
        </button>
        {msg && <p className="text-sm">{msg}</p>}
      </Card>
    </div>
  );
}

function FrameOptions({ o, set, palette, needed, onAll }: { o: FrameOpt; set: (p: Partial<FrameOpt>) => void; palette: string[]; needed: boolean; onAll: () => void }) {
  const chip = (on: boolean) => `px-2.5 py-1 rounded-full border text-xs ${on ? 'bg-[#ED1C80] border-[#ED1C80] text-white' : 'bg-white border-stone-300'}`;
  return (
    <div className="space-y-2 border border-stone-200 rounded-lg p-2">
      <div className="flex flex-wrap gap-1">
        <button onClick={() => set({ mode: 'fit' })} className={chip(o.mode === 'fit')}>
          Œuvre entière
        </button>
        <button onClick={() => set({ mode: 'fill' })} className={chip(o.mode === 'fill')}>
          Remplir le cadre (recadrer)
        </button>
        {o.mode === 'fit' && (
          <button onClick={() => set({ margin: !o.margin })} className={chip(o.margin)}>
            {o.margin ? 'Avec marge' : 'Sans marge'}
          </button>
        )}
      </div>
      {o.mode === 'fit' &&
        (!needed ? (
          <p className="text-xs text-green-700">L’œuvre a déjà le format du cadre : aucun fond ajouté.</p>
        ) : (
          <div className="space-y-1">
            <p className="text-xs text-stone-600">Couleur du fond ajouté — tons détectés dans l’œuvre :</p>
            <div className="flex flex-wrap gap-1.5 items-center">
              <button onClick={() => set({ color: 'auto' })} className={chip(o.color === 'auto')} title="Prolonge les bords de l’œuvre">
                Auto (bords)
              </button>
              {palette.map(c => (
                <button
                  key={c}
                  onClick={() => set({ color: c })}
                  title={c}
                  className={`w-7 h-7 rounded-full border-2 ${o.color === c ? 'border-[#ED1C80] ring-2 ring-pink-200' : 'border-stone-300'}`}
                  style={{ background: c }}
                />
              ))}
              <label className="w-7 h-7 rounded-full border-2 border-dashed border-stone-400 grid place-items-center text-xs cursor-pointer" title="Autre couleur">
                +
                <input type="color" className="sr-only" value={o.color === 'auto' ? '#ffffff' : o.color} onChange={e => set({ color: e.target.value })} />
              </label>
            </div>
          </div>
        ))}
      <button onClick={onAll} className="text-xs text-[#ED1C80] font-semibold">
        Appliquer ces réglages à tous les cadres
      </button>
    </div>
  );
}
