import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Coins, Minus, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import { BACKDROP_IMAGES, DECOY_ITEMS, FILTER_MATERIALS, LEVEL_LIST } from '../../data/gameData';
import { BulirMood } from '../../types/game';
import { sound } from '../../utils/sound';
import { BulirDialog } from '../BulirMascot';
import { CartoonMaterialGraphic } from '../CartoonItems';
import { LevelCompleteBanner } from '../LevelCompleteBanner';
import { MissionGuideCard } from '../MissionGuideCard';

interface Level3Props {
  hasCrown?: boolean;
  onLoseLife?: () => void;
  onEarnCoins?: (amount: number) => void;
  onComplete: (score: number, stars: number) => void;
  onExit: () => void;
}

interface ScavengeNode {
  id: string;
  label: string;
  isDecoy: boolean;
  x: number;
  y: number;
  reason?: string;
}

const SCAVENGE_NODES: ScavengeNode[] = [
  { id: 'batu', label: 'Batu Besar', isDecoy: false, x: 18, y: 74 },
  { id: 'decoy_plastic', label: 'Plastik Kresek', isDecoy: true, x: 34, y: 80, reason: DECOY_ITEMS[0].reason },
  { id: 'kerikil', label: 'Kerikil', isDecoy: false, x: 48, y: 66 },
  { id: 'pasir', label: 'Pasir Halus', isDecoy: false, x: 64, y: 76 },
  { id: 'decoy_soap', label: 'Spons Sabun', isDecoy: true, x: 54, y: 40, reason: DECOY_ITEMS[1].reason },
  { id: 'arang', label: 'Arang Batok', isDecoy: false, x: 80, y: 48 },
  { id: 'kapas', label: 'Kapas & Kain', isDecoy: false, x: 24, y: 42 },
  { id: 'decoy_candy', label: 'Bungkus Permen', isDecoy: true, x: 84, y: 78, reason: DECOY_ITEMS[2].reason },
];

const LEVEL_META = LEVEL_LIST[2];

export const Level3Hunter: React.FC<Level3Props> = ({
  hasCrown = false,
  onLoseLife,
  onEarnCoins,
  onComplete,
  onExit,
}) => {
  const [phase, setPhase] = useState<'HUNT' | 'BUDGET'>('HUNT');
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const [rejectedIds, setRejectedIds] = useState<string[]>([]);

  const [quantities, setQuantities] = useState<Record<string, number>>({
    batu: 0,
    kerikil: 0,
    pasir: 0,
    arang: 0,
    kapas: 0,
  });

  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [bulirMood, setBulirMood] = useState<BulirMood>('happy');
  const [bulirMsg, setBulirMsg] = useState(
    'Ayo bantu Bulir mencari 5 bahan alam yang bisa menyaring air! Jangan ambil plastik atau bungkus permen ya.'
  );
  const [bulirHint, setBulirHint] = useState<string | undefined>(
    'Cari benda alam: Batu Besar, Kerikil, Pasir Halus, Arang Batok, dan Kapas.'
  );
  const [finished, setFinished] = useState(false);

  const BUDGET_LIMIT = 100;

  const handleRequestHint = () => {
    sound.playPop();
    setBulirMood('thinking');
    if (phase === 'HUNT') {
      const missing = FILTER_MATERIALS.find((m) => !collectedIds.includes(m.id));
      if (missing) {
        setBulirHint(`Coba cari "${missing.name}" di gambar alam sebelah kiri!`);
      } else {
        setBulirHint('Semua 5 bahan sudah ketemu! Klik tombol kuning di bawah daftar.');
      }
    } else {
      const mismatch = FILTER_MATERIALS.find((m) => (quantities[m.id] || 0) !== m.requiredQty);
      if (mismatch) {
        setBulirHint(
          `Atur jumlah "${mismatch.name}" menjadi tepat ${mismatch.requiredQty} kotak memakai tombol + dan -.`
        );
      } else {
        setBulirHint('Semua jumlah sudah pas 100 Koin! Klik tombol hijau "Beli & Siapkan!".');
      }
    }
  };

  const handlePickNode = (node: ScavengeNode) => {
    if (collectedIds.includes(node.id) || rejectedIds.includes(node.id)) return;

    if (node.isDecoy) {
      sound.playError();
      setMistakes((m) => m + 1);
      onLoseLife?.();
      setRejectedIds((prev) => [...prev, node.id]);
      setBulirMood('worried');
      setBulirMsg(`Ups! ${node.label} bukan bahan penyaring. ${node.reason}`);
      return;
    }

    sound.playPop();
    const next = [...collectedIds, node.id];
    const mat = FILTER_MATERIALS.find((m) => m.id === node.id)!;
    setCollectedIds(next);
    setScore((s) => s + 30);
    onEarnCoins?.(4);
    setBulirMood('excited');
    setBulirMsg(`Bagus! Kamu menemukan ${mat.name}: ${mat.role}.`);

    if (next.length === FILTER_MATERIALS.length) {
      sound.playSuccess();
      setBulirMsg(
        'Hore, semua 5 bahan ketemu! Sekarang ayo belanja bahan di Toko Bahan dengan 100 Koin!'
      );
      setBulirHint('Klik tombol kuning "Lanjut ke Toko Bahan" di bawah.');
    }
  };

  const totalCost = FILTER_MATERIALS.reduce(
    (sum, mat) => sum + (quantities[mat.id] || 0) * mat.cost,
    0
  );

  const handleQtyChange = (id: string, delta: number) => {
    sound.playClick();
    setQuantities((prev) => {
      const current = prev[id] || 0;
      const next = Math.max(0, Math.min(5, current + delta));
      return { ...prev, [id]: next };
    });
  };

  const handleVerifyBudget = () => {
    const allMatch = FILTER_MATERIALS.every(
      (mat) => quantities[mat.id] === mat.requiredQty
    );

    if (totalCost > BUDGET_LIMIT) {
      sound.playError();
      setMistakes((m) => m + 1);
      onLoseLife?.();
      setBulirMood('worried');
      setBulirMsg(
        `Total belanja ${totalCost} Koin terlalu mahal (maksimal 100 Koin)! Kurangi bahan yang berlebih.`
      );
      return;
    }

    if (!allMatch) {
      sound.playError();
      setMistakes((m) => m + 1);
      const missingMat = FILTER_MATERIALS.find((m) => quantities[m.id] !== m.requiredQty);
      setBulirMood('thinking');
      setBulirMsg(
        `Jumlahnya belum pas resep! "${missingMat?.name}" harus berjumlah ${missingMat?.requiredQty}.`
      );
      return;
    }

    sound.playFanfare();
    const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
    const finalScore = score + 100 + Math.max(0, 30 - mistakes * 10);
    setScore(finalScore);
    setFinished(true);
    onComplete(finalScore, stars);
  };

  const handleReset = () => {
    sound.playClick();
    setPhase('HUNT');
    setCollectedIds([]);
    setRejectedIds([]);
    setQuantities({ batu: 0, kerikil: 0, pasir: 0, arang: 0, kapas: 0 });
    setScore(0);
    setMistakes(0);
    setBulirMood('happy');
    setBulirMsg('Ayo cari lagi 5 bahan alam penyaring air bersama Bulir dan hitung uang belanjanya!');
    setFinished(false);
  };

  const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;

  if (finished) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-8">
        <LevelCompleteBanner
          levelId={3}
          score={score}
          stars={stars}
          summaryText="Semua 5 bahan penyaring siap dan uang 100 Koin terhitung pas! Ayo rakit alatnya di Level 4!"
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
          <span>Level 3 · {LEVEL_META.roleTitle}</span>
          <span aria-hidden="true" className="text-[#69C9F0]">·</span>
          <span>
            {phase === 'HUNT'
              ? `Bahan Ketemu: ${collectedIds.length}/${FILTER_MATERIALS.length}`
              : `Belanja: ${totalCost}/${BUDGET_LIMIT} Koin`}
          </span>
          <span aria-hidden="true" className="text-[#69C9F0]">·</span>
          <span className="font-mono-num text-[#1677B8]">Skor: {score}</span>
        </div>
      </div>

      <MissionGuideCard steps={LEVEL_META.missionSteps} />

      <BulirDialog
        mood={bulirMood}
        hasCrown={hasCrown}
        speakerTitle="Bulir · Pemburu Bahan Alam"
        message={bulirMsg}
        hint={bulirHint}
        onRequestHint={handleRequestHint}
      />

      {phase === 'HUNT' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border-2 border-[#79C96B] shadow-lg min-h-[370px] bg-[#79C96B]/20">
            <img
              src={BACKDROP_IMAGES.map}
              alt="Lingkungan alam Desa Tirta Harmoni"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[380px]"
            />
            <div className="absolute inset-0 bg-[#123552]/15 pointer-events-none" />

            {SCAVENGE_NODES.map((node) => {
              const collected = collectedIds.includes(node.id);
              const rejected = rejectedIds.includes(node.id);

              return (
                <button
                  key={node.id}
                  type="button"
                  disabled={collected || rejected}
                  onClick={() => handlePickNode(node)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute flex flex-col items-center transition-transform duration-150 ${
                    collected || rejected
                      ? 'opacity-65 cursor-default'
                      : 'hover:scale-110 cursor-pointer'
                  }`}
                >
                  <div
                    className={`p-2 rounded-2xl border-2 shadow-lg ${
                      collected
                        ? 'bg-[#79C96B] border-white'
                        : rejected
                        ? 'bg-slate-400 border-white'
                        : 'bg-white/95 border-[#FFB547]'
                    }`}
                  >
                    <CartoonMaterialGraphic id={node.id} size={54} />
                  </div>
                  <span
                    className={`mt-1 px-2.5 py-0.5 rounded-lg text-[11px] font-bold shadow whitespace-nowrap flex items-center gap-1 ${
                      collected
                        ? 'bg-[#79C96B] text-white'
                        : rejected
                        ? 'bg-slate-500 text-white line-through'
                        : 'bg-white text-[#123552]'
                    }`}
                  >
                    {collected && <CheckCircle2 className="w-3 h-3" />}
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl border-2 border-[#69C9F0]/45 p-5 shadow-md flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#69C9F0]/25 pb-3">
                <div>
                  <p className="text-xs font-bold text-[#4c9140]">Tas Petualang</p>
                  <h2 className="font-display text-xl font-bold text-[#123552]">
                    5 Bahan Penyaring Alami
                  </h2>
                </div>
                <ShoppingBag className="w-6 h-6 text-[#79C96B]" />
              </div>

              <div className="space-y-2.5">
                {FILTER_MATERIALS.map((mat) => {
                  const found = collectedIds.includes(mat.id);
                  return (
                    <div
                      key={mat.id}
                      className={`p-3 rounded-2xl border transition-colors ${
                        found
                          ? 'bg-[#79C96B]/12 border-[#79C96B]'
                          : 'bg-[#FFF9E9] border-[#69C9F0]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <CartoonMaterialGraphic id={mat.id} size={32} />
                          <span className="font-bold text-sm text-[#123552]">
                            {mat.name}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-[#1677B8]">
                          {found ? 'Ketemu ✓' : 'Belum'}
                        </span>
                      </div>
                      {found && (
                        <p className="text-xs text-[#335572] mt-1 leading-snug">
                          {mat.role}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {collectedIds.length === FILTER_MATERIALS.length && (
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setPhase('BUDGET');
                  setBulirMood('thinking');
                  setBulirMsg(
                    'Ayo berhitung! Beli jumlah bahan sesuai Target Resep dengan total pas 100 Koin Desa.'
                  );
                  setBulirHint('Tekan + sampai jumlahnya sama dengan angka Target Resep.');
                }}
                className="btn-game w-full py-3.5 rounded-2xl bg-[#FFB547] hover:bg-[#f2a431] text-[#123552] font-display font-bold text-base shadow-[0_4px_0_#c9831e] cursor-pointer"
              >
                Lanjut ke Toko Bahan →
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border-2 border-[#69C9F0]/45 p-6 shadow-md space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#69C9F0]/25 pb-4">
            <div>
              <p className="text-xs font-bold text-[#1677B8]">Berhitung Belanja</p>
              <h2 className="font-display text-2xl font-bold text-[#123552]">
                Toko Bahan Penyaring Desa
              </h2>
            </div>

            <div className="flex items-center gap-4 bg-[#FFF9E9] px-4 py-2.5 rounded-2xl border border-[#FFB547]/60">
              <Coins className="w-6 h-6 text-[#FFB547]" />
              <div>
                <p className="text-[11px] font-semibold text-[#335572]">Uang Terpakai / Batas</p>
                <p
                  className={`font-mono-num text-xl font-bold ${
                    totalCost > BUDGET_LIMIT ? 'text-red-600' : 'text-[#1677B8]'
                  }`}
                >
                  {totalCost} / {BUDGET_LIMIT} Koin
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FILTER_MATERIALS.map((mat) => {
              const qty = quantities[mat.id] || 0;
              const subtotal = qty * mat.cost;
              const isExact = qty === mat.requiredQty;

              return (
                <div
                  key={mat.id}
                  className={`rounded-2xl p-4 border-2 flex flex-col justify-between gap-3 ${
                    isExact
                      ? 'bg-[#79C96B]/10 border-[#79C96B]'
                      : 'bg-[#FFF9E9] border-[#69C9F0]/35'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CartoonMaterialGraphic id={mat.id} size={42} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-lg font-bold text-[#123552]">
                          {mat.name}
                        </h3>
                        <span className="font-mono-num text-xs font-bold text-[#1677B8]">
                          {mat.cost} Koin
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#335572] mt-0.5">
                        Target Resep: <span className="font-mono-num text-[#123552]">{mat.requiredQty} buah</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#69C9F0]/25">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleQtyChange(mat.id, -1)}
                        aria-label={`Kurangi ${mat.name}`}
                        className="w-9 h-9 rounded-xl bg-white border border-[#69C9F0]/50 flex items-center justify-center text-[#123552] hover:bg-[#69C9F0]/15 cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-mono-num text-lg font-bold w-6 text-center">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQtyChange(mat.id, 1)}
                        aria-label={`Tambah ${mat.name}`}
                        className="w-9 h-9 rounded-xl bg-white border border-[#69C9F0]/50 flex items-center justify-center text-[#123552] hover:bg-[#69C9F0]/15 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-[11px] text-[#335572]">Harga</p>
                      <p className="font-mono-num text-sm font-bold text-[#123552]">
                        {subtotal} Koin
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="rounded-2xl p-5 bg-[#69C9F0]/15 border-2 border-[#1677B8]/40 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#1677B8] font-bold text-xs">
                  <Sparkles className="w-4 h-4" />
                  <span>Cek Hitunganmu</span>
                </div>
                <p className="text-sm text-[#123552]">
                  Sisa Uang:{' '}
                  <strong className="font-mono-num">
                    {BUDGET_LIMIT - totalCost} Koin
                  </strong>
                </p>
                <p className="text-xs text-[#335572]">
                  Pastikan jumlah tiap bahan sama dengan Target Resep dan totalnya 100 Koin!
                </p>
              </div>
              <button
                type="button"
                onClick={handleVerifyBudget}
                className="btn-game w-full py-3 rounded-xl bg-[#79C96B] hover:bg-[#66b858] text-white font-display font-bold text-base shadow-[0_4px_0_#4c9140] cursor-pointer"
              >
                Beli & Siapkan!
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
