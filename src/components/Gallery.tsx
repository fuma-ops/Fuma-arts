import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

export interface Slide {
  src: string; // shown in the gallery
  full?: string; // higher-res version for the zoom view
  alt: string;
  label?: string; // small caption chip
}

/** Product gallery: swipeable main image + thumbnails + full-screen zoom (click / pinch / pan). */
export function Gallery({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const track = useRef<HTMLDivElement>(null);

  const go = (n: number) => {
    const k = (n + slides.length) % slides.length;
    setI(k);
    const el = track.current;
    if (el) el.scrollTo({ left: k * el.clientWidth, behavior: 'smooth' });
  };

  // keep index in sync when the user swipes
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const k = Math.round(el.scrollLeft / el.clientWidth);
    if (k !== i) setI(k);
  };

  return (
    <div>
      <div className="relative group">
        <div
          ref={track}
          onScroll={onScroll}
          className="flex overflow-x-auto snap-x snap-mandatory rounded-2xl bg-stone-100 shadow-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((s, k) => (
            <button
              key={s.src}
              onClick={() => {
                setI(k);
                setOpen(true);
              }}
              className="relative shrink-0 w-full snap-center aspect-[4/5] flex items-center justify-center cursor-zoom-in"
              aria-label={`Zoom: ${s.alt}`}
            >
              <img src={s.src} alt={s.alt} loading={k === 0 ? 'eager' : 'lazy'} className="w-full h-full object-contain" />
              {s.label && (
                <span className="absolute top-3 left-3 bg-white/90 text-[11px] font-semibold px-2.5 py-1 rounded-full">{s.label}</span>
              )}
            </button>
          ))}
        </div>
        {slides.length > 1 && (
          <>
            <button onClick={() => go(i - 1)} aria-label="Previous image" className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow flex items-center justify-center hover:bg-white">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => go(i + 1)} aria-label="Next image" className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow flex items-center justify-center hover:bg-white">
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
        <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 text-white text-[11px] px-2.5 py-1 rounded-full">
          <ZoomIn className="w-3.5 h-3.5" /> {i + 1}/{slides.length} · tap to zoom
        </span>
      </div>

      {slides.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          {slides.map((s, k) => (
            <button
              key={s.src}
              onClick={() => go(k)}
              aria-label={`Show image ${k + 1}`}
              className={`shrink-0 w-16 h-20 rounded-lg overflow-hidden border-2 ${k === i ? 'border-[#ED1C80]' : 'border-transparent opacity-70 hover:opacity-100'}`}
            >
              <img src={s.src} alt="" loading="lazy" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {open && <Lightbox slides={slides} index={i} onIndex={go} onClose={() => setOpen(false)} />}
    </div>
  );
}

function Lightbox({ slides, index, onIndex, onClose }: { slides: Slide[]; index: number; onIndex: (n: number) => void; onClose: () => void }) {
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const s = slides[index];

  useEffect(() => {
    setZoom(false);
  }, [index]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex(index + 1);
      if (e.key === 'ArrowLeft') onIndex(index - 1);
    };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', k);
      document.body.style.overflow = '';
    };
  }, [index, onClose, onIndex]);

  const setFrom = (e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black flex flex-col" role="dialog" aria-modal="true" aria-label="Image zoom">
      <div className="flex items-center justify-between p-3 text-white text-sm">
        <span>
          {index + 1} / {slides.length} {s.label ? `· ${s.label}` : ''}
        </span>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10" aria-label="Close zoom">
          <X className="w-6 h-6" />
        </button>
      </div>
      <div
        className={`flex-1 overflow-hidden flex items-center justify-center touch-pinch-zoom ${zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
        onClick={e => {
          setFrom(e);
          setZoom(z => !z);
        }}
        onMouseMove={e => zoom && setFrom(e)}
      >
        <img
          src={s.full || s.src}
          alt={s.alt}
          className="max-w-full max-h-full object-contain transition-transform duration-200 select-none"
          style={{ transform: zoom ? 'scale(2.5)' : 'none', transformOrigin: origin }}
          draggable={false}
        />
      </div>
      <p className="text-center text-white/60 text-xs pb-2">Click / tap to zoom · move to explore · pinch on mobile</p>
      {slides.length > 1 && (
        <div className="flex justify-center gap-4 pb-4">
          <button onClick={() => onIndex(index - 1)} className="px-4 py-2 rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Previous">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={() => onIndex(index + 1)} className="px-4 py-2 rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Next">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
