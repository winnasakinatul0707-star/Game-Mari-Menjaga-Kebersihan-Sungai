import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Droplets,
  Eye,
  EyeOff,
  GripVertical,
  Play,
  RotateCcw,
  Wrench,
  X,
} from 'lucide-react';
import { FILTER_MATERIALS, LEVEL_LIST } from '../../data/gameData';
import { BulirMood, FilterMaterial } from '../../types/game';
import { sound } from '../../utils/sound';
import { BulirDialog } from '../BulirMascot';
import { CartoonMaterialGraphic } from '../CartoonItems';
import { LevelCompleteBanner } from '../LevelCompleteBanner';
import { MissionGuideCard } from '../MissionGuideCard';

interface Level4Props {
  hasCrown?: boolean;
  onLoseLife?: () => void;
  onComplete: (score: number, stars: number) => void;
  onExit: () => void;
}

const OPTIMAL_IDS = ['batu', 'kerikil', 'pasir', 'arang', 'kapas'];
const LEVEL_META = LEVEL_LIST[3];

interface TestOutcome {
  clarityPercent: number;
  flowStatus: string;
  diagnosis: string;
  isOptimal: boolean;
}

/** Realistic 2D SVG texture fill for each physical filter layer inside the bottle */
const LayerTextureSvg: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'batu':
      return (
        <svg viewBox="0 0 320 56" preserveAspectRatio="none" className="w-full h-full">
          <rect width="320" height="56" fill="#CBD5E1" fillOpacity="0.45" />
          <ellipse cx="28" cy="28" rx="24" ry="18" fill="#8D99AE" stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="78" cy="30" rx="28" ry="19" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="132" cy="26" rx="25" ry="18" fill="#7D899E" stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="186" cy="31" rx="27" ry="19" fill="#8D99AE" stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="240" cy="27" rx="25" ry="18" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="292" cy="29" rx="24" ry="18" fill="#7D899E" stroke="#475569" strokeWidth="2.5" />
        </svg>
      );
    case 'kerikil':
      return (
        <svg viewBox="0 0 320 56" preserveAspectRatio="none" className="w-full h-full">
          <rect width="320" height="56" fill="#DFCBB8" fillOpacity="0.6" />
          {Array.from({ length: 14 }).map((_, i) => (
            <ellipse
              key={i}
              cx={14 + i * 22}
              cy={i % 2 === 0 ? 19 : 36}
              rx="12"
              ry="9"
              fill={i % 3 === 0 ? '#B59E88' : i % 3 === 1 ? '#9E856F' : '#CCB6A0'}
              stroke="#6B5644"
              strokeWidth="1.8"
            />
          ))}
        </svg>
      );
    case 'pasir':
      return (
        <svg viewBox="0 0 320 56" preserveAspectRatio="none" className="w-full h-full">
          <rect width="320" height="56" fill="#F3D299" />
          <path d="M0 12 Q80 4 160 12 T320 12" fill="none" stroke="#E2B973" strokeWidth="3" />
          {Array.from({ length: 28 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 23 + 11) % 314}
              cy={16 + ((i * 13) % 34)}
              r="1.8"
              fill="#B4823A"
              opacity="0.7"
            />
          ))}
        </svg>
      );
    case 'arang':
      return (
        <svg viewBox="0 0 320 56" preserveAspectRatio="none" className="w-full h-full">
          <rect width="320" height="56" fill="#3B4252" />
          {Array.from({ length: 11 }).map((_, i) => (
            <rect
              key={i}
              x={8 + i * 28}
              y={i % 2 === 0 ? 10 : 22}
              width="22"
              height="20"
              rx="4"
              transform={`rotate(${i % 2 === 0 ? -8 : 8} ${19 + i * 28} 26)`}
              fill={i % 2 === 0 ? '#232832' : '#2E3440'}
              stroke="#161A22"
              strokeWidth="1.8"
            />
          ))}
        </svg>
      );
    case 'kapas':
      return (
        <svg viewBox="0 0 320 56" preserveAspectRatio="none" className="w-full h-full">
          <rect width="320" height="56" fill="#F8FDFF" />
          {Array.from({ length: 10 }).map((_, i) => (
            <circle
              key={i}
              cx={18 + i * 32}
              cy={i % 2 === 0 ? 28 : 32}
              r="19"
              fill="#FFFFFF"
              stroke="#BCE6F8"
              strokeWidth="2"
            />
          ))}
        </svg>
      );
    default:
      return null;
  }
};

export const Level4Engineer: React.FC<Level4Props> = ({
  hasCrown = false,
  onLoseLife,
  onComplete,
  onExit,
}) => {
  const [layers, setLayers] = useState<(FilterMaterial | null)[]>([
    null,
    null,
    null,
    null,
    null,
  ]);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const [selectedMaterialId, setSelectedMaterialId] = useState<string | null>(null);
  const [showExample, setShowExample] = useState(false);

  const [isTesting, setIsTesting] = useState(false);
  const [testOutcome, setTestOutcome] = useState<TestOutcome | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [bulirMood, setBulirMood] = useState<BulirMood>('happy');
  const [bulirMsg, setBulirMsg] = useState(
    'Ayo bantu Bulir membuat alat penyaring air! Tarik bahan penyaring dari sebelah kanan ke dalam lapisan botol dari atas ke bawah.'
  );
  const [bulirHint, setBulirHint] = useState<string | undefined>(
    'Bahan paling KASAR diletakkan di paling atas, dan paling HALUS di paling bawah!'
  );
  const [finished, setFinished] = useState(false);
  const [finalStats, setFinalStats] = useState({ score: 0, stars: 3 });

  const usedIds = layers.filter(Boolean).map((m) => m!.id);
  const filledCount = usedIds.length;

  const handleRequestHint = () => {
    sound.playPop();
    setBulirMood('thinking');
    setBulirHint(
      'Susun berurutan dari atas ke bawah: 1. Batu Besar → 2. Kerikil → 3. Pasir Halus → 4. Arang Batok → 5. Kapas & Kain!'
    );
  };

  const placeMaterialInSlot = (materialId: string, targetIdx: number) => {
    if (isTesting) return;
    const mat = FILTER_MATERIALS.find((m) => m.id === materialId);
    if (!mat) return;

    sound.playPop();
    setLayers((prev) => {
      const next = [...prev];
      const existingIdx = next.findIndex((item) => item?.id === materialId);
      if (existingIdx !== -1) {
        // Swap if it was already placed in another slot
        const displaced = next[targetIdx];
        next[targetIdx] = mat;
        next[existingIdx] = displaced;
      } else {
        next[targetIdx] = mat;
      }
      return next;
    });
    setSelectedMaterialId(null);
    setTestOutcome(null);
  };

  const handleRemoveLayer = (idx: number) => {
    if (isTesting || !layers[idx]) return;
    sound.playClick();
    setLayers((prev) => {
      const next = [...prev];
      next[idx] = null;
      return next;
    });
    setTestOutcome(null);
  };

  // Drag handlers for materials from tray
  const handleTrayDragStart = (e: React.DragEvent, materialId: string) => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ type: 'tray', materialId }));
    e.dataTransfer.effectAllowed = 'move';
  };

  // Drag handlers for already placed layers inside the bottle
  const handleSlotDragStart = (e: React.DragEvent, fromIdx: number) => {
    const mat = layers[fromIdx];
    if (!mat) return;
    e.dataTransfer.setData(
      'text/plain',
      JSON.stringify({ type: 'slot', materialId: mat.id, fromIdx })
    );
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleSlotDrop = (e: React.DragEvent, targetIdx: number) => {
    e.preventDefault();
    setDragOverIdx(null);
    if (isTesting) return;

    try {
      const raw = e.dataTransfer.getData('text/plain');
      const data = JSON.parse(raw) as { type: string; materialId: string; fromIdx?: number };
      if (data.materialId) {
        placeMaterialInSlot(data.materialId, targetIdx);
      }
    } catch {
      // Ignore malformed drop payload
    }
  };

  // Tap/click fallback for tablets or kids who prefer clicking
  const handleSlotClick = (targetIdx: number) => {
    if (isTesting) return;
    if (selectedMaterialId) {
      placeMaterialInSlot(selectedMaterialId, targetIdx);
    }
  };

  const handleTrayClick = (materialId: string) => {
    if (isTesting) return;
    sound.playClick();
    const isAlreadyPlaced = usedIds.includes(materialId);
    if (isAlreadyPlaced) return;

    // If user clicks once, select it; if already selected, place into first empty slot
    if (selectedMaterialId === materialId) {
      const firstEmpty = layers.findIndex((l) => l === null);
      if (firstEmpty !== -1) {
        placeMaterialInSlot(materialId, firstEmpty);
      }
    } else {
      setSelectedMaterialId(materialId);
      setBulirMood('happy');
      setBulirMsg('Sekarang klik atau tarik ke salah satu lapisan di botol penyaring!');
    }
  };

  const evaluateDesign = (stack: FilterMaterial[]): TestOutcome => {
    const ids = stack.map((m) => m.id);
    const isExactOptimal = ids.every((id, idx) => id === OPTIMAL_IDS[idx]);

    if (isExactOptimal) {
      return {
        clarityPercent: 98,
        flowStatus: 'Air Keluar Sangat Bening!',
        diagnosis:
          'Hebat! Batu menahan dedaunan dan sampah anorganik di atas, kerikil & pasir menyaring lumpur, arang menghilangkan bau, dan kapas menahan di paling bawah!',
        isOptimal: true,
      };
    }

    const topId = ids[0];
    const bottomId = ids[4];

    if (topId === 'kapas' || topId === 'pasir') {
      return {
        clarityPercent: 42,
        flowStatus: 'Mampet di Atas!',
        diagnosis:
          'Lapisan paling atas terlalu halus! Lumpur langsung menyumbat bagian atas botol.',
        isOptimal: false,
      };
    }

    if (bottomId !== 'kapas') {
      return {
        clarityPercent: 64,
        flowStatus: 'Pasir Ikut Turun!',
        diagnosis:
          'Lapisan paling bawah dekat mulut botol harus Kapas & Kain supaya pasir tidak ikut jatuh ke gelas!',
        isOptimal: false,
      };
    }

    return {
      clarityPercent: 75,
      flowStatus: 'Masih Agak Keruh',
      diagnosis:
        'Hampir pas! Coba tarik & tukar lagi urutannya menjadi: Batu Besar → Kerikil → Pasir → Arang → Kapas.',
      isOptimal: false,
    };
  };

  const handleRunTest = () => {
    if (filledCount < 5 || isTesting) return;
    sound.playSplash();
    setIsTesting(true);
    setAttempts((a) => a + 1);
    setBulirMood('thinking');
    setBulirMsg('Air sungai keruh dituang dari atas botol... Lihat tetesan air yang keluar di bawah!');

    const result = evaluateDesign(layers as FilterMaterial[]);

    setTimeout(() => {
      setIsTesting(false);
      setTestOutcome(result);

      if (result.isOptimal) {
        sound.playFanfare();
        setBulirMood('proud');
        setBulirMsg(result.diagnosis);
        setBulirHint(undefined);
        const stars = attempts === 0 ? 3 : attempts <= 2 ? 2 : 1;
        const score = 150 + Math.max(0, 60 - attempts * 20);
        setFinalStats({ score, stars });
      } else {
        sound.playError();
        onLoseLife?.();
        setBulirMood('worried');
        setBulirMsg(result.diagnosis);
        setBulirHint('Tarik lapisan di dalam botol untuk menukar posisinya, atau buka "Lihat Contoh Benar"!');
      }
    }, 1200);
  };

  const handleReset = () => {
    sound.playClick();
    setLayers([null, null, null, null, null]);
    setSelectedMaterialId(null);
    setIsTesting(false);
    setTestOutcome(null);
    setAttempts(0);
    setBulirMood('happy');
    setBulirMsg('Ayo tarik lagi bahan-bahan penyaring ke dalam botol dari atas ke bawah!');
    setFinished(false);
  };

  if (finished) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-8">
        <LevelCompleteBanner
          levelId={4}
          score={finalStats.score}
          stars={finalStats.stars}
          summaryText="Alat penyaring air botol buatanmu berhasil menyaring air sungai keruh menjadi 98% jernih!"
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
          <span>Level 4 · {LEVEL_META.roleTitle}</span>
          <span aria-hidden="true" className="text-[#69C9F0]">·</span>
          <span className="font-mono-num text-[#1677B8]">
            Terisi: {filledCount}/5 Lapisan
          </span>
          <span aria-hidden="true" className="text-[#69C9F0]">·</span>
          <span className="font-mono-num">Dicoba: {attempts}x</span>
        </div>
      </div>

      <MissionGuideCard steps={LEVEL_META.missionSteps} />

      <BulirDialog
        mood={bulirMood}
        hasCrown={hasCrown}
        speakerTitle="Bulir · Bengkel Insinyur Cilik"
        message={bulirMsg}
        hint={bulirHint}
        onRequestHint={handleRequestHint}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT: Realistic Cut-Away Plastic Bottle Water Filter */}
        <div className="lg:col-span-6 bg-white rounded-3xl border-2 border-[#69C9F0]/50 p-5 shadow-md flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between border-b border-[#69C9F0]/25 pb-3">
            <div>
              <p className="text-xs font-bold text-[#B46A0A]">Bentuk Asli Penyaring Air</p>
              <h2 className="font-display text-xl font-bold text-[#123552]">
                Botol Penyaring Air Sederhana
              </h2>
            </div>
            <Wrench className="w-6 h-6 text-[#FFB547]" />
          </div>

          {/* Physical Bottle Cross-Section */}
          <div className="flex flex-col items-center select-none">
            {/* Dirty Water Inlet Funnel at Top of Cut Bottle */}
            <div className="w-full max-w-[340px] relative">
              <div className="mx-auto w-[92%] h-12 rounded-t-2xl border-x-4 border-t-4 border-[#1677B8] bg-gradient-to-b from-[#9E734B] to-[#7D5736] flex items-center justify-center relative overflow-hidden">
                <span className="text-xs font-bold text-white drop-shadow z-10">
                  Air Sungai Keruh (Masuk dari Atas)
                </span>
                {isTesting && (
                  <div className="absolute inset-0 bg-[#69C9F0]/30 animate-water-ripple" />
                )}
              </div>

              {/* Transparent Cut-Away Bottle Body holding 5 Real Textured Layers */}
              <div className="mx-auto w-[92%] border-x-4 border-[#1677B8] bg-[#EBF8FE] p-2 space-y-1.5 relative">
                {isTesting && (
                  <div className="absolute inset-0 pointer-events-none flex justify-around opacity-85 z-20">
                    <Droplets className="w-5 h-5 text-[#1677B8] animate-drip" />
                    <Droplets className="w-5 h-5 text-[#55CDBB] animate-drip" />
                    <Droplets className="w-5 h-5 text-[#1677B8] animate-drip" />
                  </div>
                )}

                {layers.map((mat, idx) => {
                  const isDragOver = dragOverIdx === idx;
                  const canTapPlace = Boolean(selectedMaterialId);

                  return (
                    <div
                      key={idx}
                      draggable={Boolean(mat) && !isTesting}
                      onDragStart={(e) => handleSlotDragStart(e, idx)}
                      onDragOver={(e) => {
                        e.preventDefault();
                        if (!isTesting && dragOverIdx !== idx) {
                          setDragOverIdx(idx);
                        }
                      }}
                      onDragLeave={() => {
                        if (dragOverIdx === idx) setDragOverIdx(null);
                      }}
                      onDrop={(e) => handleSlotDrop(e, idx)}
                      onClick={() => handleSlotClick(idx)}
                      className={`relative h-[54px] rounded-xl overflow-hidden border-2 transition-all flex items-center justify-between ${
                        isDragOver
                          ? 'border-[#FFB547] ring-4 ring-[#FFB547]/40 scale-[1.02]'
                          : mat
                          ? 'border-[#1677B8]/60 shadow-sm cursor-grab active:cursor-grabbing'
                          : canTapPlace
                          ? 'border-dashed border-[#FFB547] bg-[#FFF9E9] cursor-pointer hover:bg-[#FFB547]/15'
                          : 'border-dashed border-[#69C9F0] bg-white/75'
                      }`}
                    >
                      {mat ? (
                        <>
                          {/* Realistic Material Texture Layer */}
                          <div className="absolute inset-0 pointer-events-none">
                            <LayerTextureSvg id={mat.id} />
                          </div>
                          {/* Crisp Readable Label Chip */}
                          <div className="relative z-10 flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-lg bg-white/92 shadow-sm border border-[#123552]/15">
                            <GripVertical className="w-3.5 h-3.5 text-[#55829F]" />
                            <span className="font-mono-num text-[11px] font-bold text-[#1677B8]">
                              {idx + 1}.
                            </span>
                            <span className="font-bold text-xs text-[#123552]">
                              {mat.name}
                            </span>
                          </div>

                          {!isTesting && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveLayer(idx);
                              }}
                              aria-label={`Keluarkan ${mat.name}`}
                              className="relative z-10 mr-2 w-7 h-7 rounded-lg bg-white/92 hover:bg-red-50 text-red-600 flex items-center justify-center shadow-sm border border-red-200 cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </>
                      ) : (
                        <div className="w-full text-center px-2">
                          <p className="text-xs font-bold text-[#335572]">
                            {isDragOver
                              ? `Lepaskan di Lapisan ${idx + 1}`
                              : canTapPlace
                              ? `Klik untuk isi Lapisan ${idx + 1}`
                              : `Tarik bahan ke Lapisan ${idx + 1} ${
                                  idx === 0 ? '(Paling Atas)' : idx === 4 ? '(Paling Bawah)' : ''
                                }`}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Tapered Bottle Neck & Spout */}
              <div className="flex flex-col items-center">
                <svg viewBox="0 0 240 42" className="w-[74%] h-10 -mt-0.5">
                  <path
                    d="M12 0 L228 0 L152 30 L152 42 L88 42 L88 30 Z"
                    fill="#EBF8FE"
                    stroke="#1677B8"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  {/* Filter Drip Stream */}
                  {isTesting && (
                    <line
                      x1="120"
                      y1="26"
                      x2="120"
                      y2="42"
                      stroke="#69C9F0"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  )}
                </svg>

                {/* Catching Water Glass Jar */}
                <div className="w-[54%] rounded-b-3xl rounded-t-lg border-4 border-[#1677B8] bg-white p-2.5 text-center shadow-inner relative overflow-hidden">
                  <div
                    className="absolute inset-x-0 bottom-0 transition-all duration-700"
                    style={{
                      height: testOutcome || isTesting ? '72%' : '22%',
                      backgroundColor: !testOutcome
                        ? '#D8F2FC'
                        : testOutcome.isOptimal
                        ? '#69C9F0'
                        : testOutcome.clarityPercent >= 70
                        ? '#A8D0B8'
                        : '#9C7342',
                      opacity: 0.78,
                    }}
                  />
                  <div className="relative z-10 py-1">
                    <p className="text-[11px] font-bold text-[#123552]">
                      Gelas Hasil Air:
                    </p>
                    <p className="font-display text-sm font-bold text-[#123552]">
                      {isTesting
                        ? 'Menetes...'
                        : testOutcome
                        ? `${testOutcome.clarityPercent}% Jernih`
                        : 'Siap Menampung'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleReset}
              className="btn-game inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#69C9F0]/50 text-sm font-bold text-[#1677B8] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Kosongkan Botol</span>
            </button>
            <button
              type="button"
              disabled={filledCount < 5 || isTesting}
              onClick={handleRunTest}
              className={`btn-game inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-display font-bold text-base ${
                filledCount === 5 && !isTesting
                  ? 'bg-[#FFB547] hover:bg-[#f2a431] text-[#123552] shadow-[0_4px_0_#c9831e] cursor-pointer'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isTesting ? 'Menyaring Air...' : 'Uji Penyaring!'}</span>
            </button>
          </div>
        </div>

        {/* RIGHT: Draggable Materials Tray + Visual Correct Example Toggle */}
        <div className="lg:col-span-6 bg-white rounded-3xl border-2 border-[#69C9F0]/45 p-5 shadow-md flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Header + Contoh Susunan Benar Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#69C9F0]/25 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#123552]">
                  Tarik Bahan ke Botol
                </h3>
                <p className="text-xs text-[#335572]">
                  Seret kartu bahan ke kiri (atau klik bahan lalu klik lapisan botol).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setShowExample((s) => !s);
                }}
                className="btn-game inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#69C9F0]/20 hover:bg-[#69C9F0]/35 border border-[#1677B8]/40 text-xs font-bold text-[#1677B8] cursor-pointer whitespace-nowrap"
              >
                {showExample ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span>{showExample ? 'Tutup Contoh' : 'Lihat Contoh Benar'}</span>
              </button>
            </div>

            {/* Visual Reference Example Card (Contoh Lapisan yang Betul) */}
            {showExample && (
              <div className="rounded-2xl border-2 border-[#79C96B] bg-[#F4FBF2] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-display text-base font-bold text-[#37702d]">
                    Contoh Lapisan Penyaring Air yang Benar (Atas ke Bawah)
                  </p>
                  <CheckCircle2 className="w-5 h-5 text-[#4c9140]" />
                </div>
                <div className="border-2 border-[#1677B8] rounded-2xl overflow-hidden bg-white p-1.5 space-y-1">
                  {FILTER_MATERIALS.map((mat, i) => (
                    <div
                      key={mat.id}
                      className="relative h-9 rounded-lg overflow-hidden border border-[#1677B8]/30 flex items-center justify-between px-2.5"
                    >
                      <div className="absolute inset-0 opacity-85">
                        <LayerTextureSvg id={mat.id} />
                      </div>
                      <span className="relative z-10 px-2 py-0.5 rounded bg-white/95 text-xs font-bold text-[#123552] shadow-sm">
                        {i + 1}. {mat.name}
                      </span>
                      <span className="relative z-10 px-2 py-0.5 rounded bg-white/95 text-[11px] font-semibold text-[#335572] shadow-sm hidden sm:inline">
                        {mat.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Draggable Material Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FILTER_MATERIALS.map((mat) => {
                const isPlaced = usedIds.includes(mat.id);
                const isSelected = selectedMaterialId === mat.id;
                return (
                  <div
                    key={mat.id}
                    draggable={!isPlaced && !isTesting}
                    onDragStart={(e) => handleTrayDragStart(e, mat.id)}
                    onClick={() => handleTrayClick(mat.id)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-all select-none ${
                      isPlaced
                        ? 'bg-slate-100 border-slate-200 opacity-55 cursor-default'
                        : isSelected
                        ? 'bg-[#FFB547]/20 border-[#FFB547] ring-2 ring-[#FFB547]/50 cursor-pointer'
                        : 'bg-[#FFF9E9] hover:bg-[#69C9F0]/15 border-[#69C9F0]/45 hover:border-[#1677B8] cursor-grab active:cursor-grabbing'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <CartoonMaterialGraphic id={mat.id} size={36} />
                        <div>
                          <span className="font-bold text-sm text-[#123552] block">
                            {mat.name}
                          </span>
                          <span className="text-[11px] text-[#335572]">
                            {mat.textureDesc}
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-[#1677B8] shrink-0">
                        {isPlaced ? 'Di Botol ✓' : isSelected ? 'Dipilih' : 'Tarik ⇄'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {testOutcome && (
            <div
              className={`rounded-2xl p-4 border-2 space-y-3 ${
                testOutcome.isOptimal
                  ? 'bg-[#79C96B]/15 border-[#79C96B]'
                  : 'bg-[#FFB547]/15 border-[#FFB547]'
              }`}
            >
              <div className="flex items-center justify-between">
                <h4 className="font-display text-lg font-bold text-[#123552]">
                  {testOutcome.flowStatus}
                </h4>
                <span className="font-mono-num text-sm font-bold text-[#1677B8]">
                  {testOutcome.clarityPercent}% Jernih
                </span>
              </div>
              <p className="text-sm text-[#123552] leading-snug">
                {testOutcome.diagnosis}
              </p>
              {testOutcome.isOptimal ? (
                <button
                  type="button"
                  onClick={() => {
                    onComplete(finalStats.score, finalStats.stars);
                    setFinished(true);
                  }}
                  className="btn-game w-full py-3 rounded-xl bg-[#79C96B] hover:bg-[#66b858] text-white font-display font-bold text-base shadow-[0_4px_0_#4c9140] cursor-pointer"
                >
                  Simpan Alat & Selesaikan Level 4!
                </button>
              ) : (
                <p className="text-xs font-bold text-[#945805]">
                  Tarik bahan di dalam botol untuk menukar urutannya, atau klik "Lihat Contoh Benar", lalu Uji Penyaring lagi!
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
