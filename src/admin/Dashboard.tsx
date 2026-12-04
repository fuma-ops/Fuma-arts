import { useEffect, useMemo, useState } from 'react';
import type { Store } from '../data/catalog';
import { api, Order } from './api';

const usd = (n: number) => `$${n.toFixed(2)}`;
const DAY = 864e5;

export function Dashboard({ store }: { store: Store }) {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [err, setErr] = useState('');
  const [range, setRange] = useState(30);
  useEffect(() => {
    api.orders().then(o => setOrders(o.sort((a, b) => b.date.localeCompare(a.date))), e => setErr(e.message));
  }, []);

  const s = useMemo(() => {
    const list = orders || [];
    const now = Date.now();
    const since = (d: number) => list.filter(o => now - Date.parse(o.date) < d * DAY);
    const sum = (l: Order[]) => l.reduce((t, o) => t + o.amount, 0);
    const net = (l: Order[]) => l.reduce((t, o) => t + (o.net || o.amount - (o.fee || 0)), 0);
    const today = list.filter(o => new Date(o.date).toDateString() === new Date().toDateString());
    const inRange = since(range);
    // revenue per day
    const days: { label: string; total: number; n: number }[] = [];
    for (let i = range - 1; i >= 0; i--) {
      const d = new Date(now - i * DAY);
      const key = d.toDateString();
      const l = list.filter(o => new Date(o.date).toDateString() === key);
      days.push({ label: `${d.getDate()}/${d.getMonth() + 1}`, total: sum(l), n: l.length });
    }
    // best sellers (by SKU bought, sets counted as one sale)
    const count = new Map<string, { n: number; total: number }>();
    for (const o of inRange)
      for (const sku of o.skus) {
        const p = store.products.find(x => x.sku === sku);
        const c = count.get(sku) || { n: 0, total: 0 };
        count.set(sku, { n: c.n + 1, total: c.total + (p?.price || 0) });
      }
    const top = [...count.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 10);
    const countries = new Map<string, number>();
    for (const o of inRange) countries.set(o.country || '?', (countries.get(o.country || '?') || 0) + 1);
    const byCollection = new Map<string, number>();
    for (const o of inRange)
      for (const sku of o.skus) {
        const c = store.products.find(x => x.sku === sku)?.collection || '?';
        byCollection.set(c, (byCollection.get(c) || 0) + 1);
      }
    return {
      today: sum(today),
      todayN: today.length,
      range: sum(inRange),
      rangeN: inRange.length,
      rangeNet: net(inRange),
      all: sum(list),
      allN: list.length,
      avg: inRange.length ? sum(inRange) / inRange.length : 0,
      days,
      top,
      countries: [...countries.entries()].sort((a, b) => b[1] - a[1]),
      byCollection: [...byCollection.entries()].sort((a, b) => b[1] - a[1]),
    };
  }, [orders, range, store]);

  if (err) return <p className="text-red-600">{err}</p>;
  if (!orders) return <p className="text-stone-500">Chargement des ventes…</p>;
  const max = Math.max(1, ...s.days.map(d => d.total));
  const prints = store.products.filter(p => p.kind === 'print' && !p.hidden).length;
  const sets = store.products.filter(p => p.kind === 'bundle' && !p.hidden).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold">Ventes</h1>
        <div className="flex gap-1 bg-white border border-[#FFD5EA] rounded-full p-1">
          {[7, 30, 90].map(r => (
            <button key={r} onClick={() => setRange(r)} className={`px-3 py-1 rounded-full text-sm ${range === r ? 'bg-[#ED1C80] text-white' : ''}`}>
              {r} jours
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi label="Aujourd’hui" value={usd(s.today)} sub={`${s.todayN} commande(s)`} />
        <Kpi label={`${range} derniers jours`} value={usd(s.range)} sub={`${s.rangeN} commande(s) · net ${usd(s.rangeNet)}`} />
        <Kpi label="Panier moyen" value={usd(s.avg)} sub={`sur ${range} jours`} />
        <Kpi label="Total depuis le début" value={usd(s.all)} sub={`${s.allN} commande(s)`} />
      </div>

      <section className="bg-white rounded-2xl border border-[#FFD5EA] p-4">
        <h2 className="font-semibold mb-3">Chiffre d’affaires par jour</h2>
        <div className="flex items-end gap-[2px] h-40">
          {s.days.map((d, i) => (
            <div key={i} className="flex-1 h-full flex flex-col justify-end group relative" title={`${d.label} : ${usd(d.total)} (${d.n})`}>
              <div className="bg-[#ED1C80] rounded-t min-h-[2px]" style={{ height: `${(d.total / max) * 100}%`, opacity: d.total ? 1 : 0.15 }} />
            </div>
          ))}
        </div>
        <div className="flex justify-between text-[11px] text-stone-500 mt-1">
          <span>{s.days[0]?.label}</span>
          <span>{s.days[s.days.length - 1]?.label}</span>
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-4">
        <section className="bg-white rounded-2xl border border-[#FFD5EA] p-4 lg:col-span-2">
          <h2 className="font-semibold mb-3">Meilleures ventes ({range} j)</h2>
          {s.top.length === 0 ? (
            <p className="text-sm text-stone-500">Aucune vente sur la période.</p>
          ) : (
            <ul className="divide-y divide-stone-100">
              {s.top.map(([sku, v]) => {
                const p = store.products.find(x => x.sku === sku);
                return (
                  <li key={sku} className="py-2 flex items-center gap-3">
                    {p?.image && <img src={p.image} alt="" className="w-9 h-12 object-cover rounded" />}
                    <span className="flex-1 text-sm truncate">{p?.name || sku}</span>
                    <span className="text-sm font-semibold">{v.n}×</span>
                    <span className="text-sm text-stone-500 w-16 text-right">{usd(v.total)}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        <section className="bg-white rounded-2xl border border-[#FFD5EA] p-4 space-y-4">
          <div>
            <h2 className="font-semibold mb-2">Pays</h2>
            {s.countries.length === 0 ? <p className="text-sm text-stone-500">—</p> : s.countries.map(([c, n]) => <Row key={c} k={c} v={n} />)}
          </div>
          <div>
            <h2 className="font-semibold mb-2">Collections vendues</h2>
            {s.byCollection.length === 0 ? <p className="text-sm text-stone-500">—</p> : s.byCollection.map(([c, n]) => <Row key={c} k={c} v={n} />)}
          </div>
          <div className="text-sm text-stone-600 border-t pt-3">
            Catalogue : {prints} œuvres · {sets} sets
          </div>
        </section>
      </div>

      <section className="bg-white rounded-2xl border border-[#FFD5EA] p-4 overflow-x-auto">
        <h2 className="font-semibold mb-3">Dernières commandes</h2>
        {orders.length === 0 ? (
          <p className="text-sm text-stone-500">
            Aucune commande enregistrée pour l’instant. Chaque paiement PayPal réussi apparaîtra ici automatiquement (suivi actif depuis le 4 décembre 2026 ;
            les ventes plus anciennes sont visibles dans ton compte PayPal).
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead className="text-left text-stone-500">
              <tr>
                <th className="py-1 pr-3">Date</th>
                <th className="py-1 pr-3">Client</th>
                <th className="py-1 pr-3">Pays</th>
                <th className="py-1 pr-3">Produits</th>
                <th className="py-1 text-right">Montant</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 50).map(o => (
                <tr key={o.id} className="border-t border-stone-100 align-top">
                  <td className="py-2 pr-3 whitespace-nowrap">{new Date(o.date).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</td>
                  <td className="py-2 pr-3">
                    {o.name || '—'}
                    <span className="block text-xs text-stone-500">{o.email}</span>
                  </td>
                  <td className="py-2 pr-3">{o.country || '—'}</td>
                  <td className="py-2 pr-3">{o.skus.map(k => store.products.find(p => p.sku === k)?.name || k).join(', ')}</td>
                  <td className="py-2 text-right font-semibold">{usd(o.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

function Kpi({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="bg-white rounded-2xl border border-[#FFD5EA] p-4">
      <p className="text-xs text-stone-500">{label}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
      <p className="text-xs text-stone-500 mt-1">{sub}</p>
    </div>
  );
}
const Row = ({ k, v }: { k: string; v: number }) => (
  <div className="flex justify-between text-sm py-0.5">
    <span>{k}</span>
    <span className="font-semibold">{v}</span>
  </div>
);
