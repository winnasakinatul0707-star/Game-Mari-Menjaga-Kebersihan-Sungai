import React from 'react';
import { Award, CheckCircle2, Lock, Star, X } from 'lucide-react';
import { CARTOON_BADGES } from '../data/gameData';
import { PlayerProgress } from '../types/game';
import { BulirMascot } from './BulirMascot';
import { CartoonBadgeGraphic, getUnlockedBadgeIds } from './CartoonBadges';

interface BadgeModalProps {
  progress: PlayerProgress;
  onClose: () => void;
}

export const BadgeModal: React.FC<BadgeModalProps> = ({ progress, onClose }) => {
  const completedCount = Object.values(progress.levels).filter((l) => l.completed).length;
  const totalStars = Object.values(progress.levels).reduce((sum, l) => sum + l.stars, 0);
  const allComplete = completedCount === 5;
  const unlockedIds = getUnlockedBadgeIds(progress);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F3554]/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badge-modal-title"
    >
      <div className="bg-[#FFF9E9] rounded-3xl border-2 border-[#FFB547] max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="bg-white px-6 py-4 border-b border-[#69C9F0]/35 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-[#FFB547]" />
            <div>
              <h2 id="badge-modal-title" className="font-display text-xl sm:text-2xl font-bold text-[#123552]">
                Koleksi Lencana Kartun ({unlockedIds.length}/{CARTOON_BADGES.length})
              </h2>
              <p className="text-xs text-[#335572]">
                Kumpulkan semua 12 lencana bergambar seru selama bertualang bersama Bulir!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Lencana"
            className="w-9 h-9 rounded-xl bg-[#FFF9E9] hover:bg-[#69C9F0]/20 flex items-center justify-center text-[#123552] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {allComplete && (
            <div className="bg-white rounded-3xl border-4 border-[#FFB547] p-6 sm:p-8 text-center space-y-4 shadow-md">
              <div className="flex justify-center">
                <BulirMascot mood="proud" size={88} hasCrown={progress.bulirCrownUnlocked} />
              </div>
              <p className="text-xs font-bold tracking-widest text-[#1677B8]">
                SERTIFIKAT PENGHARGAAN RESMI
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#123552]">
                {progress.playerName}
              </h3>
              <p className="text-sm sm:text-base text-[#335572] max-w-xl mx-auto leading-relaxed">
                Sudah membantu Bulir menyelesaikan semua 5 Misi di Desa Tirta Harmoni dan resmi menjadi{' '}
                <strong className="text-[#1677B8]">PENJAGA AIR SEJATI</strong>!
              </p>
              <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-sm font-bold text-[#123552]">
                <span className="font-mono-num">Total Skor: {progress.totalScore} Poin</span>
                <span aria-hidden="true" className="text-[#69C9F0]">·</span>
                <span className="font-mono-num">Bintang: {totalStars} / 15</span>
                <span aria-hidden="true" className="text-[#69C9F0]">·</span>
                <span className="text-[#4c9140]">
                  Lencana: {unlockedIds.length}/{CARTOON_BADGES.length}
                </span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CARTOON_BADGES.map((badge) => {
              const isUnlocked = unlockedIds.includes(badge.id);
              const lvlState = badge.levelId ? progress.levels[badge.levelId] : null;

              return (
                <div
                  key={badge.id}
                  className={`rounded-2xl p-4 border-2 flex flex-col items-center text-center gap-2 transition-all ${
                    isUnlocked
                      ? 'bg-white border-[#FFB547] shadow-md'
                      : 'bg-white/65 border-slate-200 opacity-80'
                  }`}
                >
                  <div className="relative">
                    <CartoonBadgeGraphic id={badge.id} unlocked={isUnlocked} size={92} />
                    <div
                      className={`absolute -top-1 -right-1 w-7 h-7 rounded-full border-2 border-white flex items-center justify-center shadow ${
                        isUnlocked
                          ? 'bg-[#79C96B] text-white'
                          : 'bg-slate-400 text-white'
                      }`}
                    >
                      {isUnlocked ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </div>

                  <p className="text-[11px] font-bold" style={{ color: badge.accentColor }}>
                    {badge.category}
                  </p>
                  <h4 className="font-display text-base font-bold text-[#123552]">
                    {badge.title}
                  </h4>

                  {lvlState && (
                    <div className="flex items-center gap-1">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${
                            s <= lvlState.stars
                              ? 'fill-[#FFB547] text-[#FFB547]'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-[#335572] leading-snug">
                    {isUnlocked ? (
                      lvlState ? (
                        <span className="font-bold text-[#4c9140]">
                          Terbuka · Skor {lvlState.bestScore} ✓
                        </span>
                      ) : (
                        <span className="font-bold text-[#4c9140]">Lencana Terbuka ✓</span>
                      )
                    ) : (
                      badge.hint
                    )}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
