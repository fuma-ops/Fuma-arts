import { Env, json, paypal, signGrant } from '../_lib/server';
import { bySku } from '../../src/data/catalog';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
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
  return json({ token, email: r.body.payer?.email_address || null });
};
