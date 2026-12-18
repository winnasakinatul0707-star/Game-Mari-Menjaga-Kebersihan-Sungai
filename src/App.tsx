/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useState } from 'react';
import { AdventureMap } from './components/AdventureMap';
import { BadgeModal } from './components/BadgeModal';
import { getUnlockedBadgeIds } from './components/CartoonBadges';
import { GameHud } from './components/GameHud';
import { KnowledgeBookModal } from './components/KnowledgeBookModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { RulesModal } from './components/RulesModal';
import { StartScreen } from './components/StartScreen';
import { StoryVideoScreen } from './components/StoryVideoScreen';
import { Level1Detective } from './components/levels/Level1Detective';
import { Level2Scientist } from './components/levels/Level2Scientist';
import { Level3Hunter } from './components/levels/Level3Hunter';
import { Level4Engineer } from './components/levels/Level4Engineer';
import { Level5Guardian } from './components/levels/Level5Guardian';
import { INITIAL_PROGRESS, MYSTERY_RIDDLE } from './data/gameData';
import { LeaderboardEntry, LevelId, PlayerProgress, ScreenView } from './types/game';
import { sound } from './utils/sound';

const STORAGE_KEY = 'misi_air_bersih_progress_v1';
const ROSTER_STORAGE_KEY = 'misi_air_bersih_local_roster_v1';

function createStudentId(): string {
  return `stu_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function loadProgress(): PlayerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        ...INITIAL_PROGRESS,
        studentId: createStudentId(),
      };
    }
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const levels = {
      ...INITIAL_PROGRESS.levels,
      ...(parsed.levels || {}),
    };
    const alreadyCompletedL1 = Boolean(levels[1]?.completed);
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
      studentId:
        typeof parsed.studentId === 'string' && parsed.studentId.trim()
          ? parsed.studentId
          : createStudentId(),
      coins: typeof parsed.coins === 'number' ? parsed.coins : INITIAL_PROGRESS.coins,
      lives: typeof parsed.lives === 'number' ? parsed.lives : INITIAL_PROGRESS.lives,
      maxLives:
        typeof parsed.maxLives === 'number' ? parsed.maxLives : INITIAL_PROGRESS.maxLives,
      videoWatched: Boolean(parsed.videoWatched) || alreadyCompletedL1,
      mysterySolved: Boolean(parsed.mysterySolved),
      coopContributed:
        typeof parsed.coopContributed === 'number'
          ? parsed.coopContributed
          : INITIAL_PROGRESS.coopContributed,
      bulirCrownUnlocked: Boolean(parsed.bulirCrownUnlocked),
      levels,
      unlockedKnowledge: Array.isArray(parsed.unlockedKnowledge)
        ? parsed.unlockedKnowledge
        : [1],
      leaderboard: [],
    };
  } catch {
    return {
      ...INITIAL_PROGRESS,
      studentId: createStudentId(),
    };
  }
}

function loadLocalRoster(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(ROSTER_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function computeTotalScore(
  p: Pick<PlayerProgress, 'levels' | 'mysterySolved' | 'coopContributed'>
): number {
  const levelSum = Object.values(p.levels).reduce((sum, l) => sum + l.bestScore, 0);
  const mysteryBonus = p.mysterySolved ? MYSTERY_RIDDLE.rewardScore : 0;
  const coopSteps = Math.max(0, Math.floor((p.coopContributed - 40) / 20));
  return levelSum + mysteryBonus + coopSteps * 50;
}

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(loadProgress);
  const [localRoster, setLocalRoster] = useState<LeaderboardEntry[]>(loadLocalRoster);
  const [hasEnteredGame, setHasEnteredGame] = useState(
    () =>
      progress.videoWatched ||
      Object.values(progress.levels).some((l) => l.completed) ||
      progress.playerName !== 'Petualang Cilik'
  );
  const [screen, setScreen] = useState<ScreenView>('START');
  const [activeLevel, setActiveLevel] = useState<LevelId>(1);
  const [showKnowledge, setShowKnowledge] = useState(false);
  const [showBadges, setShowBadges] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const syncLeaderboard = useCallback((p: PlayerProgress) => {
    if (!p.studentId) return;
    const stars = Object.values(p.levels).reduce((sum, l) => sum + l.stars, 0);
    const completedLevels = Object.values(p.levels).filter((l) => l.completed).length;
    const badgesCount = getUnlockedBadgeIds(p).length;

    const payload: LeaderboardEntry = {
      id: p.studentId,
      name: p.playerName || 'Petualang Cilik',
      score: p.totalScore,
      stars,
      badgesCount,
      completedLevels,
      hasCrown: p.bulirCrownUnlocked,
      updatedAt: new Date().toISOString(),
    };

    // Update local multi-student roster
    setLocalRoster((prev) => {
      const next = [
        ...prev.filter((item) => item.id !== payload.id),
        payload,
      ];
      try {
        localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });

    // Push to shared server classroom leaderboard
    fetch('/api/leaderboard', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {
      // Ignore network errors while offline; local roster still updates
    });
  }, []);

  // Keep Web Audio sound preference & localStorage synced
  useEffect(() => {
    sound.enabled = progress.soundEnabled;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  // Sync student score to shared classroom leaderboard whenever score/badges/name change
  const badgeCount = getUnlockedBadgeIds(progress).length;
  const totalStars = Object.values(progress.levels).reduce((sum, l) => sum + l.stars, 0);

  useEffect(() => {
    if (!hasEnteredGame) return;
    syncLeaderboard(progress);
  }, [
    hasEnteredGame,
    progress.studentId,
    progress.playerName,
    progress.totalScore,
    totalStars,
    badgeCount,
    progress.bulirCrownUnlocked,
    syncLeaderboard,
  ]);

  const hasAnyCompleted = Object.values(progress.levels).some((l) => l.completed);

  const handleStartAdventure = (playerName: string) => {
    const updated: PlayerProgress = {
      ...progress,
      studentId: progress.studentId || createStudentId(),
      playerName,
    };
    setProgress(updated);
    setHasEnteredGame(true);
    syncLeaderboard(updated);
    setScreen(updated.videoWatched ? 'MAP' : 'VIDEO');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewStudent = (playerName: string) => {
    const fresh: PlayerProgress = {
      ...INITIAL_PROGRESS,
      studentId: createStudentId(),
      playerName,
      soundEnabled: progress.soundEnabled,
    };
    setProgress(fresh);
    setHasEnteredGame(true);
    syncLeaderboard(fresh);
    setScreen('VIDEO');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVideoWatched = useCallback(() => {
    setProgress((prev) => {
      if (prev.videoWatched) return prev;
      return {
        ...prev,
        videoWatched: true,
      };
    });
  }, []);

  const handleSelectLevel = (levelId: LevelId) => {
    // Enforce mandatory video watching before entering Level 1
    if (levelId === 1 && !progress.videoWatched) {
      setScreen('VIDEO');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveLevel(levelId);
    setScreen('LEVEL');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEarnCoins = (amount: number) => {
    if (amount <= 0) return;
    setProgress((prev) => ({
      ...prev,
      coins: prev.coins + amount,
    }));
  };

  const handleLoseLife = () => {
    setProgress((prev) => ({
      ...prev,
      lives: Math.max(0, prev.lives - 1),
    }));
  };

  const handleRefillLives = (costCoins: number) => {
    setProgress((prev) => {
      if (costCoins > 0 && prev.coins < costCoins) return prev;
      return {
        ...prev,
        coins: Math.max(0, prev.coins - costCoins),
        lives: prev.maxLives,
      };
    });
  };

  const handleSolveMystery = (bonusCoins: number, _bonusScore: number) => {
    setProgress((prev) => {
      if (prev.mysterySolved) return prev;
      const next = {
        ...prev,
        coins: prev.coins + bonusCoins,
        mysterySolved: true,
      };
      return {
        ...next,
        totalScore: computeTotalScore(next),
      };
    });
  };

  const handleContributeCoop = (costCoins: number, amount: number) => {
    setProgress((prev) => {
      if (prev.coins < costCoins || prev.coopContributed >= 100) return prev;
      const next = {
        ...prev,
        coins: prev.coins - costCoins,
        coopContributed: Math.min(100, prev.coopContributed + amount),
      };
      return {
        ...next,
        totalScore: computeTotalScore(next),
      };
    });
  };

  const handleBuyLife = (costCoins: number) => {
    setProgress((prev) => {
      if (prev.coins < costCoins || prev.lives >= prev.maxLives) return prev;
      return {
        ...prev,
        coins: prev.coins - costCoins,
        lives: Math.min(prev.maxLives, prev.lives + 1),
      };
    });
  };

  const handleBuyCrown = (costCoins: number) => {
    setProgress((prev) => {
      if (prev.coins < costCoins || prev.bulirCrownUnlocked) return prev;
      return {
        ...prev,
        coins: prev.coins - costCoins,
        bulirCrownUnlocked: true,
      };
    });
  };

  const handleCompleteLevel = (levelId: LevelId, score: number, stars: number) => {
    setProgress((prev) => {
      const prevLevel = prev.levels[levelId];
      const nextBestScore = Math.max(prevLevel.bestScore, score);
      const nextStars = Math.max(prevLevel.stars, stars);
      const updatedLevels = {
        ...prev.levels,
        [levelId]: {
          completed: true,
          stars: nextStars,
          bestScore: nextBestScore,
        },
      };

      const nextKnowledge = Array.from(
        new Set([
          ...prev.unlockedKnowledge,
          levelId,
          ...(levelId < 5 ? [levelId + 1] : []),
        ])
      );

      const completionCoinBonus = prevLevel.completed ? 10 : 25;
      const next = {
        ...prev,
        coins: prev.coins + completionCoinBonus,
        levels: updatedLevels,
        unlockedKnowledge: nextKnowledge,
      };

      return {
        ...next,
        totalScore: computeTotalScore(next),
      };
    });
  };

  const handleToggleSound = () => {
    setProgress((prev) => {
      const nextSound = !prev.soundEnabled;
      sound.enabled = nextSound;
      if (nextSound) sound.playPop();
      return { ...prev, soundEnabled: nextSound };
    });
  };

  const handleConfirmReset = () => {
    sound.playClick();
    setProgress((prev) => ({
      ...INITIAL_PROGRESS,
      studentId: createStudentId(),
      soundEnabled: prev.soundEnabled,
    }));
    setHasEnteredGame(false);
    setShowResetConfirm(false);
    setScreen('START');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9E9] text-[#123552]">
      <GameHud
        screen={screen}
        playerName={progress.playerName}
        totalScore={progress.totalScore}
        coins={progress.coins}
        lives={progress.lives}
        maxLives={progress.maxLives}
        soundEnabled={progress.soundEnabled}
        onToggleSound={handleToggleSound}
        onGoMap={() => setScreen('MAP')}
        onOpenVideo={() => setScreen('VIDEO')}
        onOpenKnowledge={() => setShowKnowledge(true)}
        onOpenRules={() => setShowRules(true)}
        onOpenLeaderboard={() => setShowLeaderboard(true)}
        onOpenBadges={() => setShowBadges(true)}
        onResetProgress={() => setShowResetConfirm(true)}
      />

      <div className="flex-1">
        {screen === 'START' && (
          <StartScreen
            initialName={progress.playerName}
            hasProgress={hasAnyCompleted}
            videoWatched={progress.videoWatched}
            hasCrown={progress.bulirCrownUnlocked}
            onStartAdventure={handleStartAdventure}
            onNewStudent={handleNewStudent}
          />
        )}

        {screen === 'VIDEO' && (
          <StoryVideoScreen
            playerName={progress.playerName}
            hasCrown={progress.bulirCrownUnlocked}
            videoWatched={progress.videoWatched}
            onVideoWatched={handleVideoWatched}
            onStartLevel1={() => handleSelectLevel(1)}
            onGoMap={() => setScreen('MAP')}
          />
        )}

        {screen === 'MAP' && (
          <AdventureMap
            progress={progress}
            onSelectLevel={handleSelectLevel}
            onGoVideo={() => setScreen('VIDEO')}
            onOpenCertificate={() => setShowBadges(true)}
            onSolveMystery={handleSolveMystery}
            onContributeCoop={handleContributeCoop}
            onBuyLife={handleBuyLife}
            onBuyCrown={handleBuyCrown}
          />
        )}

        {screen === 'LEVEL' && (
          <>
            {activeLevel === 1 && (
              <Level1Detective
                lives={progress.lives}
                coins={progress.coins}
                hasCrown={progress.bulirCrownUnlocked}
                onLoseLife={handleLoseLife}
                onRefillLives={handleRefillLives}
                onEarnCoins={handleEarnCoins}
                onComplete={(score, stars) => handleCompleteLevel(1, score, stars)}
                onExit={() => setScreen('MAP')}
              />
            )}
            {activeLevel === 2 && (
              <Level2Scientist
                hasCrown={progress.bulirCrownUnlocked}
                onLoseLife={handleLoseLife}
                onEarnCoins={handleEarnCoins}
                onComplete={(score, stars) => handleCompleteLevel(2, score, stars)}
                onExit={() => setScreen('MAP')}
              />
            )}
            {activeLevel === 3 && (
              <Level3Hunter
                hasCrown={progress.bulirCrownUnlocked}
                onLoseLife={handleLoseLife}
                onEarnCoins={handleEarnCoins}
                onComplete={(score, stars) => handleCompleteLevel(3, score, stars)}
                onExit={() => setScreen('MAP')}
              />
            )}
            {activeLevel === 4 && (
              <Level4Engineer
                hasCrown={progress.bulirCrownUnlocked}
                onLoseLife={handleLoseLife}
                onComplete={(score, stars) => handleCompleteLevel(4, score, stars)}
                onExit={() => setScreen('MAP')}
              />
            )}
            {activeLevel === 5 && (
              <Level5Guardian
                lives={progress.lives}
                coins={progress.coins}
                hasCrown={progress.bulirCrownUnlocked}
                onLoseLife={handleLoseLife}
                onRefillLives={handleRefillLives}
                onEarnCoins={handleEarnCoins}
                onComplete={(score, stars) => handleCompleteLevel(5, score, stars)}
                onExit={() => setScreen('MAP')}
              />
            )}
          </>
        )}
      </div>

      {/* Quiet Game Footer */}
      <footer className="mt-10 py-5 px-4 border-t border-[#69C9F0]/30 text-center text-xs text-[#335572]">
        Misi Air Bersih: Petualangan Penjaga Air · Game Belajar IPA Kelas V SD
      </footer>

      {/* Modals */}
      {showKnowledge && (
        <KnowledgeBookModal
          progress={progress}
          onClose={() => setShowKnowledge(false)}
        />
      )}

      {showRules && <RulesModal onClose={() => setShowRules(false)} />}

      {showLeaderboard && (
        <LeaderboardModal
          progress={progress}
          localRoster={localRoster}
          onClose={() => setShowLeaderboard(false)}
        />
      )}

      {showBadges && (
        <BadgeModal progress={progress} onClose={() => setShowBadges(false)} />
      )}

      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 bg-[#0F3554]/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="bg-white rounded-3xl border-2 border-[#FFB547] max-w-md w-full p-6 space-y-4 shadow-2xl text-center">
            <h2 id="reset-dialog-title" className="font-display text-2xl font-bold text-[#123552]">
              Mulai Ulang Petualangan?
            </h2>
            <p className="text-sm text-[#335572] leading-relaxed">
              Semua bintang, lencana, Koin Desa, dan skor milikmu di perangkat ini akan diatur ulang ke awal.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="btn-game px-5 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#69C9F0] text-sm font-bold text-[#123552] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="btn-game px-5 py-2.5 rounded-xl bg-[#FFB547] hover:bg-[#f2a431] text-sm font-bold text-[#123552] shadow-[0_3px_0_#c9831e] cursor-pointer"
              >
                Ya, Ulangi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
