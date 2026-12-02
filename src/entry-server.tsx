// Build-time pre-renderer: returns the HTML of a route so search engines get full content.
import { renderToString } from 'react-dom/server';
import App from './App';

export { ALL_PRODUCTS, SITE_URL, SITE_NAME } from './data/catalog';
export { CATEGORIES, categoryPath, productHeadline, tagsOf } from './data/taxonomy';

export function render(url: string) {
  globalThis.__SSR_URL__ = url;
  return renderToString(<App />);
}
