export type LevelId = 1 | 2 | 3 | 4 | 5;

export type ScreenView = 'START' | 'VIDEO' | 'MAP' | 'LEVEL';

export type BulirMood =
  | 'happy'
  | 'excited'
  | 'thinking'
  | 'worried'
  | 'proud'
  | 'detective';

export interface LevelMeta {
  id: LevelId;
  roleTitle: string;
  missionTitle: string;
  shortDesc: string;
  stemFocus: string;
  badgeName: string;
  accentColor: string;
  mapX: number;
  mapY: number;
  missionSteps: string[];
}

export interface LevelResult {
  completed: boolean;
  stars: number;
  bestScore: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  stars: number;
  badgesCount?: number;
  completedLevels?: number;
  hasCrown?: boolean;
  updatedAt?: string;
  isCurrentPlayer?: boolean;
}

export interface CartoonBadgeMeta {
  id:
    | 'video_watcher'
    | 'level_1'
    | 'level_2'
    | 'level_3'
    | 'level_4'
    | 'level_5'
    | 'mystery_solver'
    | 'coop_hero'
    | 'coin_collector'
    | 'star_champion'
    | 'crown_owner'
    | 'river_protector';
  title: string;
  category: string;
  hint: string;
  accentColor: string;
  levelId?: LevelId;
}

export interface PlayerProgress {
  studentId: string;
  playerName: string;
  totalScore: number;
  coins: number;
  lives: number;
  maxLives: number;
  videoWatched: boolean;
  soundEnabled: boolean;
  mysterySolved: boolean;
  coopContributed: number;
  bulirCrownUnlocked: boolean;
  levels: Record<LevelId, LevelResult>;
  unlockedKnowledge: number[];
  leaderboard: LeaderboardEntry[];
}

export interface PollutionClue {
  id: string;
  name: string;
  category: 'Sampah Organik' | 'Sampah Anorganik' | 'Limbah Cair' | 'Endapan Lumpur';
  x: number;
  y: number;
  dirtyPercent: number;
  waterCondition: string;
  odor: string;
  scienceFact: string;
  bulirTip: string;
  quizQuestion: string;
  quizOptions: string[];
  correctOptionIndex: number;
}

export interface MixtureSample {
  id: string;
  name: string;
  substance: string;
  color: string;
  particleColor: string;
  behavior: 'dissolve' | 'sink' | 'float' | 'cloudy';
  mixtureType: 'Tercampur Rata' | 'Tidak Tercampur Rata';
  clarityAfter: number;
  observation: string;
}

export interface SeparationChallenge {
  id: string;
  title: string;
  mixtureDesc: string;
  correctMethod: 'Disaring' | 'Diendapkan' | 'Diuapkan';
  beforeDirty: number;
  afterDirty: number;
  explanation: string;
}

export interface FilterMaterial {
  id: string;
  name: string;
  role: string;
  cost: number;
  requiredQty: number;
  optimalLayerFromTop: number;
  color: string;
  textureDesc: string;
}

export interface VillageScenario {
  id: string;
  citizenName: string;
  problem: string;
  options: {
    id: string;
    label: string;
    isBest: boolean;
    impactPoints: number;
    feedback: string;
  }[];
}
