/**
 * Station B: "Place Value Splitter" — Interactive Place-Value Addition Chart
 */

import { useState, useCallback } from 'react';

function generateProblem() {
  let a, b;
  do {
    a = Math.floor(Math.random() * 60) + 15;
    b = Math.floor(Math.random() * 60) + 15;
  } while ((a % 10) + (b % 10) < 10 || a + b > 99);
  return { a, b };
}

export function StationB_PlaceValue() {
  const [problem, setProblem] = useState(generateProblem);
  const [step, setStep] = useState(0);
  // Steps: 0=show split, 1=add ones, 2=regroup, 3=add tens, 4=final
  const [celebrating, setCelebrating] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);

  const { a, b } = problem;
  const aOnes = a % 10;
  const bOnes = b % 10;
  const aTens = Math.floor(a / 10);
  const bTens = Math.floor(b / 10);
  const onesSum = aOnes + bOnes;
  const carry = onesSum >= 10 ? 1 : 0;
  const resultOnes = onesSum % 10;
  const resultTens = aTens + bTens + carry;
  const answer = a + b;

  const handleNext = useCallback(() => {
    if (step < 4) {
      setStep(step + 1);
      if (step + 1 === 4) {
        setCelebrating(true);
        setTimeout(() => setCelebrating(false), 2500);
      }
    }
  }, [step]);

  const handleNewProblem = useCallback(() => {
    setProblem(generateProblem());
    setStep(0);
    setCelebrating(false);
    setSolvedCount((c) => c + 1);
  }, []);

  const STEP_MESSAGES = [
    `Split ${a} and ${b} into their tens and ones!`,
    `Add the ones: ${aOnes} + ${bOnes} = ${onesSum}`,
    `${onesSum} ≥ 10! Regroup: ${onesSum} = ${carry} ten and ${resultOnes} ones`,
    `Add the tens: ${aTens} + ${bTens} + ${carry} (carry) = ${resultTens}`,
    `✨ Answer: ${a} + ${b} = ${answer}! Great job!`,
  ];

  return (
    <div className="station-b-new">
      {/* Header */}
      <div className="station-header">
        <h3 className="station-emoji-title">🔢 Place Value Splitter</h3>
        <div className="station-score">
          <span className="score-badge">✅ {solvedCount}</span>
        </div>
      </div>

      {/* Problem */}
      <div className="pv-problem">
        <span className="pv-num pv-a">{a}</span>
        <span className="pv-op">+</span>
        <span className="pv-num pv-b">{b}</span>
        <span className="pv-op">=</span>
        <span className={`pv-num pv-answer ${step >= 4 ? 'revealed' : ''}`}>
          {step >= 4 ? answer : '?'}
        </span>
      </div>

      {/* Place Value Chart */}
      <div className="pv-chart">
        {/* Header Row */}
        <div className="pv-row pv-header-row">
          <div className="pv-cell pv-label-cell"></div>
          <div className="pv-cell pv-tens-header">
            <span className="pv-col-icon">📊</span> Tens
          </div>
          <div className="pv-cell pv-ones-header">
            <span className="pv-col-icon">🔵</span> Ones
          </div>
        </div>

        {/* Number A Row */}
        <div className="pv-row">
          <div className="pv-cell pv-label-cell pv-a-label">{a}</div>
          <div className={`pv-cell pv-data ${step >= 3 ? 'highlight-tens' : ''}`}>
            <div className="pv-digit">{aTens}</div>
            <div className="pv-digit-visual">
              {Array.from({ length: aTens }, (_, i) => (
                <div key={i} className="pv-mini-rod" />
              ))}
            </div>
          </div>
          <div className={`pv-cell pv-data ${step >= 1 ? 'highlight-ones' : ''}`}>
            <div className="pv-digit">{aOnes}</div>
            <div className="pv-digit-visual">
              {Array.from({ length: aOnes }, (_, i) => (
                <div key={i} className="pv-mini-cube" />
              ))}
            </div>
          </div>
        </div>

        {/* Plus Sign */}
        <div className="pv-row pv-plus-row">
          <div className="pv-cell pv-label-cell">+</div>
          <div className="pv-cell pv-divider"></div>
          <div className="pv-cell pv-divider"></div>
        </div>

        {/* Number B Row */}
        <div className="pv-row">
          <div className="pv-cell pv-label-cell pv-b-label">{b}</div>
          <div className={`pv-cell pv-data ${step >= 3 ? 'highlight-tens' : ''}`}>
            <div className="pv-digit">{bTens}</div>
            <div className="pv-digit-visual">
              {Array.from({ length: bTens }, (_, i) => (
                <div key={i} className="pv-mini-rod" />
              ))}
            </div>
          </div>
          <div className={`pv-cell pv-data ${step >= 1 ? 'highlight-ones' : ''}`}>
            <div className="pv-digit">{bOnes}</div>
            <div className="pv-digit-visual">
              {Array.from({ length: bOnes }, (_, i) => (
                <div key={i} className="pv-mini-cube" />
              ))}
            </div>
          </div>
        </div>

        {/* Carry Arrow */}
        {step >= 2 && (
          <div className="pv-carry-row">
            <div className="pv-cell pv-label-cell"></div>
            <div className="pv-cell carry-target">
              <div className="carry-arrow-visual">
                <span className="carry-badge">+{carry}</span>
                <span className="carry-arrow-line">↙</span>
              </div>
            </div>
            <div className="pv-cell carry-source">
              <div className="carry-split-visual">
                <span className="carry-split-text">{onesSum} → {carry}0 + {resultOnes}</span>
              </div>
            </div>
          </div>
        )}

        {/* Ones Sum Row (step 1) */}
        {step >= 1 && (
          <div className="pv-row pv-sum-row">
            <div className="pv-cell pv-label-cell pv-sum-label">
              {step >= 4 ? '=' : ''}
            </div>
            <div className={`pv-cell pv-data pv-result-cell ${step >= 3 ? 'result-highlight' : ''}`}>
              {step >= 3 && (
                <>
                  <div className="pv-digit result-digit">{resultTens}</div>
                  <div className="pv-digit-visual">
                    {Array.from({ length: Math.min(resultTens, 9) }, (_, i) => (
                      <div key={i} className={`pv-mini-rod ${i === resultTens - 1 && carry ? 'new-rod' : ''}`} />
                    ))}
                  </div>
                </>
              )}
            </div>
            <div className={`pv-cell pv-data pv-result-cell ${step >= 1 ? 'result-highlight' : ''}`}>
              <div className="pv-digit result-digit">
                {step >= 2 ? resultOnes : onesSum}
              </div>
              {step >= 2 && (
                <div className="pv-digit-visual">
                  {Array.from({ length: resultOnes }, (_, i) => (
                    <div key={i} className="pv-mini-cube result-cube" />
                  ))}
                </div>
              )}
              {step === 1 && onesSum >= 10 && (
                <div className="ones-warning">⚠️ Too many!</div>
              )}
            </div>
          </div>
        )}

        {/* Final Answer */}
        {step >= 4 && (
          <div className="pv-final-answer">
            <div className="pv-final-box">
              <span className="pv-final-label">Answer:</span>
              <span className="pv-final-num">{answer}</span>
            </div>
          </div>
        )}
      </div>

      {/* Step Message */}
      <div className={`pv-message ${celebrating ? 'celebrating' : ''}`}>
        <div className="pv-step-badge">Step {step + 1}/5</div>
        <p className="pv-step-text">{STEP_MESSAGES[step]}</p>
      </div>

      {/* Controls */}
      <div className="pv-controls">
        {step < 4 ? (
          <button className="btn-primary" onClick={handleNext}>
            {step === 0 ? 'Add the Ones! 🔵' :
             step === 1 ? 'Regroup! 📦' :
             step === 2 ? 'Add the Tens! 📊' :
             'Show Answer! 🎉'}
          </button>
        ) : (
          <button className="btn-green" onClick={handleNewProblem}>
            New Problem! 🎲
          </button>
        )}
      </div>

      {/* Celebration */}
      {celebrating && (
        <div className="mini-confetti">
          {Array.from({ length: 24 }, (_, i) => (
            <div
              key={i}
              className="confetti-piece"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                backgroundColor: ['#f59e0b', '#a855f7', '#22c55e', '#3b82f6', '#ef4444', '#ec4899'][i % 6],
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
