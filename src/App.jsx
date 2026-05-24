import React, { useReducer, useState } from 'react';
import './App.css';

// Components
import { IntroScreen, ProgressMap, WonderPhase, ReflectPhase } from './components/phases/BasePhases';
import { StoryPhase } from './components/phases/StoryPhase';
import { SimulatePhase } from './components/phases/SimulatePhase';
import { PlayPhase } from './components/phases/PlayPhase';

const initialState = {
  phase: 'intro',
  phaseIdx: -1,
  xp: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],
  worldScores: Array(10).fill(null),
  currentWorld: 0,
  phaseComplete: {
    wonder: false,
    story: false,
    simulate: false,
    play: false,
    reflect: false
  },
  simStationsComplete: [false, false, false]
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PHASE': {
      const phaseOrder = ['wonder', 'story', 'simulate', 'play', 'reflect'];
      return {
        ...state,
        phase: action.payload,
        phaseIdx: phaseOrder.indexOf(action.payload)
      };
    }
    case 'ANSWER_CORRECT': {
      const newStreak = state.streak + 1;
      return {
        ...state,
        xp: state.xp + (action.xp || 10),
        streak: newStreak,
        maxStreak: Math.max(state.maxStreak, newStreak)
      };
    }
    case 'ANSWER_INCORRECT':
      return { ...state, streak: 0 };
    case 'SET_WORLD':
      return { ...state, currentWorld: action.payload };
    case 'COMPLETE_WORLD': {
      const newScores = [...state.worldScores];
      newScores[state.currentWorld] = action.score;
      return { ...state, worldScores: newScores };
    }
    case 'COMPLETE_PHASE':
      return {
        ...state,
        phaseComplete: { ...state.phaseComplete, [action.payload]: true }
      };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handlePhaseComplete = (phase) => {
    dispatch({ type: 'COMPLETE_PHASE', payload: phase });
    const order = ['wonder', 'story', 'simulate', 'play', 'reflect'];
    const nextIdx = order.indexOf(phase) + 1;
    if (nextIdx < order.length) {
      dispatch({ type: 'SET_PHASE', payload: order[nextIdx] });
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <button className="home-btn" onClick={() => dispatch({ type: 'SET_PHASE', payload: 'intro' })}>
          🏠 Home
        </button>
        <ProgressMap currentPhase={state.phaseIdx} />
      </header>

      <button className="close-app-btn" onClick={() => window.close()}>
        ✖
      </button>

      <main className="app-main">
        {state.phase === 'intro' && <IntroScreen onStart={() => dispatch({ type: 'SET_PHASE', payload: 'wonder' })} />}
        {state.phase === 'wonder' && <WonderPhase onComplete={() => handlePhaseComplete('wonder')} />}
        {state.phase === 'story' && <StoryPhase onComplete={() => handlePhaseComplete('story')} />}
        {state.phase === 'simulate' && <SimulatePhase onComplete={() => handlePhaseComplete('simulate')} />}
        {state.phase === 'play' && <PlayPhase state={state} dispatch={dispatch} onComplete={() => handlePhaseComplete('play')} />}
        {state.phase === 'reflect' && <ReflectPhase xp={state.xp} onComplete={() => console.log('Lesson Done!')} />}
      </main>
    </div>
  );
}

export default App;
