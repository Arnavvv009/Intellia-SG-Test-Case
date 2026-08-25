/**
 * Reflect Phase Component
 */

import { useEffect } from 'react';
import { MascotBubble } from '../layout/MascotBubble';
import { AudioButton } from '../shared/AudioButton';
import { useNarration } from '../../hooks/useNarration';
import { reflectNarration } from '../../utils/narration';

export function ReflectPhase({ stats = {}, onComplete, onAudioRegister }) {
  const { replay, isPlaying } = useNarration(reflectNarration);

  useEffect(() => {
    if (onAudioRegister) {
      onAudioRegister(replay, isPlaying);
    }
  }, [replay, isPlaying, onAudioRegister]);

  const totalStars = stats.totalStars || 0;
  const questionsAnswered = stats.questionsAnswered || 0;
  const worldsCompleted = stats.worldsCompleted || 0;
  const timeTaken = stats.timeTaken || '0m';

  return (
    <div className="phase-wrap">
      <div className="app">
        <MascotBubble message="You did amazing! Well done! 🦉" />

        <div className="card card-elevated">
          <h2 style={{ textAlign: 'center', marginBottom: '24px', fontSize: '1.4rem', color: 'var(--amber)' }}>
            📊 Your Journey Summary
          </h2>

          <div className="reflect-stats">
            <div className="stat-card">
              <div className="stat-num">⭐</div>
              <div className="stat-label">Stars Earned</div>
              <div className="stat-num" style={{ fontSize: '1.4rem', marginTop: '8px' }}>{totalStars}</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">❓</div>
              <div className="stat-label">Questions Answered</div>
              <div className="stat-num" style={{ fontSize: '1.4rem', marginTop: '8px' }}>{questionsAnswered}</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">🏆</div>
              <div className="stat-label">Worlds Completed</div>
              <div className="stat-num" style={{ fontSize: '1.4rem', marginTop: '8px' }}>{worldsCompleted}</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">⏱️</div>
              <div className="stat-label">Time Spent</div>
              <div className="stat-num" style={{ fontSize: '1.4rem', marginTop: '8px' }}>{timeTaken}</div>
            </div>
          </div>

          <h3 style={{ marginTop: '32px', marginBottom: '16px', fontSize: '1.1rem', color: 'var(--amber)' }}>
            ✨ What You Learned
          </h3>

          <div className="learned-cards">
            <div className="learned-card">
              <div className="learned-num">1</div>
              <span>When the ones add up to 10 or more, I regroup them into a ten.</span>
            </div>
            <div className="learned-card">
              <div className="learned-num">2</div>
              <span>I write the ones digit in the Ones column and carry the 1 to the Tens column.</span>
            </div>
            <div className="learned-card">
              <div className="learned-num">3</div>
              <span>Addition with regrouping helps me add bigger numbers quickly!</span>
            </div>
          </div>

          <div className="badge-card">
            <div className="badge-icon">🦉</div>
            <div className="badge-title">I Mastered Addition with Regrouping!</div>
          </div>

          <div style={{ textAlign: 'center', display: 'flex', gap: '12px', justifyContent: 'center', alignItems: 'center' }}>
            <AudioButton onReplay={replay} isPlaying={isPlaying} />
            <button className="btn-primary" onClick={onComplete}>
              Back to Grade 2 Math 🏠
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
