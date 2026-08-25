/**
 * Play Phase Component
 *
 * Rules:
 * - World 2 unlocks after World 1 is cleared (score ≥ 4/8 correct = 40 stars)
 * - World 3 unlocks after World 2 is cleared
 * - "Go to Reflect" button only appears after ALL 3 worlds are cleared
 */

import { useState } from 'react';
import { MascotBubble } from '../layout/MascotBubble';
import { WORLDS } from '../../data/worldConfig';
import { GameScreen } from './play/GameScreen';

const INITIAL_WORLDS = {
  world1: { ...WORLDS.world1, unlocked: true,  cleared: false, bestScore: null },
  world2: { ...WORLDS.world2, unlocked: false, cleared: false, bestScore: null },
  world3: { ...WORLDS.world3, unlocked: false, cleared: false, bestScore: null },
};

// Minimum stars to unlock next world (4 correct × 10 stars = 40)
const MIN_SCORE_TO_UNLOCK = 40;

export function PlayPhase({ onContinue }) {
  const [selectedWorld, setSelectedWorld] = useState(null);
  const [worlds, setWorlds] = useState(INITIAL_WORLDS);

  const allCleared = Object.values(worlds).every((w) => w.cleared);

  // Aggregate stats across all cleared worlds
  const totalStars        = Object.values(worlds).reduce((sum, w) => sum + (w.bestScore || 0), 0);
  const worldsCompleted   = Object.values(worlds).filter((w) => w.cleared).length;
  // 8 questions per world
  const questionsAnswered = worldsCompleted * 8;

  const handleWorldComplete = (worldId, score) => {
    setWorlds((prev) => {
      const updated = {
        ...prev,
        [worldId]: { ...prev[worldId], cleared: true, bestScore: score },
      };

      // Unlock next world if score threshold met
      if (worldId === 'world1' && score >= MIN_SCORE_TO_UNLOCK) {
        updated.world2 = { ...updated.world2, unlocked: true };
      }
      if (worldId === 'world2' && score >= MIN_SCORE_TO_UNLOCK) {
        updated.world3 = { ...updated.world3, unlocked: true };
      }

      return updated;
    });
    setSelectedWorld(null); // return to world selector
  };

  if (selectedWorld) {
    return (
      <GameScreen
        worldId={selectedWorld}
        onComplete={(score) => handleWorldComplete(selectedWorld, score)}
        onBack={() => setSelectedWorld(null)}
      />
    );
  }

  return (
    <div className="phase-wrap">
      <div className="app">
        <MascotBubble message="Pick a world to test your regrouping skills!" />

        <div className="card card-elevated" style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.8rem', color: '#1e293b', marginBottom: '8px' }}>
            🎮 Practice — Choose Your World!
          </h2>
          <p style={{ color: '#64748b', marginBottom: '24px', fontSize: '1.05rem' }}>
            Earn stars ⭐ by solving addition problems with regrouping. Complete all 3!
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
            {Object.values(worlds).map((world) => (
              <div
                key={world.id}
                className={`world-card ${world.unlocked ? '' : 'locked'} ${world.cleared ? 'cleared' : ''}`}
                onClick={() => world.unlocked && setSelectedWorld(world.id)}
                style={{ cursor: world.unlocked ? 'pointer' : 'not-allowed' }}
              >
                <div className="world-icon">{world.icon}</div>
                <h3 className="world-name">{world.name}</h3>
                <p className="world-range">{world.description}</p>
                <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '4px' }}>{world.range}</p>

                {!world.unlocked && (
                  <div className="lock-badge">🔒 Complete previous world first</div>
                )}
                {world.cleared && (
                  <div className="world-cleared-badge">✅ Completed · {world.bestScore} ⭐</div>
                )}
                {world.unlocked && !world.cleared && (
                  <div className="world-play-badge">▶ Play</div>
                )}
              </div>
            ))}
          </div>

          {/* Progress indicator */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <p style={{ color: 'var(--muted)', fontSize: '13px' }}>
              {Object.values(worlds).filter((w) => w.cleared).length} / 3 worlds completed
            </p>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '8px' }}>
              {Object.values(worlds).map((w) => (
                <div
                  key={w.id}
                  style={{
                    width: '32px', height: '6px', borderRadius: '3px',
                    background: w.cleared
                      ? 'var(--color-correct, #22c55e)'
                      : w.unlocked
                      ? 'rgba(251,191,36,0.5)'
                      : 'rgba(255,255,255,0.15)',
                    transition: 'background 0.4s',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Reflect button — only visible when all 3 worlds cleared */}
          {allCleared && (
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: '#22c55e', fontWeight: 700, marginBottom: '12px' }}>
                🎉 You've conquered all 3 worlds! Time to reflect!
              </p>
              <button
                className="btn-primary"
                onClick={() => onContinue({ totalStars, questionsAnswered, worldsCompleted })}
              >
                Go to Reflect 📋
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
