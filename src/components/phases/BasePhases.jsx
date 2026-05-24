import React, { useEffect } from 'react';
import { narrate, stopNarration } from '../../utils/audio';

export const ProgressMap = ({ currentPhase }) => {
  const phases = [
    { name: 'Wonder', icon: '🔍' },
    { name: 'Story', icon: '📖' },
    { name: 'Simulate', icon: '🧪' },
    { name: 'Play', icon: '🎮' },
    { name: 'Reflect', icon: '📝' }
  ];

  return (
    <div className="progress-map">
      {phases.map((p, i) => {
        const isActive = i === currentPhase;
        const isDone = i < currentPhase;
        return (
          <div key={p.name} className={`progress-dot ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}>
            <div className="dot-num">
              {isDone ? '✓' : `0${i + 1}`}
            </div>
            <span className="dot-label">{p.icon} {p.name}</span>
          </div>
        );
      })}
    </div>
  );
};

export const MascotAvatar = ({ mood = 'happy', text }) => {
  return (
    <div className="mascot-area">
      <div className="mascot-circle">
        <img src="/assets/images/mascot.png" alt="Mascot" />
      </div>
      {text && (
        <div className="speech-bubble">
          {text}
        </div>
      )}
    </div>
  );
};

export const IntroScreen = ({ onStart }) => {
  // Narrate intro on mount
  useEffect(() => {
    console.log('🏠 HOME PAGE LOADED - Starting narration...');
    narrate([
      { text: "Welcome to Comparing Numbers! Get ready for a fun adventure with numbers!", style: "celebration" },
      { text: "Join Wei Ming on a journey to compare numbers 0 to 200 through stories, simulations, and fun games!", style: "encouragement" },
      { text: "Ready for a comparing adventure?", style: "question" }
    ], true).then(() => {
      console.log('✅ Home page narration complete');
    }).catch(err => {
      console.error('❌ Home page narration failed:', err);
    });
    
    return () => {
      console.log('🏠 Home page cleanup');
      stopNarration();
    };
  }, []);

  return (
    <div className="phase-container intro-screen">
      <div className="intro-header">
        <MascotAvatar text="Ready for a comparing adventure? ✨" />
      </div>
      <h1 className="intro-title">Counting of <span style={{color: '#FFC107'}}>Numbers</span></h1>
      <p className="intro-subtitle">Join Wei Ming on a journey to compare numbers 0–200 through stories, simulations, and fun games!</p>
      
      <div className="learning-journey-map">
        <h3>YOUR LEARNING JOURNEY</h3>
        <div className="journey-grid">
           <div className="journey-item">Wonder</div>
           <div className="journey-arrow">→</div>
           <div className="journey-item">Story</div>
           <div className="journey-arrow">→</div>
           <div className="journey-item">Simulate</div>
        </div>
      </div>

      <button className="nav-btn pulse" onClick={onStart}>
        🚀 Begin Your Journey!
      </button>

      <div className="intro-cards-row">
        <div className="mini-card">🔢 Count & Compare</div>
        <div className="mini-card">🧱 Simulations</div>
        <div className="mini-card">🏆 3 Game Worlds</div>
      </div>
    </div>
  );
};

export const WonderPhase = ({ onComplete }) => {
  // Narrate wonder prompt on mount
  useEffect(() => {
    narrate([
      { text: "Hmm, I wonder...", style: "thinking" },
      { text: "If you had a jar full of stickers, how would you know which jar has more?", style: "question" },
      { text: "What if there's a magical trick using place value?", style: "encouragement" }
    ], true);
    return () => stopNarration();
  }, []);

  return (
    <div className="phase-container wonder-phase">
      <div className="wonder-header">
        <div className="wonder-icon-large">?</div>
        <MascotAvatar text="Hmm... I wonder... 🤔" />
      </div>
      
      <div className="wonder-card-glow">
        <div className="card-top-icon">🔮</div>
        <h2>If you had a jar full of stickers, how would you know which jar has MORE?</h2>
        <p>What if there's a magical trick using place value?</p>
      </div>

      <button className="nav-btn" onClick={onComplete}>
        ✨ Let's Discover! ✨
      </button>
    </div>
  );
};

export const ReflectPhase = ({ xp, onComplete }) => {
  // Narrate reflection on mount
  useEffect(() => {
    narrate([
      { text: "Amazing work! You're a math champion!", style: "celebration" },
      { text: `You've earned ${xp} experience points today! Well done!`, style: "encouragement" }
    ], true);
    return () => stopNarration();
  }, [xp]);

  return (
    <div className="phase-container reflect-phase">
      <MascotAvatar text="Amazing work! You're a math champion! 🏆" />
      <h2>Lesson Complete!</h2>
      <div className="xp-summary-card">
         <div className="xp-val">{xp}</div>
         <div className="xp-label">XP EARNED</div>
      </div>
      <div className="reflect-box">
        <p>What was your favorite way to compare numbers today?</p>
        <textarea placeholder="Type your thoughts here..." />
      </div>
      <button className="nav-btn" onClick={onComplete}>Finish Journey</button>
    </div>
  );
};
