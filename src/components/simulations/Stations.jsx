import React, { useState, useEffect } from 'react';
import { Base10Blocks, PlaceValueChart, NumberLine200, SymbolButton, FeedbackOverlay } from '../shared/SharedComponents';
import { narrate, preloadNarration, stopNarration } from '../../utils/audio';
import { 
  simulateStation1Intro, 
  simulateStation2Intro, 
  simulateStation3Intro, 
  playCorrectAnswer, 
  playIncorrectAnswer 
} from '../../utils/narration';

export const Base10Station = ({ onComplete }) => {
  const [problemIndex, setProblemIndex] = useState(0);
  const [numA, setNumA] = useState(134);
  const [numB, setNumB] = useState(97);
  const [feedback, setFeedback] = useState(null);

  const problems = [
    { a: 134, b: 97, exp: "134 is greater than 97 because it has a hundred!" },
    { a: 45, b: 72, exp: "72 is greater because 7 tens is more than 4 tens." },
    { a: 156, b: 189, exp: "189 is greater. They both have 1 hundred, but 189 has 8 tens!" },
    { a: 120, b: 120, exp: "They are the same! 120 equals 120." },
    { a: 198, b: 102, exp: "198 is greater than 102." }
  ];

  useEffect(() => {
    const segments = simulateStation1Intro();
    preloadNarration(segments);
    const narration = narrate(segments, true);
    return () => narration.cancel();
  }, []);

  useEffect(() => {
    setNumA(problems[problemIndex].a);
    setNumB(problems[problemIndex].b);
  }, [problemIndex]);

  const handleAnswer = (sym) => {
    const correct = numA > numB ? ">" : numA < numB ? "<" : "=";
    const isCorrect = sym === correct;
    setFeedback({
      isCorrect: isCorrect,
      text: problems[problemIndex].exp
    });
    
    // Add voice feedback
    const feedbackSegments = isCorrect ? playCorrectAnswer() : playIncorrectAnswer();
    preloadNarration(feedbackSegments);
    narrate(feedbackSegments, true);
  };

  const handleNext = () => {
    setFeedback(null);
    if (problemIndex < problems.length - 1) {
      setProblemIndex(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="station-container">
      <h3>Station A: Block Tower Build</h3>
      <div className="simulation-area">
        <Base10Blocks number={numA} label="A" />
        <div className="symbol-slot">?</div>
        <Base10Blocks number={numB} label="B" />
      </div>
      <div className="controls">
        <SymbolButton symbol=">" onClick={handleAnswer} />
        <SymbolButton symbol="<" onClick={handleAnswer} />
        <SymbolButton symbol="=" onClick={handleAnswer} />
      </div>
      {feedback && <FeedbackOverlay isCorrect={feedback.isCorrect} text={feedback.text} xp={10} onContinue={handleNext} />}
    </div>
  );
};

export const PlaceValueStation = ({ onComplete }) => {
  const [problemIndex, setProblemIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [selectedSym, setSelectedSym] = useState(null);

  const problems = [
    { a: 165, b: 142, highlight: 'tens', exp: "Compare the tens. 6 tens is more than 4 tens!" },
    { a: 87, b: 130, highlight: 'hundreds', exp: "130 has 1 hundred, 87 has none." },
    { a: 156, b: 156, highlight: null, exp: "Everything is the same! Equals!" },
    { a: 124, b: 129, highlight: 'ones', exp: "Same hundreds and tens. Compare the ones! 9 is bigger than 4." },
    { a: 199, b: 200, highlight: 'hundreds', exp: "2 hundreds is more than 1 hundred." }
  ];

  useEffect(() => {
    const segments = simulateStation2Intro();
    preloadNarration(segments);
    const narration = narrate(segments, true);
    return () => narration.cancel();
  }, []);

  const p = problems[problemIndex];

  const handleAnswer = () => {
    const correct = p.a > p.b ? ">" : p.a < p.b ? "<" : "=";
    const isCorrect = selectedSym === correct;
    setFeedback({
      isCorrect: isCorrect,
      text: p.exp
    });
    
    // Add voice feedback
    const feedbackSegments = isCorrect ? playCorrectAnswer() : playIncorrectAnswer();
    preloadNarration(feedbackSegments);
    narrate(feedbackSegments, true);
  };

  const handleNext = () => {
    setFeedback(null);
    setSelectedSym(null);
    if (problemIndex < problems.length - 1) {
      setProblemIndex(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="station-container">
      <h3>Station B: Place Value Race</h3>
      <div className="simulation-area">
        <div className="pv-row-horizontal">
          <PlaceValueChart number={p.a} highlight={p.highlight} />
          <div className="symbol-box">{selectedSym || "?"}</div>
          <PlaceValueChart number={p.b} highlight={p.highlight} />
        </div>
        <div className="controls">
          <SymbolButton symbol=">" onClick={setSelectedSym} active={selectedSym === ">"} />
          <SymbolButton symbol="<" onClick={setSelectedSym} active={selectedSym === "<"} />
          <SymbolButton symbol="=" onClick={setSelectedSym} active={selectedSym === "="} />
        </div>
        <button className="check-btn" onClick={handleAnswer} disabled={!selectedSym}>Check</button>
      </div>
      {feedback && <FeedbackOverlay isCorrect={feedback.isCorrect} text={feedback.text} xp={10} onContinue={handleNext} />}
    </div>
  );
};

export const SentenceStation = ({ onComplete }) => {
  const [problemIndex, setProblemIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [selectedSym, setSelectedSym] = useState(null);
  const [showLine, setShowLine] = useState(false);

  const problems = [
    { a: 145, b: 162, exp: "145 is less than 162." },
    { a: 89, b: 126, exp: "89 is less than 126." },
    { a: 173, b: 99, exp: "173 is greater than 99." },
    { a: 200, b: 200, exp: "200 equals 200." },
    { a: 156, b: 154, exp: "156 is greater than 154." }
  ];

  useEffect(() => {
    const segments = simulateStation3Intro();
    preloadNarration(segments);
    const narration = narrate(segments, true);
    return () => narration.cancel();
  }, []);

  const p = problems[problemIndex];

  const handleAnswer = () => {
    const correct = p.a > p.b ? ">" : p.a < p.b ? "<" : "=";
    const isCorrect = selectedSym === correct;
    setFeedback({
      isCorrect: isCorrect,
      text: p.exp
    });
    
    // Add voice feedback
    const feedbackSegments = isCorrect ? playCorrectAnswer() : playIncorrectAnswer();
    preloadNarration(feedbackSegments);
    narrate(feedbackSegments, true);
  };

  const handleNext = () => {
    setFeedback(null);
    setSelectedSym(null);
    setShowLine(false);
    if (problemIndex < problems.length - 1) {
      setProblemIndex(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="station-container">
      <h3>Station C: Comparison Sentence</h3>
      <div className="simulation-area vertical">
        <div className="sentence-build">
          <span className="num">{p.a}</span>
          <span className="sym-slot">{selectedSym || "___"}</span>
          <span className="num">{p.b}</span>
        </div>
        <div className="controls">
          <SymbolButton symbol=">" onClick={setSelectedSym} active={selectedSym === ">"} />
          <SymbolButton symbol="<" onClick={setSelectedSym} active={selectedSym === "<"} />
          <SymbolButton symbol="=" onClick={setSelectedSym} active={selectedSym === "="} />
        </div>
        <button className="hint-btn" onClick={() => setShowLine(!showLine)}>
          {showLine ? "Hide Ruler" : "Need help? Show Number Line 📏"}
        </button>
        {showLine && <NumberLine200 markA={p.a} markB={p.b} />}
        <button className="check-btn" onClick={handleAnswer} disabled={!selectedSym}>Check</button>
      </div>
      {feedback && <FeedbackOverlay isCorrect={feedback.isCorrect} text={feedback.text} xp={10} onContinue={handleNext} />}
    </div>
  );
};
