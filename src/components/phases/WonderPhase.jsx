/**
 * Wonder Phase Component — Rich, Interactive Wonder Experience
 */

import { useState, useEffect } from 'react';
import { MascotBubble } from '../layout/MascotBubble';
import { AudioButton } from '../shared/AudioButton';
import { useNarration } from '../../hooks/useNarration';
import { wonderNarration } from '../../utils/narration';

const WONDER_PROMPTS = [
  { text: 'If Emma had 37 stickers and got 28 more, how would she count them all?', emoji: '🤔' },
  { text: 'What happens when ones add up to more than 9?', emoji: '💭' },
  { text: 'Can 15 ones become something else?', emoji: '🔄' },
  { text: 'What if some ones become a ten?', emoji: '💡' },
];

function StickerGroup({ count, color, label, delay }) {
  return (
    <div className="sticker-group" style={{ animationDelay: `${delay}s` }}>
      <div className="sticker-label">{label}</div>
      <div className="sticker-pile">
        {Array.from({ length: Math.min(count, 12) }, (_, i) => (
          <div
            key={i}
            className="sticker-dot"
            style={{
              backgroundColor: color,
              animationDelay: `${delay + i * 0.08}s`,
              transform: `rotate(${Math.random() * 30 - 15}deg)`,
            }}
          >
            ⭐
          </div>
        ))}
      </div>
      <div className="sticker-count">{count}</div>
    </div>
  );
}

function ThoughtBubble({ text, delay, index }) {
  return (
    <div
      className="thought-bubble"
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="thought-text">{text}</span>
    </div>
  );
}

export function WonderPhase({ onContinue, onAudioRegister }) {
  const [activePrompt, setActivePrompt] = useState(0);
  const [showStickers, setShowStickers] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  const { replay, isPlaying } = useNarration(wonderNarration);

  useEffect(() => {
    if (onAudioRegister) {
      onAudioRegister(replay, isPlaying);
    }
  }, [replay, isPlaying, onAudioRegister]);

  useEffect(() => {
    setTimeout(() => setShowStickers(true), 400);
    setTimeout(() => setShowQuestion(true), 1000);
    setTimeout(() => setShowHint(true), 1800);
  }, []);

  // Cycle through wonder prompts
  useEffect(() => {
    const interval = setInterval(() => {
      setActivePrompt((prev) => (prev + 1) % WONDER_PROMPTS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Pulsing glow effect
  useEffect(() => {
    const interval = setInterval(() => {
      setPulsing(true);
      setTimeout(() => setPulsing(false), 1000);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const currentPrompt = WONDER_PROMPTS[activePrompt];

  return (
    <div className="phase-wrap">
      <div className="app">
        <MascotBubble message="Hmm... I wonder... 🤔" />

        {/* Sticker Scene */}
        <div className={`wonder-sticker-scene ${showStickers ? 'visible' : ''}`}>
          <StickerGroup count={37} color="#f59e0b" label="Red Box 📦" delay={0.3} />
          <div className="wonder-plus-sign">+</div>
          <StickerGroup count={28} color="#a855f7" label="Blue Box 📦" delay={0.7} />
          <div className="wonder-equals-sign">=</div>
          <div className="wonder-mystery-box">
            <span className="mystery-mark">?</span>
          </div>
        </div>

        {/* Wonder Card */}
        <div className={`wonder-card-new ${showQuestion ? 'visible' : ''} ${pulsing ? 'pulse-glow' : ''}`}>
          {/* Floating thought bubbles */}
          <div className="wonder-thoughts">
            <ThoughtBubble text="🤔" delay={0.2} index={0} />
            <ThoughtBubble text="💭" delay={0.8} index={1} />
            <ThoughtBubble text="💡" delay={1.4} index={2} />
          </div>

          <div className="wonder-emoji-circle">
            <span className="wonder-emoji-spin">{currentPrompt.emoji}</span>
          </div>

          <p className="wonder-main-text" key={activePrompt}>
            {currentPrompt.text}
          </p>

          {/* Prompt dots */}
          <div className="wonder-prompt-dots">
            {WONDER_PROMPTS.map((_, idx) => (
              <div
                key={idx}
                className={`wonder-dot ${idx === activePrompt ? 'active' : ''}`}
                onClick={() => setActivePrompt(idx)}
              />
            ))}
          </div>
        </div>

        {/* Hint Card */}
        <div className={`wonder-hint-card ${showHint ? 'visible' : ''}`}>
          <div className="wonder-hint-icon">💡</div>
          <div className="wonder-hint-content">
            <p className="wonder-hint-title">Think about it...</p>
            <p className="wonder-hint-text">
              When you add 7 ones + 8 ones, you get 15 ones. But 15 is more than 9!
              What do we do with those extra ones?
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="wonder-cta">
          <AudioButton onReplay={replay} isPlaying={isPlaying} />
          <button className="btn-primary wonder-begin-btn" onClick={onContinue}>
            Let's Find Out! ✨
          </button>
        </div>
      </div>
    </div>
  );
}
