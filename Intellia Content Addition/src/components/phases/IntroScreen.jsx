/**
 * Intro Screen Component — Immersive, Kid-Friendly Landing Page
 */

import { useState, useEffect } from 'react';

function FloatingBlock({ children, delay, x, y }) {
  return (
    <div
      className="floating-block"
      style={{
        animationDelay: `${delay}s`,
        left: `${x}%`,
        top: `${y}%`,
      }}
    >
      {children}
    </div>
  );
}

function Sparkle({ delay, x, y, size }) {
  return (
    <div
      className="sparkle"
      style={{
        animationDelay: `${delay}s`,
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
      }}
    />
  );
}

const JOURNEY_STEPS = [
  { icon: '🔮', label: 'Wonder', desc: 'Ask big questions!' },
  { icon: '📖', label: 'Story', desc: "Follow Emma's adventure" },
  { icon: '✏️', label: 'Simulate', desc: 'Hands-on experiments' },
  { icon: '🎮', label: 'Practice', desc: 'Test your skills!' },
  { icon: '📋', label: 'Reflect', desc: 'Celebrate your learning' },
];

export function IntroScreen({ onBegin }) {
  const [showTitle, setShowTitle] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [hoveredStep, setHoveredStep] = useState(null);
  const [mascotBounce, setMascotBounce] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowTitle(true), 200);
    setTimeout(() => setShowSubtitle(true), 600);
    setTimeout(() => setShowContent(true), 900);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setMascotBounce(true);
      setTimeout(() => setMascotBounce(false), 600);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="phase-wrap">
      <div className="app">
        {/* Hero Section */}
        <div className="intro-hero">
          {/* Sparkles */}
          <Sparkle delay={0} x={10} y={15} size={6} />
          <Sparkle delay={0.5} x={85} y={20} size={8} />
          <Sparkle delay={1.0} x={25} y={70} size={5} />
          <Sparkle delay={1.5} x={75} y={65} size={7} />
          <Sparkle delay={2.0} x={50} y={10} size={6} />
          <Sparkle delay={0.8} x={15} y={50} size={4} />
          <Sparkle delay={1.3} x={90} y={45} size={5} />

          {/* Floating Number Blocks */}
          <FloatingBlock delay={0.2} x={5} y={25}>3</FloatingBlock>
          <FloatingBlock delay={0.6} x={88} y={20}>7</FloatingBlock>
          <FloatingBlock delay={1.0} x={8} y={65}>2</FloatingBlock>
          <FloatingBlock delay={1.4} x={85} y={60}>8</FloatingBlock>
          <FloatingBlock delay={0.4} x={48} y={80}>+</FloatingBlock>

          {/* Mascot */}
          <div className={`intro-mascot ${mascotBounce ? 'bounce' : ''}`}>
            <div className="intro-mascot-glow" />
            <span className="intro-mascot-emoji">🦉</span>
          </div>

          <div className="intro-speech-bubble">
            <span>Hi! I'm <strong>Ollie</strong>! Ready to learn regrouping? 🎉</span>
            <div className="speech-bubble-tail" />
          </div>

          {/* Title */}
          <h1 className={`intro-title-new ${showTitle ? 'visible' : ''}`}>
            Addition with{' '}
            <span className="intro-title-highlight">Regrouping</span>
          </h1>

          <p className={`intro-subtitle ${showSubtitle ? 'visible' : ''}`}>
            Grade 2 Math • Singapore MOE Curriculum
          </p>

          {/* Animated equation */}
          <div className={`intro-equation ${showSubtitle ? 'visible' : ''}`}>
            <span className="eq-num eq-a">37</span>
            <span className="eq-op">+</span>
            <span className="eq-num eq-b">28</span>
            <span className="eq-op">=</span>
            <span className="eq-num eq-result">65</span>
          </div>
        </div>

        {/* Content */}
        <div className={`intro-content ${showContent ? 'visible' : ''}`}>
          {/* Journey Timeline */}
          <div className="intro-journey-card">
            <h2 className="intro-section-title">
              <span className="title-icon">🗺️</span> Your Learning Adventure
            </h2>
            <div className="journey-timeline">
              {JOURNEY_STEPS.map((step, idx) => (
                <div
                  key={idx}
                  className={`timeline-item ${hoveredStep === idx ? 'hovered' : ''}`}
                  style={{ animationDelay: `${0.9 + idx * 0.15}s` }}
                  onMouseEnter={() => setHoveredStep(idx)}
                  onMouseLeave={() => setHoveredStep(null)}
                >
                  <div className="timeline-node">
                    <div className="timeline-icon">{step.icon}</div>
                  </div>
                  <div className="timeline-info">
                    <div className="timeline-label">{step.label}</div>
                    <div className="timeline-desc">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Cards */}
          <div className="intro-features">
            <div className="intro-feature-card feature-learn">
              <div className="feature-icon-big">🎯</div>
              <div className="feature-title">Learn Regrouping</div>
              <div className="feature-desc">Discover how ones become tens!</div>
              <div className="feature-glow" />
            </div>
            <div className="intro-feature-card feature-earn">
              <div className="feature-icon-big">⭐</div>
              <div className="feature-title">Earn Stars</div>
              <div className="feature-desc">Collect rewards as you solve!</div>
              <div className="feature-glow" />
            </div>
            <div className="intro-feature-card feature-unlock">
              <div className="feature-icon-big">🏆</div>
              <div className="feature-title">Unlock Worlds</div>
              <div className="feature-desc">3 exciting worlds to conquer!</div>
              <div className="feature-glow" />
            </div>
          </div>

          {/* CTA */}
          <div className="intro-cta">
            <button className="btn-primary intro-begin-btn" onClick={onBegin}>
              <span className="btn-sparkle btn-sparkle-1">✨</span>
              Let's Begin!
              <span className="btn-sparkle btn-sparkle-2">✨</span>
            </button>
            <p className="intro-cta-sub">Tap to start your adventure!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
