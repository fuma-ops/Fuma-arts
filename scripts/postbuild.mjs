// Post-build SEO: writes every public page as full pre-rendered HTML (React SSR) with its own <title>,
// meta description, canonical and Open Graph tags, plus sitemap.xml, robots.txt and product-feed.csv.
// The same code (src/lib/publish.ts) runs in the admin when publishing catalog edits.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { buildSite } from '../dist-ssr/entry-server.js';

const dist = new URL('../dist/', import.meta.url);
const shell = readFileSync(new URL('index.html', dist), 'utf8');
writeFileSync(new URL('_shell.html', dist), shell); // template for in-browser publishing
writeFileSync(new URL('_build.json', dist), JSON.stringify({ builtAt: Date.now() }));
const files = buildSite(shell);
for (const f of files) {
  const file = f.path === '/' ? new URL('index.html', dist) : f.path.includes('.') ? new URL(`.${f.path}`, dist) : new URL(`.${f.path}.html`, dist);
  mkdirSync(new URL('./', file), { recursive: true });
  writeFileSync(file, f.body);
}
rmSync(new URL('../dist-ssr/', import.meta.url), { recursive: true, force: true });
console.log(`prerendered ${files.filter(f => f.type.startsWith('text/html')).length} pages + sitemap.xml + robots.txt + product-feed.csv`);
