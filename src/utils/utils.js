// src/utils/shuffle.js
export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateSessionQuestions(bank) {
  const byType = {};
  bank.forEach(q => {
    if (!byType[q.type]) byType[q.type] = [];
    byType[q.type].push(q);
  });
  const selected = Object.values(byType)
    .flatMap(qs => shuffleArray(qs).slice(0, 10));
  return shuffleArray(selected);
}

// src/utils/scoring.js
export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}

export function calcStars(correct, total = 10) {
  if (correct >= 9) return 3;
  if (correct >= 7) return 2;
  if (correct >= 6) return 1;
  return 0;
}

// src/utils/badgeEngine.js
export const BADGES = [
  { id: 'symbol_scout', label: '🏅 Symbol Scout', description: 'Complete Wonder & Story phases' },
  { id: 'comparison_kid', label: '🥈 Comparison Kid', description: 'Complete all 3 simulation stations' },
  { id: 'number_champion', label: '🥇 Number Champion', description: 'Score 80%+ across Play phase' },
  { id: 'perfect_compare', label: '💎 Perfect Compare', description: 'Score 10/10 in any world' },
  { id: 'streak_legend', label: '🔥 Streak Legend', description: 'Achieve a 10-answer streak' },
  { id: 'full_journey', label: '🌟 Full Journey', description: 'Complete all 5 phases' },
  { id: 'giraffe_vision', label: '🦒 Giraffe Vision', description: 'Correctly identify larger number 20x in a row' },
];

export function checkBadges(state) {
  const newBadges = [];
  
  if (!state.badges.includes('symbol_scout') && state.phaseComplete.wonder && state.phaseComplete.story) {
    newBadges.push('symbol_scout');
  }
  if (!state.badges.includes('comparison_kid') && state.simStationsComplete.every(Boolean)) {
    newBadges.push('comparison_kid');
  }
  if (!state.badges.includes('number_champion')) {
    const totalCorrect = state.worldScores.reduce((a, b) => a + (b || 0), 0);
    if (totalCorrect >= 80) newBadges.push('number_champion');
  }
  if (!state.badges.includes('perfect_compare') && state.worldScores.some(s => s === 10)) {
    newBadges.push('perfect_compare');
  }
  if (!state.badges.includes('streak_legend') && state.maxStreak >= 10) {
    newBadges.push('streak_legend');
  }
  if (!state.badges.includes('full_journey') && Object.values(state.phaseComplete).every(Boolean)) {
    newBadges.push('full_journey');
  }
  if (!state.badges.includes('giraffe_vision') && state.maxStreak >= 20) {
    newBadges.push('giraffe_vision');
  }

  return newBadges;
}
