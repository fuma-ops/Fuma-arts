// Server-side helpers for the Vercel Functions in /api (Node runtime, Web Request/Response API).
import { AwsClient } from 'aws4fetch';
import { bySku, downloadableSkus, CURRENCY } from '../src/data/catalog';

const env = (k: string) => process.env[k] || '';

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const apiBase = () =>
  env('PAYPAL_ENV') === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';

export async function paypal(path: string, init: RequestInit = {}) {
  const tok = await fetch(`${apiBase()}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      authorization: 'Basic ' + btoa(`${env('PAYPAL_CLIENT_ID')}:${env('PAYPAL_CLIENT_SECRET')}`),
      'content-type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });
  if (!tok.ok) throw new Error(`paypal auth ${tok.status}`);
  const { access_token } = (await tok.json()) as { access_token: string };
  const res = await fetch(`${apiBase()}${path}`, {
    ...init,
    headers: { authorization: `Bearer ${access_token}`, 'content-type': 'application/json', ...(init.headers || {}) },
  });
  const body = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, body: body as any };
}

/** Build a PayPal order body from client-sent SKUs, using ONLY server-side prices. */
export function buildOrder(skus: unknown) {
  if (!Array.isArray(skus) || skus.length === 0 || skus.length > 50) return null;
  const unique = [...new Set(skus.map(String))];
  const products = unique.map(bySku);
  if (products.some(p => !p)) return null;
  const items = products.map(p => ({
    name: p!.title.slice(0, 127),
    sku: p!.sku,
    quantity: '1',
    category: 'DIGITAL_GOODS',
    unit_amount: { currency_code: CURRENCY, value: p!.price.toFixed(2) },
  }));
  const total = products.reduce((s, p) => s + p!.price, 0).toFixed(2);
  return {
    intent: 'CAPTURE',
    purchase_units: [
      {
        description: 'Wall Arts by Fuma — digital download',
        amount: { currency_code: CURRENCY, value: total, breakdown: { item_total: { currency_code: CURRENCY, value: total } } },
        items,
      },
    ],
    payment_source: { paypal: { experience_context: { shipping_preference: 'NO_SHIPPING', brand_name: 'Wall Arts by Fuma' } } },
  };
}

// ---- signed, stateless download tokens (HMAC-SHA256) ----
const enc = new TextEncoder();
const b64url = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

async function hmacKey() {
  const secret = env('DOWNLOAD_SECRET');
  if (secret.length < 32) throw new Error('DOWNLOAD_SECRET missing or too short');
  return crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

export interface Grant { o: string; s: string[]; e: number }

export async function signGrant(orderId: string, purchasedSkus: string[], days = 30) {
  const g: Grant = { o: orderId, s: downloadableSkus(purchasedSkus), e: Date.now() + days * 864e5 };
  const payload = b64url(enc.encode(JSON.stringify(g)));
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(), enc.encode(payload));
  return `${payload}.${b64url(sig)}`;
}

export async function verifyGrant(token: string | null): Promise<Grant | null> {
  if (!token) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  try {
    const ok = await crypto.subtle.verify('HMAC', await hmacKey(), unb64url(sig), enc.encode(payload));
    if (!ok) return null;
    const g = JSON.parse(new TextDecoder().decode(unb64url(payload))) as Grant;
    return g.e > Date.now() ? g : null;
  } catch {
    return null;
  }
}

/** Short-lived (5 min) presigned GET URL to a file in the private Cloudflare R2 bucket. */
export async function presignedFileUrl(key: string, filename: string) {
  const r2 = new AwsClient({
    accessKeyId: env('R2_ACCESS_KEY_ID'),
    secretAccessKey: env('R2_SECRET_ACCESS_KEY'),
    service: 's3',
    region: 'auto',
  });
  const url = new URL(`https://${env('R2_ACCOUNT_ID')}.r2.cloudflarestorage.com/${env('R2_BUCKET') || 'wallarts-files'}/${key}`);
  url.searchParams.set('X-Amz-Expires', '300');
  url.searchParams.set('response-content-disposition', `attachment; filename="${filename}"`);
  const signed = await r2.sign(new Request(url, { method: 'GET' }), { aws: { signQuery: true } });
  return signed.url;
}
