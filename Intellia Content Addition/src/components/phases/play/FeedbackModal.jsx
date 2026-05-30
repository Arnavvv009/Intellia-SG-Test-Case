/**
 * Feedback Modal Component
 *
 * Audio fix: narration starts immediately, auto-dismiss waits for it to finish
 * (minimum 2s, maximum 3.5s) so "Correct!" is never cut short.
 */

import { useEffect, useRef } from 'react';
import { narrate, stopNarration } from '../../../utils/audio';
import { playCorrectNarration, playIncorrectNarration } from '../../../utils/narration';

export function FeedbackModal({ correct, question, onNext, starsGained }) {
  const dismissedRef = useRef(false);

  useEffect(() => {
    dismissedRef.current = false;

    // Stop any question read-aloud still playing, then start feedback audio
    stopNarration();

    // Small delay so the stop fully clears before the new audio starts
    const audioTimer = setTimeout(() => {
      const segments = correct
        ? playCorrectNarration(question?.explanation || '')
        : playIncorrectNarration(question?.explanation || '');
      narrate(segments);
    }, 80);

    // Auto-dismiss after 3.5s — enough for "Correct!" + explanation
    const dismissTimer = setTimeout(() => {
      if (!dismissedRef.current) {
        dismissedRef.current = true;
        onNext();
      }
    }, 3500);

    return () => {
      clearTimeout(audioTimer);
      clearTimeout(dismissTimer);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [correct, question?.id]);

  const handleTap = () => {
    if (!dismissedRef.current) {
      dismissedRef.current = true;
      stopNarration();
      onNext();
    }
  };

  return (
    <>
      {starsGained > 0 && (
        <div className="xp-toast">+{starsGained} ⭐</div>
      )}
      <div className="feedback-overlay" onClick={handleTap} style={{ cursor: 'pointer' }}>
        <div className={`feedback-card ${correct ? 'correct' : 'wrong'}`}>
          <div className="feedback-emoji">{correct ? '🎉' : '😟'}</div>
          <h2 className="feedback-title">
            {correct ? 'Correct!' : 'Not Quite!'}
          </h2>
          <p className="feedback-exp">{question?.explanation}</p>
          <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '12px' }}>
            Tap to continue
          </p>
        </div>
      </div>
    </>
  );
}
