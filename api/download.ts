import { presignedFileUrl, verifyGrant } from '../lib/server';
import { bySku } from '../src/data/catalog';

// GET /api/download?t=TOKEN&sku=SKU -> 302 to a 5-minute presigned URL on the private R2 bucket.
// (Files are 20-50 MB; Vercel functions can't stream bodies that large, so we redirect.)
export async function GET(request: Request) {
  const url = new URL(request.url);
  const sku = url.searchParams.get('sku') || '';
  const g = await verifyGrant(url.searchParams.get('t'));
  if (!g || !g.s.includes(sku)) return new Response('Link invalid or expired', { status: 403 });
  const name = `${bySku(sku)?.slug || sku}-wall-arts-by-fuma.zip`;
  const target = await presignedFileUrl(`prints/${sku}.zip`, name);
  return new Response(null, { status: 302, headers: { location: target, 'cache-control': 'private, no-store' } });
}
