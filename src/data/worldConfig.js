/**
 * World Configuration
 */

export const WORLDS = {
  world1: {
    id: 'world1',
    name: 'Ones Street',
    icon: '🏠',
    description: '2-digit + 1-digit',
    range: 'e.g., 17 + 6',
    unlocked: true,
    unlockedBy: null,
    minScoreToUnlock: null,
    questionsPerSession: 8,
  },
  world2: {
    id: 'world2',
    name: 'Tens Tower',
    icon: '🏙️',
    description: '2-digit + 2-digit',
    range: 'e.g., 46 + 37',
    unlocked: false,
    unlockedBy: 'world1',
    minScoreToUnlock: 50,
    questionsPerSession: 8,
  },
  world3: {
    id: 'world3',
    name: 'Carry Castle',
    icon: '🏰',
    description: 'Mixed Challenge',
    range: 'e.g., 47 + ? = 83',
    unlocked: false,
    unlockedBy: 'world2',
    minScoreToUnlock: 50,
    questionsPerSession: 8,
  },
};

export const PHASE_ORDER = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];

export const PHASE_LABELS = {
  intro: 'Intro',
  wonder: 'Wonder',
  story: 'Story',
  simulate: 'Simulate',
  play: 'Practice',
  reflect: 'Reflect',
};

export const PHASE_ICONS = {
  intro: '🎮',
  wonder: '🔮',
  story: '📖',
  simulate: '✏️',
  play: '🎮',
  reflect: '📋',
};
