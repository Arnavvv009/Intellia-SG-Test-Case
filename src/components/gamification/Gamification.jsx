import React from 'react';
import { BADGES } from '../../utils/badgeEngine';

export const XPTracker = ({ xp }) => {
  return (
    <div className="xp-tracker">
      <div className="xp-label">XP: {xp}</div>
      <div className="xp-bar">
        <div className="xp-progress" style={{ width: `${(xp % 100)}%` }} />
      </div>
    </div>
  );
};

export const StarRating = ({ count, max = 3 }) => {
  return (
    <div className="star-rating">
      {[...Array(max)].map((_, i) => (
        <span key={i} className={`star ${i < count ? 'filled' : ''}`}>⭐</span>
      ))}
    </div>
  );
};

export const BadgePanel = ({ unlockedIds, onClose }) => {
  return (
    <div className="badge-overlay">
      <div className="badge-modal">
        <h3>Badges Unlocked!</h3>
        <div className="badge-grid">
          {BADGES.map(badge => (
            <div key={badge.id} className={`badge-item ${unlockedIds.includes(badge.id) ? 'unlocked' : 'locked'}`}>
              <div className="badge-icon">{badge.label.split(' ')[0]}</div>
              <div className="badge-info">
                <strong>{badge.label.split(' ').slice(1).join(' ')}</strong>
                <p>{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
        <button onClick={onClose}>Sweet!</button>
      </div>
    </div>
  );
};

export const StreakCounter = ({ count }) => {
  if (count < 2) return null;
  return (
    <div className="streak-counter">
      <span className="streak-fire">🔥</span>
      <span className="streak-count">{count}</span>
    </div>
  );
};

export const WorldMap = ({ worldScores, currentWorld, onSelectWorld }) => {
  const worlds = [
    "Candy Cove", "Jungle Path", "Waterfall Glen", "Sky Bridge", "Volcano Island",
    "Cloud Kingdom", "Dragon Lagoon", "Ice Palace", "Rainbow Summit", "Number Citadel"
  ];

  return (
    <div className="world-map">
      {worlds.map((name, i) => {
        const score = worldScores[i];
        const isUnlocked = i === 0 || worldScores[i-1] >= 6;
        const isCurrent = i === currentWorld;

        return (
          <div 
            key={name} 
            className={`world-item ${isUnlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''}`}
            onClick={() => isUnlocked && onSelectWorld(i)}
          >
            <div className="world-node">{i + 1}</div>
            <div className="world-name">{name}</div>
            {score !== null && <div className="world-stars">{"⭐".repeat(score >= 9 ? 3 : score >= 7 ? 2 : score >= 6 ? 1 : 0)}</div>}
          </div>
        );
      })}
    </div>
  );
};
