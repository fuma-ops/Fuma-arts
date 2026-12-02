import React from 'react';

interface BrandLogoProps {
  className?: string;
  onClick?: () => void;
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', onClick, showTagline = false }) => {
  return (
    <div onClick={onClick} className={`flex items-center gap-2.5 cursor-pointer select-none ${className}`}>
      {/* Flower Icon matching official brand asset */}
      <div className="relative w-9 h-9 md:w-10 md:h-10 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
          {/* 5 petals in brand magenta/pink #ED1C80 */}
          <ellipse cx="50" cy="22" rx="14" ry="20" fill="#ED1C80" />
          <ellipse cx="77" cy="41" rx="14" ry="20" transform="rotate(72 77 41)" fill="#ED1C80" />
          <ellipse cx="67" cy="74" rx="14" ry="20" transform="rotate(144 67 74)" fill="#ED1C80" />
          <ellipse cx="33" cy="74" rx="14" ry="20" transform="rotate(216 33 74)" fill="#ED1C80" />
          <ellipse cx="23" cy="41" rx="14" ry="20" transform="rotate(288 23 41)" fill="#ED1C80" />
          {/* Center in bright yellow #FFC04D */}
          <circle cx="50" cy="50" r="14" fill="#FFC04D" />
        </svg>
      </div>

      {/* Brand Text Lockup */}
      <div className="flex flex-col items-start leading-none">
        <span className="font-script text-2xl md:text-3xl text-[#ED1C80] font-normal tracking-wide">
          Fuma Arts
        </span>
        <div className="mt-0.5">
          <span className="inline-block bg-[#ED1C80] text-white text-[9px] uppercase tracking-wider font-extrabold px-3 py-0.5 rounded-full shadow-sm">
            Wall Arts
          </span>
        </div>
        {showTagline && (
          <span className="text-[11px] text-stone-600 italic mt-1 font-serif-display">
            Colorful & Modern Art Prints for Every Space ✦
          </span>
        )}
      </div>
    </div>
  );
};
