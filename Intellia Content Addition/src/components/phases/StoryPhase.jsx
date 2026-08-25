/**
 * Story Phase Component
 */

import { useState, useEffect } from 'react';
import { MascotBubble } from '../layout/MascotBubble';
import { AudioButton } from '../shared/AudioButton';
import { STORY_SLIDES } from '../../data/storySlides';
import { useNarration } from '../../hooks/useNarration';
import {
  storySlide1Narration,
  storySlide2Narration,
  storySlide3Narration,
  storySlide4Narration,
} from '../../utils/narration';

export function StoryPhase({ onContinue, onAudioRegister }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const narrationFns = [
    storySlide1Narration,
    storySlide2Narration,
    storySlide3Narration,
    storySlide4Narration,
  ];

  // Re-runs narration whenever the slide changes
  const { replay, isPlaying } = useNarration(narrationFns[currentSlide], [currentSlide]);

  useEffect(() => {
    if (onAudioRegister) {
      onAudioRegister(replay, isPlaying);
    }
  }, [replay, isPlaying, onAudioRegister]);

  const slide = STORY_SLIDES[currentSlide];
  const progress = ((currentSlide + 1) / STORY_SLIDES.length) * 100;

  return (
    <div className="phase-wrap">
      <div className="app">
        <div className="progress-bar-wrap">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <MascotBubble message={slide.tip} />

        <div className="card card-elevated">
          <div className="story-img-wrap">
            <img
              src={slide.image}
              alt={slide.title}
              className="story-slide-img"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextSibling.style.display = 'flex';
              }}
            />
            {/* Fallback shown only if image fails to load */}
            <div className="story-img-fallback" style={{ display: 'none' }}>
              {['📚','🔢','➡️','🎉'][currentSlide]}
            </div>
          </div>
          <h2 className="story-title">{slide.title}</h2>
          <p className="story-text">{slide.text}</p>
          <div className="story-highlight">{slide.highlight}</div>

          <div className="story-nav">
            <button
              className="btn-secondary"
              onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
              disabled={currentSlide === 0}
              style={{ opacity: currentSlide === 0 ? 0.5 : 1 }}
            >
              ← Back
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div className="dot-nav">
                {STORY_SLIDES.map((_, idx) => (
                  <div
                    key={idx}
                    className={`dot ${idx === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(idx)}
                  />
                ))}
              </div>
              <AudioButton onReplay={replay} isPlaying={isPlaying} />
            </div>
            {currentSlide === STORY_SLIDES.length - 1 ? (
              <button className="btn-primary" onClick={onContinue}>
                Next! →
              </button>
            ) : (
              <button
                className="btn-secondary"
                onClick={() => setCurrentSlide(Math.min(STORY_SLIDES.length - 1, currentSlide + 1))}
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
