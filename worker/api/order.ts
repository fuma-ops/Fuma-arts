import { Env, json, verifyGrant } from '../lib/server';
import { anyBySku as bySku } from '../../src/data/catalog';

// GET /api/order?t=TOKEN -> list of downloadable prints for this purchase
export const handle = async (request: Request, env: Env) => {
  const g = await verifyGrant(env, new URL(request.url).searchParams.get('t'));
  if (!g) return json({ error: 'This download link is invalid or has expired.' }, 403);
  return json({
    order: g.o,
    expires: g.e,
    items: g.s.map(s => ({ sku: s, title: bySku(s)?.name, image: bySku(s)?.image })),
  });
};
