import React, { useCallback, useEffect, useState } from 'react';
import { Award, Crown, Medal, RefreshCw, Star, Trophy, Users, X } from 'lucide-react';
import { LeaderboardEntry, PlayerProgress } from '../types/game';
import { BulirMascot } from './BulirMascot';
import { getUnlockedBadgeIds } from './CartoonBadges';

interface LeaderboardModalProps {
  progress: PlayerProgress;
  localRoster: LeaderboardEntry[];
  onClose: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  progress,
  localRoster,
  onClose,
}) => {
  const [serverEntries, setServerEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const playerStars = Object.values(progress.levels).reduce((sum, l) => sum + l.stars, 0);
  const playerCompleted = Object.values(progress.levels).filter((l) => l.completed).length;
  const playerBadges = getUnlockedBadgeIds(progress).length;

  const fetchLeaderboard = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/leaderboard');
      if (res.ok) {
        const data = (await res.json()) as { entries?: LeaderboardEntry[] };
        if (Array.isArray(data.entries)) {
          setServerEntries(data.entries);
        }
      }
    } catch {
      // Fallback gracefully to local classroom roster
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  // Merge server entries, local classroom roster, and live current student state
  const mergedMap = new Map<string, LeaderboardEntry>();

  for (const entry of localRoster) {
    mergedMap.set(entry.id, { ...entry, isCurrentPlayer: false });
  }
  for (const entry of serverEntries) {
    mergedMap.set(entry.id, { ...entry, isCurrentPlayer: false });
  }

  if (progress.studentId) {
    mergedMap.set(progress.studentId, {
      id: progress.studentId,
      name: progress.playerName,
      score: progress.totalScore,
      stars: playerStars,
      badgesCount: playerBadges,
      completedLevels: playerCompleted,
      hasCrown: progress.bulirCrownUnlocked,
      isCurrentPlayer: true,
    });
  }

  const combined = Array.from(mergedMap.values()).sort(
    (a, b) =>
      b.score - a.score ||
      b.stars - a.stars ||
      (b.badgesCount || 0) - (a.badgesCount || 0)
  );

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
            <div>
              <h2 id="leaderboard-modal-title" className="font-display text-xl sm:text-2xl font-bold text-[#123552]">
                Papan Peringkat Kelas
              </h2>
              <p className="text-xs text-[#335572]">
                Diisi langsung oleh semua siswa yang masuk ke game ini
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchLeaderboard}
              aria-label="Segarkan peringkat"
              className="w-9 h-9 rounded-xl bg-[#FFF9E9] hover:bg-[#69C9F0]/20 flex items-center justify-center text-[#1677B8] cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup Papan Peringkat"
              className="w-9 h-9 rounded-xl bg-[#FFF9E9] hover:bg-[#69C9F0]/20 flex items-center justify-center text-[#123552] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-[#69C9F0]/40 flex items-center gap-4">
            <BulirMascot mood="excited" size={62} hasCrown={progress.bulirCrownUnlocked} />
            <p className="text-sm text-[#335572] leading-snug">
              Setiap siswa yang masuk memakai namanya langsung tercatat di sini! Ayo kumpulkan poin, bintang, dan lencana bersama teman sekelasmu!
            </p>
          </div>

          {combined.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 border border-[#69C9F0]/35 text-center space-y-2">
              <Users className="w-8 h-8 text-[#1677B8] mx-auto" />
              <p className="font-display text-lg font-bold text-[#123552]">
                Belum Ada Siswa Terdaftar
              </p>
              <p className="text-sm text-[#335572]">
                Tulis namamu di halaman awal lalu mulai bermain agar namamu muncul di papan peringkat!
              </p>
            </div>
          ) : (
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
                        <div className="flex items-center gap-1.5">
                          <p className="font-bold text-sm text-[#123552] truncate">
                            {entry.name} {entry.isCurrentPlayer ? '(Kamu)' : ''}
                          </p>
                          {entry.hasCrown && (
                            <Crown className="w-3.5 h-3.5 text-[#FFB547] shrink-0" />
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#335572]">
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-[#FFB547] text-[#FFB547]" />
                            <span className="font-mono-num">{entry.stars}/15</span>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Award className="w-3.5 h-3.5 text-[#1677B8]" />
                            <span className="font-mono-num">{entry.badgesCount ?? 0} Lencana</span>
                          </span>
                        </div>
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

              {combined.length === 1 && (
                <p className="text-xs text-center text-[#335572] pt-2">
                  Baru kamu yang masuk sejauh ini! Saat siswa lain masuk ke game ini, nama dan skor mereka otomatis muncul di sini.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
