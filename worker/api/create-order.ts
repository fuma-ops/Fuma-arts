import { Env, buildOrder, json, paypal } from '../lib/server';

export const handle = async (request: Request, env: Env) => {
  const { skus } = (await request.json().catch(() => ({}))) as { skus?: unknown };
  const order = buildOrder(skus);
  if (!order) return json({ error: 'Invalid cart' }, 400);
  const r = await paypal(env, '/v2/checkout/orders', { method: 'POST', body: JSON.stringify(order) });
  if (!r.ok) return json({ error: 'Could not create PayPal order' }, 502);
  return json({ id: r.body.id });
};
