import React, { useEffect, useState } from 'react';
import { Header, Footer } from './components/Layout';
import { CartDrawer } from './components/CartDrawer';
import { useLocation } from './lib/router';
import { Home, Shop, ProductPage, NotFound } from './pages/Shop';
import { DownloadPage } from './pages/Download';
import { Faq, Terms, Refunds, Privacy } from './pages/Info';
import { CategoryPage } from './pages/Category';
import { findCategory } from './data/taxonomy';
import { initAnalytics, pageView } from './lib/analytics';
import { ConsentBanner } from './components/ConsentBanner';

export default function App() {
  const { path, search } = useLocation();
  const [cartOpen, setCartOpen] = useState(false);
  const onAdded = () => setCartOpen(true);
  useEffect(() => initAnalytics(), []);
  const first = React.useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = setTimeout(pageView, 50); // after the page title is updated
    return () => clearTimeout(t);
  }, [path, search]);

  let page: React.ReactNode;
  const product = path.match(/^\/p\/([a-z0-9-]+)\/?$/);
  const cat = path.match(/^\/(collections|rooms)\/([a-z0-9-]+)\/?$/);
  if (path === '/') page = <Home onAdded={onAdded} />;
  else if (path === '/shop' || path === '/shop/') page = <Shop search={search} onAdded={onAdded} />;
  else if (product) page = <ProductPage slug={product[1]} onAdded={onAdded} />;
  else if (cat && findCategory(cat[1] === 'collections' ? 'style' : 'room', cat[2]))
    page = <CategoryPage c={findCategory(cat[1] === 'collections' ? 'style' : 'room', cat[2])!} onAdded={onAdded} />;
  else if (path === '/download') page = <DownloadPage search={search} />;
  else if (path === '/faq') page = <Faq />;
  else if (path === '/terms') page = <Terms />;
  else if (path === '/refunds') page = <Refunds />;
  else if (path === '/privacy') page = <Privacy />;
  else page = <NotFound />;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF7FB] text-[#201A24]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-2 focus:bg-white">Skip to content</a>
      <Header onOpenCart={() => setCartOpen(true)} />
      <main id="main" className="flex-grow">{page}</main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <ConsentBanner />
    </div>
  );
}
