// Before building: take the live catalog edited in /admin (R2), so a code deploy never reverts admin edits.
// Falls back to the committed src/data/store.json when the site is unreachable.
import { writeFileSync } from 'node:fs';
const url = 'https://wallarts.fumaops.com/api/store';
try {
  const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
  const s = r.ok ? await r.json() : null;
  if (s && Array.isArray(s.products) && s.products.length) {
    writeFileSync(new URL('../src/data/store.json', import.meta.url), JSON.stringify(s, null, 1));
    console.log(`store: live catalog v${s.version} (${s.products.length} products)`);
  } else console.log('store: live catalog unavailable, using committed store.json');
} catch {
  console.log('store: live catalog unreachable, using committed store.json');
}
