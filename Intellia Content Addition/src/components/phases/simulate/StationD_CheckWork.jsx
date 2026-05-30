/**
 * Station D: Check My Work
 */

import { useState } from 'react';

const PROBLEMS = [
  { a: 27, b: 35, answer: 62, correct: true },
  { a: 46, b: 37, answer: 82, correct: true },
  { a: 58, b: 24, answer: 81, correct: false },
  { a: 39, b: 25, answer: 64, correct: true },
  { a: 48, b: 33, answer: 80, correct: false },
  { a: 75, b: 18, answer: 93, correct: true },
];

export function StationD_CheckWork() {
  const [problemIdx, setProblemIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState(null);
  const [feedback, setFeedback] = useState('');

  const problem = PROBLEMS[problemIdx];

  const handleCheck = (isCorrect) => {
    setUserAnswer(isCorrect);
    if (isCorrect === problem.correct) {
      setFeedback('✅ Great job!');
      setTimeout(() => {
        if (problemIdx < PROBLEMS.length - 1) {
          setProblemIdx(problemIdx + 1);
          setUserAnswer(null);
          setFeedback('');
        }
      }, 1500);
    } else {
      setFeedback('❌ Try again!');
      setTimeout(() => setFeedback(''), 1000);
    }
  };

  return (
    <div>
      <p className="sim-desc">
        🎯 Is the addition correct? Tap Yes or No!
      </p>

      <div className="check-problem">
        <div className="check-eq">
          {problem.a} + {problem.b} = {problem.answer}
        </div>
        <div className="check-verdict">
          {problem.correct
            ? '(Correct! ✅)'
            : '(Has an error! ❌)'}
        </div>
      </div>

      <div className="check-choice-btns">
        <button
          className="check-choice-btn correct-btn"
          onClick={() => handleCheck(true)}
          disabled={userAnswer !== null}
          style={{ opacity: userAnswer !== null ? 0.6 : 1 }}
        >
          ✅ Correct
        </button>
        <button
          className="check-choice-btn wrong-btn"
          onClick={() => handleCheck(false)}
          disabled={userAnswer !== null}
          style={{ opacity: userAnswer !== null ? 0.6 : 1 }}
        >
          ❌ Wrong
        </button>
      </div>

      {feedback && (
        <div style={{ textAlign: 'center', fontSize: '1.2rem', marginTop: '16px' }}>
          {feedback}
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.85rem', color: 'var(--muted)' }}>
        {problemIdx + 1} / {PROBLEMS.length} problems
      </div>

      <div className="hint-box" style={{ marginTop: '16px' }}>
        💡 Check if the answer is correct by adding the numbers yourself!
      </div>
    </div>
  );
}
