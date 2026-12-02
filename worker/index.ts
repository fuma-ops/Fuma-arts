// Cloudflare Worker: serves the built storefront (static assets) and the /api/* endpoints.
import type { Env } from './lib/server';
import { handle as createOrder } from './api/create-order';
import { handle as captureOrder } from './api/capture-order';
import { handle as order } from './api/order';
import { handle as download } from './api/download';

type WorkerEnv = Env & { ASSETS: Fetcher };

const ROUTES: Record<string, { method: string; fn: (r: Request, e: Env) => Promise<Response> }> = {
  '/api/create-order': { method: 'POST', fn: createOrder },
  '/api/capture-order': { method: 'POST', fn: captureOrder },
  '/api/order': { method: 'GET', fn: order },
  '/api/download': { method: 'GET', fn: download },
};

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000',
};

function withHeaders(res: Response, extra: Record<string, string> = {}) {
  const r = new Response(res.body, res);
  for (const [k, v] of Object.entries({ ...SECURITY_HEADERS, ...extra })) r.headers.set(k, v);
  return r;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      const route = ROUTES[url.pathname];
      if (!route) return withHeaders(new Response('Not found', { status: 404 }));
      if (request.method !== route.method) return withHeaders(new Response('Method not allowed', { status: 405 }));
      try {
        return withHeaders(await route.fn(request, env), { 'X-Robots-Tag': 'noindex' });
      } catch {
        return withHeaders(new Response(JSON.stringify({ error: 'Server error — please retry' }), { status: 500, headers: { 'content-type': 'application/json' } }));
      }
    }
    const res = await env.ASSETS.fetch(request);
    const extra: Record<string, string> = {};
    if (url.pathname.startsWith('/assets/')) extra['Cache-Control'] = 'public, max-age=31536000, immutable';
    else if (url.pathname.startsWith('/img/')) extra['Cache-Control'] = 'public, max-age=604800';
    if (url.pathname.startsWith('/download')) extra['X-Robots-Tag'] = 'noindex';
    return withHeaders(res, extra);
  },
};
