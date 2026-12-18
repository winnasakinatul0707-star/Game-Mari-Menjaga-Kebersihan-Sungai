import React from 'react';
import { Award, CheckCircle2, HelpCircle, Lock, Star, Users, X } from 'lucide-react';
import { LEVEL_LIST } from '../data/gameData';
import { PlayerProgress } from '../types/game';
import { BulirMascot } from './BulirMascot';

interface BadgeModalProps {
  progress: PlayerProgress;
  onClose: () => void;
}

export const BadgeModal: React.FC<BadgeModalProps> = ({ progress, onClose }) => {
  const completedCount = Object.values(progress.levels).filter((l) => l.completed).length;
  const totalStars = Object.values(progress.levels).reduce((sum, l) => sum + l.stars, 0);
  const allComplete = completedCount === 5;
  const coopComplete = progress.coopContributed >= 100;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F3554]/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badge-modal-title"
    >
      <div className="bg-[#FFF9E9] rounded-3xl border-2 border-[#FFB547] max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="bg-white px-6 py-4 border-b border-[#69C9F0]/35 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-[#FFB547]" />
            <h2 id="badge-modal-title" className="font-display text-xl sm:text-2xl font-bold text-[#123552]">
              Koleksi Lencana & Sertifikat
            </h2>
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
                <span className="text-[#4c9140]">Sungai 100% Bersih</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LEVEL_LIST.map((lvl) => {
              const state = progress.levels[lvl.id];
              return (
                <div
                  key={lvl.id}
                  className={`rounded-2xl p-4 border-2 flex flex-col items-center text-center gap-2 ${
                    state.completed
                      ? 'bg-white border-[#79C96B] shadow-sm'
                      : 'bg-white/60 border-slate-200 opacity-75'
                  }`}
                >
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center ${
                      state.completed
                        ? 'bg-[#79C96B]/20 text-[#4c9140]'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {state.completed ? (
                      <CheckCircle2 className="w-8 h-8" />
                    ) : (
                      <Lock className="w-6 h-6" />
                    )}
                  </div>
                  <p className="text-xs font-bold text-[#1677B8]">{lvl.roleTitle}</p>
                  <h4 className="font-display text-base font-bold text-[#123552]">
                    {lvl.badgeName}
                  </h4>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= state.stars
                            ? 'fill-[#FFB547] text-[#FFB547]'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs font-mono-num text-[#335572]">
                    {state.completed ? `Skor Terbaik: ${state.bestScore}` : 'Belum terbuka'}
                  </p>
                </div>
              );
            })}

            {/* Special Mystery & Cooperation Badges */}
            <div
              className={`rounded-2xl p-4 border-2 flex flex-col items-center text-center gap-2 ${
                progress.mysterySolved
                  ? 'bg-white border-[#8B5CF6] shadow-sm'
                  : 'bg-white/60 border-slate-200 opacity-75'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center ${
                  progress.mysterySolved
                    ? 'bg-[#8B5CF6]/15 text-[#7C3AED]'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                <HelpCircle className="w-7 h-7" />
              </div>
              <p className="text-xs font-bold text-[#7C3AED]">Misi Rahasia</p>
              <h4 className="font-display text-base font-bold text-[#123552]">
                Pemecah Misteri
              </h4>
              <p className="text-xs text-[#335572]">
                {progress.mysterySolved ? 'Terpecahkan ✓' : 'Cari di Peta Desa'}
              </p>
            </div>

            <div
              className={`rounded-2xl p-4 border-2 flex flex-col items-center text-center gap-2 ${
                coopComplete
                  ? 'bg-white border-[#55CDBB] shadow-sm'
                  : 'bg-white/60 border-slate-200 opacity-75'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center ${
                  coopComplete
                    ? 'bg-[#55CDBB]/20 text-[#1F8A7B]'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                <Users className="w-7 h-7" />
              </div>
              <p className="text-xs font-bold text-[#1F8A7B]">Kerja Sama Desa</p>
              <h4 className="font-display text-base font-bold text-[#123552]">
                Sahabat Gotong Royong
              </h4>
              <p className="text-xs text-[#335572]">
                {coopComplete ? 'Tercapai 100% ✓' : `Progres: ${progress.coopContributed}/100`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
