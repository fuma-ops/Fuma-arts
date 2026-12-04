import type { Store } from '../data/catalog';

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const r = await fetch(path, {
    ...init,
    credentials: 'same-origin',
    headers: { 'x-admin': '1', ...(init.body && typeof init.body === 'string' ? { 'content-type': 'application/json' } : {}), ...(init.headers || {}) },
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error((data as { error?: string }).error || `Erreur ${r.status}`), { status: r.status });
  return data as T;
}

export interface Order {
  id: string;
  date: string;
  amount: number;
  fee: number;
  net: number;
  currency: string;
  skus: string[];
  email: string | null;
  name: string | null;
  country: string | null;
}

export const api = {
  login: (password: string) => call('/api/admin/login', { method: 'POST', body: JSON.stringify({ password }) }),
  logout: () => call('/api/admin/logout', { method: 'POST' }),
  me: () => call<{ ok: boolean }>('/api/admin/me'),
  store: () => call<Store>('/api/admin/store'),
  saveStore: (s: Store) => call<{ version: number; updatedAt: string }>('/api/admin/store', { method: 'PUT', body: JSON.stringify(s) }),
  orders: () => call<Order[]>('/api/admin/orders'),
  printInfo: (sku: string) => call<{ exists: boolean; size: number }>(`/api/admin/print?sku=${encodeURIComponent(sku)}`),
  putMedia: (key: string, blob: Blob) =>
    call<{ url: string }>(`/api/admin/media?key=${encodeURIComponent(key)}`, { method: 'PUT', body: blob, headers: { 'content-type': blob.type || 'application/octet-stream' } }),
  putPrint: (sku: string, blob: Blob) => call(`/api/admin/print?sku=${encodeURIComponent(sku)}`, { method: 'PUT', body: blob, headers: { 'content-type': 'application/zip' } }),
  putSite: (files: { path: string; type: string; body: string }[], done = false) => call('/api/admin/site', { method: 'PUT', body: JSON.stringify({ files, done }) }),
};

/** Render every public page in the browser with the edited store and upload them (no rebuild needed). */
export async function publishAll(store: Store, onProgress: (done: number, total: number) => void) {
  const [{ buildSite }, shell] = await Promise.all([import('../entry-server'), fetch('/_shell.html', { cache: 'no-store' }).then(r => r.text())]);
  const files = buildSite(shell, store);
  const batch = 12;
  for (let i = 0; i < files.length; i += batch) {
    await api.putSite(files.slice(i, i + batch), i + batch >= files.length);
    onProgress(Math.min(i + batch, files.length), files.length);
  }
  return files.length;
}
