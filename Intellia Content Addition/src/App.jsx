/**
 * Main App Component
 */

import { useState, useEffect, useReducer, useCallback } from 'react';
import { ParticleBackground } from './components/shared/ParticleBackground';
import { TopStepper } from './components/layout/TopStepper';
import { HomeButton } from './components/layout/HomeButton';
import { AudioButton } from './components/shared/AudioButton';
import { IntroScreen } from './components/phases/IntroScreen';
import { WonderPhase } from './components/phases/WonderPhase';
import { StoryPhase } from './components/phases/StoryPhase';
import { SimulatePhase } from './components/phases/SimulatePhase';
import { PlayPhase } from './components/phases/PlayPhase';
import { ReflectPhase } from './components/phases/ReflectPhase';
import { initializeQuestionEngine } from './utils/questionEngine';
import { PHASE_ORDER } from './data/worldConfig';
import { isMuted, toggleMute, subscribeMuteChange } from './utils/audio';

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
  const [audioState, setAudioState] = useState({ onReplay: null, isPlaying: false });
  const [isAudioMuted, setIsAudioMuted] = useState(isMuted());

  useEffect(() => {
    return subscribeMuteChange((muted) => setIsAudioMuted(muted));
  }, []);

  const handleAudioToggle = () => {
    const nextMuted = toggleMute();
    if (!nextMuted && audioState.onReplay) {
      audioState.onReplay();
    }
  };

  // Collected from PlayPhase when all worlds are cleared
  const [playStats, setPlayStats] = useState({
    totalStars: 0,
    questionsAnswered: 0,
    worldsCompleted: 0,
  });

  useEffect(() => {
    initializeQuestionEngine();
  }, []);

  const handleAudioRegister = useCallback((onReplay, isPlaying) => {
    setAudioState({ onReplay, isPlaying });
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
    setPlayStats(stats);
    goToPhase('reflect');
  };

  const renderPhase = () => {
    switch (appState.currentPhase) {
      case 'intro':
        return <IntroScreen onBegin={() => goToPhase('wonder')} />;
      case 'wonder':
        return <WonderPhase onContinue={() => goToPhase('story')} onAudioRegister={handleAudioRegister} />;
      case 'story':
        return <StoryPhase onContinue={() => goToPhase('simulate')} onAudioRegister={handleAudioRegister} />;
      case 'simulate':
        return <SimulatePhase onContinue={() => goToPhase('play')} onAudioRegister={handleAudioRegister} />;
      case 'play':
        return <PlayPhase onContinue={handlePlayComplete} onAudioRegister={handleAudioRegister} />;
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
            onAudioRegister={handleAudioRegister}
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

      {appState.currentPhase !== 'intro' && (
        <header className="top-header-bar">
          <HomeButton onHome={() => goToPhase('home')} />
          <div className="top-nav-center">
            <TopStepper
              currentPhase={appState.currentPhase}
              completedPhases={appState.completedPhases}
              onSelectPhase={(phase) => goToPhase(phase)}
            />
            <AudioButton
              onReplay={audioState.onReplay}
              isPlaying={audioState.isPlaying}
              isMuted={isAudioMuted}
              onToggleMute={handleAudioToggle}
            />
          </div>
        </header>
      )}

      {renderPhase()}
    </div>
  );
}

export default App;
