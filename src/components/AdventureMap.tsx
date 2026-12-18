import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Coins,
  Crown,
  Heart,
  HelpCircle,
  Lock,
  Play,
  Star,
  Users,
} from 'lucide-react';
import { BACKDROP_IMAGES, LEVEL_LIST, MYSTERY_RIDDLE } from '../data/gameData';
import { LevelId, PlayerProgress } from '../types/game';
import { sound } from '../utils/sound';
import { BulirDialog } from './BulirMascot';

interface AdventureMapProps {
  progress: PlayerProgress;
  onSelectLevel: (levelId: LevelId) => void;
  onGoVideo: () => void;
  onOpenCertificate: () => void;
  onSolveMystery: (bonusCoins: number, bonusScore: number) => void;
  onContributeCoop: (costCoins: number, amount: number) => void;
  onBuyLife: (costCoins: number) => void;
  onBuyCrown: (costCoins: number) => void;
}

export const AdventureMap: React.FC<AdventureMapProps> = ({
  progress,
  onSelectLevel,
  onGoVideo,
  onOpenCertificate,
  onSolveMystery,
  onContributeCoop,
  onBuyLife,
  onBuyCrown,
}) => {
  const [mysteryFeedback, setMysteryFeedback] = useState('');

  const completedCount = Object.values(progress.levels).filter((l) => l.completed).length;
  const riverClarity = Math.min(100, 20 + completedCount * 16);

  const isUnlocked = (id: LevelId): boolean => {
    if (id === 1) return progress.videoWatched;
    const prev = (id - 1) as LevelId;
    return progress.levels[prev].completed;
  };

  const nextLevelId: LevelId =
    (LEVEL_LIST.find((l) => !progress.levels[l.id].completed)?.id as LevelId) || 5;

  const getBulirMapMessage = () => {
    if (!progress.videoWatched) {
      return `Halo ${progress.playerName}! Aku Bulir. Sebelum main Level 1, kamu wajib menonton Video Penjelasan dulu ya!`;
    }
    if (completedCount === 0) {
      return `Halo ${progress.playerName}! Aku Bulir. Ayo mulai dari Level 1 untuk membantuku membersihkan sampah & limbah di sungai!`;
    }
    if (completedCount < 5) {
      return `Hebat, ${progress.playerName}! Sungai makin bersih (${riverClarity}%). Ayo lanjut ke Level ${nextLevelId} bersama aku!`;
    }
    return `Hore! Semua 5 misi selesai dan sungai desa kita 100% bersih! Kamu resmi jadi Penjaga Air Sejati!`;
  };

  const handleAnswerMystery = (idx: number) => {
    if (progress.mysterySolved) return;
    if (idx === MYSTERY_RIDDLE.correctIndex) {
      sound.playFanfare();
      setMysteryFeedback(MYSTERY_RIDDLE.explanation);
      onSolveMystery(MYSTERY_RIDDLE.rewardCoins, MYSTERY_RIDDLE.rewardScore);
    } else {
      sound.playError();
      setMysteryFeedback('Belum tepat! Coba baca lagi petunjuknya: bentuknya cair, seperti air sabun cucian!');
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <BulirDialog
        mood={completedCount === 5 ? 'proud' : 'happy'}
        hasCrown={progress.bulirCrownUnlocked}
        speakerTitle="Bulir · Peta Desa Tirta Harmoni"
        message={getBulirMapMessage()}
        hint="Klik angka atau tombol kuning di peta untuk memulai misi."
        actionLabel={
          !progress.videoWatched
            ? 'Tonton Video Dulu'
            : completedCount === 5
            ? 'Lihat Sertifikat'
            : `Main Level ${nextLevelId}`
        }
        onAction={() => {
          sound.playClick();
          if (!progress.videoWatched) {
            onGoVideo();
          } else if (completedCount === 5) {
            onOpenCertificate();
          } else {
            onSelectLevel(nextLevelId);
          }
        }}
      />

      {/* River Cleanliness Progress */}
      <section className="bg-white rounded-2xl border border-[#69C9F0]/40 p-4 sm:p-5 shadow-[0_4px_16px_rgba(22,119,184,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#123552]">
              Kebersihan Sungai Desa Tirta Harmoni
            </h2>
            <p className="text-xs text-[#335572]">
              {completedCount} dari 5 Misi Selesai · Total Skor:{' '}
              <span className="font-mono-num font-bold text-[#1677B8]">{progress.totalScore}</span>
            </p>
          </div>
          <div className="text-right">
            <span className="font-mono-num text-xl font-bold text-[#1677B8]">
              {riverClarity}%
            </span>
            <p className="text-xs font-semibold text-[#335572]">Air Jernih</p>
          </div>
        </div>
        <div className="w-full h-4 rounded-full bg-[#E8F4FA] overflow-hidden border border-[#69C9F0]/40">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${riverClarity}%`,
              background:
                riverClarity >= 80
                  ? 'linear-gradient(90deg, #55CDBB, #79C96B)'
                  : riverClarity >= 50
                  ? 'linear-gradient(90deg, #69C9F0, #55CDBB)'
                  : 'linear-gradient(90deg, #FFB547, #69C9F0)',
            }}
          />
        </div>
      </section>

      {/* Interactive Winding River Adventure Map */}
      <section className="relative rounded-3xl overflow-hidden border-2 border-[#69C9F0]/50 shadow-[0_12px_32px_rgba(22,119,184,0.14)] bg-[#55CDBB]">
        <div className="relative w-full aspect-[16/9] min-h-[340px]">
          <img
            src={completedCount === 5 ? BACKDROP_IMAGES.cleanFinale : BACKDROP_IMAGES.map}
            alt="Peta Petualangan Desa Tirta Harmoni"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F3554]/55 via-transparent to-[#0F3554]/20" />

          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <path
              d="M 16 72 Q 25 54 35 48 T 55 64 T 73 40 T 88 62"
              fill="none"
              stroke="#FFF9E9"
              strokeWidth="1.4"
              strokeDasharray="2.5 2"
              opacity="0.95"
            />
          </svg>

          {LEVEL_LIST.map((lvl) => {
            const state = progress.levels[lvl.id];
            const unlocked = isUnlocked(lvl.id);
            const isCurrent = unlocked && !state.completed;

            return (
              <button
                key={lvl.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  if (!unlocked) return;
                  sound.playPop();
                  onSelectLevel(lvl.id);
                }}
                style={{ left: `${lvl.mapX}%`, top: `${lvl.mapY}%` }}
                className={`-translate-x-1/2 -translate-y-1/2 absolute group flex flex-col items-center focus:outline-none ${
                  unlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-75'
                }`}
              >
                {isCurrent && (
                  <span className="absolute -inset-2 rounded-full bg-[#FFB547]/60 animate-hotspot-ring pointer-events-none" />
                )}
                <div
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-4 font-display font-bold text-lg sm:text-xl shadow-lg transition-transform duration-150 ${
                    unlocked ? 'group-hover:scale-110' : ''
                  } ${
                    state.completed
                      ? 'bg-[#79C96B] border-white text-white'
                      : unlocked
                      ? 'bg-[#FFB547] border-white text-[#123552]'
                      : 'bg-slate-400 border-slate-200 text-white'
                  }`}
                >
                  {state.completed ? (
                    <CheckCircle2 className="w-7 h-7" />
                  ) : unlocked ? (
                    lvl.id
                  ) : (
                    <Lock className="w-5 h-5" />
                  )}
                </div>

                <div className="mt-1.5 px-2.5 py-1 rounded-xl bg-white/95 shadow-md border border-[#69C9F0]/40 text-center max-w-[140px]">
                  <p className="text-[11px] sm:text-xs font-bold text-[#123552] whitespace-nowrap">
                    {lvl.id}. {lvl.roleTitle}
                  </p>
                  {state.completed && (
                    <div className="flex items-center justify-center gap-0.5 mt-0.5">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-3 h-3 ${
                            s <= state.stars
                              ? 'fill-[#FFB547] text-[#FFB547]'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Level Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {LEVEL_LIST.map((lvl) => {
          const state = progress.levels[lvl.id];
          const unlocked = isUnlocked(lvl.id);

          return (
            <div
              key={lvl.id}
              className={`rounded-2xl p-5 border-2 transition-all flex flex-col justify-between gap-4 ${
                unlocked
                  ? 'bg-white border-[#69C9F0]/45 shadow-[0_4px_14px_rgba(22,119,184,0.08)]'
                  : 'bg-white/65 border-slate-200 opacity-80'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#1677B8]">
                    Level {lvl.id} · {lvl.roleTitle}
                  </span>
                  <span className="font-mono-num text-[#335572]">
                    {state.completed ? `${state.bestScore} Poin` : unlocked ? 'Terbuka' : 'Terkunci'}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#123552]">
                  {lvl.missionTitle}
                </h3>
                <p className="text-sm text-[#335572] leading-snug">
                  {lvl.shortDesc}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#69C9F0]/20">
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

                <button
                  type="button"
                  disabled={!unlocked && lvl.id !== 1}
                  onClick={() => {
                    sound.playPop();
                    if (lvl.id === 1 && !progress.videoWatched) {
                      onGoVideo();
                    } else if (unlocked) {
                      onSelectLevel(lvl.id);
                    }
                  }}
                  className={`btn-game inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap ${
                    unlocked
                      ? state.completed
                        ? 'bg-[#55CDBB] hover:bg-[#44bba9] text-[#123552] shadow-[0_3px_0_#319485] cursor-pointer'
                        : 'bg-[#FFB547] hover:bg-[#f2a431] text-[#123552] shadow-[0_3px_0_#c9831e] cursor-pointer'
                      : lvl.id === 1 && !progress.videoWatched
                      ? 'bg-[#69C9F0] hover:bg-[#52b8e0] text-[#123552] shadow-[0_3px_0_#1677B8] cursor-pointer'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {unlocked ? (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>{state.completed ? 'Main Lagi' : 'Mulai Misi'}</span>
                    </>
                  ) : lvl.id === 1 && !progress.videoWatched ? (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Tonton Video Dulu</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Selesaikan Level {lvl.id - 1}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}

        {/* Certificate Card */}
        <div className="rounded-2xl p-5 border-2 border-[#FFB547]/60 bg-gradient-to-br from-[#FFF9E9] to-white flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#B46A0A]">Hadiah Akhir</p>
            <h3 className="font-display text-xl font-bold text-[#123552]">
              Sertifikat Penjaga Air
            </h3>
            <p className="text-sm text-[#335572]">
              {completedCount === 5
                ? 'Selamat! Buka sertifikat resmi Penjaga Air milikmu.'
                : `Selesaikan semua 5 level (${completedCount}/5) untuk membuka sertifikat.`}
            </p>
          </div>
          <button
            type="button"
            disabled={completedCount < 5}
            onClick={() => {
              sound.playFanfare();
              onOpenCertificate();
            }}
            className={`btn-game inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap ${
              completedCount === 5
                ? 'bg-[#79C96B] hover:bg-[#67b859] text-white shadow-[0_3px_0_#4c9140] cursor-pointer'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>{completedCount === 5 ? 'Buka Sertifikat' : 'Belum Terbuka'}</span>
          </button>
        </div>
      </section>

      {/* Village Hub: Mystery + Cooperation + Currency Shop */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* 1. Misi Rahasia (Mystery) */}
        <div className="bg-white rounded-3xl border-2 border-[#8B5CF6]/50 p-5 shadow-md flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7C3AED]">
                <HelpCircle className="w-4 h-4" />
                <span>Misi Rahasia (Teka-Teki)</span>
              </span>
              <span className="font-mono-num text-xs font-bold text-[#B46A0A]">
                +{MYSTERY_RIDDLE.rewardCoins} Koin
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#123552]">
              {MYSTERY_RIDDLE.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#335572] leading-snug">
              {MYSTERY_RIDDLE.clue}
            </p>
          </div>

          {progress.mysterySolved ? (
            <div className="bg-[#79C96B]/15 border border-[#79C96B] rounded-2xl p-3 text-xs font-bold text-[#37702d] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Misteri terpecahkan! Hadiah +40 Koin & Lencana Pemecah Misteri terbuka.</span>
            </div>
          ) : (
            <div className="space-y-2">
              {MYSTERY_RIDDLE.options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswerMystery(idx)}
                  className="btn-game w-full text-left px-3.5 py-2 rounded-xl bg-[#FFF9E9] hover:bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 text-xs sm:text-sm font-bold text-[#123552] cursor-pointer"
                >
                  {opt}
                </button>
              ))}
              {mysteryFeedback && (
                <p className="text-xs font-semibold text-[#945805]">{mysteryFeedback}</p>
              )}
            </div>
          )}
        </div>

        {/* 2. Gotong Royong Desa (Cooperation) */}
        <div className="bg-white rounded-3xl border-2 border-[#55CDBB] p-5 shadow-md flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F8A7B]">
                <Users className="w-4 h-4" />
                <span>Misi Gotong Royong Desa</span>
              </span>
              <span className="font-mono-num text-xs font-bold text-[#1677B8]">
                {progress.coopContributed}/100
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#123552]">
              Taman Saring Air Warga
            </h3>
            <p className="text-xs sm:text-sm text-[#335572] leading-snug">
              Ibu Sari dan Pak Budi sudah menyumbang 40 poin. Ayo gabungkan Koin Desamu bersama mereka untuk mencapai 100!
            </p>
            <div className="w-full h-3 rounded-full bg-[#E8F4FA] overflow-hidden border border-[#55CDBB]/50">
              <div
                className="h-full bg-[#55CDBB] transition-all duration-300"
                style={{ width: `${Math.min(100, progress.coopContributed)}%` }}
              />
            </div>
          </div>

          {progress.coopContributed >= 100 ? (
            <div className="bg-[#79C96B]/15 border border-[#79C96B] rounded-2xl p-3 text-xs font-bold text-[#37702d] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Gotong royong selesai! Taman Saring Air Desa sudah berdiri!</span>
            </div>
          ) : (
            <button
              type="button"
              disabled={progress.coins < 20}
              onClick={() => {
                sound.playSuccess();
                onContributeCoop(20, 20);
              }}
              className={`btn-game w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 ${
                progress.coins >= 20
                  ? 'bg-[#55CDBB] hover:bg-[#42baa8] text-[#123552] shadow-[0_3px_0_#2b9182] cursor-pointer'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Sumbang 20 Koin (+20 Progres & +50 Poin)</span>
            </button>
          )}
        </div>

        {/* 3. Toko Koin Desa (Currency / Privileges) */}
        <div className="bg-white rounded-3xl border-2 border-[#FFB547] p-5 shadow-md flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B46A0A]">
                <Coins className="w-4 h-4 text-[#FFB547]" />
                <span>Toko Koin Desa</span>
              </span>
              <span className="font-mono-num text-xs font-bold text-[#123552]">
                Koinmu: {progress.coins}
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#123552]">
              Tukar Koin Hadiah Istimewa
            </h3>
            <p className="text-xs text-[#335572]">
              Pakai Koin Desa untuk menambah Nyawa ❤️ atau membeli Mahkota untuk Bulir!
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={progress.coins < 20 || progress.lives >= progress.maxLives}
              onClick={() => {
                sound.playPop();
                onBuyLife(20);
              }}
              className={`btn-game w-full px-3.5 py-2.5 rounded-xl border-2 text-xs font-bold flex items-center justify-between ${
                progress.coins >= 20 && progress.lives < progress.maxLives
                  ? 'bg-[#FFF9E9] hover:bg-[#FFB547]/20 border-[#FFB547] text-[#123552] cursor-pointer'
                  : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                <span>Tambah +1 Nyawa ({progress.lives}/{progress.maxLives})</span>
              </span>
              <span className="font-mono-num">20 Koin</span>
            </button>

            <button
              type="button"
              disabled={progress.coins < 50 || progress.bulirCrownUnlocked}
              onClick={() => {
                sound.playFanfare();
                onBuyCrown(50);
              }}
              className={`btn-game w-full px-3.5 py-2.5 rounded-xl border-2 text-xs font-bold flex items-center justify-between ${
                progress.bulirCrownUnlocked
                  ? 'bg-[#79C96B]/15 border-[#79C96B] text-[#37702d] cursor-default'
                  : progress.coins >= 50
                  ? 'bg-[#FFF9E9] hover:bg-[#FFB547]/20 border-[#FFB547] text-[#123552] cursor-pointer'
                  : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Crown className="w-4 h-4 text-[#FFB547]" />
                <span>
                  {progress.bulirCrownUnlocked ? 'Mahkota Bulir Terpasang ✓' : 'Mahkota Emas Bulir'}
                </span>
              </span>
              <span className="font-mono-num">
                {progress.bulirCrownUnlocked ? 'Aktif' : '50 Koin'}
              </span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
