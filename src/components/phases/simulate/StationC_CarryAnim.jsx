/**
 * Station C: Carry Animation
 * Layout: vertical column addition (tens | ones), like written maths
 */

import { useState, useEffect } from 'react';

const PAIRS = [
  { a: 46, b: 37 },
  { a: 58, b: 24 },
  { a: 67, b: 15 },
  { a: 39, b: 43 },
  { a: 75, b: 18 },
];

export function StationC_CarryAnim() {
  const [pairIdx, setPairIdx] = useState(0);
  const [step, setStep]       = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (step < 4) setStep(step + 1);
    }, 1800);
    return () => clearTimeout(timer);
  }, [step]);

  const pair       = PAIRS[pairIdx];
  const a          = pair.a;
  const b          = pair.b;
  const onesSum    = (a % 10) + (b % 10);
  const carry      = onesSum >= 10 ? 1 : 0;
  const onesResult = onesSum % 10;
  const tensResult = Math.floor(a / 10) + Math.floor(b / 10) + carry;

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      setPairIdx((pairIdx + 1) % PAIRS.length);
      setStep(0);
    }
  };

  const onesActive = step >= 1;
  const tensActive = step >= 3;

  return (
    <div>
      <p className="sim-desc">
        🎯 Watch how we add with carrying. Click Next to move through the steps.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
        {/* ── Vertical addition problem ── */}
        <div className="carry-problem">

          {/* Carry indicator row */}
          <div className="carry-problem__carry-row">
            <div className="carry-problem__cell carry-problem__cell--label" />
            <div className="carry-problem__cell">
              {carry > 0 && step >= 2 && (
                <span className={`carry-chip ${step >= 2 ? 'fly' : ''}`}>1</span>
              )}
            </div>
            <div className="carry-problem__cell" />
          </div>

          {/* Top number (a) */}
          <div className="carry-problem__row">
            <div className="carry-problem__cell carry-problem__cell--label" />
            <div className={`carry-problem__cell carry-digit ${tensActive ? 'active-col' : ''}`}>
              {Math.floor(a / 10)}
            </div>
            <div className={`carry-problem__cell carry-digit ${onesActive ? 'active-col' : ''}`}>
              {a % 10}
            </div>
          </div>

          {/* Bottom number (b) with + sign */}
          <div className="carry-problem__row">
            <div className="carry-problem__cell carry-problem__cell--label">+</div>
            <div className={`carry-problem__cell carry-digit ${tensActive ? 'active-col' : ''}`}>
              {Math.floor(b / 10)}
            </div>
            <div className={`carry-problem__cell carry-digit ${onesActive ? 'active-col' : ''}`}>
              {b % 10}
            </div>
          </div>

          {/* Divider line */}
          <div className="carry-problem__line" />

          {/* Result row */}
          {step >= 4 && (
            <div className="carry-problem__row carry-problem__row--result">
              <div className="carry-problem__cell carry-problem__cell--label" />
              <div className="carry-problem__cell carry-digit carry-digit--result">
                {tensResult}
              </div>
              <div className="carry-problem__cell carry-digit carry-digit--result">
                {onesResult}
              </div>
            </div>
          )}

          {/* Ones sum annotation */}
          {step >= 1 && step < 4 && (
            <div className="carry-problem__annotation">
              ones: {a % 10} + {b % 10} = <strong>{onesSum}</strong>
              {carry > 0 && step >= 2 && <span> → carry 1 ten!</span>}
            </div>
          )}
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <button className="btn-secondary" onClick={handleNext}>
          {step < 4 ? 'Next Step ↓' : 'Next Example ↓'}
        </button>
      </div>

      <div className="hint-box">
        💡 Step {step + 1}:{' '}
        {step === 0
          ? 'Look at the ones digits — they are highlighted.'
          : step === 1
          ? `The ones add up to ${onesSum}!`
          : step === 2
          ? `${onesSum} ≥ 10, so we carry 1 ten up to the tens column.`
          : step === 3
          ? `Now add the tens: ${Math.floor(a / 10)} + ${Math.floor(b / 10)} + 1 carry = ${tensResult}`
          : `Final answer: ${a} + ${b} = ${tensResult}${onesResult}`}
      </div>
    </div>
  );
}
