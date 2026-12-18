import React from 'react';
import { CartoonBadgeMeta, PlayerProgress } from '../types/game';

interface CartoonBadgeGraphicProps {
  id: CartoonBadgeMeta['id'];
  unlocked: boolean;
  size?: number;
}

export function getUnlockedBadgeIds(progress: PlayerProgress): CartoonBadgeMeta['id'][] {
  const totalStars = Object.values(progress.levels).reduce((sum, l) => sum + l.stars, 0);
  const unlocked: CartoonBadgeMeta['id'][] = [];

  if (progress.videoWatched) unlocked.push('video_watcher');
  if (progress.levels[1].completed) unlocked.push('level_1');
  if (progress.levels[2].completed) unlocked.push('level_2');
  if (progress.levels[3].completed) unlocked.push('level_3');
  if (progress.levels[4].completed) unlocked.push('level_4');
  if (progress.levels[5].completed) unlocked.push('level_5');
  if (progress.mysterySolved) unlocked.push('mystery_solver');
  if (progress.coopContributed >= 100) unlocked.push('coop_hero');
  if (progress.coins >= 80 || progress.bulirCrownUnlocked || progress.coopContributed >= 80) {
    unlocked.push('coin_collector');
  }
  if (totalStars >= 10) unlocked.push('star_champion');
  if (progress.bulirCrownUnlocked) unlocked.push('crown_owner');
  if (progress.levels[5].completed && progress.levels[5].stars >= 2) {
    unlocked.push('river_protector');
  }
  return unlocked;
}

export const CartoonBadgeGraphic: React.FC<CartoonBadgeGraphicProps> = ({
  id,
  unlocked,
  size = 86,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 110 110"
      aria-hidden="true"
      className={unlocked ? 'drop-shadow-md' : 'grayscale opacity-55'}
    >
      <defs>
        <linearGradient id={`bg_${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF9E9" />
          <stop offset="100%" stopColor="#D7F2FD" />
        </linearGradient>
        <linearGradient id={`gold_${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE17D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Ribbon Tails */}
      <path d="M30 78 L22 104 L38 96 L48 105 L50 80 Z" fill="#1677B8" stroke="#123552" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M80 78 L88 104 L72 96 L62 105 L60 80 Z" fill="#FFB547" stroke="#123552" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Outer Medal Ring */}
      <circle cx="55" cy="50" r="40" fill={`url(#gold_${id})`} stroke="#123552" strokeWidth="3" />
      <circle cx="55" cy="50" r="32" fill={`url(#bg_${id})`} stroke="#1677B8" strokeWidth="2" />

      {/* Sparkles when unlocked */}
      {unlocked && (
        <g fill="#FFB547">
          <circle cx="15" cy="22" r="3" />
          <circle cx="95" cy="24" r="3.5" />
          <circle cx="94" cy="70" r="2.5" />
        </g>
      )}

      {/* Specific Cartoon Emblem per Badge */}
      {id === 'video_watcher' && (
        <g>
          <rect x="33" y="34" width="44" height="30" rx="6" fill="#1677B8" stroke="#123552" strokeWidth="2.5" />
          <rect x="38" y="38" width="34" height="22" rx="3" fill="#69C9F0" />
          <polygon points="50,43 50,55 62,49" fill="#FFF9E9" stroke="#123552" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="72" cy="31" r="7" fill="#FFB547" stroke="#123552" strokeWidth="2" />
          <path d="M72 28 V34 M69 31 H75" stroke="#123552" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {id === 'level_1' && (
        <g>
          {/* Detective Bulir + Magnifying Glass */}
          <path d="M46 28 C46 28 34 45 34 54 A12 12 0 0 0 58 54 C58 45 46 28 46 28 Z" fill="#69C9F0" stroke="#123552" strokeWidth="2.5" />
          <path d="M35 37 H57 L53 31 H39 Z" fill="#FFB547" stroke="#123552" strokeWidth="2" />
          <circle cx="42" cy="50" r="2" fill="#123552" />
          <circle cx="50" cy="50" r="2" fill="#123552" />
          <circle cx="67" cy="52" r="11" fill="#E6F8FF" stroke="#123552" strokeWidth="3" />
          <line x1="75" y1="60" x2="83" y2="69" stroke="#9C6644" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {id === 'level_2' && (
        <g>
          {/* Bubbling Science Flask */}
          <path d="M48 28 H62 L60 44 L73 65 Q75 70 69 70 H41 Q35 70 37 65 L50 44 Z" fill="#55CDBB" stroke="#123552" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="45" y="25" width="20" height="5" rx="2.5" fill="#1677B8" stroke="#123552" strokeWidth="2" />
          <circle cx="50" cy="58" r="3" fill="#FFF9E9" />
          <circle cx="60" cy="61" r="2.5" fill="#FFF9E9" />
          <circle cx="55" cy="50" r="2" fill="#FFF9E9" />
        </g>
      )}

      {id === 'level_3' && (
        <g>
          {/* Explorer Backpack & Leaf */}
          <rect x="37" y="34" width="36" height="36" rx="10" fill="#79C96B" stroke="#123552" strokeWidth="2.5" />
          <path d="M37 47 H73" stroke="#123552" strokeWidth="2.5" />
          <rect x="45" y="51" width="20" height="13" rx="4" fill="#FFB547" stroke="#123552" strokeWidth="2" />
          <path d="M47 34 Q55 24 63 34" fill="none" stroke="#123552" strokeWidth="3" />
          <path d="M68 29 Q80 25 76 38 Q66 39 68 29 Z" fill="#4c9140" stroke="#123552" strokeWidth="2" />
        </g>
      )}

      {id === 'level_4' && (
        <g>
          {/* Bottle Water Filter Layers */}
          <rect x="42" y="27" width="26" height="34" rx="4" fill="#FFFFFF" stroke="#123552" strokeWidth="2.5" />
          <rect x="44" y="29" width="22" height="7" fill="#94A3B8" />
          <rect x="44" y="37" width="22" height="7" fill="#F3D299" />
          <rect x="44" y="45" width="22" height="7" fill="#3B4252" />
          <rect x="44" y="53" width="22" height="6" fill="#E0F7FF" />
          <path d="M47 61 L55 70 L63 61" fill="#69C9F0" stroke="#123552" strokeWidth="2" />
          <circle cx="55" cy="74" r="3.5" fill="#1677B8" />
        </g>
      )}

      {id === 'level_5' && (
        <g>
          {/* Golden Superhero Guardian Shield + Bulir */}
          <path d="M55 24 L78 33 V51 C78 65 67 74 55 78 C43 74 32 65 32 51 V33 Z" fill="#79C96B" stroke="#123552" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M55 32 C55 32 43 46 43 54 A12 12 0 0 0 67 54 C67 46 55 32 55 32 Z" fill="#69C9F0" stroke="#123552" strokeWidth="2.2" />
          <circle cx="50" cy="52" r="2" fill="#123552" />
          <circle cx="60" cy="52" r="2" fill="#123552" />
          <path d="M51 57 Q55 61 59 57" fill="none" stroke="#123552" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {id === 'mystery_solver' && (
        <g>
          {/* Purple Mystery Envelope + Question Mark */}
          <rect x="33" y="37" width="44" height="30" rx="5" fill="#8B5CF6" stroke="#123552" strokeWidth="2.5" />
          <path d="M33 39 L55 54 L77 39" fill="none" stroke="#FFF9E9" strokeWidth="2.5" />
          <circle cx="55" cy="34" r="10" fill="#FFB547" stroke="#123552" strokeWidth="2" />
          <text x="55" y="39" textAnchor="middle" fontSize="14" fontWeight="800" fill="#123552">?</text>
        </g>
      )}

      {id === 'coop_hero' && (
        <g>
          {/* Community Hands & Clean Water Wave */}
          <circle cx="40" cy="41" r="7" fill="#FFB547" stroke="#123552" strokeWidth="2" />
          <circle cx="70" cy="41" r="7" fill="#79C96B" stroke="#123552" strokeWidth="2" />
          <circle cx="55" cy="36" r="8" fill="#69C9F0" stroke="#123552" strokeWidth="2" />
          <path d="M33 60 Q40 50 47 60" fill="#FFB547" stroke="#123552" strokeWidth="2" />
          <path d="M63 60 Q70 50 77 60" fill="#79C96B" stroke="#123552" strokeWidth="2" />
          <path d="M45 63 Q55 48 65 63 Z" fill="#1677B8" stroke="#123552" strokeWidth="2" />
          <path d="M34 69 Q55 75 76 69" fill="none" stroke="#55CDBB" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {id === 'coin_collector' && (
        <g>
          {/* Village Coin Stack */}
          <circle cx="47" cy="54" r="14" fill="#FFB547" stroke="#123552" strokeWidth="2.5" />
          <circle cx="62" cy="47" r="15" fill="#FFE17D" stroke="#123552" strokeWidth="2.5" />
          <text x="62" y="53" textAnchor="middle" fontSize="16" fontWeight="800" fill="#945805">Rp</text>
          <path d="M34 36 L37 30 L40 36 L46 39 L40 42 L37 48 L34 42 L28 39 Z" fill="#FFB547" stroke="#123552" strokeWidth="1.5" />
        </g>
      )}

      {id === 'star_champion' && (
        <g>
          {/* Trio of Cartoon Stars */}
          <polygon points="55,24 60,36 73,37 63,46 66,59 55,52 44,59 47,46 37,37 50,36" fill="#FFB547" stroke="#123552" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="51" cy="42" r="1.8" fill="#123552" />
          <circle cx="59" cy="42" r="1.8" fill="#123552" />
          <path d="M52 47 Q55 50 58 47" fill="none" stroke="#123552" strokeWidth="1.8" strokeLinecap="round" />
          <polygon points="36,56 38,61 43,62 39,65 40,70 36,67 32,70 33,65 29,62 34,61" fill="#FFE17D" stroke="#123552" strokeWidth="1.5" />
          <polygon points="74,56 76,61 81,62 77,65 78,70 74,67 70,70 71,65 67,62 72,61" fill="#FFE17D" stroke="#123552" strokeWidth="1.5" />
        </g>
      )}

      {id === 'crown_owner' && (
        <g>
          {/* Golden Crown on Bulir */}
          <path d="M55 34 C55 34 39 50 39 60 A16 16 0 0 0 71 60 C71 50 55 34 55 34 Z" fill="#69C9F0" stroke="#123552" strokeWidth="2.5" />
          <path d="M40 35 L43 22 L51 29 L55 20 L59 29 L67 22 L70 35 Z" fill="#FFB547" stroke="#123552" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="49" cy="56" r="2.2" fill="#123552" />
          <circle cx="61" cy="56" r="2.2" fill="#123552" />
          <path d="M50 63 Q55 67 60 63" fill="none" stroke="#123552" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {id === 'river_protector' && (
        <g>
          {/* Happy Jumping Cartoon Fish */}
          <path d="M34 55 Q55 35 72 50 Q55 65 34 55 Z" fill="#FFB547" stroke="#123552" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="70,50 81,42 80,58" fill="#FF8C42" stroke="#123552" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="45" cy="49" r="2.5" fill="#123552" />
          <circle cx="44" cy="48" r="0.9" fill="#FFFFFF" />
          <path d="M32 66 Q44 61 55 66 Q66 71 78 66" fill="none" stroke="#1677B8" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};
