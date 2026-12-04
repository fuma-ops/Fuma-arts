import { useEffect, useState } from 'react';

declare global {
  // Set by the pre-renderer (entry-server.tsx) so routing works without a browser.
  // eslint-disable-next-line no-var
  var __SSR_URL__: string | undefined;
}

const current = () => {
  if (typeof window === 'undefined' || globalThis.__SSR_URL__) {
    const u = new URL(globalThis.__SSR_URL__ || '/', 'https://x');
    return { path: u.pathname, search: u.search };
  }
  return { path: location.pathname, search: location.search };
};

export function navigate(to: string) {
  if (to === location.pathname + location.search) return;
  history.pushState(null, '', to);
  window.dispatchEvent(new Event('popstate'));
  window.scrollTo(0, 0);
}

export function useLocation() {
  const [loc, setLoc] = useState(current);
  useEffect(() => {
    const on = () => setLoc(current());
    window.addEventListener('popstate', on);
    return () => window.removeEventListener('popstate', on);
  }, []);
  return loc;
}

/** <a> that navigates client-side but stays a real link for SEO / new tabs. */
export function linkProps(href: string) {
  return {
    href,
    onClick: (e: React.MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      navigate(href);
    },
  };
}
