import type { Store } from '../data/catalog';
import { Card, Field, inputCls } from './ui';

type Update = (fn: (s: Store) => Store) => void;

export function Settings({ store, update }: { store: Store; update: Update }) {
  const id = store.settings?.gaId || '';
  const ok = /^(G|GTM)-[A-Z0-9]{4,20}$/.test(id.trim());
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Réglages</h1>
      <Card className="space-y-3">
        <p className="font-semibold">Google Analytics 4 / Google Tag Manager</p>
        <Field label="ID (G-… ou GTM-…)" hint="GA4 : Admin → Flux de données → « ID de mesure » (G-…). Tag Manager : ID du conteneur (GTM-…).">
          <input
            className={inputCls}
            value={id}
            placeholder="G-XXXXXXXXXX ou GTM-XXXXXXX"
            onChange={e => update(s => ({ ...s, settings: { ...(s.settings || {}), gaId: e.target.value.trim().toUpperCase() } }))}
          />
        </Field>
        {id && !ok && <p className="text-sm text-red-600">Format invalide : il doit ressembler à G-ABC123XYZ ou GTM-ABC1234.</p>}
        {ok && <p className="text-sm text-green-700">✅ Valide. Clique « Enregistrer & publier » pour l’activer sur le site.</p>}
        <ul className="text-xs text-stone-600 list-disc pl-5 space-y-1">
          <li>Une bannière cookies s’affiche aux visiteurs ; Analytics ne se charge que s’ils cliquent « Accept » (obligatoire en Europe).</li>
          <li>Suivi automatique : pages vues, produits vus, ajouts au panier, début de paiement, achats (montant et produits), partages Pinterest.</li>
          <li>
            Les rapports sont dans{' '}
            <a href="https://analytics.google.com/" target="_blank" rel="noreferrer" className="text-[#ED1C80] underline">
              analytics.google.com
            </a>{' '}
            → Rapports → Monétisation pour les ventes, Acquisition pour les sources (Pinterest, Google…).
          </li>
        </ul>
      </Card>
    </div>
  );
}
