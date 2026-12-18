import React from 'react';
import { BookMarked, Coins, Heart, HelpCircle, Star, Trophy, Users, X } from 'lucide-react';
import { BulirMascot } from './BulirMascot';

interface RulesModalProps {
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ onClose }) => {
  const rules = [
    {
      icon: Star,
      color: '#FFB547',
      title: '1. Misi, Level & Lencana',
      desc: 'Selesaikan 5 level secara berurutan (Detektif Air sampai Penjaga Air). Tiap selesai level, kamu mendapat Skor, Bintang (1–3), dan Lencana.',
    },
    {
      icon: Heart,
      color: '#EF4444',
      title: '2. Aturan Nyawa (3 Hati)',
      desc: 'Kamu punya 3 Nyawa ❤️. Jika menjawab salah atau menabrak ikan di sungai, Nyawa berkurang 1. Jika habis, isi ulang di Toko Koin atau ulangi misi.',
    },
    {
      icon: Coins,
      color: '#1677B8',
      title: '3. Koin Desa (Mata Uang)',
      desc: 'Kumpulkan Koin Desa dari tiap jawaban benar dan Misi Rahasia. Gunakan Koin untuk membeli tambahan Nyawa ❤️ atau Mahkota Emas Bulir!',
    },
    {
      icon: HelpCircle,
      color: '#8B5CF6',
      title: '4. Misi Rahasia (Teka-Teki)',
      desc: 'Pecahkan Surat Misteri di Peta Desa untuk meraih hadiah +40 Koin Desa dan +80 Poin bonus.',
    },
    {
      icon: Users,
      color: '#4c9140',
      title: '5. Misi Gotong Royong & Peringkat',
      desc: 'Gabungkan Koin bersama warga desa membangun Taman Saring Sungai, dan lihat posisimu di Papan Peringkat Kelas!',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F3554]/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-modal-title"
    >
      <div className="bg-[#FFF9E9] rounded-3xl border-2 border-[#69C9F0] max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="bg-white px-6 py-4 border-b border-[#69C9F0]/35 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BookMarked className="w-6 h-6 text-[#1677B8]" />
            <h2 id="rules-modal-title" className="font-display text-xl sm:text-2xl font-bold text-[#123552]">
              Buku Aturan Main
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Buku Aturan"
            className="w-9 h-9 rounded-xl bg-[#FFF9E9] hover:bg-[#69C9F0]/20 flex items-center justify-center text-[#123552] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-[#69C9F0]/40 flex items-center gap-4">
            <BulirMascot mood="happy" size={64} />
            <p className="text-sm text-[#335572] leading-snug">
              Ikuti aturan main di bawah ini agar petualanganmu bersama{' '}
              <strong className="text-[#1677B8]">Bulir</strong> berjalan seru dan meraih juara 1 di Papan Peringkat!
            </p>
          </div>

          <div className="space-y-3">
            {rules.map((r) => {
              const Icon = r.icon;
              return (
                <div
                  key={r.title}
                  className="bg-white rounded-2xl p-4 border border-[#69C9F0]/35 flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFF9E9] border border-[#69C9F0]/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" style={{ color: r.color }} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#123552]">
                      {r.title}
                    </h3>
                    <p className="text-sm text-[#335572] leading-snug mt-0.5">
                      {r.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#79C96B]/15 border border-[#79C96B] rounded-2xl p-4 flex items-center gap-3 text-sm font-semibold text-[#123552]">
            <Trophy className="w-5 h-5 text-[#4c9140] shrink-0" />
            <span>Selesaikan semua misi tepat dan cermat untuk mendapat Sertifikat Penjaga Air!</span>
          </div>
        </div>
      </div>
    </div>
  );
};
