import { Env, json, verifyGrant } from '../_lib/server';
import { bySku } from '../../src/data/catalog';

// GET /api/order?t=TOKEN -> list of downloadable prints for this purchase
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const g = await verifyGrant(env, new URL(request.url).searchParams.get('t'));
  if (!g) return json({ error: 'This download link is invalid or has expired.' }, 403);
  return json({
    order: g.o,
    expires: g.e,
    items: g.s.map(s => ({ sku: s, title: bySku(s)?.title, image: bySku(s)?.image })),
  });
};
