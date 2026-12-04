import { useEffect, useState } from 'react';
import { CheckCircle2, ImagePlus, Loader2, Trash2 } from 'lucide-react';
import type { Product, Store } from '../data/catalog';
import { api } from './api';
import { Card, Chips, Field, btnGhost, btnPrimary, inputCls, slugify } from './ui';
import {
  FitMode,
  Orientation,
  detailImage,
  feedJpg,
  checkWebGPU,
  loadImage,
  makeZip,
  mockup,
  normalize,
  resize,
  sizesImage,
  toBlob,
  upscaleAI,
  upscaleFast,
} from './pipeline';

type Update = (fn: (s: Store) => Store) => void;

interface Item {
  id: string;
  file: File;
  url: string;
  w: number;
  h: number;
  orientation: Orientation;
  fit: FitMode;
  preview: string;
  name: string;
  title: string;
  collection: string;
  styles: string[];
  rooms: string[];
  price: number;
  short: string;
  upscale: 'ai' | 'fast';
  state: 'ready' | 'running' | 'done' | 'error';
  progress: number;
  msg: string;
  sku?: string;
  titleTouched?: boolean;
}

const pretty = (f: string) =>
  f
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/chatgpt image.*$/i, 'New artwork')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, c => c.toUpperCase());

function skuFor(store: Store, collection: string, taken: string[]) {
  const pre = (collection.split(/\s|&/)[0] || 'ART').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8) || 'ART';
  for (let n = 1; n < 999; n++) {
    const sku = `FUMA-${pre}-${String(n).padStart(2, '0')}`;
    if (!store.products.some(p => p.sku === sku) && !taken.includes(sku)) return sku;
  }
  return `FUMA-${pre}-${Date.now().toString(36).toUpperCase()}`;
}

export function ImportPage({ store, update }: { store: Store; update: Update }) {
  const [items, setItems] = useState<Item[]>([]);
  const [running, setRunning] = useState(false);
  const [gpu, setGpu] = useState<boolean | null>(null);
  useEffect(() => {
    checkWebGPU().then(setGpu);
  }, []);
  const styleName = (k: string) => store.styles.find(s => s.key === k)?.name || '';
  const autoTitle = (i: Item) => `${i.name}${i.styles[0] ? ` — ${styleName(i.styles[0])} Wall Art Print` : ' — Printable Wall Art Print'}`;
  const edit = (i: Item, p: Partial<Item>) => {
    const next = { ...i, ...p };
    patch(i.id, i.titleTouched || 'title' in p ? p : { ...p, title: autoTitle(next) });
  };
  const ios = typeof navigator !== 'undefined' && /iPhone|iPad|iPod/.test(navigator.userAgent);
  const patch = (id: string, p: Partial<Item>) => setItems(a => a.map(x => (x.id === id ? { ...x, ...p } : x)));

  async function add(files: FileList | null) {
    if (!files) return;
    const added: Item[] = [];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue;
      const im = await loadImage(file);
      const orientation: Orientation = im.width > im.height * 1.05 ? 'landscape' : 'portrait';
      const target = orientation === 'portrait' ? 2 / 3 : 3 / 2;
      const off = Math.abs(im.width / im.height - target) / target;
      const name = pretty(file.name);
      added.push({
        id: Math.random().toString(36).slice(2),
        file,
        url: im.src,
        w: im.width,
        h: im.height,
        orientation,
        fit: off < 0.03 ? 'stretch' : 'pad',
        preview: '',
        name,
        title: `${name} — Printable Wall Art Print`,
        collection: store.collections[0] || '',
        styles: [],
        rooms: [],
        price: 1,
        short: '',
        upscale: gpu === false ? 'fast' : 'ai',
        state: 'ready',
        progress: 0,
        msg: '',
      });
    }
    setItems(a => [...a, ...added]);
  }

  // live preview of the 2:3 / 3:2 framing
  useEffect(() => {
    items
      .filter(i => i.state === 'ready')
      .forEach(async i => {
        const key = `${i.orientation}|${i.fit}`;
        if (i.preview.startsWith(key)) return;
        const im = await loadImage(i.url);
        const n = normalize(im, i.fit, i.orientation);
        const s = resize(n, i.orientation === 'portrait' ? 200 : 300, i.orientation === 'portrait' ? 300 : 200);
        patch(i.id, { preview: `${key}|${s.toDataURL('image/jpeg', 0.8)}` });
      });
  }, [items]);

  async function process(i: Item, taken: string[]) {
    const say = (progress: number, msg: string) => patch(i.id, { progress, msg });
    const slugBase = slugify(i.name) || `art-${Date.now().toString(36)}`;
    let slug = slugBase;
    for (let n = 2; store.products.some(p => p.slug === slug) || taken.includes(slug); n++) slug = `${slugBase}-${n}`;
    taken.push(slug);
    const sku = skuFor(store, i.collection, taken);
    taken.push(sku);
    const land = i.orientation === 'landscape';
    const up = async (key: string, c: HTMLCanvasElement, q = 0.86) => {
      await api.putMedia(`${key}.jpg`, await feedJpg(c));
      return (await api.putMedia(`${key}.webp`, await toBlob(c, 'image/webp', q))).url;
    };

    say(0.02, 'Mise au format…');
    const im = await loadImage(i.url);
    const base = normalize(im, i.fit, i.orientation);
    // work at <= 1024x1536 before x4 (same as the original pipeline: 4096x6144 masters)
    const k = Math.min(1, (land ? 1536 : 1024) / base.width);
    const src = k < 1 ? resize(base, Math.round(base.width * k), Math.round(base.height * k)) : base;

    let master: HTMLCanvasElement;
    if (i.upscale === 'ai') master = await upscaleAI(src, (p, m) => say(0.05 + p * 0.6, m));
    else {
      say(0.3, 'Agrandissement ×4 (rapide)…');
      master = upscaleFast(src);
    }

    say(0.68, 'Images du site…');
    const pw = land ? 1200 : 800;
    const ph = land ? 800 : 1200;
    const image = await up(`media/products/${slug}`, resize(master, pw, ph), 0.84);
    await up(`media/zoom/${slug}`, resize(master, land ? 2100 : 1400, land ? 1400 : 2100));
    say(0.72, 'Zoom 100 % et guide des tailles…');
    await up(`media/detail/${slug}`, await detailImage(master), 0.88);
    await up(`media/sizes/${slug}`, await sizesImage(master), 0.88);

    say(0.76, 'Mockups…');
    const art = resize(master, land ? 1536 : 1024, land ? 1024 : 1536);
    const gallery: string[] = [];
    if (!land) gallery.push(await up(`media/scenes/framed-${slug}`, await mockup('single', art)));
    if (!land) gallery.push(await up(`media/scenes/pompom-${slug}`, await mockup('pompom', art)));
    gallery.push(await up(`media/scenes/carry-${slug}`, await mockup('carry', art, !land)));

    say(0.82, 'Fichier client (ZIP 5 formats)…');
    const zip = await makeZip(master, slug, i.name, m => say(0.86, m));
    say(0.93, `Envoi du ZIP (${(zip.size / 1e6).toFixed(0)} Mo)…`);
    await api.putPrint(sku, zip);
    master.width = master.height = 1;

    const product: Product = {
      sku,
      slug,
      name: i.name,
      title: i.title,
      collection: i.collection,
      kind: 'print',
      price: i.price,
      short: i.short || `${i.name} printable wall art.`,
      description: `${i.short || `${i.name} printable wall art.`} Instant digital download — print at home, at a local print shop or with an online printing service.`,
      image,
      gallery,
      keywords: [],
      styles: i.styles,
      rooms: i.rooms,
      ...(land ? { landscape: true } : {}),
    };
    update(s => ({ ...s, products: [...s.products.filter(p => p.kind === 'print'), product, ...s.products.filter(p => p.kind === 'bundle')] }));
    patch(i.id, { state: 'done', progress: 1, msg: `Ajouté au catalogue (${sku}). Clique « Enregistrer & publier » en haut pour le mettre en ligne.`, sku });
  }

  async function runAll() {
    setRunning(true);
    const taken: string[] = [];
    for (const i of items.filter(x => x.state === 'ready' || x.state === 'error')) {
      patch(i.id, { state: 'running', msg: 'Démarrage…' });
      try {
        await process(i, taken);
      } catch (e) {
        patch(i.id, { state: 'error', msg: `Erreur : ${(e as Error).message}` });
      }
    }
    setRunning(false);
  }

  const ready = items.filter(i => i.state === 'ready' || i.state === 'error');
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Importer des œuvres</h1>
      <Card className="text-sm text-stone-700 space-y-1">
        <p>
          La moulinette fait tout automatiquement : format 2:3 (ou 3:2), <b>upscale IA ×4</b> (4096×6144 px), image du site, zoom 100 %, guide des tailles, mockups
          (encadré, pompons, portée), et le <b>ZIP client</b> avec 5 formats d’impression à 300 DPI.
        </p>
        <p className="text-stone-500">
          {gpu ? '✅ Ton navigateur supporte l’upscale IA rapide (WebGPU) : compte ~1 à 3 min par image.' : '⚠️ Pas de WebGPU ici : l’upscale IA sera très lent. Utilise Chrome ou Edge sur ordinateur, ou le mode rapide.'}
          {ios && ' Sur iPhone/iPad, les images 4096×6144 dépassent la mémoire autorisée : importe depuis un ordinateur.'}
        </p>
      </Card>

      <label className="block border-2 border-dashed border-[#FFD5EA] rounded-2xl bg-white p-8 text-center cursor-pointer hover:border-[#ED1C80]">
        <ImagePlus className="mx-auto text-[#ED1C80]" />
        <p className="mt-2 font-semibold">Choisir ou déposer des images</p>
        <p className="text-xs text-stone-500">PNG ou JPG, idéalement 1024×1536 ou plus</p>
        <input type="file" accept="image/*" multiple className="hidden" onChange={e => add(e.target.files)} />
      </label>

      {items.map(i => (
        <Card key={i.id} className="space-y-3">
          <div className="flex gap-4">
            <div className="shrink-0 w-28">
              {i.preview ? <img src={i.preview.split('|')[2]} alt="" className="w-full rounded-lg border" /> : <div className="w-28 h-40 bg-stone-100 rounded-lg" />}
              <p className="text-[11px] text-stone-500 mt-1">
                Original {i.w}×{i.h}
              </p>
            </div>
            <div className="flex-1 min-w-0 space-y-2">
              {i.state === 'ready' || i.state === 'error' ? (
                <>
                  <div className="grid sm:grid-cols-2 gap-2">
                    <Field label="Nom court">
                      <input className={inputCls} value={i.name} onChange={e => edit(i, { name: e.target.value })} />
                    </Field>
                    <Field label="Prix ($)">
                      <input className={inputCls} type="number" min="0.5" step="0.5" value={i.price} onChange={e => patch(i.id, { price: Number(e.target.value) || 1 })} />
                    </Field>
                  </div>
                  <Field label="Titre SEO" hint="Ex : Vintage Santa Claus with Gifts — Christmas Wall Art Print">
                    <input className={inputCls} value={i.title} onChange={e => patch(i.id, { title: e.target.value, titleTouched: true })} />
                  </Field>
                  <Field label="Description courte (anglais, 1 phrase sur ce qu’on voit)">
                    <input className={inputCls} value={i.short} onChange={e => patch(i.id, { short: e.target.value })} />
                  </Field>
                  <div className="grid sm:grid-cols-3 gap-2">
                    <Field label="Collection">
                      <select className={inputCls} value={i.collection} onChange={e => patch(i.id, { collection: e.target.value })}>
                        {store.collections.map(c => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Format">
                      <select className={inputCls} value={i.orientation} onChange={e => patch(i.id, { orientation: e.target.value as Orientation })}>
                        <option value="portrait">Vertical 2:3</option>
                        <option value="landscape">Horizontal 3:2</option>
                      </select>
                    </Field>
                    <Field label="Ajustement">
                      <select className={inputCls} value={i.fit} onChange={e => patch(i.id, { fit: e.target.value as FitMode })}>
                        <option value="pad">Ajouter du fond (rien coupé)</option>
                        <option value="crop">Recadrer (coupe les bords)</option>
                        <option value="stretch">Étirer (si presque bon)</option>
                      </select>
                    </Field>
                  </div>
                  <Field label="Styles">
                    <Chips options={store.styles} value={i.styles} onChange={v => edit(i, { styles: v })} />
                  </Field>
                  <Field label="Pièces">
                    <Chips options={store.rooms} value={i.rooms} onChange={v => patch(i.id, { rooms: v })} />
                  </Field>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <label className="flex items-center gap-1.5">
                      <input type="radio" checked={i.upscale === 'ai'} onChange={() => patch(i.id, { upscale: 'ai' })} /> Upscale IA (meilleure qualité)
                    </label>
                    <label className="flex items-center gap-1.5">
                      <input type="radio" checked={i.upscale === 'fast'} onChange={() => patch(i.id, { upscale: 'fast' })} /> Rapide
                    </label>
                    <button onClick={() => setItems(a => a.filter(x => x.id !== i.id))} className="ml-auto text-stone-400 hover:text-red-600" aria-label="Retirer">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  {i.state === 'error' && <p className="text-sm text-red-600">{i.msg}</p>}
                </>
              ) : (
                <div className="space-y-2">
                  <p className="font-semibold">{i.name}</p>
                  <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#ED1C80] transition-all" style={{ width: `${Math.round(i.progress * 100)}%` }} />
                  </div>
                  <p className="text-sm text-stone-600 flex items-center gap-2">
                    {i.state === 'running' ? <Loader2 size={15} className="animate-spin" /> : <CheckCircle2 size={15} className="text-green-600" />} {i.msg}
                  </p>
                </div>
              )}
            </div>
          </div>
        </Card>
      ))}

      {items.length > 0 && (
        <div className="flex gap-2">
          <button onClick={runAll} disabled={running || ready.length === 0 || ready.some(i => !i.name.trim() || !i.title.trim())} className={btnPrimary}>
            {running ? 'Moulinette en cours… garde cet onglet ouvert' : `Lancer la moulinette (${ready.length})`}
          </button>
          <button onClick={() => setItems(a => a.filter(i => i.state !== 'done'))} className={btnGhost} disabled={running}>
            Vider les terminés
          </button>
        </div>
      )}
    </div>
  );
}
