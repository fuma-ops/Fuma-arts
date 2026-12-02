import { buildOrder, json, paypal } from '../lib/server';

export async function POST(request: Request) {
  const { skus } = (await request.json().catch(() => ({}))) as { skus?: unknown };
  const order = buildOrder(skus);
  if (!order) return json({ error: 'Invalid cart' }, 400);
  try {
    const r = await paypal('/v2/checkout/orders', { method: 'POST', body: JSON.stringify(order) });
    if (!r.ok) return json({ error: 'Could not create PayPal order' }, 502);
    return json({ id: r.body.id });
  } catch {
    return json({ error: 'Payment service unavailable' }, 502);
  }
}
