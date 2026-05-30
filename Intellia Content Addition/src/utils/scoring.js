/**
 * Scoring and Game Logic
 */

export function calculateStars(correct, streak, multiplier) {
  if (!correct) return 0;
  const baseStars = 10;
  return baseStars * multiplier;
}

export function updateStreak(correct, currentStreak) {
  if (correct) {
    return currentStreak + 1;
  }
  return 0;
}

export function getMultiplier(streak) {
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  return 1;
}

export function calculateWorldBonus(worldId) {
  const bonuses = {
    world1: 50,
    world2: 100,
    world3: 150,
  };
  return bonuses[worldId] || 0;
}

export function canUnlockWorld2(world1Score) {
  return world1Score >= 50;
}

export function canUnlockWorld3(world2Score) {
  return world2Score >= 50;
}
