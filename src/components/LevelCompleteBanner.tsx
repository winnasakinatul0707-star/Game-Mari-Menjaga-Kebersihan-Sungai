import React from 'react';
import { ArrowRight, Coins, RotateCcw, Star } from 'lucide-react';
import { LEVEL_LIST } from '../data/gameData';
import { LevelId } from '../types/game';
import { BulirMascot } from './BulirMascot';

interface LevelCompleteBannerProps {
  levelId: LevelId;
  score: number;
  stars: number;
  coinsEarned?: number;
  summaryText: string;
  onReplay: () => void;
  onBackToMap: () => void;
}

export const LevelCompleteBanner: React.FC<LevelCompleteBannerProps> = ({
  levelId,
  score,
  stars,
  coinsEarned = 25,
  summaryText,
  onReplay,
  onBackToMap,
}) => {
  const meta = LEVEL_LIST.find((l) => l.id === levelId)!;

  return (
    <div className="bg-white rounded-3xl border-4 border-[#79C96B] p-6 sm:p-8 shadow-xl text-center space-y-5 max-w-2xl mx-auto">
      <div className="flex justify-center">
        <BulirMascot mood="proud" size={108} />
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-bold tracking-wider text-[#4c9140]">
          MISI LEVEL {levelId} BERHASIL!
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123552]">
          Lencana {meta.badgeName} Terbuka!
        </h2>
        <p className="text-sm sm:text-base text-[#335572] max-w-lg mx-auto leading-relaxed">
          {summaryText}
        </p>
      </div>

      <div className="flex items-center justify-center gap-2 py-2">
        {[1, 2, 3].map((s) => (
          <Star
            key={s}
            className={`w-10 h-10 transition-transform ${
              s <= stars
                ? 'fill-[#FFB547] text-[#FFB547] scale-110 drop-shadow-sm'
                : 'text-slate-300'
            }`}
          />
        ))}
      </div>

      <div className="bg-[#FFF9E9] rounded-2xl p-4 inline-flex flex-wrap items-center justify-center gap-5 border border-[#69C9F0]/35">
        <div>
          <p className="text-xs text-[#335572]">Skor Misi</p>
          <p className="font-mono-num text-2xl font-bold text-[#1677B8]">{score}</p>
        </div>
        <div className="h-8 w-px bg-[#69C9F0]/40" />
        <div>
          <p className="text-xs text-[#335572]">Hadiah Koin</p>
          <p className="font-mono-num text-xl font-bold text-[#B46A0A] inline-flex items-center gap-1">
            <Coins className="w-5 h-5 text-[#FFB547]" />+{coinsEarned}
          </p>
        </div>
        <div className="h-8 w-px bg-[#69C9F0]/40" />
        <div>
          <p className="text-xs text-[#335572]">Peran Baru</p>
          <p className="font-display text-lg font-bold text-[#123552]">{meta.roleTitle}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onReplay}
          className="btn-game inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFF9E9] border-2 border-[#69C9F0] text-[#1677B8] font-bold text-sm hover:bg-[#69C9F0]/15 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Main Ulang</span>
        </button>
        <button
          type="button"
          onClick={onBackToMap}
          className="btn-game inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#79C96B] hover:bg-[#66b858] text-white font-display font-bold text-base shadow-[0_4px_0_#4c9140] cursor-pointer"
        >
          <span>{levelId < 5 ? 'Lanjut ke Peta Desa' : 'Lihat Hasil Akhir'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
