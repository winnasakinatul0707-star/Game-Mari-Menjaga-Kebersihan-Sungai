import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  ExternalLink,
  Lock,
  Map,
  Play,
} from 'lucide-react';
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
  videoWatched: boolean;
  onVideoWatched: () => void;
  onStartLevel1: () => void;
  onGoMap: () => void;
}

const REQUIRED_WATCH_SECONDS = 20;

export const StoryVideoScreen: React.FC<StoryVideoScreenProps> = ({
  playerName,
  hasCrown = false,
  videoWatched,
  onVideoWatched,
  onStartLevel1,
  onGoMap,
}) => {
  const [hasStartedWatching, setHasStartedWatching] = useState(videoWatched);
  const [watchSeconds, setWatchSeconds] = useState(
    videoWatched ? REQUIRED_WATCH_SECONDS : 0
  );
  const [autoplay, setAutoplay] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  // Sync if already watched from saved progress
  useEffect(() => {
    if (videoWatched) {
      setHasStartedWatching(true);
      setWatchSeconds(REQUIRED_WATCH_SECONDS);
    }
  }, [videoWatched]);

  // Listen to YouTube IFrame postMessage API for play/end events
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (typeof event.data !== 'string') return;
      try {
        const parsed = JSON.parse(event.data) as {
          event?: string;
          info?: { playerState?: number };
        };
        const playerState = parsed?.info?.playerState;
        // 1 = Playing, 0 = Ended
        if (playerState === 1) {
          setHasStartedWatching(true);
        } else if (playerState === 0) {
          setHasStartedWatching(true);
          setWatchSeconds(REQUIRED_WATCH_SECONDS);
          if (!videoWatched) {
            sound.playFanfare();
            onVideoWatched();
          }
        }
      } catch {
        // Ignore unrelated postMessages
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onVideoWatched, videoWatched]);

  // Count real seconds watched once student presses play or opens YouTube
  useEffect(() => {
    if (!hasStartedWatching || videoWatched) return;

    const timer = window.setInterval(() => {
      setWatchSeconds((prev) => {
        const next = Math.min(REQUIRED_WATCH_SECONDS, prev + 1);
        if (next >= REQUIRED_WATCH_SECONDS) {
          sound.playFanfare();
          onVideoWatched();
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [hasStartedWatching, videoWatched, onVideoWatched]);

  const handleStartVideo = () => {
    sound.playPop();
    setAutoplay(true);
    setHasStartedWatching(true);
  };

  const watchPercent = Math.min(
    100,
    Math.round((watchSeconds / REQUIRED_WATCH_SECONDS) * 100)
  );
  const canStartLevel1 = videoWatched || watchSeconds >= REQUIRED_WATCH_SECONDS;

  const embedSrc = `${YOUTUBE_EMBED_URL}?enablejsapi=1&rel=0${
    autoplay ? '&autoplay=1' : ''
  }`;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#1677B8]">
            Wajib Tonton Video Awal · Halo, {playerName}!
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#123552]">
            Tonton Video Dulu Sebelum Masuk Level 1!
          </h1>
        </div>
        <button
          type="button"
          disabled={!canStartLevel1}
          onClick={() => {
            if (!canStartLevel1) return;
            sound.playSplash();
            onStartLevel1();
          }}
          className={`btn-game inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-display font-bold text-sm whitespace-nowrap ${
            canStartLevel1
              ? 'bg-[#79C96B] hover:bg-[#66b858] text-white shadow-[0_3px_0_#4c9140] cursor-pointer'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
          }`}
        >
          {canStartLevel1 ? (
            <>
              <span>Lanjut ke Level 1: Detektif Air</span>
              <ArrowRight className="w-4 h-4" />
            </>
          ) : (
            <>
              <Lock className="w-4 h-4" />
              <span>Tonton Video Dulu ({watchSeconds}/{REQUIRED_WATCH_SECONDS}d)</span>
            </>
          )}
        </button>
      </div>

      {/* Bulir Intro */}
      <BulirDialog
        mood={canStartLevel1 ? 'excited' : 'happy'}
        hasCrown={hasCrown}
        speakerTitle="Bulir · Maskot Desa Tirta Harmoni"
        message={
          canStartLevel1
            ? `Hebat ${playerName}! Kamu sudah menonton video penjelasan dan membuka Lencana Penonton Cerdas! Sekarang ayo bantu aku di Level 1!`
            : `Halo ${playerName}! Sebelum main Level 1, klik "Putar Video" di bawah dan tonton penjelasannya dulu ya agar kamu tahu macam sampah, contoh limbah cair, dan filter air!`
        }
      />

      {/* Embedded YouTube Video Player + Key Takeaways Side-by-Side */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-[#0F3554] rounded-3xl overflow-hidden border-4 border-[#1677B8] shadow-xl flex flex-col justify-between">
          <div className="aspect-video w-full bg-black relative">
            <iframe
              ref={iframeRef}
              onLoad={() => {
                try {
                  iframeRef.current?.contentWindow?.postMessage(
                    JSON.stringify({ event: 'listening' }),
                    '*'
                  );
                } catch {
                  // Ignore cross-origin postMessage restrictions
                }
              }}
              className="w-full h-full"
              src={embedSrc}
              title="Video Penjelasan Kebersihan Sungai dan Filter Air Sederhana"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />

            {!hasStartedWatching && (
              <button
                type="button"
                onClick={handleStartVideo}
                className="absolute inset-0 bg-[#0F3554]/60 hover:bg-[#0F3554]/45 transition-colors flex flex-col items-center justify-center gap-3 text-white cursor-pointer p-4"
              >
                <div className="w-20 h-20 rounded-full bg-[#FFB547] border-4 border-white shadow-2xl flex items-center justify-center text-[#123552] hover:scale-110 transition-transform">
                  <Play className="w-9 h-9 fill-current ml-1" />
                </div>
                <span className="font-display text-lg sm:text-xl font-bold bg-[#123552]/90 px-5 py-2 rounded-2xl border border-white/30">
                  Klik di Sini untuk Memutar Video!
                </span>
              </button>
            )}
          </div>

          <div className="bg-[#123552] px-4 py-3 space-y-2 text-xs text-white/95">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold">
                {canStartLevel1
                  ? 'Video selesai ditonton · Level 1 & Lencana Penonton Cerdas Terbuka ✓'
                  : hasStartedWatching
                  ? `Sedang menonton video... (${watchSeconds}/${REQUIRED_WATCH_SECONDS} detik)`
                  : 'Klik Putar Video di atas untuk membuka misi Level 1'}
              </span>
              <a
                href={YOUTUBE_VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setHasStartedWatching(true)}
                className="inline-flex items-center gap-1 font-bold text-[#FFB547] hover:underline"
              >
                <span>Buka di YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  canStartLevel1 ? 'bg-[#79C96B]' : 'bg-[#FFB547]'
                }`}
                style={{ width: `${watchPercent}%` }}
              />
            </div>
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

      {/* Connect directly to Level 1 (locked until watched) */}
      <section className="bg-white rounded-3xl border-2 border-[#79C96B] p-5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <p className="text-xs font-bold text-[#4c9140]">
            {canStartLevel1 ? 'Siap Memulai Petualangan!' : 'Syarat Masuk Level 1'}
          </p>
          <h3 className="font-display text-xl font-bold text-[#123552]">
            {canStartLevel1
              ? 'Ayo Bantu Bulir di Level 1: Detektif Air!'
              : 'Tonton Video Terlebih Dahulu'}
          </h3>
          <p className="text-sm text-[#335572]">
            {canStartLevel1
              ? 'Gerakkan Bulir melompat sampai menyentuh sampah & limbah cair di sungai sambil menjawab soal!'
              : `Putar dan tonton video di atas (${watchSeconds}/${REQUIRED_WATCH_SECONDS} detik) untuk membuka kunci Level 1.`}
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
            disabled={!canStartLevel1}
            onClick={() => {
              if (!canStartLevel1) return;
              sound.playSplash();
              onStartLevel1();
            }}
            className={`btn-game inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-display font-bold text-base whitespace-nowrap ${
              canStartLevel1
                ? 'bg-[#79C96B] hover:bg-[#66b858] text-white shadow-[0_4px_0_#4c9140] cursor-pointer'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            {canStartLevel1 ? (
              <>
                <span>Mulai Level 1 bersama Bulir</span>
                <ArrowRight className="w-5 h-5" />
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Tonton Video Dulu</span>
              </>
            )}
          </button>
        </div>
      </section>
    </main>
  );
};
