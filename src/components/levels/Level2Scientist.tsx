import React, { useState } from 'react';
import { ArrowLeft, Beaker, CheckCircle2, Droplets, FlaskConical, RefreshCw } from 'lucide-react';
import { BACKDROP_IMAGES, LEVEL_LIST, MIXTURE_SAMPLES, SEPARATION_CHALLENGES } from '../../data/gameData';
import { BulirMood, MixtureSample, SeparationChallenge } from '../../types/game';
import { sound } from '../../utils/sound';
import { BulirDialog } from '../BulirMascot';
import { LevelCompleteBanner } from '../LevelCompleteBanner';
import { MissionGuideCard } from '../MissionGuideCard';

interface Level2Props {
  hasCrown?: boolean;
  onLoseLife?: () => void;
  onEarnCoins?: (amount: number) => void;
  onComplete: (score: number, stars: number) => void;
  onExit: () => void;
}

const SEPARATION_METHODS: SeparationChallenge['correctMethod'][] = [
  'Disaring',
  'Diendapkan',
  'Diuapkan',
];

const LEVEL_META = LEVEL_LIST[1];

export const Level2Scientist: React.FC<Level2Props> = ({
  hasCrown = false,
  onLoseLife,
  onEarnCoins,
  onComplete,
  onExit,
}) => {
  const [phase, setPhase] = useState<'MIXING' | 'SEPARATION'>('MIXING');

  const [selectedSample, setSelectedSample] = useState<MixtureSample>(MIXTURE_SAMPLES[0]);
  const [isMixed, setIsMixed] = useState(false);
  const [completedMixIds, setCompletedMixIds] = useState<string[]>([]);

  const [sepIndex, setSepIndex] = useState(0);
  const [sepAnimating, setSepAnimating] = useState(false);
  const [sepSolved, setSepSolved] = useState(false);

  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [bulirMood, setBulirMood] = useState<BulirMood>('happy');
  const [bulirMsg, setBulirMsg] = useState(
    'Pilih bahan di kanan, lalu klik "Campur & Aduk!" untuk melihat perubahan air di gelas bersama Bulir!'
  );
  const [bulirHint, setBulirHint] = useState<string | undefined>(
    'Ayo uji semua 4 bahan satu per satu.'
  );
  const [finished, setFinished] = useState(false);

  const currentSep = SEPARATION_CHALLENGES[sepIndex];

  const handleRequestHint = () => {
    sound.playPop();
    setBulirMood('thinking');
    if (phase === 'MIXING') {
      if (!isMixed) {
        setBulirHint('Klik tombol kuning "Campur & Aduk!" di bawah gelas dulu.');
      } else {
        setBulirHint(
          selectedSample.mixtureType === 'Tercampur Rata'
            ? 'Lihat gelasnya: bahannya hilang larut dan air tetap bening! Berarti Tercampur Rata.'
            : 'Lihat gelasnya: masih terlihat butiran, endapan, atau lapisan terpisah! Berarti Tidak Tercampur Rata.'
        );
      }
    } else {
      if (currentSep.correctMethod === 'Disaring') {
        setBulirHint('Daun dan kerikil ukurannya besar, paling mudah dipisahkan dengan cara Disaring!');
      } else if (currentSep.correctMethod === 'Diendapkan') {
        setBulirHint('Lumpur berat akan turun sendiri ke dasar gelas jika Diendapkan!');
      } else {
        setBulirHint('Garam sudah larut dalam air, hanya bisa dipisah dengan dipanaskan atau Diuapkan!');
      }
    }
  };

  const handleSelectSample = (sample: MixtureSample) => {
    sound.playClick();
    setSelectedSample(sample);
    setIsMixed(completedMixIds.includes(sample.id));
    setBulirMood('thinking');
    setBulirMsg(`Siap menguji "${sample.name}"! Klik tombol Campur & Aduk.`);
  };

  const handleStir = () => {
    sound.playSplash();
    setIsMixed(true);
    setBulirMood('happy');
    setBulirMsg(selectedSample.observation);
  };

  const handleClassifyMixture = (type: MixtureSample['mixtureType']) => {
    if (!isMixed || completedMixIds.includes(selectedSample.id)) return;

    if (type === selectedSample.mixtureType) {
      sound.playSuccess();
      const nextDone = [...completedMixIds, selectedSample.id];
      const nextScore = score + 35;
      setCompletedMixIds(nextDone);
      setScore(nextScore);
      onEarnCoins?.(5);
      setBulirMood('excited');

      if (nextDone.length === MIXTURE_SAMPLES.length) {
        setBulirMsg(
          'Hebat! Semua 4 bahan sudah dicoba. Sekarang klik "2. Pisahkan Air Kotor"!'
        );
        setBulirHint('Klik tombol hijau "Lanjut ke Tahap 2" di bawah.');
      } else {
        setBulirMsg(`Benar! ${selectedSample.name} + Air itu ${selectedSample.mixtureType}. Coba bahan lain!`);
      }
    } else {
      sound.playError();
      setMistakes((m) => m + 1);
      onLoseLife?.();
      setBulirMood('worried');
      setBulirMsg(
        'Belum tepat! Kalau air tetap bening tanpa endapan itu Tercampur Rata. Jika keruh atau mengendap itu Tidak Tercampur Rata.'
      );
    }
  };

  const handleChooseSeparation = (method: SeparationChallenge['correctMethod']) => {
    if (sepSolved || sepAnimating) return;

    if (method === currentSep.correctMethod) {
      sound.playSplash();
      setSepAnimating(true);
      setBulirMood('excited');
      setBulirMsg(`Proses ${method} berjalan! Air mulai menjadi lebih bersih!`);

      setTimeout(() => {
        sound.playSuccess();
        setSepAnimating(false);
        setSepSolved(true);
        setScore((s) => s + 50);
        onEarnCoins?.(8);
        setBulirMsg(`Berhasil! ${currentSep.explanation}`);
      }, 850);
    } else {
      sound.playError();
      setMistakes((m) => m + 1);
      onLoseLife?.();
      setBulirMood('worried');
      setBulirMsg('Cara itu kurang cocok untuk sampel ini. Klik "Minta Petunjuk" kalau butuh bantuan!');
    }
  };

  const handleNextSeparation = () => {
    sound.playClick();
    if (sepIndex < SEPARATION_CHALLENGES.length - 1) {
      setSepIndex((i) => i + 1);
      setSepSolved(false);
      setBulirMood('thinking');
      setBulirMsg('Ayo selesaikan sampel air berikutnya!');
    } else {
      sound.playFanfare();
      const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
      const bonus = Math.max(0, 40 - mistakes * 10);
      const finalScore = score + bonus;
      setScore(finalScore);
      setFinished(true);
      onComplete(finalScore, stars);
    }
  };

  const handleReset = () => {
    sound.playClick();
    setPhase('MIXING');
    setSelectedSample(MIXTURE_SAMPLES[0]);
    setIsMixed(false);
    setCompletedMixIds([]);
    setSepIndex(0);
    setSepAnimating(false);
    setSepSolved(false);
    setScore(0);
    setMistakes(0);
    setBulirMood('happy');
    setBulirMsg('Ayo mulai eksperimen di Lab Ilmuwan Cilik lagi bersama Bulir!');
    setFinished(false);
  };

  const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;

  if (finished) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-8">
        <LevelCompleteBanner
          levelId={2}
          score={score}
          stars={stars}
          summaryText="Keren! Kamu sudah paham benda yang larut di air dan cara memisahkan kotorannya!"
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
          <span>Level 2 · {LEVEL_META.roleTitle}</span>
          <span aria-hidden="true" className="text-[#69C9F0]">·</span>
          <span>
            {phase === 'MIXING'
              ? `Percobaan: ${completedMixIds.length}/${MIXTURE_SAMPLES.length}`
              : `Pisah Air: ${sepIndex + 1}/${SEPARATION_CHALLENGES.length}`}
          </span>
          <span aria-hidden="true" className="text-[#69C9F0]">·</span>
          <span className="font-mono-num text-[#1677B8]">Skor: {score}</span>
        </div>
      </div>

      <MissionGuideCard steps={LEVEL_META.missionSteps} />

      <BulirDialog
        mood={bulirMood}
        hasCrown={hasCrown}
        speakerTitle="Bulir · Lab Ilmuwan Cilik"
        message={bulirMsg}
        hint={bulirHint}
        onRequestHint={handleRequestHint}
      />

      <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-[#69C9F0]/40 w-fit">
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            setPhase('MIXING');
          }}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
            phase === 'MIXING'
              ? 'bg-[#1677B8] text-white'
              : 'text-[#335572] hover:text-[#123552]'
          }`}
        >
          1. Uji Campuran ({completedMixIds.length}/4)
        </button>
        <button
          type="button"
          disabled={completedMixIds.length < MIXTURE_SAMPLES.length}
          onClick={() => {
            sound.playClick();
            setPhase('SEPARATION');
            setBulirMood('thinking');
            setBulirMsg('Pilih cara terbaik untuk membersihkan setiap gelas air kotor!');
          }}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
            completedMixIds.length < MIXTURE_SAMPLES.length
              ? 'text-slate-400 cursor-not-allowed'
              : phase === 'SEPARATION'
              ? 'bg-[#1677B8] text-white cursor-pointer'
              : 'text-[#1677B8] hover:bg-[#69C9F0]/15 cursor-pointer'
          }`}
        >
          2. Pisahkan Air Kotor
        </button>
      </div>

      {phase === 'MIXING' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border-2 border-[#69C9F0]/50 shadow-lg flex flex-col justify-between p-6 min-h-[380px]">
            <img
              src={BACKDROP_IMAGES.scienceLab}
              alt="Latar laboratorium sains"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#FFF9E9]/82 backdrop-blur-[1px]" />

            <div className="relative z-10 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#1677B8]">Meja Percobaan</p>
                <h2 className="font-display text-xl font-bold text-[#123552]">
                  Air Bersih + {selectedSample.name}
                </h2>
              </div>
              <span className="font-mono-num text-sm font-bold text-[#1677B8]">
                Jernih: {isMixed ? `${selectedSample.clarityAfter}%` : '100%'}
              </span>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center my-4">
              <svg viewBox="0 0 200 210" className="w-48 h-48 drop-shadow-md">
                <path
                  d="M45 30 L52 175 Q53 188 68 188 L132 188 Q147 188 148 175 L155 30"
                  fill="#FFFFFF"
                  fillOpacity="0.65"
                  stroke="#1677B8"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M49 78 L54 173 Q55 184 68 184 L132 184 Q145 184 146 173 L151 78 Z"
                  fill={isMixed ? selectedSample.color : 'rgba(105, 201, 240, 0.45)'}
                  className="transition-all duration-500"
                />
                <ellipse
                  cx="100"
                  cy="78"
                  rx="51"
                  ry="8"
                  fill={isMixed ? selectedSample.color : 'rgba(105, 201, 240, 0.6)'}
                />

                {isMixed && selectedSample.behavior === 'float' && (
                  <path
                    d="M50 74 Q100 66 150 74 L150 84 Q100 92 50 84 Z"
                    fill={selectedSample.particleColor}
                    opacity="0.9"
                  />
                )}
                {isMixed && selectedSample.behavior === 'sink' && (
                  <path
                    d="M54 166 Q100 158 146 166 L146 176 Q145 184 132 184 L68 184 Q55 184 54 176 Z"
                    fill={selectedSample.particleColor}
                  />
                )}
                {isMixed && selectedSample.behavior === 'cloudy' && (
                  <g fill={selectedSample.particleColor} opacity="0.75">
                    <circle cx="75" cy="110" r="3.5" />
                    <circle cx="115" cy="122" r="4" />
                    <circle cx="92" cy="145" r="3" />
                    <circle cx="128" cy="105" r="3.5" />
                    <circle cx="68" cy="155" r="4" />
                    <circle cx="105" cy="160" r="3" />
                  </g>
                )}
                {isMixed && selectedSample.behavior === 'dissolve' && (
                  <g fill="#FFFFFF" opacity="0.85">
                    <circle cx="80" cy="110" r="2.2" className="animate-bubble" />
                    <circle cx="118" cy="130" r="2" className="animate-bubble" />
                    <circle cx="98" cy="148" r="2.5" className="animate-bubble" />
                  </g>
                )}

                <line x1="56" y1="105" x2="68" y2="105" stroke="#1677B8" strokeWidth="2" />
                <line x1="56" y1="135" x2="68" y2="135" stroke="#1677B8" strokeWidth="2" />
                <line x1="56" y1="165" x2="68" y2="165" stroke="#1677B8" strokeWidth="2" />
              </svg>
            </div>

            <div className="relative z-10 flex justify-center">
              <button
                type="button"
                onClick={handleStir}
                className="btn-game inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FFB547] hover:bg-[#f2a431] text-[#123552] font-display font-bold text-base shadow-[0_4px_0_#c9831e] cursor-pointer"
              >
                <RefreshCw className="w-5 h-5" />
                <span>{isMixed ? 'Aduk Lagi' : 'Campur & Aduk!'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-3xl border-2 border-[#69C9F0]/45 p-5 shadow-md flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-[#123552]">
                Pilih Bahan Percobaan ({completedMixIds.length}/4 Selesai):
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {MIXTURE_SAMPLES.map((sample) => {
                  const done = completedMixIds.includes(sample.id);
                  const active = selectedSample.id === sample.id;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => handleSelectSample(sample)}
                      className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#1677B8] bg-[#69C9F0]/15'
                          : done
                          ? 'border-[#79C96B] bg-[#79C96B]/10'
                          : 'border-[#69C9F0]/35 bg-[#FFF9E9] hover:border-[#1677B8]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-[#123552]">{sample.name}</span>
                        {done && <CheckCircle2 className="w-4 h-4 text-[#4c9140]" />}
                      </div>
                      <p className="text-xs text-[#335572] mt-0.5">{sample.substance}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#FFF9E9] rounded-2xl p-4 border border-[#69C9F0]/35 space-y-3">
              {!isMixed ? (
                <p className="text-sm text-[#335572]">
                  Klik tombol <strong>“Campur & Aduk!”</strong> di gelas kaca dulu ya!
                </p>
              ) : completedMixIds.includes(selectedSample.id) ? (
                <div className="space-y-1.5">
                  <p className="text-sm font-bold text-[#4c9140]">
                    Hasil: {selectedSample.mixtureType} ✓
                  </p>
                  <p className="text-sm text-[#123552]">{selectedSample.observation}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm font-bold text-[#123552]">
                    Apakah bahan ini tercampur rata di dalam air?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(['Tercampur Rata', 'Tidak Tercampur Rata'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleClassifyMixture(type)}
                        className="btn-game px-4 py-3 rounded-xl bg-white hover:bg-[#69C9F0]/20 border-2 border-[#1677B8]/40 text-sm font-bold text-[#123552] cursor-pointer"
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {completedMixIds.length === MIXTURE_SAMPLES.length && (
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setPhase('SEPARATION');
                  setBulirMood('thinking');
                  setBulirMsg('Pilih cara terbaik untuk memisahkan setiap kotoran dari air!');
                }}
                className="btn-game w-full py-3.5 rounded-2xl bg-[#79C96B] hover:bg-[#66b858] text-white font-display font-bold text-base shadow-[0_4px_0_#4c9140] cursor-pointer"
              >
                Lanjut ke Tahap 2: Pisahkan Air Kotor →
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border-2 border-[#69C9F0]/45 p-6 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 bg-[#FFF9E9] rounded-2xl p-6 border border-[#69C9F0]/35 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#1677B8]">
                Gelas {sepIndex + 1} dari {SEPARATION_CHALLENGES.length}
              </span>
              <Beaker className="w-6 h-6 text-[#1677B8]" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#123552]">
              {currentSep.title}
            </h3>
            <p className="text-sm text-[#335572] leading-snug">
              {currentSep.mixtureDesc}
            </p>

            <div className="bg-white rounded-xl p-4 border border-[#69C9F0]/30 space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-[#335572]">Kotor Awal:</span>
                <span className="font-mono-num text-[#B46A0A]">{currentSep.beforeDirty}%</span>
              </div>
              <div className="flex justify-between text-xs font-bold">
                <span className="text-[#335572]">Setelah Dipisah:</span>
                <span className="font-mono-num text-[#4c9140]">
                  {sepSolved ? `${currentSep.afterDirty}% (Jauh Lebih Bersih!)` : 'Menunggu...'}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    sepSolved ? 'bg-[#79C96B]' : sepAnimating ? 'bg-[#55CDBB]' : 'bg-[#FFB547]'
                  }`}
                  style={{
                    width: sepSolved
                      ? `${currentSep.afterDirty}%`
                      : `${currentSep.beforeDirty}%`,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h4 className="font-display text-xl font-bold text-[#123552]">
              Bagaimana cara paling tepat memisahkannya?
            </h4>

            <div className="grid grid-cols-1 gap-3">
              {SEPARATION_METHODS.map((method) => {
                const isAnswer = sepSolved && method === currentSep.correctMethod;
                return (
                  <button
                    key={method}
                    type="button"
                    disabled={sepSolved || sepAnimating}
                    onClick={() => handleChooseSeparation(method)}
                    className={`btn-game p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${
                      isAnswer
                        ? 'bg-[#79C96B]/15 border-[#79C96B] text-[#123552]'
                        : 'bg-[#FFF9E9] hover:bg-[#69C9F0]/20 border-[#69C9F0]/45 text-[#123552] cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {method === 'Disaring' ? (
                        <FlaskConical className="w-5 h-5 text-[#1677B8]" />
                      ) : (
                        <Droplets className="w-5 h-5 text-[#55CDBB]" />
                      )}
                      <span className="font-bold text-base">{method}</span>
                    </div>
                    {isAnswer && <CheckCircle2 className="w-5 h-5 text-[#4c9140]" />}
                  </button>
                );
              })}
            </div>

            {sepSolved && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-sm font-semibold text-[#4c9140]">
                  {currentSep.explanation}
                </p>
                <button
                  type="button"
                  onClick={handleNextSeparation}
                  className="btn-game px-6 py-3 rounded-xl bg-[#79C96B] hover:bg-[#66b858] text-white font-display font-bold text-base shadow-[0_4px_0_#4c9140] cursor-pointer ml-auto"
                >
                  {sepIndex < SEPARATION_CHALLENGES.length - 1
                    ? 'Gelas Berikutnya →'
                    : 'Selesaikan Level 2!'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
