import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
// Pages are pre-rendered at build time (SEO). Hydrate when the HTML matches this URL; otherwise
// (SPA fallback such as /download, or /shop?c=… filters) render from scratch.
const ssr = root.dataset.ssr;
const matches = ssr === location.pathname && (location.pathname !== '/shop' || !location.search);
if (matches && root.hasChildNodes()) hydrateRoot(root, <App />);
else {
  root.textContent = '';
  createRoot(root).render(<App />);
}
