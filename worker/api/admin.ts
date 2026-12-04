// /api/admin/* — everything here requires the admin cookie (except login).
import { Env, json } from '../lib/server';
import { isAdmin, login, logout } from '../lib/auth';
import { loadStore, validStore } from '../lib/store';

const MEDIA_TYPES = /^(image\/(webp|jpeg|png)|application\/octet-stream)$/;

export async function handleAdmin(request: Request, env: Env, path: string): Promise<Response> {
  if (path === '/api/admin/login' && request.method === 'POST') return login(request, env);
  if (path === '/api/admin/logout' && request.method === 'POST') return logout();
  if (!(await isAdmin(request, env))) return json({ error: 'Not signed in' }, 401);
  // CSRF guard on writes: browsers never send this custom header cross-site without CORS approval
  if (request.method !== 'GET' && request.headers.get('x-admin') !== '1') return json({ error: 'Bad request' }, 400);
  const url = new URL(request.url);

  switch (`${request.method} ${path}`) {
    case 'GET /api/admin/me':
      return json({ ok: true });

    case 'GET /api/admin/store':
      return json(await loadStore(env, true));

    case 'PUT /api/admin/store': {
      const s = await request.json().catch(() => null);
      if (!validStore(s)) return json({ error: 'Invalid catalog (check SKUs, slugs and prices)' }, 400);
      s.updatedAt = new Date().toISOString();
      s.version = (s.version || 0) + 1;
      const body = JSON.stringify(s);
      await env.FILES.put(`data/history/${s.updatedAt.replace(/[:.]/g, '-')}.json`, body);
      await env.FILES.put('data/store.json', body, { httpMetadata: { contentType: 'application/json' } });
      await loadStore(env, true);
      return json({ ok: true, version: s.version, updatedAt: s.updatedAt });
    }

    case 'PUT /api/admin/media': {
      // public images: media/<...>.webp|jpg|png
      const key = url.searchParams.get('key') || '';
      const type = request.headers.get('content-type') || '';
      if (!/^media\/[a-z0-9/_.-]{3,200}\.(webp|jpg|png|onnx)$/.test(key) || key.includes('..') || !MEDIA_TYPES.test(type)) return json({ error: 'Bad media key' }, 400);
      await env.FILES.put(key, request.body, { httpMetadata: { contentType: type, cacheControl: 'public, max-age=31536000, immutable' } });
      return json({ ok: true, url: '/' + key });
    }

    case 'PUT /api/admin/print': {
      // paid file: prints/<SKU>.zip (private)
      const sku = url.searchParams.get('sku') || '';
      if (!/^[A-Z0-9-]{3,40}$/.test(sku)) return json({ error: 'Bad SKU' }, 400);
      await env.FILES.put(`prints/${sku}.zip`, request.body, { httpMetadata: { contentType: 'application/zip' } });
      return json({ ok: true });
    }

    case 'GET /api/admin/print': {
      const sku = url.searchParams.get('sku') || '';
      const h = await env.FILES.head(`prints/${sku}.zip`);
      return json({ exists: !!h, size: h?.size || 0 });
    }

    case 'PUT /api/admin/site': {
      // published pages: [{path,type,body}], sent in batches; then {done:true} marks the publish time
      const data = (await request.json().catch(() => null)) as { files?: { path: string; type: string; body: string }[]; done?: boolean } | null;
      if (!data) return json({ error: 'Bad body' }, 400);
      for (const f of data.files || []) {
        if (!/^\/[a-z0-9/_.-]{0,200}$/.test(f.path) || f.path.includes('..')) return json({ error: `Bad path ${f.path}` }, 400);
        await env.FILES.put(siteKey(f.path), f.body, { httpMetadata: { contentType: f.type } });
      }
      if (data.done) await env.FILES.put('site/_meta.json', JSON.stringify({ publishedAt: Date.now() }));
      return json({ ok: true });
    }

    case 'GET /api/admin/orders': {
      const out: unknown[] = [];
      let cursor: string | undefined;
      do {
        const list = await env.FILES.list({ prefix: 'orders/', cursor, limit: 1000 });
        const objs = await Promise.all(list.objects.map(o => env.FILES.get(o.key)));
        for (const o of objs) if (o) out.push(await o.json().catch(() => null));
        cursor = list.truncated ? list.cursor : undefined;
      } while (cursor && out.length < 5000);
      return json(out.filter(Boolean));
    }
  }
  return json({ error: 'Not found' }, 404);
}

export const siteKey = (path: string) => `site${path === '/' ? '/index' : path}`;
