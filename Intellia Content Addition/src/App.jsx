/**
 * Main App Component
 */

import { useState, useEffect, useReducer } from 'react';
import { ParticleBackground } from './components/shared/ParticleBackground';
import { TopStepper } from './components/layout/TopStepper';
import { HomeButton } from './components/layout/HomeButton';
import { IntroScreen } from './components/phases/IntroScreen';
import { WonderPhase } from './components/phases/WonderPhase';
import { StoryPhase } from './components/phases/StoryPhase';
import { SimulatePhase } from './components/phases/SimulatePhase';
import { PlayPhase } from './components/phases/PlayPhase';
import { ReflectPhase } from './components/phases/ReflectPhase';
import { initializeQuestionEngine } from './utils/questionEngine';
import { PHASE_ORDER } from './data/worldConfig';

const PHASES = PHASE_ORDER;

const INITIAL_STATE = {
  currentPhase: 'intro',
  completedPhases: [],
  startTime: Date.now(),
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ADVANCE_PHASE':
      return {
        ...state,
        currentPhase: action.payload,
        completedPhases: [...new Set([...state.completedPhases, state.currentPhase])],
      };
    case 'RESET':
      return { ...INITIAL_STATE, startTime: Date.now() };
    default:
      return state;
  }
}

function App() {
  const [appState, dispatch] = useReducer(appReducer, INITIAL_STATE);

  // Collected from PlayPhase when all worlds are cleared
  const [playStats, setPlayStats] = useState({
    totalStars: 0,
    questionsAnswered: 0,
    worldsCompleted: 0,
  });

  useEffect(() => {
    initializeQuestionEngine();
  }, []);

  const goToPhase = (phase) => {
    if (phase === 'home') {
      dispatch({ type: 'RESET' });
      setPlayStats({ totalStars: 0, questionsAnswered: 0, worldsCompleted: 0 });
    } else {
      dispatch({ type: 'ADVANCE_PHASE', payload: phase });
    }
  };

  const handlePlayComplete = (stats) => {
    // stats = { totalStars, questionsAnswered, worldsCompleted }
    setPlayStats(stats);
    goToPhase('reflect');
  };

  const renderPhase = () => {
    switch (appState.currentPhase) {
      case 'intro':
        return <IntroScreen onBegin={() => goToPhase('wonder')} />;
      case 'wonder':
        return <WonderPhase onContinue={() => goToPhase('story')} />;
      case 'story':
        return <StoryPhase onContinue={() => goToPhase('simulate')} />;
      case 'simulate':
        return <SimulatePhase onContinue={() => goToPhase('play')} />;
      case 'play':
        return <PlayPhase onContinue={handlePlayComplete} />;
      case 'reflect': {
        const elapsedMinutes = Math.max(1, Math.floor((Date.now() - appState.startTime) / 60000));
        return (
          <ReflectPhase
            stats={{
              totalStars:       playStats.totalStars,
              questionsAnswered: playStats.questionsAnswered,
              worldsCompleted:  playStats.worldsCompleted,
              timeTaken:        `${elapsedMinutes}m`,
            }}
            onComplete={() => goToPhase('home')}
          />
        );
      }
      default:
        return <IntroScreen onBegin={() => goToPhase('wonder')} />;
    }
  };

  return (
    <div className="app-container">
      <ParticleBackground />

      {appState.currentPhase !== 'intro' && appState.currentPhase !== 'play' && (
        <>
          <TopStepper
            currentPhase={appState.currentPhase}
            completedPhases={appState.completedPhases}
          />
          <HomeButton onHome={() => goToPhase('home')} />
        </>
      )}

      {renderPhase()}
    </div>
  );
}

export default App;
