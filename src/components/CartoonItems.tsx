import React from 'react';

interface CartoonGraphicProps {
  id: string;
  size?: number;
  className?: string;
}

export const CartoonTrashGraphic: React.FC<CartoonGraphicProps> = ({
  id,
  size = 76,
  className = '',
}) => {
  switch (id) {
    case 'plastic':
    case 'Botol Plastik':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Crushed plastic bottle + wrapper */}
          <g transform="rotate(-14 40 40)">
            <rect x="27" y="10" width="16" height="8" rx="2" fill="#E63946" stroke="#123552" strokeWidth="2.5" />
            <path
              d="M25 18 L45 18 L49 28 L49 62 Q49 68 42 68 L28 68 Q21 68 21 62 L21 28 Z"
              fill="#A8E6FF"
              stroke="#123552"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <rect x="22" y="34" width="26" height="16" fill="#FFB547" stroke="#123552" strokeWidth="2" />
            <path d="M27 25 L27 58" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          </g>
          {/* Floating red snack wrapper */}
          <path
            d="M44 46 L68 40 L72 60 L48 66 Z"
            fill="#FF6B6B"
            stroke="#123552"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <line x1="53" y1="51" x2="64" y2="48" stroke="#FFF9E9" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'detergent':
    case 'Bungkus Sabun':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Soap foam cloud + soap box */}
          <circle cx="24" cy="48" r="14" fill="#FFFFFF" stroke="#1677B8" strokeWidth="2.5" />
          <circle cx="40" cy="42" r="17" fill="#F0FAFF" stroke="#1677B8" strokeWidth="2.5" />
          <circle cx="56" cy="50" r="13" fill="#FFFFFF" stroke="#1677B8" strokeWidth="2.5" />
          <circle cx="34" cy="57" r="12" fill="#FFFFFF" stroke="#1677B8" strokeWidth="2.5" />
          <circle cx="49" cy="58" r="11" fill="#F0FAFF" stroke="#1677B8" strokeWidth="2.5" />
          {/* Floating bubbles */}
          <circle cx="26" cy="24" r="6" fill="#D9F4FF" stroke="#1677B8" strokeWidth="2" />
          <circle cx="55" cy="22" r="5" fill="#D9F4FF" stroke="#1677B8" strokeWidth="2" />
          <rect x="29" y="34" width="22" height="16" rx="4" fill="#FF8FA3" stroke="#123552" strokeWidth="2.4" />
        </svg>
      );

    case 'factory':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Dark pipe + purple/dark dye splash */}
          <rect x="8" y="16" width="34" height="18" rx="4" fill="#64748B" stroke="#123552" strokeWidth="2.8" />
          <rect x="36" y="13" width="10" height="24" rx="3" fill="#475569" stroke="#123552" strokeWidth="2.8" />
          <path
            d="M44 26 Q58 28 60 44 Q64 56 54 66 Q40 72 28 62 Q22 50 34 40 Z"
            fill="#8B5CF6"
            stroke="#123552"
            strokeWidth="2.6"
          />
          <circle cx="58" cy="60" r="6" fill="#A78BFA" stroke="#123552" strokeWidth="2" />
        </svg>
      );

    case 'mud':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Muddy brown splash pile */}
          <path
            d="M12 58 Q16 32 34 30 Q42 18 54 28 Q70 32 70 58 Q68 68 40 68 Q14 68 12 58 Z"
            fill="#8F623F"
            stroke="#123552"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="52" r="5" fill="#6F4A2D" />
          <circle cx="50" cy="46" r="6" fill="#6F4A2D" />
          <circle cx="42" cy="58" r="4" fill="#B07D54" />
        </svg>
      );

    case 'organic':
    case 'Sisa Sayur':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Banana peel + rotten apple core + leaf */}
          <path
            d="M16 54 Q22 28 40 24 Q58 28 64 54 Q52 46 40 54 Q28 46 16 54 Z"
            fill="#FFD166"
            stroke="#123552"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <rect x="37" y="16" width="6" height="10" rx="2" fill="#8F623F" stroke="#123552" strokeWidth="2" />
          {/* Rotten leaf */}
          <path
            d="M46 54 Q60 40 70 52 Q62 66 46 62 Z"
            fill="#84A942"
            stroke="#123552"
            strokeWidth="2.4"
          />
          {/* Stink wavy lines */}
          <path d="M26 18 Q23 13 26 8" fill="none" stroke="#6B7280" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M52 18 Q49 13 52 8" fill="none" stroke="#6B7280" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'Kaleng Bekas':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          <g transform="rotate(15 40 40)">
            <rect x="24" y="16" width="32" height="48" rx="6" fill="#CBD5E1" stroke="#123552" strokeWidth="2.8" />
            <ellipse cx="40" cy="18" rx="16" ry="5" fill="#E2E8F0" stroke="#123552" strokeWidth="2.5" />
            <rect x="24" y="28" width="32" height="22" fill="#EF4444" stroke="#123552" strokeWidth="2" />
            <line x1="31" y1="36" x2="49" y2="36" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'Sedotan':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Colorful plastic straws */}
          <path d="M16 62 L44 20 L62 16" fill="none" stroke="#123552" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 62 L44 20 L62 16" fill="none" stroke="#FF6B6B" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 66 L54 32 L68 30" fill="none" stroke="#123552" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 66 L54 32 L68 30" fill="none" stroke="#FFB547" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Baterai Bekas':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          <g transform="rotate(-12 40 40)">
            <rect x="33" y="10" width="14" height="6" rx="2" fill="#94A3B8" stroke="#123552" strokeWidth="2.4" />
            <rect x="24" y="16" width="32" height="48" rx="6" fill="#FFB547" stroke="#123552" strokeWidth="2.8" />
            <rect x="24" y="34" width="32" height="30" rx="4" fill="#EF4444" stroke="#123552" strokeWidth="2.4" />
            <path d="M36 25 L44 25 M40 21 L40 29" stroke="#123552" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="40,39 33,50 39,50 37,59 47,47 41,47" fill="#FFF9E9" stroke="#123552" strokeWidth="1.5" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'Ikan Sungai':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Friendly bright orange-teal cartoon river fish */}
          <path d="M56 40 L72 26 L70 54 Z" fill="#FFB547" stroke="#123552" strokeWidth="2.6" strokeLinejoin="round" />
          <ellipse cx="37" cy="40" rx="23" ry="15" fill="#55CDBB" stroke="#123552" strokeWidth="2.8" />
          <path d="M32 25 Q40 13 48 25" fill="#FFB547" stroke="#123552" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="24" cy="36" r="4.2" fill="#FFFFFF" stroke="#123552" strokeWidth="2" />
          <circle cx="23.5" cy="36" r="2" fill="#123552" />
          <path d="M18 44 Q23 47 28 44" fill="none" stroke="#123552" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
};

export const CartoonMaterialGraphic: React.FC<CartoonGraphicProps> = ({
  id,
  size = 54,
  className = '',
}) => {
  switch (id) {
    case 'batu':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M10 44 L16 22 L34 14 L52 24 L54 46 L36 52 L14 50 Z" fill="#8D99AE" stroke="#123552" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M20 26 L34 20 L44 26" fill="none" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'kerikil':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="22" cy="40" rx="11" ry="8" fill="#B59E88" stroke="#123552" strokeWidth="2.4" />
          <ellipse cx="42" cy="42" rx="10" ry="7.5" fill="#9A826C" stroke="#123552" strokeWidth="2.4" />
          <ellipse cx="32" cy="27" rx="10" ry="8" fill="#CCB6A0" stroke="#123552" strokeWidth="2.4" />
        </svg>
      );
    case 'pasir':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M8 48 Q32 16 56 48 Z" fill="#F3D299" stroke="#123552" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="26" cy="40" r="1.8" fill="#B4823A" />
          <circle cx="36" cy="36" r="1.8" fill="#B4823A" />
          <circle cx="32" cy="43" r="1.8" fill="#B4823A" />
        </svg>
      );
    case 'arang':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="12" y="24" width="22" height="24" rx="5" transform="rotate(-12 23 36)" fill="#2B303A" stroke="#123552" strokeWidth="2.4" />
          <rect x="28" y="20" width="22" height="24" rx="5" transform="rotate(14 39 32)" fill="#3D4452" stroke="#123552" strokeWidth="2.4" />
        </svg>
      );
    case 'kapas':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="22" cy="36" r="11" fill="#FFFFFF" stroke="#69C9F0" strokeWidth="2.4" />
          <circle cx="34" cy="28" r="12" fill="#FFFFFF" stroke="#69C9F0" strokeWidth="2.4" />
          <circle cx="43" cy="38" r="10" fill="#FFFFFF" stroke="#69C9F0" strokeWidth="2.4" />
        </svg>
      );
    default:
      return <CartoonTrashGraphic id={id.includes('soap') ? 'detergent' : 'plastic'} size={size} className={className} />;
  }
};
