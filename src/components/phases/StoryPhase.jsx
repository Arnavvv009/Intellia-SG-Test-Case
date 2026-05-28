import React, { useState, useEffect } from 'react';
import { storyContent } from '../../data/storyContent';
import { narrate, stopNarration, preloadNarration } from '../../utils/audio';

export const StoryPhase = ({ onComplete }) => {
  const [currentPanel, setCurrentPanel] = useState(0);

  const panel = storyContent.panels[currentPanel];
  const progressPercent = ((currentPanel + 1) / storyContent.panels.length) * 100;

  // Map visual identifiers to image paths
  const getImagePath = (visual) => {
    const imageMap = {
      characters_stickers: '/assets/images/ChatGPT Image.png',
      place_value_chart_compare: '/assets/images/ChatGPT Image May 28, 2026, 12_14_16 PM.png',
      alligator_greater: '/assets/images/ChatGPT Image May 28, 2026, 12_16_15 PM.png',
      alligator_less: '/assets/images/ChatGPT Image May 28, 2026, 12_17_05 PM.png',
      equals_sign: '/assets/images/ChatGPT Image May 28, 2026, 12_46_59 PM.png'
    };
    return imageMap[visual] || '/assets/images/mascot.png';
  };

  // Narrate when panel changes
  useEffect(() => {
    stopNarration();
    if (panel.narration && panel.narration.length > 0) {
      preloadNarration(panel.narration);
      narrate(panel.narration, true);
    }
    return () => stopNarration();
  }, [currentPanel]);

  const handleNext = () => {
    if (currentPanel < storyContent.panels.length - 1) {
      setCurrentPanel(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (currentPanel > 0) {
      setCurrentPanel(prev => prev - 1);
    }
  };

  return (
    <div className="phase-container story-phase">
      {/* Progress bar */}
      <div className="card-progress-bar">
        <div className="card-progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>
      <div style={{ alignSelf: 'flex-end', opacity: 0.6, fontSize: '14px', marginBottom: '15px' }}>
        {currentPanel + 1} / {storyContent.panels.length}
      </div>

      {/* Story Card */}
      <div className="story-card">
        <div className="story-image-container">
          <img src={getImagePath(panel.visual)} alt="Story illustration" />
        </div>

        <div className="story-content-box">
          <h2 className="story-title">{panel.title}</h2>
          <p className="story-text">{panel.text}</p>

          <div className="highlight-quote">
            ✨ "{panel.title}" ✨
          </div>

          {/* Mascot */}
          <div className="mascot-area">
            <div className="mascot-circle">
              <img src="/assets/images/mascot.png" alt="Mascot" />
            </div>
            <div className="speech-bubble">
              Let's compare! 📊
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', gap: '20px', marginTop: '30px', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          className="nav-btn back"
          onClick={handleBack}
          disabled={currentPanel === 0}
          style={{ opacity: currentPanel === 0 ? 0.3 : 1 }}
        >
          ← Back
        </button>

        {/* Dots */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {storyContent.panels.map((_, i) => (
            <div
              key={i}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: i === currentPanel ? '#FFC107' : 'rgba(255,255,255,0.2)',
                transition: 'background 0.3s'
              }}
            />
          ))}
        </div>

        <button className="nav-btn" onClick={handleNext}>
          {currentPanel === storyContent.panels.length - 1 ? "Next →" : "Next →"}
        </button>
      </div>
    </div>
  );
};
