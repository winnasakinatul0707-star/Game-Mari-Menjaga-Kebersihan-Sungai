import React, { useState } from 'react';
import { Compass, Play, ShieldCheck, UserPlus, Wrench } from 'lucide-react';
import { BACKDROP_IMAGES, LEVEL_LIST } from '../data/gameData';
import { sound } from '../utils/sound';
import { BulirMascot } from './BulirMascot';

interface StartScreenProps {
  initialName: string;
  hasProgress: boolean;
  videoWatched: boolean;
  hasCrown?: boolean;
  onStartAdventure: (name: string) => void;
  onNewStudent: (name: string) => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  initialName,
  hasProgress,
  videoWatched,
  hasCrown = false,
  onStartAdventure,
  onNewStudent,
}) => {
  const [name, setName] = useState(initialName === 'Petualang Cilik' ? '' : initialName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playSplash();
    const cleaned = name.trim() || 'Petualang Cilik';
    onStartAdventure(cleaned);
  };

  const handleStartAsNewStudent = () => {
    sound.playPop();
    const cleaned = name.trim() || 'Siswa Baru';
    onNewStudent(cleaned);
  };

  const hasExistingStudent =
    hasProgress || videoWatched || initialName !== 'Petualang Cilik';

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      <section className="relative rounded-3xl overflow-hidden bg-white border-2 border-[#69C9F0]/45 shadow-[0_14px_38px_rgba(22,119,184,0.14)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-sm font-bold text-[#1677B8]">
              Game IPA Seru · Kelas V SD
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#123552] leading-tight">
              Misi Air Bersih: Petualangan Penjaga Air
            </h1>
            <p className="text-base sm:text-lg font-semibold text-[#1677B8]">
              “Temukan Masalahnya, Buat Solusinya, Selamatkan Lingkungan!”
            </p>
            <p className="text-[15px] leading-relaxed text-[#335572]">
              Sungai Desa Tirta Harmoni sedang kotor penuh sampah dan limbah cair! Ayo bantu{' '}
              <strong className="text-[#1677B8]">Bulir</strong> menjaga kebersihan sungai desa,
              merakit penyaring air, dan bersaing sehat di Papan Peringkat Kelas!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="player-name"
                className="block text-sm font-bold text-[#123552] mb-1.5"
              >
                Tulis Namamu (akan tampil di Papan Peringkat Kelas):
              </label>
              <input
                id="player-name"
                type="text"
                maxLength={28}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Bima (Kelas 5A)..."
                className="w-full px-4 py-3 rounded-xl bg-[#FFF9E9] border-2 border-[#69C9F0]/60 focus:border-[#1677B8] focus:outline-none text-base font-semibold text-[#123552]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="btn-game w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#FFB547] hover:bg-[#f5a631] text-[#123552] font-display font-bold text-lg shadow-[0_5px_0_#c9831e] cursor-pointer whitespace-nowrap"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>
                  {videoWatched ? 'Lanjutkan Bermain' : 'Tonton Video & Mulai!'}
                </span>
              </button>

              {hasExistingStudent && (
                <button
                  type="button"
                  onClick={handleStartAsNewStudent}
                  className="btn-game w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-[#FFF9E9] hover:bg-[#69C9F0]/20 border-2 border-[#69C9F0] text-[#1677B8] font-display font-bold text-sm cursor-pointer whitespace-nowrap"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Ganti / Siswa Baru</span>
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] bg-gradient-to-br from-[#69C9F0] to-[#1677B8]">
          <img
            src={BACKDROP_IMAGES.map}
            alt="Pemandangan sungai dan desa Tirta Harmoni"
            referrerPolicy="no-referrer"
            className="w-full h-full lg:h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F3554]/80 via-[#0F3554]/20 to-transparent" />

          <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3.5 shadow-lg border border-[#69C9F0]/40">
            <BulirMascot mood="excited" size={68} hasCrown={hasCrown} />
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#1677B8]">Halo! Aku Bulir</p>
              <p className="text-sm font-semibold text-[#123552] leading-snug">
                “Tonton video penjelasan dulu, lalu bantu aku membersihkan sungai bersama teman-teman sekelasmu!”
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#123552]">
              5 Peran Seru Bersama Bulir
            </h2>
            <p className="text-sm text-[#335572]">
              Setiap selesai satu misi, kamu naik pangkat, dapat Koin Desa, dan membuka lencana kartun lucu.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold text-[#1677B8]">
            <span className="inline-flex items-center gap-1"><Compass className="w-4 h-4" /> Menyelidiki</span>
            <span className="inline-flex items-center gap-1"><Wrench className="w-4 h-4" /> Merakit Alat</span>
            <span className="inline-flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Menjaga Sungai</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {LEVEL_LIST.map((lvl) => (
            <div
              key={lvl.id}
              className="bg-white rounded-2xl p-4 border border-[#69C9F0]/35 shadow-[0_4px_14px_rgba(22,119,184,0.06)] flex flex-col justify-between gap-2"
            >
              <div>
                <p className="text-xs font-bold text-[#1677B8]">Level {lvl.id}</p>
                <h3 className="font-display text-lg font-bold text-[#123552] mt-0.5">
                  {lvl.roleTitle}
                </h3>
                <p className="text-xs text-[#335572] mt-1 leading-snug">
                  {lvl.missionTitle}
                </p>
              </div>
              <p className="text-[11px] font-semibold text-[#55829F] pt-2 border-t border-[#69C9F0]/20">
                {lvl.stemFocus}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
