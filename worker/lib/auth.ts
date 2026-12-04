// Admin session: password (Worker secret ADMIN_PASSWORD) -> HttpOnly signed cookie, 7 days.
import type { Env } from './server';

const enc = new TextEncoder();
const COOKIE = 'fuma_admin';
const b64url = (buf: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

async function key(env: Env) {
  // derived from the password: changing ADMIN_PASSWORD logs every session out
  const raw = await crypto.subtle.digest('SHA-256', enc.encode(`fuma-admin:${env.ADMIN_PASSWORD}:${env.DOWNLOAD_SECRET}`));
  return crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function sign(env: Env, payload: string) {
  return b64url(await crypto.subtle.sign('HMAC', await key(env), enc.encode(payload)));
}

function safeEqual(a: string, b: string) {
  const x = enc.encode(a);
  const y = enc.encode(b);
  let d = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) d |= (x[i] || 0) ^ (y[i] || 0);
  return d === 0;
}

const fails = new Map<string, { n: number; until: number }>();

export async function login(request: Request, env: Env) {
  if (!env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 10) {
    return Response.json({ error: 'Admin password not configured (Worker secret ADMIN_PASSWORD, 10+ characters).' }, { status: 503 });
  }
  const ip = request.headers.get('cf-connecting-ip') || 'x';
  const f = fails.get(ip);
  if (f && f.until > Date.now()) return Response.json({ error: 'Too many attempts — wait 10 minutes.' }, { status: 429 });
  const { password } = (await request.json().catch(() => ({}))) as { password?: string };
  if (!password || !safeEqual(password, env.ADMIN_PASSWORD)) {
    const n = (f?.n || 0) + 1;
    fails.set(ip, { n, until: n >= 5 ? Date.now() + 10 * 60_000 : 0 });
    await new Promise(r => setTimeout(r, 800));
    return Response.json({ error: 'Wrong password' }, { status: 401 });
  }
  fails.delete(ip);
  const exp = Date.now() + 7 * 864e5;
  const value = `${exp}.${await sign(env, String(exp))}`;
  return new Response(JSON.stringify({ ok: true }), {
    headers: {
      'content-type': 'application/json',
      'set-cookie': `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${7 * 86400}`,
    },
  });
}

export const logout = () =>
  new Response('{"ok":true}', { headers: { 'content-type': 'application/json', 'set-cookie': `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0` } });

export async function isAdmin(request: Request, env: Env) {
  if (!env.ADMIN_PASSWORD) return false;
  const m = (request.headers.get('cookie') || '').match(new RegExp(`${COOKIE}=([^;]+)`));
  if (!m) return false;
  const [exp, sig] = m[1].split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, await sign(env, exp));
}
