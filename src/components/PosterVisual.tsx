import React from 'react';

interface PosterVisualProps {
  svgType: string;
  className?: string;
}

export const PosterVisual: React.FC<PosterVisualProps> = ({ svgType, className = "w-full h-full" }) => {
  switch (svgType) {
    case 'modern-woman':
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#F9BC50] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#ECA248" />
          {/* Subtle sun arc */}
          <circle cx="200" cy="240" r="150" fill="#F4B860" />
          {/* Woman Body */}
          <path d="M 120 560 C 130 450, 170 410, 210 400 C 260 390, 310 420, 360 560 Z" fill="#201A24" />
          {/* Neck */}
          <rect x="200" y="310" width="60" height="100" rx="15" fill="#EAA26A" />
          {/* Face Profile */}
          <path d="M 230 180 C 310 180, 320 280, 270 340 C 230 380, 190 350, 180 300 C 170 240, 180 180, 230 180 Z" fill="#EAA26A" />
          {/* Sleek Hair */}
          <path d="M 140 220 C 140 130, 230 90, 290 130 C 330 160, 340 240, 320 300 C 290 270, 260 210, 210 200 C 170 190, 150 200, 140 220 Z" fill="#201A24" />
          <path d="M 140 220 C 130 320, 150 420, 200 450 C 170 410, 150 330, 150 260 Z" fill="#201A24" />
          {/* Pink Hibiscus Flower behind ear */}
          <circle cx="170" cy="250" r="32" fill="#ED1C80" />
          <circle cx="150" cy="235" r="24" fill="#FF5199" />
          <circle cx="190" cy="235" r="24" fill="#FF5199" />
          <circle cx="155" cy="270" r="24" fill="#ED1C80" />
          <circle cx="185" cy="270" r="24" fill="#ED1C80" />
          <circle cx="170" cy="250" r="10" fill="#FFC04D" />
          {/* Delicate closed eyelid */}
          <path d="M 265 240 Q 285 248 300 240" stroke="#87472A" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 285 285 Q 295 292 305 285" stroke="#C8415F" strokeWidth="5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'botanical-hibiscus':
    case 'botanical':
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#FFF7FB] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#FFF7FB" />
          {/* Monstera / Palm Leaves */}
          <path d="M 120 400 Q 60 250 140 130 Q 220 220 180 370 Z" fill="#225B42" />
          <path d="M 280 400 Q 340 250 260 130 Q 180 220 220 370 Z" fill="#2E7D59" />
          <path d="M 200 460 Q 200 200 200 100" stroke="#16402E" strokeWidth="6" strokeLinecap="round" />
          {/* Flower 1 - Large Vibrant Hibiscus */}
          <g transform="translate(200, 250)">
            <circle cx="-50" cy="-30" r="48" fill="#ED1C80" />
            <circle cx="50" cy="-30" r="48" fill="#ED1C80" />
            <circle cx="-35" cy="50" r="48" fill="#FF5199" />
            <circle cx="35" cy="50" r="48" fill="#FF5199" />
            <circle cx="0" cy="-60" r="48" fill="#FF3377" />
            <circle cx="0" cy="0" r="22" fill="#FFC04D" />
            {/* Stamen */}
            <path d="M 0 0 Q 20 -40 40 -50" stroke="#FFE082" strokeWidth="6" strokeLinecap="round" />
            <circle cx="42" cy="-52" r="7" fill="#E65100" />
          </g>
          {/* Accent small yellow blooms */}
          <circle cx="100" cy="380" r="24" fill="#FFB347" />
          <circle cx="100" cy="380" r="8" fill="#C85A17" />
          <circle cx="300" cy="360" r="24" fill="#FFB347" />
          <circle cx="300" cy="360" r="8" fill="#C85A17" />
        </svg>
      );

    case 'abstract-dunes':
    case 'solar':
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#FFF7FB] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#FFF2F7" />
          {/* Glowing Golden Sun */}
          <circle cx="200" cy="180" r="90" fill="#FFB347" />
          {/* Terracotta and Rose Arches / Dunes */}
          <path d="M -20 360 Q 120 280 260 360 T 420 340 L 420 560 L -20 560 Z" fill="#F07C64" />
          <path d="M -20 420 Q 140 370 280 430 T 420 400 L 420 560 L -20 560 Z" fill="#D94B68" />
          <path d="M -20 480 Q 160 440 300 490 T 420 460 L 420 560 L -20 560 Z" fill="#882852" />
          {/* Boho Arch Outline */}
          <path d="M 80 560 L 80 200 A 120 120 0 0 1 320 200 L 320 560" stroke="#FFD5EA" strokeWidth="6" fill="none" />
        </svg>
      );

    case 'kids-bunny':
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#FFF7FB] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#FFEBF4" />
          {/* Bunny Ears */}
          <ellipse cx="140" cy="160" rx="35" ry="90" fill="#FFFFFF" />
          <ellipse cx="140" cy="160" rx="20" ry="70" fill="#FFB8DA" />
          <ellipse cx="260" cy="160" rx="35" ry="90" fill="#FFFFFF" />
          <ellipse cx="260" cy="160" rx="20" ry="70" fill="#FFB8DA" />
          {/* Bunny Head */}
          <ellipse cx="200" cy="330" rx="120" ry="110" fill="#FFFFFF" />
          {/* Sunglasses or Cute Eyes */}
          <circle cx="160" cy="320" r="14" fill="#201A24" />
          <circle cx="240" cy="320" r="14" fill="#201A24" />
          <circle cx="164" cy="316" r="4" fill="#FFFFFF" />
          <circle cx="244" cy="316" r="4" fill="#FFFFFF" />
          {/* Blush */}
          <circle cx="135" cy="350" r="18" fill="#FF96C5" opacity="0.6" />
          <circle cx="265" cy="350" r="18" fill="#FF96C5" opacity="0.6" />
          {/* Nose & Smile */}
          <ellipse cx="200" cy="345" rx="8" ry="6" fill="#ED1C80" />
          <path d="M 194 353 Q 200 360 206 353" stroke="#201A24" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Little Stars */}
          <text x="70" y="100" fill="#FFC04D" fontSize="30">★</text>
          <text x="310" y="120" fill="#FFC04D" fontSize="24">★</text>
        </svg>
      );

    case 'nursery-rainbow':
    case 'wave':
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#FFF7FB] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#FFF5F9" />
          {/* Rainbow Arches */}
          <g transform="translate(200, 360)">
            <ellipse cx="0" cy="0" rx="170" ry="170" fill="none" stroke="#ED1C80" strokeWidth="26" />
            <ellipse cx="0" cy="0" rx="142" ry="142" fill="none" stroke="#FF8A50" strokeWidth="26" />
            <ellipse cx="0" cy="0" rx="114" ry="114" fill="none" stroke="#FFC04D" strokeWidth="26" />
            <ellipse cx="0" cy="0" rx="86" ry="86" fill="none" stroke="#52B788" strokeWidth="26" />
            <ellipse cx="0" cy="0" rx="58" ry="58" fill="none" stroke="#3A86C8" strokeWidth="26" />
          </g>
          {/* Mask out lower half */}
          <rect x="0" y="360" width="400" height="200" fill="#FFF5F9" />
          {/* Clouds */}
          <circle cx="70" cy="360" r="45" fill="#FFFFFF" />
          <circle cx="115" cy="340" r="40" fill="#FFFFFF" />
          <circle cx="330" cy="360" r="45" fill="#FFFFFF" />
          <circle cx="285" cy="340" r="40" fill="#FFFFFF" />
          {/* Stars */}
          <text x="185" y="130" fill="#FFB347" fontSize="32" textAnchor="middle">✦</text>
          <text x="100" y="180" fill="#FFB347" fontSize="22" textAnchor="middle">★</text>
          <text x="300" y="170" fill="#FFB347" fontSize="26" textAnchor="middle">★</text>
        </svg>
      );

    case 'yellow-wave':
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#FFFDF6] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#FCF9EE" />
          <path d="M 0 100 C 150 40, 250 160, 400 100 L 400 160 C 250 220, 150 100, 0 160 Z" fill="#F59E0B" />
          <path d="M 0 200 C 150 140, 250 260, 400 200 L 400 260 C 250 320, 150 200, 0 260 Z" fill="#FBBF24" />
          <path d="M 0 300 C 150 240, 250 360, 400 300 L 400 360 C 250 420, 150 300, 0 360 Z" fill="#F59E0B" />
          <path d="M 0 400 C 150 340, 250 460, 400 400 L 400 460 C 250 520, 150 400, 0 460 Z" fill="#FBBF24" />
        </svg>
      );

    case 'red-swirl':
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#FFF7FB] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#FFF0F5" />
          <path d="M 200 40 C 320 40, 360 140, 320 220 C 280 300, 120 280, 120 380 C 120 460, 220 500, 280 480" stroke="#DC2626" strokeWidth="32" fill="none" strokeLinecap="round" />
          <path d="M 120 60 C 240 60, 280 140, 240 220 C 200 300, 40 280, 40 380 C 40 460, 140 500, 200 480" stroke="#EF4444" strokeWidth="24" fill="none" strokeLinecap="round" />
          <path d="M 280 80 C 380 100, 400 200, 340 280 C 280 360, 180 380, 180 480" stroke="#B91C1C" strokeWidth="20" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'vase-bouquet':
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#FDFBF7] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#FDFBF7" />
          {/* Striped Blue Vase */}
          <path d="M 140 380 Q 130 500 200 500 Q 270 500 260 380 Z" fill="#1E3A8A" />
          <path d="M 160 380 L 160 500 M 180 380 L 180 500 M 200 380 L 200 500 M 220 380 L 220 500 M 240 380 L 240 500" stroke="#FFFFFF" strokeWidth="6" />
          {/* Stems */}
          <line x1="200" y1="380" x2="140" y2="240" stroke="#15803D" strokeWidth="6" strokeLinecap="round" />
          <line x1="200" y1="380" x2="200" y2="200" stroke="#15803D" strokeWidth="6" strokeLinecap="round" />
          <line x1="200" y1="380" x2="260" y2="230" stroke="#15803D" strokeWidth="6" strokeLinecap="round" />
          {/* Leaves */}
          <ellipse cx="160" cy="300" rx="20" ry="10" transform="rotate(-30 160 300)" fill="#15803D" />
          <ellipse cx="230" cy="310" rx="20" ry="10" transform="rotate(30 230 310)" fill="#15803D" />
          {/* Big Pink Flower */}
          <circle cx="200" cy="180" r="45" fill="#ED1C80" />
          <circle cx="200" cy="180" r="16" fill="#FBBF24" />
          {/* Orange Flowers */}
          <circle cx="140" cy="220" r="35" fill="#F97316" />
          <circle cx="140" cy="220" r="12" fill="#FEF08A" />
          <circle cx="265" cy="210" r="35" fill="#FBBF24" />
          <circle cx="265" cy="210" r="12" fill="#EA580C" />
        </svg>
      );

    case 'midnight':
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#0F172A] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#0F172A" />
          <circle cx="200" cy="220" r="100" fill="#EAB308" opacity="0.9" />
          <path d="M 100 220 A 100 100 0 0 0 300 220 Z" fill="#38BDF8" opacity="0.8" />
          <rect x="120" y="380" width="160" height="12" fill="#F8FAFC" />
          <circle cx="200" cy="90" r="6" fill="#F8FAFC" />
          <circle cx="90" cy="150" r="4" fill="#F8FAFC" />
          <circle cx="310" cy="130" r="5" fill="#F8FAFC" />
        </svg>
      );

    case 'architecture':
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#FFF7FB] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#FAF5F0" />
          <rect x="120" y="120" width="160" height="340" fill="#ED1C80" opacity="0.85" rx="80" />
          <circle cx="200" cy="180" r="50" fill="#FFC04D" />
          <line x1="200" y1="230" x2="200" y2="460" stroke="#201A24" strokeWidth="4" />
        </svg>
      );

    case 'dialogue':
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#FAF8F5] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#FAF8F5" />
          <circle cx="200" cy="220" r="110" fill="none" stroke="#ED1C80" strokeWidth="12" />
          <circle cx="160" cy="300" r="70" fill="#FFB347" opacity="0.75" />
          <path d="M 120 400 L 280 400 L 280 420 L 120 420 Z" fill="#201A24" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 400 560" className={`bg-[#FFF7FB] ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="560" fill="#FFF7FB" />
          <circle cx="200" cy="250" r="90" fill="#ED1C80" opacity="0.8" />
        </svg>
      );
  }
};
