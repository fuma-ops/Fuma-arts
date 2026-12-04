// Pre-renderer: returns the HTML of a route so search engines get full content.
// Used at build time (scripts/postbuild.mjs) and by the admin "Publish" button (in the browser).
import { renderToString } from 'react-dom/server';
import App from './App';
import { publishSite } from './lib/publish';
import STORE_JSON from './data/store.json';
import type { Store } from './data/catalog';

export function render(url: string) {
  globalThis.__SSR_URL__ = url;
  try {
    return renderToString(<App />);
  } finally {
    globalThis.__SSR_URL__ = undefined;
  }
}

export const buildSite = (shell: string, store: Store = STORE_JSON as unknown as Store) => publishSite(store, shell, render);
