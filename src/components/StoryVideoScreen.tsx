import React from 'react';
import { ArrowRight, CheckCircle2, Droplets, ExternalLink, Map } from 'lucide-react';
import {
  LIQUID_WASTE_EXAMPLES,
  YOUTUBE_EMBED_URL,
  YOUTUBE_VIDEO_URL,
} from '../data/gameData';
import { sound } from '../utils/sound';
import { BulirDialog } from './BulirMascot';
import { CartoonTrashGraphic } from './CartoonItems';

interface StoryVideoScreenProps {
  playerName: string;
  hasCrown?: boolean;
  onStartLevel1: () => void;
  onGoMap: () => void;
}

export const StoryVideoScreen: React.FC<StoryVideoScreenProps> = ({
  playerName,
  hasCrown = false,
  onStartLevel1,
  onGoMap,
}) => {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#1677B8]">
            Video Penjelasan Awal · Halo, {playerName}!
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#123552]">
            Tonton Video Dulu Sebelum Membantu Bulir!
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            sound.playSplash();
            onStartLevel1();
          }}
          className="btn-game inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#79C96B] hover:bg-[#66b858] text-white font-display font-bold text-sm shadow-[0_3px_0_#4c9140] cursor-pointer whitespace-nowrap"
        >
          <span>Lanjut ke Level 1: Detektif Air</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Bulir Intro */}
      <BulirDialog
        mood="happy"
        hasCrown={hasCrown}
        speakerTitle="Bulir · Maskot Desa Tirta Harmoni"
        message={`Halo ${playerName}! Aku Bulir. Tonton video di bawah ini tentang kebersihan sungai, macam sampah, contoh limbah cair, dan filter air, lalu bantu aku membersihkan sungai ya!`}
      />

      {/* Embedded YouTube Video Player + Key Takeaways Side-by-Side */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-[#0F3554] rounded-3xl overflow-hidden border-4 border-[#1677B8] shadow-xl flex flex-col justify-between">
          <div className="aspect-video w-full bg-black">
            <iframe
              className="w-full h-full"
              src={YOUTUBE_EMBED_URL}
              title="Video Penjelasan Kebersihan Sungai dan Filter Air Sederhana"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="bg-[#123552] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-white/90">
            <span>Video Pembelajaran IPA Kebersihan Sungai & Filter Air</span>
            <a
              href={YOUTUBE_VIDEO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#FFB547] hover:underline"
            >
              <span>Buka di YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Grade 5 Quick Summary Cards next to video */}
        <div className="lg:col-span-5 bg-white rounded-3xl border-2 border-[#69C9F0]/45 p-5 shadow-md flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold text-[#123552]">
              Ringkasan Penting dari Video:
            </h2>

            {/* Macam Sampah */}
            <div className="bg-[#FFF9E9] rounded-2xl p-3 border border-[#69C9F0]/35 space-y-2">
              <p className="text-xs font-bold text-[#1677B8]">1. Macam-Macam Sampah</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white rounded-xl p-2 border border-[#79C96B]/50">
                  <CartoonTrashGraphic id="Sisa Sayur" size={38} className="mx-auto" />
                  <p className="text-[11px] font-bold text-[#37702d] mt-1">Organik</p>
                  <p className="text-[10px] text-[#335572]">Sisa sayur/daun</p>
                </div>
                <div className="bg-white rounded-xl p-2 border border-[#69C9F0]/50">
                  <CartoonTrashGraphic id="Botol Plastik" size={38} className="mx-auto" />
                  <p className="text-[11px] font-bold text-[#1677B8] mt-1">Anorganik</p>
                  <p className="text-[10px] text-[#335572]">Plastik & kaleng</p>
                </div>
                <div className="bg-white rounded-xl p-2 border border-[#FFB547]/50">
                  <CartoonTrashGraphic id="Baterai Bekas" size={38} className="mx-auto" />
                  <p className="text-[11px] font-bold text-[#B46A0A] mt-1">Sampah B3</p>
                  <p className="text-[10px] text-[#335572]">Baterai & racun</p>
                </div>
              </div>
            </div>

            {/* Contoh Limbah Cair */}
            <div className="bg-[#F2FAFF] rounded-2xl p-3 border border-[#69C9F0]/40 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1677B8]">
                <Droplets className="w-4 h-4" />
                <span>2. Contoh Limbah Cair di Sekitar Kita</span>
              </div>
              <ul className="space-y-1 text-xs text-[#123552]">
                {LIQUID_WASTE_EXAMPLES.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}:</strong>{' '}
                    <span className="text-[#335572]">{item.impact}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Filter & Sikap */}
            <div className="bg-[#F4FBF2] rounded-2xl p-3 border border-[#79C96B]/45 space-y-1">
              <p className="text-xs font-bold text-[#37702d]">
                3. Filter Air & Sikap Menjaga Sungai
              </p>
              <p className="text-xs text-[#123552] leading-snug flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#4c9140] shrink-0 mt-0.5" />
                <span>
                  Susun filter dari kasar ke halus (Batu → Kerikil → Pasir → Arang → Kapas). Pilah sampah & jangan buang limbah cair ke sungai!
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Connect directly to Level 1 */}
      <section className="bg-white rounded-3xl border-2 border-[#79C96B] p-5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <p className="text-xs font-bold text-[#4c9140]">
            Sudah Selesai Menonton?
          </p>
          <h3 className="font-display text-xl font-bold text-[#123552]">
            Ayo Bantu Bulir di Level 1: Detektif Air!
          </h3>
          <p className="text-sm text-[#335572]">
            Gerakkan Bulir melompat mengambil sampah & limbah cair di sungai sambil menjawab pertanyaan!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onGoMap();
            }}
            className="btn-game inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#FFF9E9] border border-[#69C9F0] text-sm font-bold text-[#1677B8] cursor-pointer"
          >
            <Map className="w-4 h-4" />
            <span>Lihat Peta Desa</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playSplash();
              onStartLevel1();
            }}
            className="btn-game inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#79C96B] hover:bg-[#66b858] text-white font-display font-bold text-base shadow-[0_4px_0_#4c9140] cursor-pointer whitespace-nowrap"
          >
            <span>Mulai Level 1 bersama Bulir</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </main>
  );
};
