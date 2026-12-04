import { Env, json, paypal, signGrant } from '../lib/server';
import { bySku } from '../../src/data/catalog';

export const handle = async (request: Request, env: Env) => {
  const { orderID } = (await request.json().catch(() => ({}))) as { orderID?: string };
  if (!orderID || !/^[A-Z0-9]{5,40}$/.test(orderID)) return json({ error: 'Invalid order' }, 400);

  let r = await paypal(env, `/v2/checkout/orders/${orderID}/capture`, { method: 'POST' });
  // Already captured (e.g. page refreshed): read the order instead.
  if (!r.ok && r.body?.details?.[0]?.issue === 'ORDER_ALREADY_CAPTURED') {
    r = await paypal(env, `/v2/checkout/orders/${orderID}`);
  }
  if (!r.ok || r.body.status !== 'COMPLETED') return json({ error: 'Payment not completed' }, 402);

  // Trust only what PayPal reports: items + amount actually captured.
  const unit = r.body.purchase_units?.[0];
  let items: { sku: string }[] = unit?.items || [];
  if (!items.length) {
    const full = await paypal(env, `/v2/checkout/orders/${orderID}`);
    items = full.body.purchase_units?.[0]?.items || [];
  }
  const capture = unit?.payments?.captures?.[0];
  const skus = items.map(i => i.sku).filter(s => bySku(s));
  const expected = skus.reduce((s, k) => s + bySku(k)!.price, 0).toFixed(2);
  if (!skus.length || (capture && capture.amount?.value !== expected) || (capture && capture.status !== 'COMPLETED')) {
    return json({ error: 'Payment amount mismatch — contact support' }, 409);
  }
  const token = await signGrant(env, orderID, skus);
  // sales dashboard: one JSON per order (written once)
  const key = `orders/${orderID}.json`;
  if (!(await env.FILES.head(key))) {
    const payer = r.body.payer || {};
    await env.FILES.put(
      key,
      JSON.stringify({
        id: orderID,
        date: capture?.create_time || new Date().toISOString(),
        amount: Number(capture?.amount?.value || expected),
        fee: Number(capture?.seller_receivable_breakdown?.paypal_fee?.value || 0),
        net: Number(capture?.seller_receivable_breakdown?.net_amount?.value || 0),
        currency: capture?.amount?.currency_code || 'USD',
        skus,
        email: payer.email_address || null,
        name: [payer.name?.given_name, payer.name?.surname].filter(Boolean).join(' ') || null,
        country: payer.address?.country_code || null,
      }),
      { httpMetadata: { contentType: 'application/json' } },
    );
  }
  return json({ token, email: r.body.payer?.email_address || null });
};
