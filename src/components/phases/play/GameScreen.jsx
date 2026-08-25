/**
 * Game Screen Component
 */

import { useEffect } from 'react';
import { useGameState } from '../../../hooks/useGameState';
import { QuestionCard } from './QuestionCard';
import { FeedbackModal } from './FeedbackModal';
import { GameOverScreen } from './GameOverScreen';
import { WorldCompleteScreen } from './WorldCompleteScreen';
import { GameHUD } from './GameHUD';
export function GameScreen({ worldId, onComplete, onBack }) {
  const { gameState, initialize, submitAnswer, nextQuestion } = useGameState(worldId);

  useEffect(() => {
    initialize();
  }, [initialize]);

  if (gameState.phase === 'loading') {
    return <div style={{ textAlign: 'center', padding: '40px' }}>Loading...</div>;
  }

  return (
    <div className="app" style={{ paddingTop: '10px' }}>
      <div style={{ marginBottom: '12px' }}>
        <button className="btn-secondary" onClick={onBack} style={{ padding: '6px 14px', fontSize: '0.9rem' }}>
          ← Back to Worlds
        </button>
      </div>
        <GameHUD
          stars={gameState.stars}
          hearts={gameState.hearts}
          streak={gameState.streak}
          multiplier={gameState.multiplier}
          currentIndex={gameState.currentIndex}
          totalQuestions={gameState.questions.length}
        />

        {gameState.phase === 'question' && gameState.questions[gameState.currentIndex] && (
          <QuestionCard
            question={gameState.questions[gameState.currentIndex]}
            onSubmit={submitAnswer}
          />
        )}

        {gameState.phase === 'feedback' && (
          <FeedbackModal
            correct={gameState.lastAnswerCorrect}
            question={gameState.questions[gameState.currentIndex]}
            onNext={nextQuestion}
            starsGained={gameState.lastAnswerCorrect ? 10 * gameState.multiplier : 0}
          />
        )}

        {gameState.phase === 'gameover' && (
          <GameOverScreen
            worldId={worldId}
            finalScore={gameState.stars}
            onRetry={() => {
              window.location.reload();
            }}
          />
        )}

        {gameState.phase === 'complete' && (
          <WorldCompleteScreen
            worldId={worldId}
            finalScore={gameState.stars}
            onContinue={() => onComplete(gameState.stars)}
          />
        )}
      </div>
  );
}
