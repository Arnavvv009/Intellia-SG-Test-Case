/**
 * Question Card Component
 */

import { useState, useEffect } from 'react';
import { narrate } from '../../../utils/audio';

export function QuestionCard({ question, onSubmit }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [displayValue, setDisplayValue] = useState('');

  useEffect(() => {
    if (question?.question_voice) {
      narrate([{ text: question.question_voice, style: 'question' }]);
    }
    // No stopNarration() in cleanup — FeedbackModal handles stopping
    // when the user submits an answer
  }, [question]);

  const handleMCQSubmit = (option) => {
    onSubmit(option);
  };

  const handleFillSubmit = () => {
    if (displayValue) {
      onSubmit(parseInt(displayValue));
    }
  };

  const handleTFSubmit = (answer) => {
    onSubmit(answer ? question.answer : 'no');
  };

  const handleNumpadClick = (num) => {
    if (displayValue.length < 3) {
      setDisplayValue(displayValue + num);
    }
  };

  const handleClear = () => {
    setDisplayValue('');
  };

  if (question.type === 'mcq') {
    const options = [question.answer, ...question.distractors].sort(() => Math.random() - 0.5);
    return (
      <div className="card q-card">
        <p className="q-text">{question.question}</p>
        <div className="mcq-grid">
          {options.map((option) => (
            <button
              key={option}
              className="mcq-btn"
              onClick={() => handleMCQSubmit(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (question.type === 'fill') {
    return (
      <div className="card q-card">
        <p className="q-text">{question.question}</p>
        <div className="fill-display">{displayValue || '?'}</div>
        <div className="numpad">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
            <button
              key={num}
              className="numpad-btn"
              onClick={() => handleNumpadClick(num)}
            >
              {num}
            </button>
          ))}
          <button className="numpad-btn clear" onClick={handleClear}>
            Clear
          </button>
        </div>
        <div style={{ textAlign: 'center' }}>
          <button
            className="btn-primary"
            onClick={handleFillSubmit}
            disabled={!displayValue}
            style={{ opacity: displayValue ? 1 : 0.5 }}
          >
            Submit
          </button>
        </div>
      </div>
    );
  }

  if (question.type === 'tf') {
    return (
      <div className="card q-card">
        <p className="q-text">{question.question}</p>
        <div className="tf-btns">
          <button className="tf-btn yes" onClick={() => handleTFSubmit(true)}>
            ✅ Correct
          </button>
          <button className="tf-btn no" onClick={() => handleTFSubmit(false)}>
            ❌ Wrong
          </button>
        </div>
      </div>
    );
  }

  return <div className="card q-card">Unknown question type</div>;
}
