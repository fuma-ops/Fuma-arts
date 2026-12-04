import React from 'react';

export const inputCls = 'w-full border border-stone-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#ED1C80]';

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-stone-600">{label}</span>
      <div className="mt-1">{children}</div>
      {hint && <span className="text-[11px] text-stone-500">{hint}</span>}
    </label>
  );
}

export function Chips({ options, value, onChange }: { options: { key: string; name: string }[]; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map(o => {
        const on = value.includes(o.key);
        return (
          <button
            type="button"
            key={o.key}
            onClick={() => onChange(on ? value.filter(v => v !== o.key) : [...value, o.key])}
            className={`px-2.5 py-1 rounded-full text-xs border ${on ? 'bg-[#ED1C80] border-[#ED1C80] text-white' : 'bg-white border-stone-300 text-stone-700'}`}
          >
            {o.name}
          </button>
        );
      })}
    </div>
  );
}

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white rounded-2xl border border-[#FFD5EA] p-4 ${className}`}>{children}</div>;
}

export const btn = 'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold';
export const btnPrimary = `${btn} bg-[#ED1C80] text-white hover:bg-[#d41570] disabled:bg-stone-300`;
export const btnGhost = `${btn} border border-stone-300 bg-white hover:border-[#ED1C80]`;

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 70);
