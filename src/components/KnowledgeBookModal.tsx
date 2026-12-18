import React from 'react';
import { BookOpen, Lock, X } from 'lucide-react';
import { KNOWLEDGE_CARDS, LIQUID_WASTE_EXAMPLES } from '../data/gameData';
import { PlayerProgress } from '../types/game';
import { BulirMascot } from './BulirMascot';

interface KnowledgeBookModalProps {
  progress: PlayerProgress;
  onClose: () => void;
}

export const KnowledgeBookModal: React.FC<KnowledgeBookModalProps> = ({
  progress,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F3554]/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="knowledge-modal-title"
    >
      <div className="bg-[#FFF9E9] rounded-3xl border-2 border-[#69C9F0] max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="bg-white px-6 py-4 border-b border-[#69C9F0]/35 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-[#1677B8]" />
            <h2 id="knowledge-modal-title" className="font-display text-xl sm:text-2xl font-bold text-[#123552]">
              Buku Pintar IPA · Desa Tirta Harmoni
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Buku IPA"
            className="w-9 h-9 rounded-xl bg-[#FFF9E9] hover:bg-[#69C9F0]/20 flex items-center justify-center text-[#123552] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-[#69C9F0]/40 flex items-center gap-4">
            <BulirMascot mood="happy" size={64} hasCrown={progress.bulirCrownUnlocked} />
            <p className="text-sm text-[#335572] leading-relaxed">
              Setiap selesai bermain bersama <strong>Bulir</strong>, catatan ilmu baru akan terbuka di sini sebagai bekal Penjaga Air!
            </p>
          </div>

          {/* Contoh Limbah Cair Spotlight */}
          <div className="bg-[#F2FAFF] rounded-2xl p-4 border border-[#69C9F0]/50 space-y-2">
            <h3 className="font-display text-base font-bold text-[#1677B8]">
              Contoh Limbah Cair yang Mencemari Sungai:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {LIQUID_WASTE_EXAMPLES.map((ex) => (
                <div key={ex.name} className="bg-white rounded-xl p-3 border border-[#69C9F0]/30">
                  <p className="font-bold text-xs text-[#123552]">{ex.name}</p>
                  <p className="text-[11px] text-[#335572] mt-1 leading-snug">{ex.impact}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {KNOWLEDGE_CARDS.map((card) => {
              const isUnlocked =
                progress.unlockedKnowledge.includes(card.levelId) ||
                progress.levels[card.levelId].completed;

              return (
                <div
                  key={card.levelId}
                  className={`rounded-2xl p-5 border ${
                    isUnlocked
                      ? 'bg-white border-[#69C9F0]/40 shadow-sm'
                      : 'bg-white/60 border-slate-200 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-[#1677B8]">
                      Bab {card.levelId}
                    </span>
                    {!isUnlocked && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                        <Lock className="w-3.5 h-3.5" /> Terbuka di Level {card.levelId}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#123552]">
                    {card.title}
                  </h3>
                  {isUnlocked ? (
                    <div className="mt-2 space-y-2 text-sm text-[#335572]">
                      <p className="leading-relaxed">{card.summary}</p>
                      <p className="bg-[#69C9F0]/15 text-[#123552] font-semibold rounded-xl px-3.5 py-2">
                        Fakta Utama: {card.keyFact}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-1 text-xs text-slate-500">
                      Mainkan Level {card.levelId} bersama Bulir untuk membuka catatan sains ini.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
