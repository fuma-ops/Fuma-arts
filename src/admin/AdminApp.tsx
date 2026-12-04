import { useEffect, useState } from 'react';
import { BarChart3, FolderTree, Frame, Home as HomeIcon, ImagePlus, Layers, LogOut, Package, Rocket, Settings as SettingsIcon, Tags } from 'lucide-react';
import type { Store } from '../data/catalog';
import { api, publishAll } from './api';
import { Dashboard } from './Dashboard';
import { Products } from './Products';
import { Categories } from './Categories';
import { Collections } from './Collections';
import { ImportPage } from './Import';
import { Studio } from './Studio';
import { HomeEditor } from './HomeEditor';
import { Settings } from './Settings';

const TABS = [
  { id: 'dash', label: 'Ventes', icon: BarChart3 },
  { id: 'products', label: 'Produits', icon: Package },
  { id: 'sets', label: 'Sets', icon: Layers },
  { id: 'categories', label: 'Styles & pièces', icon: Tags },
  { id: 'collections', label: 'Collections', icon: FolderTree },
  { id: 'import', label: 'Importer', icon: ImagePlus },
  { id: 'studio', label: 'Studio mockups', icon: Frame },
  { id: 'home', label: 'Accueil', icon: HomeIcon },
  { id: 'settings', label: 'Réglages', icon: SettingsIcon },
] as const;
type Tab = (typeof TABS)[number]['id'];

export function AdminApp() {
  const [auth, setAuth] = useState<'checking' | 'out' | 'in'>('checking');
  const [store, setStoreState] = useState<Store | null>(null);
  const [dirty, setDirty] = useState(false);
  const [tab, setTab] = useState<Tab>(() => (location.hash.slice(1) as Tab) || 'dash');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.me().then(() => setAuth('in'), () => setAuth('out'));
  }, []);
  useEffect(() => {
    if (auth === 'in') api.store().then(setStoreState).catch(e => setStatus(e.message));
  }, [auth]);
  useEffect(() => {
    location.hash = tab;
  }, [tab]);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const update = (fn: (s: Store) => Store) => {
    setStoreState(s => (s ? fn(structuredClone(s)) : s));
    setDirty(true);
  };

  async function saveAndPublish() {
    if (!store) return;
    setBusy(true);
    try {
      setStatus('Enregistrement du catalogue…');
      const r = await api.saveStore(store);
      const saved = { ...store, version: r.version, updatedAt: r.updatedAt };
      setStoreState(saved);
      setStatus('Génération des pages…');
      const n = await publishAll(saved, (d, t) => setStatus(`Mise en ligne des pages ${d}/${t}…`));
      setDirty(false);
      setStatus(`✅ En ligne : ${n} fichiers publiés (version ${r.version}). Les visiteurs voient les changements d’ici 1 minute.`);
    } catch (e) {
      setStatus(`❌ ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  }

  if (auth === 'checking') return <div className="p-10 text-center text-stone-500">Chargement…</div>;
  if (auth === 'out') return <Login onIn={() => setAuth('in')} />;

  return (
    <div className="min-h-screen bg-[#FFF7FB]">
      <header className="sticky top-0 z-30 bg-white border-b border-[#FFD5EA]">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-3">
          <span className="font-['Pacifico'] text-[#ED1C80] text-xl">Fuma Arts</span>
          <span className="text-xs font-semibold bg-stone-900 text-white px-2 py-0.5 rounded">ADMIN</span>
          <div className="flex-1" />
          {dirty && <span className="hidden sm:inline text-xs text-amber-700 bg-amber-50 border border-amber-200 px-2 py-1 rounded-full">Modifications non publiées</span>}
          <button
            onClick={saveAndPublish}
            disabled={!dirty || busy || !store}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ED1C80] text-white text-sm font-semibold disabled:bg-stone-300"
          >
            <Rocket size={16} /> {busy ? 'Publication…' : 'Enregistrer & publier'}
          </button>
          <a href="/" target="_blank" rel="noreferrer" className="hidden sm:inline text-sm text-stone-600 hover:text-[#ED1C80]">
            Voir le site
          </a>
          <button onClick={() => api.logout().then(() => setAuth('out'))} className="p-2 text-stone-500 hover:text-red-600" aria-label="Se déconnecter">
            <LogOut size={18} />
          </button>
        </div>
        {status && <div className="max-w-7xl mx-auto px-4 pb-2 text-sm text-stone-700">{status}</div>}
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 md:flex gap-6">
        <nav className="md:w-52 shrink-0 flex md:flex-col gap-1 overflow-x-auto pb-3 md:pb-0">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm whitespace-nowrap ${tab === t.id ? 'bg-[#ED1C80] text-white' : 'hover:bg-white text-stone-700'}`}
            >
              <t.icon size={17} /> {t.label}
            </button>
          ))}
        </nav>
        <main className="flex-1 min-w-0">
          {!store ? (
            <p className="text-stone-500">Chargement du catalogue…</p>
          ) : tab === 'dash' ? (
            <Dashboard store={store} />
          ) : tab === 'products' ? (
            <Products store={store} update={update} kind="print" />
          ) : tab === 'sets' ? (
            <Products store={store} update={update} kind="bundle" />
          ) : tab === 'categories' ? (
            <Categories store={store} update={update} />
          ) : tab === 'collections' ? (
            <Collections store={store} update={update} />
          ) : tab === 'studio' ? (
            <Studio store={store} update={update} />
          ) : tab === 'settings' ? (
            <Settings store={store} update={update} />
          ) : tab === 'home' ? (
            <HomeEditor store={store} update={update} />
          ) : (
            <ImportPage store={store} update={update} />
          )}
        </main>
      </div>
    </div>
  );
}

function Login({ onIn }: { onIn: () => void }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  return (
    <div className="min-h-screen grid place-items-center bg-[#FFF7FB] px-4">
      <form
        onSubmit={async e => {
          e.preventDefault();
          setBusy(true);
          setErr('');
          try {
            await api.login(pw);
            onIn();
          } catch (x) {
            setErr((x as Error).message);
          } finally {
            setBusy(false);
          }
        }}
        className="w-full max-w-sm bg-white rounded-2xl border border-[#FFD5EA] p-6"
      >
        <p className="font-['Pacifico'] text-[#ED1C80] text-2xl text-center">Fuma Arts</p>
        <h1 className="text-center font-semibold mt-1">Espace admin</h1>
        <input
          type="password"
          autoComplete="current-password"
          value={pw}
          onChange={e => setPw(e.target.value)}
          placeholder="Mot de passe"
          className="mt-6 w-full border border-stone-300 rounded-xl px-4 py-3"
          autoFocus
        />
        {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
        <button disabled={busy || !pw} className="mt-4 w-full py-3 rounded-xl bg-[#ED1C80] text-white font-semibold disabled:bg-stone-300">
          {busy ? '…' : 'Se connecter'}
        </button>
      </form>
    </div>
  );
}
