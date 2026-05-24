import React from 'react';

export const Mascot = ({ mood = 'idle' }) => {
  // SVG representation of LearnFlow mascot
  return (
    <div className={`mascot mascot-${mood}`}>
      <svg width="100" height="100" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="#4A90D9" />
        {/* Antennas */}
        <line x1="50" y1="10" x2="50" y2="20" stroke="white" strokeWidth="4" />
        <circle cx="50" cy="8" r="4" fill="#FFD700" />
        {/* Eyes */}
        <circle cx="35" cy="45" r="5" fill="white" />
        <circle cx="65" cy="45" r="5" fill="white" />
        {/* Pupils */}
        <circle cx="35" cy="45" r="2" fill="black" />
        <circle cx="65" cy="45" r="2" fill="black" />
        {/* Mouth based on mood */}
        {mood === 'happy' || mood === 'celebrating' ? (
          <path d="M35 65 Q50 75 65 65" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
        ) : mood === 'thinking' ? (
          <line x1="35" y1="70" x2="65" y2="70" stroke="white" strokeWidth="3" strokeLinecap="round" />
        ) : (
          <path d="M40 70 Q50 70 60 70" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
};

export const Base10Blocks = ({ number, label, animate = true }) => {
  const hundreds = Math.floor(number / 100);
  const tens = Math.floor((number % 100) / 10);
  const ones = number % 10;

  return (
    <div className="base10-column">
      <div className="base10-label">{label} ({number})</div>
      <div className="base10-grid">
        {/* Highlighting the logic: H, T, O stacks */}
        <div className="h-stacks">
          {[...Array(hundreds)].map((_, i) => (
            <div key={`h-${i}`} className={`block-hundred ${animate ? 'animate-slide' : ''}`} />
          ))}
        </div>
        <div className="t-stacks">
          {[...Array(tens)].map((_, i) => (
            <div key={`t-${i}`} className={`block-ten ${animate ? 'animate-slide' : ''}`} />
          ))}
        </div>
        <div className="o-stacks">
          {[...Array(ones)].map((_, i) => (
            <div key={`o-${i}`} className={`block-one ${animate ? 'animate-pop' : ''}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export const PlaceValueChart = ({ number, highlight }) => {
  const h = Math.floor(number / 100);
  const t = Math.floor((number % 100) / 10);
  const o = number % 10;

  return (
    <table className="pv-chart">
      <thead>
        <tr>
          <th className="h-col">H</th>
          <th className="t-col">T</th>
          <th className="o-col">O</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className={highlight === 'hundreds' ? 'highlighted' : ''}>{h}</td>
          <td className={highlight === 'tens' ? 'highlighted' : ''}>{t}</td>
          <td className={highlight === 'ones' ? 'highlighted' : ''}>{o}</td>
        </tr>
      </tbody>
    </table>
  );
};

export const NumberLine200 = ({ markA, markB }) => {
  const getX = (val) => (val / 200) * 560 + 20;

  return (
    <div className="number-line-container">
      <svg width="600" height="80" viewBox="0 0 600 80">
        <line x1="20" y1="50" x2="580" y2="50" stroke="#ccc" strokeWidth="2" />
        {/* Ticks */}
        {[0, 50, 100, 150, 200].map(val => (
          <g key={val}>
            <line x1={getX(val)} y1="45" x2={getX(val)} y2="55" stroke="#999" strokeWidth="2" />
            <text x={getX(val)} y="75" textAnchor="middle" fontSize="12" fill="#666">{val}</text>
          </g>
        ))}
        {/* Points */}
        <circle cx={getX(markA)} cy="50" r="5" fill="#4A90D9" />
        <text x={getX(markA)} y="35" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#4A90D9">{markA}</text>
        <circle cx={getX(markB)} cy="50" r="5" fill="#9B59B6" />
        <text x={getX(markB)} y="35" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#9B59B6">{markB}</text>
      </svg>
    </div>
  );
};

export const AlligatorMnemonic = ({ comparison }) => {
  const rotation = comparison === '>' ? 'rotateY(0deg)' : comparison === '<' ? 'rotateY(180deg)' : 'scale(0.8)';
  return (
    <div className="alligator-container" style={{ transform: rotation, transition: 'transform 0.4s ease' }}>
      <svg width="100" height="60" viewBox="0 0 100 60">
        <path d="M10 30 Q30 5 90 30 Q30 55 10 30" fill="#5CB85C" stroke="#3D7A3D" strokeWidth="2" />
        <circle cx="30" cy="22" r="3" fill="white" />
        <circle cx="30" cy="22" r="1" fill="black" />
        {/* Teeth */}
        <path d="M15 28 L20 32 L25 28 L30 32 L35 28" fill="none" stroke="white" strokeWidth="1" />
      </svg>
    </div>
  );
};

export const SymbolButton = ({ symbol, onClick, active, size = 'normal' }) => {
  const colorMap = {
    '>': '#4A90D9',
    '<': '#9B59B6',
    '=': '#27AE60'
  };
  return (
    <button 
      className={`symbol-btn ${size} ${active ? 'active' : ''}`}
      style={{ backgroundColor: colorMap[symbol] }}
      onClick={() => onClick(symbol)}
      aria-label={symbol === '>' ? "greater than" : symbol === '<' ? "less than" : "equal to"}
    >
      {symbol}
    </button>
  );
};

export const FeedbackOverlay = ({ isCorrect, text, xp, onContinue }) => {
  // Auto-continue after a delay
  React.useEffect(() => {
    const timer = setTimeout(onContinue, 2500);
    return () => clearTimeout(timer);
  }, [onContinue]);

  return (
    <div className="feedback-overlay-v2" onClick={onContinue}>
      <div className={`feedback-toast ${isCorrect ? 'toast-correct' : 'toast-incorrect'}`}>
        <div className="toast-emoji">
          {isCorrect ? '🎊' : '😢'}
        </div>
        <div className="toast-title">
          {isCorrect ? 'Correct! 🎉' : 'Not quite!'}
        </div>
        <div className="toast-text">
          {text}
        </div>
      </div>
    </div>
  );
};
