import React from 'react';
import { Medal, Star, Trophy, X } from 'lucide-react';
import { PlayerProgress } from '../types/game';
import { BulirMascot } from './BulirMascot';

interface LeaderboardModalProps {
  progress: PlayerProgress;
  onClose: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  progress,
  onClose,
}) => {
  const playerStars = Object.values(progress.levels).reduce((sum, l) => sum + l.stars, 0);

  const combined = [
    ...progress.leaderboard.filter((e) => !e.isCurrentPlayer),
    {
      id: 'current-player',
      name: `${progress.playerName} (Kamu)`,
      score: progress.totalScore,
      stars: playerStars,
      isCurrentPlayer: true,
    },
  ].sort((a, b) => b.score - a.score || b.stars - a.stars);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F3554]/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="leaderboard-modal-title"
    >
      <div className="bg-[#FFF9E9] rounded-3xl border-2 border-[#FFB547] max-w-xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="bg-white px-6 py-4 border-b border-[#69C9F0]/35 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-[#FFB547]" />
            <h2 id="leaderboard-modal-title" className="font-display text-xl sm:text-2xl font-bold text-[#123552]">
              Papan Peringkat Kelas
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Papan Peringkat"
            className="w-9 h-9 rounded-xl bg-[#FFF9E9] hover:bg-[#69C9F0]/20 flex items-center justify-center text-[#123552] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-[#69C9F0]/40 flex items-center gap-4">
            <BulirMascot mood="excited" size={62} hasCrown={progress.bulirCrownUnlocked} />
            <p className="text-sm text-[#335572] leading-snug">
              Ayo kumpulkan poin dan bintang sebanyak-banyaknya untuk naik ke peringkat teratas Penjaga Air!
            </p>
          </div>

          <div className="space-y-2.5">
            {combined.map((entry, idx) => {
              const rank = idx + 1;
              return (
                <div
                  key={entry.id}
                  className={`rounded-2xl px-4 py-3 border-2 flex items-center justify-between gap-3 ${
                    entry.isCurrentPlayer
                      ? 'bg-[#69C9F0]/15 border-[#1677B8] shadow-sm'
                      : 'bg-white border-[#69C9F0]/30'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-full font-display font-bold text-sm flex items-center justify-center shrink-0 ${
                        rank === 1
                          ? 'bg-[#FFB547] text-[#123552]'
                          : rank === 2
                          ? 'bg-slate-200 text-[#123552]'
                          : rank === 3
                          ? 'bg-[#E5A97C] text-white'
                          : 'bg-[#FFF9E9] text-[#335572] border border-[#69C9F0]/40'
                      }`}
                    >
                      {rank <= 3 ? <Medal className="w-4 h-4" /> : rank}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-[#123552] truncate">
                        {entry.name}
                      </p>
                      <p className="text-xs text-[#335572] inline-flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-[#FFB547] text-[#FFB547]" />
                        <span className="font-mono-num">{entry.stars}/15 Bintang</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="font-mono-num text-base font-bold text-[#1677B8]">
                      {entry.score}
                    </p>
                    <p className="text-[10px] font-semibold text-[#335572]">Poin</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
