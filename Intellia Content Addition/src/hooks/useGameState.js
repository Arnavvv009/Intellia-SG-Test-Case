/**
 * Game State Hook
 * Manages play phase game state
 */

import { useState, useReducer, useCallback } from 'react';
import { generateSessionQuestions } from '../utils/questionEngine';
import { getMultiplier, updateStreak, calculateStars } from '../utils/scoring';

const initialGameState = (worldId) => ({
  worldId,
  questions: [],
  currentIndex: 0,
  hearts: 3,
  stars: 0,
  streak: 0,
  multiplier: 1,
  hintsUsed: 0,
  phase: 'loading', // loading | question | feedback | gameover | complete
  lastAnswerCorrect: null,
  selectedAnswer: null,
  sessionSeed: `${worldId}_${Date.now()}`,
});

function gameReducer(state, action) {
  switch (action.type) {
    case 'INITIALIZE':
      const questions = generateSessionQuestions(state.worldId, state.sessionSeed);
      return {
        ...state,
        questions,
        phase: 'question',
      };

    case 'SUBMIT_ANSWER': {
      const correct = action.payload.answer === state.questions[state.currentIndex].answer;
      const streak = updateStreak(correct, state.streak);
      const multiplier = getMultiplier(streak);
      const starsGained = correct ? calculateStars(correct, streak, multiplier) : 0;

      if (!correct) {
        return {
          ...state,
          phase: 'feedback',
          lastAnswerCorrect: false,
          selectedAnswer: action.payload.answer,
          hearts: Math.max(0, state.hearts - 1),
          streak: 0,
          multiplier: 1,
        };
      }

      return {
        ...state,
        phase: 'feedback',
        lastAnswerCorrect: true,
        selectedAnswer: action.payload.answer,
        stars: state.stars + starsGained,
        streak,
        multiplier: getMultiplier(streak),
      };
    }

    case 'NEXT_QUESTION': {
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.questions.length) {
        return {
          ...state,
          phase: 'complete',
          currentIndex: nextIndex,
        };
      }

      if (state.hearts === 0) {
        return {
          ...state,
          phase: 'gameover',
          currentIndex: nextIndex,
        };
      }

      return {
        ...state,
        phase: 'question',
        currentIndex: nextIndex,
        selectedAnswer: null,
      };
    }

    case 'USE_HINT':
      return {
        ...state,
        hintsUsed: state.hintsUsed + 1,
      };

    case 'RESTART':
      return initialGameState(state.worldId);

    default:
      return state;
  }
}

export function useGameState(worldId) {
  const [gameState, dispatch] = useReducer(gameReducer, initialGameState(worldId));

  const initialize = useCallback(() => {
    dispatch({ type: 'INITIALIZE' });
  }, []);

  const submitAnswer = useCallback((answer) => {
    dispatch({ type: 'SUBMIT_ANSWER', payload: { answer } });
  }, []);

  const nextQuestion = useCallback(() => {
    dispatch({ type: 'NEXT_QUESTION' });
  }, []);

  const useHint = useCallback(() => {
    dispatch({ type: 'USE_HINT' });
  }, []);

  const restart = useCallback(() => {
    dispatch({ type: 'RESTART' });
  }, []);

  return { gameState, initialize, submitAnswer, nextQuestion, useHint, restart };
}
