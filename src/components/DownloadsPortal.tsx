import React from 'react';
import { CartItem } from './CartDrawer';
import { PosterVisual } from './PosterVisual';
import { Download, ShieldCheck, CheckCircle2, Sparkles, FileText, ArrowRight } from 'lucide-react';

interface PurchasedOrder {
  orderId: string;
  name: string;
  email: string;
  items: CartItem[];
  date: string;
}

interface DownloadsPortalProps {
  purchases: PurchasedOrder[];
  onExploreMore: () => void;
}

export const DownloadsPortal: React.FC<DownloadsPortalProps> = ({ purchases, onExploreMore }) => {
  const handleDownloadFile = (item: CartItem, orderId: string) => {
    const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="3360" viewBox="0 0 400 560"><rect width="400" height="560" fill="#FFF7FB"/><text x="200" y="50" font-family="serif" font-size="20" text-anchor="middle" fill="#ED1C80">Fuma Arts - ${item.product.title}</text><text x="200" y="80" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#555">300 DPI Certified Master - Ratio: ${item.ratio}</text></svg>`;
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fuma-arts-${item.product.title.toLowerCase().replace(/\s+/g, '-')}-${item.ratio.replace(/\s+/g, '-')}-300DPI.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-1.5 bg-pink-50 text-[#ED1C80] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
          <Download className="w-3.5 h-3.5" />
          <span>Instant Download Delivery</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-serif-display font-bold text-stone-900">
          Your Digital Art Downloads
        </h1>
        <p className="text-stone-600 mt-3 text-sm leading-relaxed">
          Access and re-download your purchased high-resolution 300 DPI master print files anytime. Certified formats ready for home printing or professional frame shops.
        </p>
      </div>

      {purchases.length === 0 ? (
        <div className="max-w-md mx-auto bg-white p-10 rounded-3xl border border-[#FFD5EA] text-center shadow-xs">
          <div className="w-16 h-16 bg-pink-50 text-[#ED1C80] rounded-full flex items-center justify-center mx-auto mb-4 border border-pink-100">
            <Download className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-serif-display font-bold text-stone-900">No Downloads Found Yet</h3>
          <p className="text-stone-500 text-xs mt-1 mb-6 leading-relaxed">
            Once you order from our collections, your 300 DPI high-resolution master files and printing guides will appear right here for instant access.
          </p>
          <button
            onClick={onExploreMore}
            className="px-8 py-3.5 bg-[#ED1C80] hover:bg-[#d41570] text-white rounded-full text-xs font-semibold transition-all shadow-md flex items-center justify-center gap-2 mx-auto"
          >
            <span>Explore Wall Arts</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {purchases.map((order, orderIdx) => (
            <div key={orderIdx} className="bg-white rounded-3xl border border-[#FFD5EA] shadow-xs overflow-hidden p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-stone-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold bg-pink-50 text-[#ED1C80] px-3 py-1 rounded-full border border-pink-100">
                      Order #{order.orderId}
                    </span>
                    <span className="text-xs text-stone-500">{order.date}</span>
                  </div>
                  <h3 className="text-base font-bold text-stone-900 mt-2">
                    Delivered to {order.name} ({order.email})
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Personal Non-Commercial License Active</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {order.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="p-4 rounded-2xl bg-[#FFF7FB] border border-[#FFD5EA] flex flex-col justify-between">
                    <div className="flex gap-4">
                      <div className="w-20 aspect-[3/4] rounded-xl overflow-hidden bg-white shrink-0 border border-stone-200 p-1">
                        <PosterVisual svgType={item.product.imageSvgType} className="w-full h-full object-cover rounded" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-stone-900 leading-tight">{item.product.title}</h4>
                        <p className="text-xs text-stone-500 mt-1">{item.ratio}</p>
                        <p className="text-xs font-bold text-[#ED1C80] mt-2">300 DPI Certified Master</p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#FFD5EA]">
                      <button
                        onClick={() => handleDownloadFile(item, order.orderId)}
                        className="w-full py-3 bg-[#ED1C80] hover:bg-[#d41570] text-white rounded-full text-xs font-semibold transition-all flex items-center justify-center gap-2 shadow-sm"
                      >
                        <Download className="w-4 h-4" />
                        Download 300 DPI Master (.SVG/.PNG)
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
