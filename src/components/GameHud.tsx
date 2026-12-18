import React from 'react';
import {
  Award,
  BookMarked,
  BookOpen,
  Coins,
  Film,
  Heart,
  Map,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ScreenView } from '../types/game';
import { sound } from '../utils/sound';

interface GameHudProps {
  screen: ScreenView;
  playerName: string;
  totalScore: number;
  coins: number;
  lives: number;
  maxLives: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onGoMap: () => void;
  onOpenVideo: () => void;
  onOpenKnowledge: () => void;
  onOpenRules: () => void;
  onOpenLeaderboard: () => void;
  onOpenBadges: () => void;
  onResetProgress: () => void;
}

export const GameHud: React.FC<GameHudProps> = ({
  screen,
  totalScore,
  coins,
  lives,
  maxLives,
  soundEnabled,
  onToggleSound,
  onGoMap,
  onOpenVideo,
  onOpenKnowledge,
  onOpenRules,
  onOpenLeaderboard,
  onOpenBadges,
  onResetProgress,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#69C9F0]/35 px-3 lg:px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onGoMap();
          }}
          className="font-display text-base sm:text-xl font-bold text-[#1677B8] hover:text-[#115a8c] transition-colors whitespace-nowrap shrink-0 cursor-pointer text-left"
        >
          Misi Air Bersih
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="flex items-center gap-2.5 sm:gap-4 text-xs sm:text-sm font-semibold text-[#1E4769] overflow-x-auto">
          {screen !== 'START' && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onGoMap();
              }}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                screen === 'MAP'
                  ? 'border-[#1677B8] text-[#1677B8]'
                  : 'border-transparent hover:text-[#1677B8]'
              }`}
            >
              <Map className="w-4 h-4" />
              <span>Peta</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onOpenVideo();
            }}
            className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              screen === 'VIDEO'
                ? 'border-[#1677B8] text-[#1677B8]'
                : 'border-transparent hover:text-[#1677B8]'
            }`}
          >
            <Film className="w-4 h-4" />
            <span className="hidden md:inline">Video</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onOpenKnowledge();
            }}
            className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#1677B8] transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden md:inline">Buku IPA</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onOpenRules();
            }}
            className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#1677B8] transition-colors cursor-pointer"
          >
            <BookMarked className="w-4 h-4" />
            <span className="hidden sm:inline">Aturan</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onOpenLeaderboard();
            }}
            className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#1677B8] transition-colors cursor-pointer"
          >
            <Trophy className="w-4 h-4" />
            <span className="hidden sm:inline">Peringkat</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onOpenBadges();
            }}
            className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#1677B8] transition-colors cursor-pointer"
          >
            <Award className="w-4 h-4" />
            <span className="hidden lg:inline">Lencana</span>
          </button>
        </nav>

        {/* Zone 3: Nyawa (Lives), Koin (Currency), Skor & Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold text-[#123552]">
            {/* Nyawa Hearts */}
            <span
              className="inline-flex items-center gap-1 font-mono-num text-red-600"
              title={`Nyawa: ${lives} dari ${maxLives}`}
            >
              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
              <span>{lives}/{maxLives}</span>
            </span>

            <span aria-hidden="true" className="text-[#69C9F0] hidden sm:inline">·</span>

            {/* Koin Desa */}
            <span
              className="inline-flex items-center gap-1 font-mono-num text-[#B46A0A]"
              title="Koin Desa"
            >
              <Coins className="w-4 h-4 text-[#FFB547]" />
              <span>{coins}</span>
            </span>

            <span aria-hidden="true" className="text-[#69C9F0] hidden lg:inline">·</span>
            <span className="hidden lg:inline font-mono-num text-[#1677B8]">
              {totalScore} Poin
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
            className="w-9 h-9 rounded-xl bg-[#FFF9E9] border border-[#69C9F0]/40 flex items-center justify-center text-[#1677B8] hover:bg-[#69C9F0]/20 transition-colors cursor-pointer shrink-0"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {screen !== 'START' && (
            <button
              type="button"
              onClick={onResetProgress}
              title="Ulangi dari Awal"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#FFF9E9] border border-[#FFB547]/60 text-xs font-bold text-[#945805] hover:bg-[#FFB547]/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
