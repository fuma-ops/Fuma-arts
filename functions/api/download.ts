import { Env, verifyGrant } from '../_lib/server';
import { bySku } from '../../src/data/catalog';

// GET /api/download?t=TOKEN&sku=SKU -> streams prints/<SKU>.zip from the private R2 bucket
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const url = new URL(request.url);
  const sku = url.searchParams.get('sku') || '';
  const g = await verifyGrant(env, url.searchParams.get('t'));
  if (!g || !g.s.includes(sku)) return new Response('Link invalid or expired', { status: 403 });
  const obj = await env.FILES.get(`prints/${sku}.zip`);
  if (!obj) return new Response('File not found — please contact support', { status: 404 });
  const name = `${bySku(sku)?.slug || sku}-wall-arts-by-fuma.zip`;
  return new Response(obj.body, {
    headers: {
      'content-type': 'application/zip',
      'content-disposition': `attachment; filename="${name}"`,
      'content-length': String(obj.size),
      'cache-control': 'private, no-store',
    },
  });
};
