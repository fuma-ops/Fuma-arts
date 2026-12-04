// Cloudflare Worker: storefront (static build + pages published from /admin), /media (imported images),
// the shop API and the admin API.
import type { Env } from './lib/server';
import { json } from './lib/server';
import { loadStore } from './lib/store';
import { STORE } from '../src/data/catalog';
import { handle as createOrder } from './api/create-order';
import { handle as captureOrder } from './api/capture-order';
import { handle as order } from './api/order';
import { handle as download } from './api/download';
import { handleAdmin, siteKey } from './api/admin';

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

// ---- pages published from the admin override the static build when they are newer ----
let meta = { at: 0, published: 0, built: 0, assets: {} as Record<string, string> };
async function publishState(env: WorkerEnv, origin: string) {
  if (Date.now() - meta.at < 15_000) return meta;
  const [m, shell, build] = await Promise.all([
    env.FILES.get('site/_meta.json').then(o => (o ? o.json<{ publishedAt: number }>() : null)),
    env.ASSETS.fetch(new Request(`${origin}/_shell.html`)).then(r => (r.ok ? r.text() : '')),
    env.ASSETS.fetch(new Request(`${origin}/_build.json`)).then(r => (r.ok ? r.json<{ builtAt: number }>() : null)),
  ]);
  meta = {
    at: Date.now(),
    published: m?.publishedAt || 0,
    built: build?.builtAt || 0,
    // current bundle file per name, e.g. { 'index.js': '/assets/index-AbC.js', 'src.css': '/assets/src-XyZ.css' }
    assets: Object.fromEntries([...shell.matchAll(/\/assets\/([A-Za-z]+)-[\w-]+\.(js|css)/g)].map(m => [`${m[1]}.${m[2]}`, m[0]])),
  };
  return meta;
}

const PAGE = /^\/($|shop$|p\/|collections\/|rooms\/|faq$|terms$|refunds$|privacy$|sitemap\.xml$|product-feed\.csv$|robots\.txt$)/;

async function publishedPage(request: Request, env: WorkerEnv, path: string) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return null;
  const st = await publishState(env, new URL(request.url).origin);
  if (!st.published || st.published < st.built) return null;
  const obj = await env.FILES.get(siteKey(path.replace(/\/$/, '') || '/'));
  if (!obj) return null;
  const type = obj.httpMetadata?.contentType || 'text/html; charset=utf-8';
  let body: BodyInit = obj.body;
  if (type.startsWith('text/html')) {
    // pages keep working after a code deploy: point them at the current JS/CSS bundles
    let html = await obj.text();
    html = html.replace(/\/assets\/([A-Za-z]+)-[\w-]+\.(js|css)/g, (m, n, ext) => st.assets[`${n}.${ext}`] || m);
    body = html;
  }
  return withHeaders(new Response(body, { headers: { 'content-type': type, 'cache-control': 'public, max-age=60' } }));
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path.startsWith('/api/')) {
      try {
        await loadStore(env);
        if (path === '/api/store' && request.method === 'GET') {
          return withHeaders(json(STORE), { 'Cache-Control': 'public, max-age=30' });
        }
        if (path.startsWith('/api/admin/')) return withHeaders(await handleAdmin(request, env, path), { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' });
        const route = ROUTES[path];
        if (!route) return withHeaders(new Response('Not found', { status: 404 }));
        if (request.method !== route.method) return withHeaders(new Response('Method not allowed', { status: 405 }));
        return withHeaders(await route.fn(request, env), { 'X-Robots-Tag': 'noindex' });
      } catch {
        return withHeaders(new Response(JSON.stringify({ error: 'Server error — please retry' }), { status: 500, headers: { 'content-type': 'application/json' } }));
      }
    }

    if (path.startsWith('/media/')) {
      const obj = await env.FILES.get(path.slice(1));
      if (!obj) return withHeaders(new Response('Not found', { status: 404 }));
      return withHeaders(
        new Response(obj.body, {
          headers: { 'content-type': obj.httpMetadata?.contentType || 'application/octet-stream', 'cache-control': 'public, max-age=31536000, immutable', etag: obj.httpEtag },
        }),
      );
    }

    if (path === '/admin' || path.startsWith('/admin/')) {
      const res = await env.ASSETS.fetch(new Request(`${url.origin}/admin.html`));
      return withHeaders(res, { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
    }

    if (PAGE.test(path)) {
      const pub = await publishedPage(request, env, path).catch(() => null);
      if (pub) return pub;
    }

    const res = await env.ASSETS.fetch(request);
    const extra: Record<string, string> = {};
    if (path.startsWith('/assets/')) extra['Cache-Control'] = 'public, max-age=31536000, immutable';
    else if (path.startsWith('/img/')) extra['Cache-Control'] = 'public, max-age=604800';
    if (path.startsWith('/download') || path.startsWith('/_')) extra['X-Robots-Tag'] = 'noindex';
    return withHeaders(res, extra);
  },
};
