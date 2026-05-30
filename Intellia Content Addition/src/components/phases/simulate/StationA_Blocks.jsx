/**
 * Station A: "Bundle the Ones!" — Interactive Addition with Regrouping Simulator
 */

import { useState, useCallback } from 'react';

function generateProblem() {
  // Generate two 2-digit numbers whose ones sum >= 10 (requires regrouping)
  let a, b;
  do {
    a = Math.floor(Math.random() * 60) + 15; // 15-74
    b = Math.floor(Math.random() * 60) + 15; // 15-74
  } while ((a % 10) + (b % 10) < 10 || a + b > 99);
  return { a, b };
}

function OnesBlock({ filled, animating, index }) {
  return (
    <div
      className={`ones-cube ${filled ? 'filled' : ''} ${animating ? 'cube-fly' : ''}`}
      style={{ animationDelay: animating ? `${index * 0.05}s` : '0s' }}
    >
      <span className="cube-face">1</span>
    </div>
  );
}

function TensRod({ isNew, delay }) {
  return (
    <div className={`tens-rod-new ${isNew ? 'rod-appear' : ''}`} style={{ animationDelay: `${delay}s` }}>
      <div className="rod-label">10</div>
      <div className="rod-segments">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="rod-segment" />
        ))}
      </div>
    </div>
  );
}

export function StationA_Blocks() {
  const [problem, setProblem] = useState(generateProblem);
  const [step, setStep] = useState(0);
  // Steps: 0=show numbers, 1=combine ones, 2=regrouping, 3=combine tens, 4=final answer
  const [celebrating, setCelebrating] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);

  const { a, b } = problem;
  const aOnes = a % 10;
  const bOnes = b % 10;
  const aTens = Math.floor(a / 10);
  const bTens = Math.floor(b / 10);
  const totalOnes = aOnes + bOnes;
  const carry = totalOnes >= 10 ? 1 : 0;
  const resultOnes = totalOnes % 10;
  const resultTens = aTens + bTens + carry;
  const answer = a + b;

  const handleNext = useCallback(() => {
    if (step < 4) {
      setStep(step + 1);
      if (step + 1 === 4) {
        setCelebrating(true);
        setTimeout(() => setCelebrating(false), 2000);
      }
    }
  }, [step]);

  const handleNewProblem = useCallback(() => {
    setProblem(generateProblem());
    setStep(0);
    setCelebrating(false);
    setSolvedCount((c) => c + 1);
  }, []);

  const STEP_LABELS = [
    `Let's add ${a} + ${b}! Look at the ones and tens.`,
    `Combine the ones: ${aOnes} + ${bOnes} = ${totalOnes} ones!`,
    `${totalOnes} ones is too many! Bundle 10 ones into 1 ten! ✨`,
    `Now add the tens: ${aTens} + ${bTens} + ${carry} (carry) = ${resultTens} tens!`,
    `🎉 ${a} + ${b} = ${answer}! Amazing work!`,
  ];

  return (
    <div className="station-a-new">
      {/* Header */}
      <div className="station-header">
        <h3 className="station-emoji-title">🧮 Bundle the Ones!</h3>
        <div className="station-score">
          <span className="score-badge">✅ {solvedCount}</span>
        </div>
      </div>

      {/* Problem Display */}
      <div className="bundle-problem">
        <span className="bundle-num bundle-a">{a}</span>
        <span className="bundle-op">+</span>
        <span className="bundle-num bundle-b">{b}</span>
        <span className="bundle-op">=</span>
        <span className={`bundle-num bundle-answer ${step >= 4 ? 'revealed' : ''}`}>
          {step >= 4 ? answer : '?'}
        </span>
      </div>

      {/* Visual Blocks Area */}
      <div className="bundle-visual">
        {/* Number A */}
        <div className="bundle-column">
          <div className="bundle-col-label" style={{ color: '#f59e0b' }}>{a}</div>
          <div className="bundle-tens-area">
            {Array.from({ length: aTens }, (_, i) => (
              <TensRod key={`at-${i}`} isNew={false} delay={0} />
            ))}
          </div>
          <div className="bundle-ones-area">
            {Array.from({ length: aOnes }, (_, i) => (
              <OnesBlock
                key={`ao-${i}`}
                filled
                animating={step === 2 && i < 10}
                index={i}
              />
            ))}
          </div>
        </div>

        {/* Plus Sign */}
        <div className="bundle-plus-divider">
          <span>{step < 1 ? '+' : step < 4 ? '→' : '='}</span>
        </div>

        {/* Number B */}
        <div className="bundle-column">
          <div className="bundle-col-label" style={{ color: '#a855f7' }}>{b}</div>
          <div className="bundle-tens-area">
            {Array.from({ length: bTens }, (_, i) => (
              <TensRod key={`bt-${i}`} isNew={false} delay={0} />
            ))}
          </div>
          <div className="bundle-ones-area">
            {Array.from({ length: bOnes }, (_, i) => (
              <OnesBlock
                key={`bo-${i}`}
                filled
                animating={step === 2 && (i + aOnes) < 10}
                index={i + aOnes}
              />
            ))}
          </div>
        </div>

        {/* Result (shown from step 1+) */}
        {step >= 1 && (
          <div className="bundle-result-area">
            <div className="bundle-arrow">→</div>
            <div className="bundle-column result-col">
              <div className="bundle-col-label" style={{ color: '#22c55e' }}>
                {step >= 4 ? answer : '...'}
              </div>

              {/* Tens in result */}
              {step >= 3 && (
                <div className="bundle-tens-area">
                  {Array.from({ length: resultTens }, (_, i) => (
                    <TensRod
                      key={`rt-${i}`}
                      isNew={i === resultTens - 1 && carry > 0}
                      delay={i * 0.1}
                    />
                  ))}
                </div>
              )}

              {/* Combined ones */}
              {step >= 1 && step < 3 && (
                <div className="bundle-ones-area combined">
                  {Array.from({ length: totalOnes }, (_, i) => (
                    <OnesBlock
                      key={`co-${i}`}
                      filled
                      animating={step === 2 && i < 10}
                      index={i}
                    />
                  ))}
                  <div className="ones-count-badge">
                    {totalOnes} ones {totalOnes >= 10 && '⚠️'}
                  </div>
                </div>
              )}

              {/* After regrouping */}
              {step >= 3 && (
                <div className="bundle-ones-area">
                  {Array.from({ length: resultOnes }, (_, i) => (
                    <OnesBlock key={`ro-${i}`} filled animating={false} index={i} />
                  ))}
                  <div className="ones-count-badge success">{resultOnes} ones ✓</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Carry Animation Indicator */}
      {step === 2 && (
        <div className="carry-indicator">
          <div className="carry-arrow-anim">
            <span>10 ones</span>
            <span className="carry-transform">→</span>
            <span>1 ten! ✨</span>
          </div>
        </div>
      )}

      {/* Step Narration */}
      <div className={`step-narration ${celebrating ? 'celebrating' : ''}`}>
        <div className="narration-step-num">Step {step + 1}/5</div>
        <p className="narration-text">{STEP_LABELS[step]}</p>
      </div>

      {/* Controls */}
      <div className="bundle-controls">
        {step < 4 ? (
          <button className="btn-primary" onClick={handleNext}>
            {step === 0 ? 'Combine the Ones! 🤝' :
             step === 1 ? 'Bundle into a Ten! 📦' :
             step === 2 ? 'Add the Tens! ➕' :
             'Show the Answer! 🎉'}
          </button>
        ) : (
          <button className="btn-green" onClick={handleNewProblem}>
            New Problem! 🎲
          </button>
        )}
      </div>

      {/* Celebration Confetti */}
      {celebrating && (
        <div className="mini-confetti">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="confetti-piece"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                backgroundColor: ['#f59e0b', '#a855f7', '#22c55e', '#3b82f6', '#ef4444'][i % 5],
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
