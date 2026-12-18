import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Coins,
  Heart,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { BACKDROP_IMAGES, LEVEL_LIST, VILLAGE_SCENARIOS } from '../../data/gameData';
import { BulirMood } from '../../types/game';
import { sound } from '../../utils/sound';
import { BulirDialog, BulirMascot } from '../BulirMascot';
import { CartoonTrashGraphic } from '../CartoonItems';
import { LevelCompleteBanner } from '../LevelCompleteBanner';
import { MissionGuideCard } from '../MissionGuideCard';

interface Level5Props {
  lives: number;
  coins: number;
  hasCrown?: boolean;
  onLoseLife: () => void;
  onRefillLives: (costCoins: number) => void;
  onEarnCoins: (amount: number) => void;
  onComplete: (score: number, stars: number) => void;
  onExit: () => void;
}

type TrashCategory = 'Sampah Organik' | 'Sampah Anorganik' | 'Sampah B3' | 'Limbah Cair';

interface TrashDef {
  label: string;
  category: TrashCategory;
  shortTag: string;
}

interface FloatingItem {
  uid: number;
  label: string;
  category?: TrashCategory;
  shortTag?: string;
  isFish: boolean;
  x: number;
  y: number;
  speed: number;
}

interface MiniQuiz {
  prompt: string;
  options: string[];
  correctIdx: number;
}

const TRASH_POOL: TrashDef[] = [
  { label: 'Botol Plastik', category: 'Sampah Anorganik', shortTag: 'Anorganik' },
  { label: 'Sisa Sayur', category: 'Sampah Organik', shortTag: 'Organik' },
  { label: 'Kaleng Bekas', category: 'Sampah Anorganik', shortTag: 'Anorganik' },
  { label: 'Bungkus Sabun', category: 'Limbah Cair', shortTag: 'Limbah Sabun' },
  { label: 'Sedotan', category: 'Sampah Anorganik', shortTag: 'Anorganik' },
  { label: 'Baterai Bekas', category: 'Sampah B3', shortTag: 'B3 Beracun' },
];

const MINI_QUIZZES: MiniQuiz[] = [
  {
    prompt: 'Bulir baru saja mengambil sampah di sungai! Manakah contoh Limbah Cair?',
    options: ['Air bekas sabun cucian & minyak jelantah', 'Botol plastik & sedotan', 'Ranting pohon kering'],
    correctIdx: 0,
  },
  {
    prompt: 'Bagaimana sikap kita jika melihat sampah botol plastik di tepi sungai?',
    options: ['Biarkan hanyut ke laut', 'Pungut & buang ke tempat Sampah Anorganik', 'Bakar di pinggir sungai'],
    correctIdx: 1,
  },
  {
    prompt: 'Mengapa Baterai Bekas termasuk Sampah B3 dan tidak boleh dibuang ke sungai?',
    options: ['Karena rasanya manis', 'Karena mengandung bahan kimia beracun', 'Karena bisa dimakan ikan'],
    correctIdx: 1,
  },
];

const LEVEL_META = LEVEL_LIST[4];

export const Level5Guardian: React.FC<Level5Props> = ({
  lives,
  coins,
  hasCrown = false,
  onLoseLife,
  onRefillLives,
  onEarnCoins,
  onComplete,
  onExit,
}) => {
  const [phase, setPhase] = useState<'CLEANUP' | 'SCENARIOS'>('CLEANUP');
  const [items, setItems] = useState<FloatingItem[]>([]);
  const [trashCollected, setTrashCollected] = useState(0);
  const [bulirX, setBulirX] = useState(50);
  const [isJumping, setIsJumping] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState<MiniQuiz | null>(null);
  const [quizCount, setQuizCount] = useState(0);

  const [categoryCounts, setCategoryCounts] = useState<Record<TrashCategory, number>>({
    'Sampah Organik': 0,
    'Sampah Anorganik': 0,
    'Sampah B3': 0,
    'Limbah Cair': 0,
  });

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [scenarioSolved, setScenarioSolved] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState('');
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [bulirMood, setBulirMood] = useState<BulirMood>('excited');
  const [bulirMsg, setBulirMsg] = useState(
    'Ayo bantu Bulir melompat menangkap 8 sampah di sungai! Setiap 2 sampah, jawab soal cepat ya!'
  );
  const [bulirHint, setBulirHint] = useState<string | undefined>(
    'Klik gambar sampah atau tekan Kiri/Lompat/Kanan agar Bulir melompat mengambilnya. Jangan ambil ikan!'
  );
  const [finished, setFinished] = useState(false);

  const TARGET_TRASH = 8;
  const currentScenario = VILLAGE_SCENARIOS[scenarioIdx];

  const triggerJump = () => {
    setIsJumping(true);
    setTimeout(() => setIsJumping(false), 380);
  };

  const handleRequestHint = () => {
    sound.playPop();
    setBulirMood('thinking');
    if (phase === 'CLEANUP') {
      setBulirHint(
        'Klik sampah (Organik, Anorganik, B3, Limbah Sabun) atau gerakkan Bulir untuk melompat menangkapnya!'
      );
    } else {
      setBulirHint('Pilih cara yang membuat sungai tetap bersih dan hijau tanpa merusak lingkungan!');
    }
  };

  // Drift river items smoothly (pause drifting while mini-quiz is open)
  useEffect(() => {
    if (phase !== 'CLEANUP' || finished) return;

    const initial: FloatingItem[] = Array.from({ length: 6 }).map((_, i) => {
      const isFish = i % 3 === 0;
      const trash = TRASH_POOL[i % TRASH_POOL.length];
      return {
        uid: i + 1,
        label: isFish ? 'Ikan Sungai' : trash.label,
        category: isFish ? undefined : trash.category,
        shortTag: isFish ? undefined : trash.shortTag,
        isFish,
        x: 12 + i * 14,
        y: 26 + (i % 3) * 18,
        speed: 0.36 + (i % 3) * 0.12,
      };
    });
    setItems(initial);

    let nextUid = 10;
    const interval = window.setInterval(() => {
      if (activeQuiz || lives <= 0) return;
      setItems((prev) =>
        prev.map((item) => {
          const nextX = item.x + item.speed;
          if (nextX > 94) {
            nextUid += 1;
            const isFish = nextUid % 3 === 0;
            const trash = TRASH_POOL[nextUid % TRASH_POOL.length];
            return {
              uid: nextUid,
              label: isFish ? 'Ikan Sungai' : trash.label,
              category: isFish ? undefined : trash.category,
              shortTag: isFish ? undefined : trash.shortTag,
              isFish,
              x: 6,
              y: 22 + ((nextUid * 17) % 42),
              speed: 0.36 + (nextUid % 4) * 0.1,
            };
          }
          return { ...item, x: nextX };
        })
      );
    }, 55);

    return () => window.clearInterval(interval);
  }, [phase, finished, activeQuiz, lives]);

  // Keyboard support for Bulir on the river raft
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phase !== 'CLEANUP' || finished || activeQuiz || lives <= 0) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setBulirX((x) => Math.max(8, x - 9));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setBulirX((x) => Math.min(92, x + 9));
      } else if (e.key === ' ' || e.key === 'ArrowUp') {
        e.preventDefault();
        triggerJump();
        const nearest = items.find((it) => Math.abs(it.x - bulirX) <= 16);
        if (nearest) handleTapRiverItem(nearest);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleTapRiverItem = (tapped: FloatingItem) => {
    if (phase !== 'CLEANUP' || activeQuiz || lives <= 0) return;

    setBulirX(tapped.x);
    triggerJump();

    if (tapped.isFish) {
      sound.playError();
      onLoseLife();
      setMistakes((m) => m + 1);
      setScore((s) => Math.max(0, s - 10));
      setBulirMood('worried');
      setBulirMsg('Ups, Bulir menabrak Ikan Sungai (-1 Nyawa ❤️)! Jangan tangkap ikannya ya!');
      return;
    }

    sound.playPop();
    const nextTrash = trashCollected + 1;
    setTrashCollected(nextTrash);
    setScore((s) => s + 25);
    onEarnCoins(5);

    if (tapped.category) {
      const cat = tapped.category;
      setCategoryCounts((prev) => ({ ...prev, [cat]: prev[cat] + 1 }));
    }
    setItems((prev) => prev.filter((it) => it.uid !== tapped.uid));

    setTimeout(() => {
      const trash = TRASH_POOL[nextTrash % TRASH_POOL.length];
      const isFish = nextTrash % 3 === 0;
      setItems((prev) => [
        ...prev,
        {
          uid: Date.now() + Math.random(),
          label: isFish ? 'Ikan Sungai' : trash.label,
          category: isFish ? undefined : trash.category,
          shortTag: isFish ? undefined : trash.shortTag,
          isFish,
          x: 6,
          y: 24 + ((nextTrash * 23) % 40),
          speed: 0.4,
        },
      ]);
    }, 250);

    if (nextTrash >= TARGET_TRASH) {
      sound.playSuccess();
      setBulirMood('proud');
      setBulirMsg(
        'Hebat! Sungai bersih dari sampah! Sekarang bantu warga menjaga kebersihan sungai!'
      );
      setBulirHint('Baca masalah warga lalu pilih solusi terbaik.');
      setPhase('SCENARIOS');
    } else if (nextTrash % 2 === 0 && quizCount < MINI_QUIZZES.length) {
      // Action + Quiz: Bulir pauses briefly holding the trash to ask a quick question!
      setBulirMood('thinking');
      setBulirMsg(`Bulir menangkap ${tapped.label}! Jawab pertanyaan cepat di bawah ini!`);
      setActiveQuiz(MINI_QUIZZES[quizCount]);
    } else {
      setBulirMood('excited');
      setBulirMsg(
        `Hap! Bulir melompat menangkap ${tapped.label} (${tapped.category}) (+5 Koin)!`
      );
    }
  };

  const handleAnswerMiniQuiz = (idx: number) => {
    if (!activeQuiz) return;
    if (idx === activeQuiz.correctIdx) {
      sound.playSuccess();
      triggerJump();
      setScore((s) => s + 30);
      onEarnCoins(10);
      setQuizCount((q) => q + 1);
      setActiveQuiz(null);
      setBulirMood('excited');
      setBulirMsg('Benar sekali (+30 Poin, +10 Koin)! Ayo lanjutkan lompatanmu!');
    } else {
      sound.playError();
      onLoseLife();
      setMistakes((m) => m + 1);
      setBulirMood('worried');
      setBulirMsg('Belum tepat (-1 Nyawa ❤️)! Coba pikirkan sikap menjaga sungai yang benar.');
    }
  };

  const handleChooseOption = (opt: (typeof VILLAGE_SCENARIOS)[number]['options'][number]) => {
    if (scenarioSolved || lives <= 0) return;

    if (opt.isBest) {
      sound.playSuccess();
      setScenarioSolved(true);
      setSelectedFeedback(opt.feedback);
      setScore((s) => s + opt.impactPoints);
      onEarnCoins(10);
      setBulirMood('excited');
      setBulirMsg(opt.feedback);
    } else {
      sound.playError();
      onLoseLife();
      setMistakes((m) => m + 1);
      setSelectedFeedback(opt.feedback);
      setBulirMood('worried');
      setBulirMsg(opt.feedback);
    }
  };

  const handleNextScenario = () => {
    sound.playClick();
    if (scenarioIdx < VILLAGE_SCENARIOS.length - 1) {
      setScenarioIdx((i) => i + 1);
      setScenarioSolved(false);
      setSelectedFeedback('');
      setBulirMood('thinking');
      setBulirMsg('Warga berikutnya butuh bantuanmu dan Bulir!');
    } else {
      sound.playFanfare();
      const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
      const finalScore = score + Math.max(0, 40 - mistakes * 10);
      setScore(finalScore);
      setFinished(true);
      onComplete(finalScore, stars);
    }
  };

  const handleReset = () => {
    sound.playClick();
    setPhase('CLEANUP');
    setTrashCollected(0);
    setBulirX(50);
    setActiveQuiz(null);
    setQuizCount(0);
    setCategoryCounts({
      'Sampah Organik': 0,
      'Sampah Anorganik': 0,
      'Sampah B3': 0,
      'Limbah Cair': 0,
    });
    setScenarioIdx(0);
    setScenarioSolved(false);
    setSelectedFeedback('');
    setScore(0);
    setMistakes(0);
    setBulirMood('excited');
    setBulirMsg('Ayo bantu Bulir melompat menangkap 8 sampah di sungai sambil menjawab soal!');
    setFinished(false);
  };

  const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;

  if (finished) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-8">
        <LevelCompleteBanner
          levelId={5}
          score={score}
          stars={stars}
          coinsEarned={40}
          summaryText="Hore! Kamu dan Bulir berhasil menyelamatkan Sungai Desa Tirta Harmoni! Selamat menjadi Penjaga Air Sejati!"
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
          <span>Level 5 · {LEVEL_META.roleTitle}</span>
          <span aria-hidden="true" className="text-[#69C9F0]">·</span>
          <span>
            {phase === 'CLEANUP'
              ? `Tertangkap: ${trashCollected}/${TARGET_TRASH}`
              : `Bantu Warga: ${scenarioIdx + 1}/${VILLAGE_SCENARIOS.length}`}
          </span>
          <span aria-hidden="true" className="text-[#69C9F0]">·</span>
          <span className="font-mono-num text-[#1677B8]">Skor: {score}</span>
        </div>
      </div>

      <MissionGuideCard steps={LEVEL_META.missionSteps} />

      <BulirDialog
        mood={bulirMood}
        hasCrown={hasCrown}
        speakerTitle="Bulir · Aksi Penjaga Air"
        message={bulirMsg}
        hint={bulirHint}
        onRequestHint={handleRequestHint}
      />

      {lives <= 0 && (
        <div className="bg-red-50 border-2 border-red-400 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Heart className="w-7 h-7 text-red-500 fill-red-500 shrink-0" />
            <div>
              <p className="font-display text-lg font-bold text-red-800">
                Nyawa Bulir Habis!
              </p>
              <p className="text-xs sm:text-sm text-red-700">
                Isi ulang 3 Nyawa memakai 20 Koin Desa atau ulangi misi.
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

      {phase === 'CLEANUP' ? (
        <section className="space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-[#69C9F0]/40 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold text-[#123552]">
                <Trash2 className="w-5 h-5 text-[#FFB547]" />
                <span>Bantu Bulir menangkap sampah ({trashCollected}/{TARGET_TRASH})</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#335572]">
                <span>Organik: <strong className="font-mono-num text-[#4c9140]">{categoryCounts['Sampah Organik']}</strong></span>
                <span aria-hidden="true">·</span>
                <span>Anorganik: <strong className="font-mono-num text-[#1677B8]">{categoryCounts['Sampah Anorganik']}</strong></span>
                <span aria-hidden="true">·</span>
                <span>B3: <strong className="font-mono-num text-[#C87E1A]">{categoryCounts['Sampah B3']}</strong></span>
                <span aria-hidden="true">·</span>
                <span>Limbah Cair: <strong className="font-mono-num text-[#1677B8]">{categoryCounts['Limbah Cair']}</strong></span>
              </div>
            </div>
            <div className="w-full sm:w-64 h-3.5 rounded-full bg-[#E8F4FA] overflow-hidden border border-[#69C9F0]/40">
              <div
                className="h-full bg-[#79C96B] transition-all duration-300"
                style={{ width: `${(trashCollected / TARGET_TRASH) * 100}%` }}
              />
            </div>
          </div>

          {/* River Jump & Catch Arena + Pop-up Action Quiz */}
          <div className="relative rounded-3xl overflow-hidden border-2 border-[#55CDBB] shadow-xl min-h-[420px] bg-gradient-to-b from-[#69C9F0] to-[#1677B8]">
            <img
              src={BACKDROP_IMAGES.cleanFinale}
              alt="Sungai Desa Tirta Harmoni"
              referrerPolicy="no-referrer"
              className="w-full h-[430px] object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-[#1677B8]/25 pointer-events-none" />

            {items.map((item) => (
              <button
                key={item.uid}
                type="button"
                onClick={() => handleTapRiverItem(item)}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                aria-label={item.category ? `${item.label} (${item.category})` : item.label}
                className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col items-center cursor-pointer transition-transform hover:scale-110 focus:outline-none z-10"
              >
                <div
                  className={`p-1.5 rounded-2xl border-2 shadow-lg ${
                    item.isFish
                      ? 'bg-[#55CDBB]/90 border-white'
                      : 'bg-[#FFF9E9]/95 border-[#FFB547]'
                  }`}
                >
                  <CartoonTrashGraphic id={item.label} size={78} />
                </div>
                <div className="mt-1 px-2.5 py-0.5 rounded-lg bg-white/95 text-center shadow whitespace-nowrap">
                  <span className="text-[11px] font-bold text-[#123552] block leading-tight">
                    {item.label}
                  </span>
                  {item.shortTag && (
                    <span className="text-[10px] font-bold text-[#1677B8] block leading-tight">
                      {item.shortTag}
                    </span>
                  )}
                </div>
              </button>
            ))}

            {/* Playable Bulir Character on Wooden Raft */}
            <div
              style={{ left: `${bulirX}%`, bottom: '12px' }}
              className="-translate-x-1/2 absolute z-20 transition-all duration-200 pointer-events-none flex flex-col items-center"
            >
              <BulirMascot
                mood={bulirMood}
                size={80}
                jumping={isJumping}
                hasCrown={hasCrown}
              />
              <div className="w-20 h-3.5 rounded-full bg-[#8F623F] border-2 border-[#5C3D24] shadow-md -mt-2" />
            </div>

            {/* Action Mini-Quiz Overlay inside the Game */}
            {activeQuiz && (
              <div className="absolute inset-0 z-30 bg-[#0F3554]/75 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl border-4 border-[#FFB547] max-w-lg w-full p-5 shadow-2xl space-y-4">
                  <div className="flex items-center gap-3">
                    <BulirMascot mood="thinking" size={56} hasCrown={hasCrown} />
                    <div>
                      <p className="text-xs font-bold text-[#1677B8]">
                        Pertanyaan Sambil Menjaga Sungai!
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#123552] leading-snug">
                        {activeQuiz.prompt}
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {activeQuiz.options.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswerMiniQuiz(idx)}
                        className="btn-game w-full text-left px-4 py-3 rounded-xl bg-[#FFF9E9] hover:bg-[#69C9F0]/20 border-2 border-[#69C9F0]/50 font-bold text-sm text-[#123552] cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Gamepad Controls for Bulir */}
          <div className="bg-white rounded-2xl border border-[#69C9F0]/45 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#335572]">
              Gerakkan Bulir (atau klik sampah langsung):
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
                  const nearest = items.find((it) => Math.abs(it.x - bulirX) <= 16);
                  if (nearest) handleTapRiverItem(nearest);
                }}
                className="btn-game px-4 py-2 rounded-xl bg-[#FFB547] hover:bg-[#f2a431] text-xs font-bold text-[#123552] shadow-[0_2px_0_#c9831e] inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" /> Lompat & Tangkap!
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
        </section>
      ) : (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border-2 border-[#79C96B] shadow-md min-h-[300px]">
            <img
              src={BACKDROP_IMAGES.cleanFinale}
              alt="Desa Tirta Harmoni yang asri dan bersih"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F3554]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#79C96B]">
                <Sparkles className="w-4 h-4" />
                <span>Desa Tirta Harmoni Bersih</span>
              </div>
              <p className="font-display text-xl font-bold">
                Bantu Warga Menjaga Sungai
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-[#69C9F0]/45 p-6 shadow-md flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#69C9F0]/25 pb-3">
                <span className="text-xs font-bold text-[#1677B8]">
                  Warga {scenarioIdx + 1} dari {VILLAGE_SCENARIOS.length}
                </span>
                <ShieldCheck className="w-5 h-5 text-[#79C96B]" />
              </div>

              <div>
                <p className="text-xs font-bold text-[#4c9140] mb-1">
                  {currentScenario.citizenName}
                </p>
                <h3 className="font-display text-xl font-bold text-[#123552] leading-snug">
                  {currentScenario.problem}
                </h3>
              </div>

              <div className="space-y-3">
                {currentScenario.options.map((opt) => {
                  const chosenCorrect = scenarioSolved && opt.isBest;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={scenarioSolved || lives <= 0}
                      onClick={() => handleChooseOption(opt)}
                      className={`btn-game w-full p-4 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all ${
                        chosenCorrect
                          ? 'bg-[#79C96B]/15 border-[#79C96B] text-[#123552]'
                          : 'bg-[#FFF9E9] hover:bg-[#69C9F0]/15 border-[#69C9F0]/45 text-[#123552] cursor-pointer'
                      }`}
                    >
                      <span className="font-bold text-sm sm:text-base">{opt.label}</span>
                      {chosenCorrect && <CheckCircle2 className="w-5 h-5 text-[#4c9140] shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {selectedFeedback && (
                <p
                  className={`text-sm font-semibold rounded-xl px-4 py-3 ${
                    scenarioSolved
                      ? 'bg-[#79C96B]/15 text-[#37702d]'
                      : 'bg-[#FFB547]/20 text-[#945805]'
                  }`}
                >
                  {selectedFeedback}
                </p>
              )}
            </div>

            {scenarioSolved && (
              <button
                type="button"
                onClick={handleNextScenario}
                className="btn-game w-full py-3.5 rounded-2xl bg-[#79C96B] hover:bg-[#66b858] text-white font-display font-bold text-base shadow-[0_4px_0_#4c9140] cursor-pointer"
              >
                {scenarioIdx < VILLAGE_SCENARIOS.length - 1
                  ? 'Lanjut ke Warga Berikutnya →'
                  : 'Selesaikan Semua Misi!'}
              </button>
            )}
          </div>
        </section>
      )}
    </main>
  );
};
