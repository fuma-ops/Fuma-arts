import { useEffect } from 'react';
import { SITE_NAME, SITE_URL } from '../data/catalog';

/** Keeps <title>, description and canonical in sync on client-side navigation. */
export function useSeo(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    const set = (sel: string, attr: string, val: string) => {
      const el = document.head.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };
    set('meta[name="description"]', 'content', description);
    set('link[rel="canonical"]', 'href', SITE_URL + path);
    set('meta[property="og:title"]', 'content', document.title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', SITE_URL + path);
  }, [title, description, path]);
}
