/**
 * narration.js — Phase narration scripts
 *
 * Maps each learning phase to its array of narration segments.
 * Text here must match 1:1 with the phrases in scripts/generate_audio.js
 * so the audioMap lookup resolves correctly.
 *
 * Audio engine: src/utils/audio.js — plays pre-generated .mp3 files only.
 */

export { narrate, speak, stopNarration } from './audio.js';

// ─── Segment helpers ──────────────────────────────────────────────────────────
export const say       = (text) => ({ text, style: 'statement'    });
export const ask       = (text) => ({ text, style: 'question'     });
export const cheer     = (text) => ({ text, style: 'encouragement'});
export const emphasize = (text) => ({ text, style: 'emphasis'     });
export const think     = (text) => ({ text, style: 'thinking'     });
export const celebrate = (text) => ({ text, style: 'celebration'  });
export const instruct  = (text) => ({ text, style: 'instruction'  });

// ─── Wonder Phase ─────────────────────────────────────────────────────────────
export function wonderNarration() {
  return [
    think('Hmm... I wonder...'),
    ask('If Emma had 37 stickers and got 28 more, how would she count them all?'),
    think('What if some ones become a ten?'),
  ];
}

// ─── Story Phase ──────────────────────────────────────────────────────────────
export function storySlide1Narration() {
  return [
    say('Emma had 37 stickers in her red box and 28 stickers in her blue box.'),
    say('She wanted to know how many she had altogether!'),
    cheer("Let's use Tens and Ones to help!"),
  ];
}

export function storySlide2Narration() {
  return [
    say('First, Emma added the Ones: 7 ones plus 8 ones equals 15 ones.'),
    emphasize('But 15 is more than 9! She needed to regroup.'),
    cheer('When ones are 10 or more, bundle them into a ten!'),
  ];
}

export function storySlide3Narration() {
  return [
    say('Emma carried 1 ten over to the Tens column.'),
    say('Now the Tens column had: 3 tens plus 2 tens plus 1 carried ten equals 6 tens!'),
    cheer('The little 1 above the tens column is the carry!'),
  ];
}

export function storySlide4Narration() {
  return [
    celebrate('6 tens and 5 ones equals 65!'),
    say('Emma has 65 stickers altogether. Regrouping made it easy!'),
    celebrate("You've learned regrouping! Let's try it ourselves!"),
  ];
}

// ─── Simulate Phase ───────────────────────────────────────────────────────────
export function simulateStationANarration() {
  return [
    instruct('Click the unit cubes to count up. Watch what happens at 10!'),
    think('Can you fill the frame all the way to 10 ones?'),
  ];
}

export function simulateStationBNarration() {
  return [
    instruct('Look at the two numbers. Are they greater than, less than, or equal?'),
    ask('Which symbol fits — greater than, less than, or equal to?'),
  ];
}

export function simulateStationCNarration() {
  return [
    instruct('Watch as we add the ones first, then carry the ten to the tens column.'),
    think('See how the little 1 floats up to the tens column!'),
  ];
}

export function simulateStationDNarration() {
  return [
    instruct('Check the addition. Is the answer correct or wrong?'),
    ask('Tap correct or wrong — can you spot the mistake?'),
  ];
}

// ─── Play Phase ───────────────────────────────────────────────────────────────
export function playCorrectNarration(explanation = '') {
  return [
    celebrate('Correct!'),
    ...(explanation ? [say(explanation)] : []),
  ];
}

export function playIncorrectNarration(explanation = '') {
  return [
    cheer("Not quite! Let's look again."),
    ...(explanation ? [say(explanation)] : []),
  ];
}

export function playQuestionNarration(questionText) {
  return [ask(questionText)];
}

// ─── Reflect Phase ────────────────────────────────────────────────────────────
export function reflectNarration() {
  return [
    celebrate('Amazing work today!'),
    say('You learned that when ones add up to 10 or more, we regroup them into a ten.'),
    say('We write the ones digit in the Ones column and carry the 1 to the Tens column.'),
    celebrate('Addition with regrouping helps us add bigger numbers quickly! Well done!'),
  ];
}
