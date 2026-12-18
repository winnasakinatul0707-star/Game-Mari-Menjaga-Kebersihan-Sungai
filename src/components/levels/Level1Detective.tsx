import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Coins,
  Heart,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { BACKDROP_IMAGES, LEVEL_LIST, POLLUTION_CLUES } from '../../data/gameData';
import { BulirMood, PollutionClue } from '../../types/game';
import { sound } from '../../utils/sound';
import { BulirDialog, BulirMascot } from '../BulirMascot';
import { CartoonTrashGraphic } from '../CartoonItems';
import { LevelCompleteBanner } from '../LevelCompleteBanner';
import { MissionGuideCard } from '../MissionGuideCard';

interface Level1Props {
  lives: number;
  coins: number;
  hasCrown?: boolean;
  onLoseLife: () => void;
  onRefillLives: (costCoins: number) => void;
  onEarnCoins: (amount: number) => void;
  onComplete: (score: number, stars: number) => void;
  onExit: () => void;
}

const LEVEL_META = LEVEL_LIST[0];

export const Level1Detective: React.FC<Level1Props> = ({
  lives,
  coins,
  hasCrown = false,
  onLoseLife,
  onRefillLives,
  onEarnCoins,
  onComplete,
  onExit,
}) => {
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [activeClue, setActiveClue] = useState<PollutionClue | null>(null);
  const [bulirX, setBulirX] = useState(12);
  const [bulirY, setBulirY] = useState(82);
  const [isJumping, setIsJumping] = useState(false);

  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);
  const [coinsEarned, setCoinsEarned] = useState(0);
  const [bulirMood, setBulirMood] = useState<BulirMood>('detective');
  const [bulirMsg, setBulirMsg] = useState(
    'Ayo gerakkan aku melompat ke arah sampah dan limbah cair di sungai, lalu jawab pertanyaannya!'
  );
  const [bulirHint, setBulirHint] = useState<string | undefined>(
    'Klik langsung gambar sampah/limbah di sungai, atau gerakkan Bulir pakai tombol panah!'
  );
  const [finished, setFinished] = useState(false);

  const triggerJump = () => {
    setIsJumping(true);
    sound.playPop();
    setTimeout(() => setIsJumping(false), 380);
  };

  // Move Bulir directly to a clue and pick it up for questioning
  const handleSelectHotspot = (clue: PollutionClue) => {
    if (lives <= 0) return;
    setBulirX(clue.x);
    setBulirY(Math.min(84, clue.y + 8));
    triggerJump();
    setActiveClue(clue);

    if (foundIds.includes(clue.id)) {
      setBulirMood('happy');
      setBulirMsg(`Bulir sudah mencatat "${clue.name}" (${clue.category}). Cari yang lain ya!`);
      return;
    }

    setBulirMood('thinking');
    setBulirMsg(
      `Bulir berhasil menangkap "${clue.name}"! Ayo jawab pertanyaan di sebelah kanan untuk membersihkannya!`
    );
    setBulirHint(clue.bulirTip);
  };

  // Keyboard movement support for Bulir in the river
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished || lives <= 0) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setBulirX((x) => Math.max(8, x - 8));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setBulirX((x) => Math.min(92, x + 8));
      } else if (e.key === ' ' || e.key === 'ArrowUp') {
        e.preventDefault();
        triggerJump();
        // Check if Bulir is close to an unfound clue
        const nearby = POLLUTION_CLUES.find(
          (c) => !foundIds.includes(c.id) && Math.abs(c.x - bulirX) <= 14
        );
        if (nearby) {
          handleSelectHotspot(nearby);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleRequestHint = () => {
    sound.playPop();
    const unfound = POLLUTION_CLUES.find((c) => !foundIds.includes(c.id));
    if (activeClue && !foundIds.includes(activeClue.id)) {
      setBulirMood('thinking');
      setBulirHint(activeClue.bulirTip);
    } else if (unfound) {
      setBulirMood('detective');
      setBulirHint(`Coba arahkan Bulir ke "${unfound.name}" di sungai!`);
    }
  };

  const handleAnswerQuiz = (chosenIdx: number) => {
    if (!activeClue || foundIds.includes(activeClue.id) || lives <= 0) return;

    if (chosenIdx === activeClue.correctOptionIndex) {
      sound.playSuccess();
      triggerJump();
      const nextFound = [...foundIds, activeClue.id];
      const nextScore = score + 45;
      setFoundIds(nextFound);
      setScore(nextScore);
      setCoinsEarned((c) => c + 10);
      onEarnCoins(10);

      setBulirMood('excited');
      setBulirMsg(`Benar sekali! ${activeClue.scienceFact} (+10 Koin Desa)`);
      setBulirHint(
        nextFound.length < POLLUTION_CLUES.length
          ? `Hebat! Tinggal ${POLLUTION_CLUES.length - nextFound.length} pencemar lagi!`
          : undefined
      );

      if (nextFound.length === POLLUTION_CLUES.length) {
        sound.playFanfare();
        const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
        const bonus = Math.max(0, 50 - mistakes * 10);
        const finalScore = nextScore + bonus;
        setScore(finalScore);
        setTimeout(() => {
          setFinished(true);
          onComplete(finalScore, stars);
        }, 650);
      }
    } else {
      sound.playError();
      onLoseLife();
      setMistakes((m) => m + 1);
      setBulirMood('worried');
      setBulirMsg(
        'Ups, jawaban kurang tepat (-1 Nyawa ❤️)! Baca petunjuk Bulir di bawah ini lalu coba lagi.'
      );
      setBulirHint(activeClue.bulirTip);
    }
  };

  const handleReset = () => {
    sound.playClick();
    setFoundIds([]);
    setActiveClue(null);
    setBulirX(12);
    setBulirY(82);
    setMistakes(0);
    setScore(0);
    setCoinsEarned(0);
    setBulirMood('detective');
    setBulirMsg('Ayo gerakkan Bulir mengambil 5 sampah & limbah cair di sungai!');
    setBulirHint('Klik sampah di sungai atau tekan tombol Kiri/Lompat/Kanan.');
    setFinished(false);
  };

  const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;

  if (finished) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-8">
        <LevelCompleteBanner
          levelId={1}
          score={score}
          stars={stars}
          coinsEarned={coinsEarned + 20}
          summaryText="Hebat! Kamu dan Bulir sudah membersihkan 5 sampah & limbah cair di sungai sambil menjawab semua soal!"
          onReplay={handleReset}
          onBackToMap={onExit}
        />
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onExit();
          }}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1677B8] hover:text-[#0f5787] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Peta</span>
        </button>

        <div className="flex items-center gap-4 text-sm font-bold text-[#123552]">
          <span>Level 1 · {LEVEL_META.roleTitle}</span>
          <span aria-hidden="true" className="text-[#69C9F0]">·</span>
          <span className="font-mono-num text-[#1677B8]">
            Terambil: {foundIds.length}/{POLLUTION_CLUES.length}
          </span>
          <span aria-hidden="true" className="text-[#69C9F0]">·</span>
          <span className="font-mono-num">Skor: {score}</span>
        </div>
      </div>

      <MissionGuideCard steps={LEVEL_META.missionSteps} />

      <BulirDialog
        mood={bulirMood}
        hasCrown={hasCrown}
        speakerTitle="Bulir · Sahabat Sungai"
        message={bulirMsg}
        hint={bulirHint}
        onRequestHint={handleRequestHint}
      />

      {/* Out of Lives Warning Overlay Banner */}
      {lives <= 0 && (
        <div className="bg-red-50 border-2 border-red-400 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Heart className="w-7 h-7 text-red-500 fill-red-500 shrink-0" />
            <div>
              <p className="font-display text-lg font-bold text-red-800">
                Nyawa Bulir Habis!
              </p>
              <p className="text-xs sm:text-sm text-red-700">
                Isi ulang 3 Nyawa memakai 20 Koin Desa atau ulangi misi dari awal.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={coins < 20}
              onClick={() => {
                sound.playSuccess();
                onRefillLives(20);
              }}
              className={`btn-game px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 ${
                coins >= 20
                  ? 'bg-[#FFB547] text-[#123552] cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Coins className="w-4 h-4" />
              <span>Isi Nyawa (20 Koin)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onRefillLives(0);
                handleReset();
              }}
              className="btn-game px-4 py-2 rounded-xl bg-white border border-red-300 text-red-700 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulang Misi</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT: Interactive River Action Arena where Bulir Moves & Jumps */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="relative rounded-3xl overflow-hidden border-2 border-[#69C9F0]/50 shadow-lg bg-[#1677B8]/20 min-h-[360px] flex-1">
            <img
              src={BACKDROP_IMAGES.pollutedRiver}
              alt="Sungai Desa Tirta Harmoni yang tercemar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[360px]"
            />
            <div className="absolute inset-0 bg-[#0F3554]/10 pointer-events-none" />

            {/* Floating / Polluting Items in the River */}
            {POLLUTION_CLUES.map((clue) => {
              const isFound = foundIds.includes(clue.id);
              const isSelected = activeClue?.id === clue.id;

              return (
                <button
                  key={clue.id}
                  type="button"
                  onClick={() => handleSelectHotspot(clue)}
                  style={{ left: `${clue.x}%`, top: `${clue.y}%` }}
                  aria-label={`Ambil ${clue.name}`}
                  className="-translate-x-1/2 -translate-y-1/2 absolute group cursor-pointer focus:outline-none flex flex-col items-center z-10"
                >
                  {!isFound && (
                    <span className="absolute inset-1 rounded-full bg-[#FFB547]/55 animate-hotspot-ring pointer-events-none" />
                  )}
                  <div
                    className={`relative p-1.5 rounded-2xl transition-transform duration-150 group-hover:scale-110 ${
                      isSelected
                        ? 'bg-white/95 ring-4 ring-[#FFB547] shadow-xl scale-105'
                        : isFound
                        ? 'bg-[#79C96B]/85 ring-2 ring-white shadow-md opacity-80'
                        : 'bg-white/80 hover:bg-white ring-2 ring-[#FFB547] shadow-lg'
                    }`}
                  >
                    <CartoonTrashGraphic id={clue.id} size={68} />
                    {isFound && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#79C96B] border-2 border-white text-white flex items-center justify-center shadow">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <span className="mt-1 px-2 py-0.5 rounded-lg bg-white/95 text-[10px] font-bold text-[#123552] shadow whitespace-nowrap">
                    {isFound ? `${clue.category} ✓` : clue.name}
                  </span>
                </button>
              );
            })}

            {/* Playable Bulir Character on the River */}
            <div
              style={{ left: `${bulirX}%`, top: `${bulirY}%` }}
              className="-translate-x-1/2 -translate-y-1/2 absolute z-20 transition-all duration-300 pointer-events-none flex flex-col items-center"
            >
              <BulirMascot
                mood={bulirMood}
                size={76}
                jumping={isJumping}
                hasCrown={hasCrown}
              />
              <span className="px-2 py-0.5 rounded-full bg-[#1677B8] text-white text-[10px] font-bold shadow -mt-1">
                Bulir
              </span>
            </div>
          </div>

          {/* Gamepad Controls for Bulir */}
          <div className="bg-white rounded-2xl border border-[#69C9F0]/45 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#335572]">
              Kontrol Bulir di Sungai (atau klik sampah langsung):
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setBulirX((x) => Math.max(8, x - 12));
                }}
                className="btn-game px-3 py-2 rounded-xl bg-[#FFF9E9] border border-[#69C9F0] text-xs font-bold text-[#123552] inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Kiri
              </button>
              <button
                type="button"
                onClick={() => {
                  triggerJump();
                  const nearby = POLLUTION_CLUES.find(
                    (c) => !foundIds.includes(c.id) && Math.abs(c.x - bulirX) <= 16
                  );
                  if (nearby) handleSelectHotspot(nearby);
                }}
                className="btn-game px-4 py-2 rounded-xl bg-[#FFB547] hover:bg-[#f2a431] text-xs font-bold text-[#123552] shadow-[0_2px_0_#c9831e] inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" /> Lompat & Ambil!
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setBulirX((x) => Math.min(92, x + 12));
                }}
                className="btn-game px-3 py-2 rounded-xl bg-[#FFF9E9] border border-[#69C9F0] text-xs font-bold text-[#123552] inline-flex items-center gap-1 cursor-pointer"
              >
                Kanan <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: Action Quiz + Water Detector Panel */}
        <div className="lg:col-span-5 bg-white rounded-3xl border-2 border-[#69C9F0]/45 p-5 shadow-md flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#69C9F0]/25 pb-3">
              <div>
                <p className="text-xs font-bold text-[#1677B8]">Misi Sambil Menjawab</p>
                <h2 className="font-display text-xl font-bold text-[#123552]">
                  Tantangan Detektif Bulir
                </h2>
              </div>
              <Sparkles className="w-6 h-6 text-[#FFB547]" />
            </div>

            {!activeClue ? (
              <div className="py-10 text-center space-y-2 bg-[#FFF9E9] rounded-2xl p-4 border border-[#69C9F0]/30">
                <p className="font-display text-lg font-bold text-[#123552]">
                  Arahkan Bulir ke Sampah!
                </p>
                <p className="text-sm text-[#335572]">
                  Klik salah satu gambar sampah atau limbah cair di sungai sebelah kiri agar Bulir melompat mengambilnya.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-[#FFF9E9] rounded-2xl p-4 border border-[#69C9F0]/35 space-y-3">
                  <div className="flex items-center gap-3">
                    <CartoonTrashGraphic id={activeClue.id} size={52} className="shrink-0" />
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-[#123552]">
                        {activeClue.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#1677B8]">
                        Kotor: {activeClue.dirtyPercent}% · Bau: {activeClue.odor}
                      </p>
                    </div>
                  </div>
                </div>

                {!foundIds.includes(activeClue.id) ? (
                  <div className="space-y-2.5">
                    <p className="text-sm font-bold text-[#123552] leading-snug">
                      {activeClue.quizQuestion}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {activeClue.quizOptions.map((opt, idx) => (
                        <button
                          key={opt}
                          type="button"
                          disabled={lives <= 0}
                          onClick={() => handleAnswerQuiz(idx)}
                          className="btn-game w-full text-left px-4 py-3 rounded-xl bg-[#69C9F0]/15 hover:bg-[#69C9F0]/30 border-2 border-[#69C9F0]/45 font-bold text-xs sm:text-sm text-[#123552] cursor-pointer"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#79C96B]/15 border border-[#79C96B]/50 rounded-2xl p-4 text-sm text-[#123552] space-y-1">
                    <p className="font-bold text-[#4c9140]">
                      Kategori: {activeClue.category} ✓
                    </p>
                    <p className="leading-snug">{activeClue.scienceFact}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#69C9F0]/25">
            <p className="text-xs font-bold text-[#335572] mb-2">
              Sisa Pencemar di Sungai: {POLLUTION_CLUES.length - foundIds.length} benda
            </p>
            <div className="grid grid-cols-5 gap-1.5">
              {POLLUTION_CLUES.map((c) => {
                const done = foundIds.includes(c.id);
                return (
                  <div
                    key={c.id}
                    className={`h-2.5 rounded-full transition-colors ${
                      done ? 'bg-[#79C96B]' : 'bg-[#E3F2FA]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
