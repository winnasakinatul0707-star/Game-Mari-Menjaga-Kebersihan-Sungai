import React from 'react';
import { Lightbulb } from 'lucide-react';
import { BulirMood } from '../types/game';

interface BulirMascotProps {
  mood?: BulirMood;
  size?: number;
  className?: string;
  animate?: boolean;
  jumping?: boolean;
  hasCrown?: boolean;
}

export const BulirMascot: React.FC<BulirMascotProps> = ({
  mood = 'happy',
  size = 96,
  className = '',
  animate = true,
  jumping = false,
  hasCrown = false,
}) => {
  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 select-none transition-transform duration-200 ${
        jumping
          ? '-translate-y-7 scale-110'
          : animate
          ? 'animate-aqua-bob'
          : ''
      } ${className}`}
      style={{ width: size, height: size }}
      aria-label={`Maskot Bulir (${mood})`}
    >
      <svg
        viewBox="0 0 120 130"
        className="w-full h-full drop-shadow-[0_6px_10px_rgba(22,119,184,0.22)]"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bulirBodyGrad" x1="25%" y1="10%" x2="75%" y2="95%">
            <stop offset="0%" stopColor="#9CE2FC" />
            <stop offset="48%" stopColor="#69C9F0" />
            <stop offset="100%" stopColor="#1677B8" />
          </linearGradient>
          <linearGradient id="bulirBellyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D9F4FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#69C9F0" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <ellipse cx="60" cy="122" rx={jumping ? 18 : 28} ry="5" fill="#1677B8" opacity="0.18" />

        {mood === 'excited' || mood === 'proud' || jumping ? (
          <>
            <path
              d="M24 72 C11 60, 12 48, 21 48 C27 48, 27 60, 30 68 Z"
              fill="#5AC0EC"
              stroke="#125B8E"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M96 72 C109 60, 108 48, 99 48 C93 48, 93 60, 90 68 Z"
              fill="#5AC0EC"
              stroke="#125B8E"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            <path
              d="M24 74 C13 78, 13 89, 21 90 C27 91, 28 82, 30 78 Z"
              fill="#5AC0EC"
              stroke="#125B8E"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M96 74 C107 78, 107 89, 99 90 C93 91, 92 82, 90 78 Z"
              fill="#5AC0EC"
              stroke="#125B8E"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </>
        )}

        <path
          d="M60 8 C60 8, 21 51, 21 81 C21 103, 38 117, 60 117 C82 117, 99 103, 99 81 C99 51, 60 8, 60 8 Z"
          fill="url(#bulirBodyGrad)"
          stroke="#125B8E"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        <ellipse cx="60" cy="88" rx="25" ry="20" fill="url(#bulirBellyGrad)" />

        <path
          d="M44 35 C37 47, 32 58, 31 68"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.78"
        />
        <circle cx="48" cy="27" r="3" fill="#FFFFFF" opacity="0.88" />

        <ellipse cx="38" cy="82" rx="6" ry="3.6" fill="#FF8FA3" opacity="0.55" />
        <ellipse cx="82" cy="82" rx="6" ry="3.6" fill="#FF8FA3" opacity="0.55" />

        {mood === 'worried' && (
          <>
            <path d="M37 59 Q44 55 49 59" fill="none" stroke="#125B8E" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M71 59 Q76 55 83 59" fill="none" stroke="#125B8E" strokeWidth="2.6" strokeLinecap="round" />
          </>
        )}
        {mood === 'thinking' && (
          <>
            <path d="M38 58 Q44 55 49 58" fill="none" stroke="#125B8E" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M71 56 Q77 52 83 56" fill="none" stroke="#125B8E" strokeWidth="2.6" strokeLinecap="round" />
          </>
        )}

        {mood === 'proud' ? (
          <>
            <path d="M37 70 Q44 62 51 70" fill="none" stroke="#0F3554" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M69 70 Q76 62 83 70" fill="none" stroke="#0F3554" strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="44" cy="70" rx="6.2" ry="7.4" fill="#0F3554" />
            <ellipse cx="76" cy="70" rx="6.2" ry="7.4" fill="#0F3554" />
            <circle cx="46" cy="67.5" r="2.5" fill="#FFFFFF" />
            <circle cx="78" cy="67.5" r="2.5" fill="#FFFFFF" />
            <circle cx="42" cy="73" r="1.2" fill="#FFFFFF" opacity="0.7" />
            <circle cx="74" cy="73" r="1.2" fill="#FFFFFF" opacity="0.7" />
          </>
        )}

        {(mood === 'happy' || mood === 'detective') && (
          <path
            d="M50 84 Q60 93 70 84"
            fill="none"
            stroke="#0F3554"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        )}
        {(mood === 'excited' || mood === 'proud') && (
          <>
            <path
              d="M49 82 Q60 96 71 82 Z"
              fill="#0F3554"
              stroke="#0F3554"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M54 88 Q60 92 66 88" fill="#FF7B9C" />
          </>
        )}
        {mood === 'thinking' && (
          <ellipse cx="62" cy="86" rx="4.2" ry="3.2" fill="#0F3554" />
        )}
        {mood === 'worried' && (
          <path
            d="M51 89 Q60 82 69 89"
            fill="none"
            stroke="#0F3554"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}

        {mood === 'detective' && (
          <g transform="translate(69, 60)">
            <circle cx="7" cy="10" r="12" fill="#E6F8FF" fillOpacity="0.35" stroke="#FFB547" strokeWidth="3.2" />
            <line x1="16" y1="19" x2="25" y2="29" stroke="#C87E1A" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {(mood === 'proud' || hasCrown) && (
          <path
            d="M46 16 L51 6 L60 13 L69 6 L74 16 Z"
            fill="#FFB547"
            stroke="#B46A0A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </div>
  );
};

interface BulirDialogProps {
  mood: BulirMood;
  speakerTitle?: string;
  message: string;
  hint?: string;
  actionLabel?: string;
  onAction?: () => void;
  onRequestHint?: () => void;
  hasCrown?: boolean;
}

export const BulirDialog: React.FC<BulirDialogProps> = ({
  mood,
  speakerTitle = 'Bulir · Sahabat Sungai Desa',
  message,
  hint,
  actionLabel,
  onAction,
  onRequestHint,
  hasCrown = false,
}) => {
  return (
    <div className="bg-white rounded-2xl border-2 border-[#69C9F0]/45 shadow-[0_6px_20px_rgba(22,119,184,0.10)] p-4 flex flex-col sm:flex-row items-center gap-4">
      <BulirMascot mood={mood} size={74} hasCrown={hasCrown} />
      <div className="flex-1 min-w-0 text-center sm:text-left">
        <div className="text-xs font-bold tracking-wide text-[#1677B8] mb-0.5">
          {speakerTitle}
        </div>
        <p className="text-[15px] leading-snug font-semibold text-[#123552]">
          {message}
        </p>
        {hint && (
          <p className="mt-1.5 text-xs font-bold text-[#1677B8] bg-[#69C9F0]/15 rounded-lg px-3 py-1.5 inline-block">
            Petunjuk Bulir: {hint}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {onRequestHint && (
          <button
            type="button"
            onClick={onRequestHint}
            className="btn-game inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 rounded-xl bg-[#FFF9E9] hover:bg-[#FFB547]/25 border-2 border-[#FFB547] text-[#945805] font-bold text-xs sm:text-sm cursor-pointer"
          >
            <Lightbulb className="w-4 h-4 text-[#FFB547]" />
            <span>Minta Petunjuk</span>
          </button>
        )}

        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="btn-game whitespace-nowrap px-4 py-2.5 rounded-xl bg-[#FFB547] hover:bg-[#f3a431] text-[#123552] font-bold text-sm shadow-[0_3px_0_#c9831e] cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
};
