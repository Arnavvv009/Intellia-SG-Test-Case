# Technical Requirements Document (TRD)
## Addition with Regrouping — Grade 2 Math Module
### Platform: intelliasg.com/courses/grade-2-math/
**Version:** 1.0 | **Date:** May 2026 | **Status:** Draft for Engineering Review

---

## 1. Overview

This document provides the technical specification for implementing the **Addition with Regrouping (within 100)** Grade 2 educational module. It covers the React application architecture, component tree, state management, audio pipeline integration, question generation engine, animation contracts, and deployment configuration. Engineers should read this alongside the PRD and the `audio_generation_pipeline.md` reference document.

---

## 2. Technology Stack

| Layer | Technology | Version | Notes |
|---|---|---|---|
| Framework | React | 18.3.x | Functional components, Hooks only |
| Build tool | Vite | 5.x | HMR, code splitting, env vars |
| Language | JavaScript | ES2022+ | No TypeScript (matches existing codebase) |
| Styling | Tailwind CSS | 3.4.x | + custom `index.css` variables |
| Routing | React Router | 6.x | `<BrowserRouter>` at root |
| Animation | CSS keyframes + Framer Motion | 11.x | Framer for complex sequences |
| Audio | Custom engine | (see §6) | ElevenLabs only |
| Question RNG | Custom seeded PRNG | — | `src/utils/questionEngine.js` |
| State | React useState / useReducer | — | No Redux |
| Linting | ESLint + Prettier | — | Existing repo config |
| Testing | Vitest + React Testing Library | — | Unit + integration |

---

## 3. Repository Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── TopStepper.jsx           # Phase progress stepper
│   │   ├── HomeButton.jsx           # Back to course index
│   │   └── MascotBubble.jsx         # Aditya owl + speech bubble
│   ├── phases/
│   │   ├── IntroScreen.jsx          # Landing / Begin screen
│   │   ├── WonderPhase.jsx          # Phase 1
│   │   ├── StoryPhase.jsx           # Phase 2 (slide carousel)
│   │   ├── SimulatePhase.jsx        # Phase 3 (station router)
│   │   ├── PlayPhase.jsx            # Phase 4 (world selector)
│   │   └── ReflectPhase.jsx         # Phase 5
│   ├── simulate/
│   │   ├── StationA_Blocks.jsx      # Base-10 block builder
│   │   ├── StationB_PlaceValue.jsx  # Place value comparison
│   │   ├── StationC_CarryAnim.jsx   # Animated carry operation
│   │   └── StationD_CheckWork.jsx   # Verify correct/incorrect sums
│   ├── play/
│   │   ├── WorldSelector.jsx        # 3-world card grid
│   │   ├── GameHUD.jsx              # Stars, hearts, streak, progress
│   │   ├── QuestionCard.jsx         # Renders any question type
│   │   ├── FeedbackModal.jsx        # Correct / incorrect overlay
│   │   ├── GameOverScreen.jsx       # Hearts exhausted
│   │   └── WorldCompleteScreen.jsx  # World finished summary
│   └── shared/
│       ├── ParticleBackground.jsx   # Floating star particles
│       ├── AudioButton.jsx          # Replay narration trigger
│       └── ProgressDots.jsx         # Slide dot indicators
├── utils/
│   ├── audio.js                     # Core audio engine (ElevenLabs)
│   ├── audioMap.js                  # Auto-generated static asset map
│   ├── narration.js                 # Phase → narration segment mapping
│   ├── questionEngine.js            # 100-question RNG + validation
│   └── scoring.js                   # Stars, XP, streak logic
├── data/
│   ├── storySlides.js               # Story phase content
│   ├── simulateProblems.js          # Station pre-set problems
│   └── worldConfig.js               # World ranges + unlock conditions
├── hooks/
│   ├── useNarration.js              # Narrate on phase mount
│   ├── useGameState.js              # Play phase state machine
│   └── useAudio.js                  # Audio playback hook
├── App.jsx                          # Router + phase state controller
├── main.jsx                         # React root
└── index.css                        # CSS variables + global styles
public/
├── assets/
│   └── audio/                       # Pre-generated .mp3 files
scripts/
├── generate_audio.js                # ElevenLabs offline generation
└── clean_audio.js                   # Orphan .mp3 cleanup
```

---

## 4. Application State Architecture

### 4.1 Top-Level State (`App.jsx`)

```javascript
const PHASES = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];

const [appState, dispatch] = useReducer(appReducer, {
  currentPhase: 'intro',
  completedPhases: [],        // e.g. ['wonder', 'story']
  totalStars: 0,              // cumulative across worlds
  worldProgress: {
    world1: { unlocked: true,  cleared: false, bestScore: null },
    world2: { unlocked: false, cleared: false, bestScore: null },
    world3: { unlocked: false, cleared: false, bestScore: null },
  },
  sessionStartTime: null,
});
```

**Reducer actions:**
- `ADVANCE_PHASE` — moves to next phase, records completion
- `UNLOCK_WORLD` — unlocks world 2 or 3 after clearing prerequisite
- `ADD_STARS` — increments totalStars
- `RECORD_WORLD_SCORE` — updates bestScore for a world

### 4.2 Play Phase State (`useGameState.js`)

```javascript
// Initial state per world session
{
  worldId: 'world1',
  questions: [],          // 8 shuffled from pool (generated by questionEngine)
  currentIndex: 0,
  hearts: 3,
  stars: 0,
  streak: 0,
  multiplier: 1,          // 1x, 2x, or 3x
  hintsUsed: 0,
  phase: 'question',      // 'question' | 'feedback' | 'gameover' | 'complete'
  lastAnswerCorrect: null,
  selectedAnswer: null,
}
```

### 4.3 Simulate Phase State (local to `SimulatePhase.jsx`)

```javascript
{
  activeStation: 'A',     // 'A' | 'B' | 'C' | 'D'
  stationACount: 0,       // 0–10 ones before bundling
  stationATens: 0,        // completed ten-rods
  stationBSelected: null, // '>' | '<' | '='
  stationCStep: 0,        // 0–4 animation steps
  stationDAnswers: [],    // true/false selections
}
```

---

## 5. Question Generation Engine (`src/utils/questionEngine.js`)

### 5.1 Question Pool Architecture

The engine maintains three distinct pools. All 100 questions are available across the full pool; each play session draws 8 from the active world's pool.

```javascript
// World 1 Pool: 2-digit + 1-digit with regrouping
// Constraint: ones digit of A + B >= 10; sum <= 99
// Generation: all pairs (a in 10..90 step-by-1, b in 1..9) where
//   (a % 10 + b) >= 10 and (a + b) <= 99
// Pool size: ~36 unique pairs

// World 2 Pool: 2-digit + 2-digit with regrouping; sum <= 100
// Constraint: (A % 10 + B % 10) >= 10; sum <= 100
// Pool size: ~45 unique pairs

// World 3 Pool: Mixed challenge (missing addend, sequences, T/F)
// Pool size: 19 hand-crafted problems
```

### 5.2 Question Schema

```javascript
{
  id: String,             // unique hash, e.g. "w1_27_6"
  world: 'world1' | 'world2' | 'world3',
  type: 'mcq' | 'fill' | 'tf' | 'order' | 'story',
  operandA: Number,       // first addend
  operandB: Number,       // second addend (null for missing-addend type)
  answer: Number,         // correct answer
  distractors: Number[],  // 3 wrong MCQ options (auto-generated)
  question: String,       // rendered question text
  explanation: String,    // shown in feedback modal
  carry: Boolean,         // always true for this module
}
```

### 5.3 Distractor Generation

Distractors are generated to be plausible but distinct from the correct answer:
- Off-by-one errors: `answer ± 1`
- Missing-carry error: `(A % 10 + B % 10) + Math.floor(A/10)*10 + Math.floor(B/10)*10` (forgot to carry)
- Column-swap error: ones and tens swapped in result
- All distractors must differ from each other and from `answer`

### 5.4 Session Seeding

```javascript
// Generate a session seed from current timestamp + world ID
// Ensures the same session always replays the same 8 questions if refreshed mid-session
function generateSessionSeed(worldId) {
  return `${worldId}_${Date.now().toString(36)}`;
}

// Seeded shuffle using Mulberry32 PRNG
function seededShuffle(array, seed) { ... }
```

### 5.5 Full 100-Question Guarantee

The question IDs across all three worlds total to exactly 100 unique combinations:
- World 1: 36 questions
- World 2: 45 questions
- World 3: 19 questions
- **Total: 100 questions**

Each session draws 8 from the active world without repetition within that session. Across all 3 worlds a student can encounter all 100 unique questions.

---

## 6. Audio Engine (`src/utils/audio.js`)

Inherited directly from the Grade 1 module with the following additions for this module.

### 6.1 Core Functions (unchanged API)

```javascript
// Returns a URL — either static asset or dynamic ElevenLabs URL
async function getAudioUrl(text, style = 'statement') { ... }

// Plays a single segment; resolves when playback ends
async function speak(text, style = 'statement') { ... }

// Plays an array of narration segments with eager preloading
async function narrate(segments) { ... }

// Preloads the next segment while current is playing
async function preloadNarration(segments, currentIndex) { ... }
```

### 6.2 ElevenLabs Voice Settings by Style

```javascript
const VOICE_SETTINGS = {
  statement:    { stability: 0.71, similarity_boost: 0.75, style: 0.0 },
  instruction:  { stability: 0.75, similarity_boost: 0.75, style: 0.0 },
  question:     { stability: 0.55, similarity_boost: 0.80, style: 0.35 },
  encouragement:{ stability: 0.50, similarity_boost: 0.82, style: 0.45 },
  emphasis:     { stability: 0.85, similarity_boost: 0.70, style: 0.0 },
  thinking:     { stability: 0.60, similarity_boost: 0.78, style: 0.20 },
  celebration:  { stability: 0.40, similarity_boost: 0.85, style: 0.60 },
};

const VOICE_ID = 'iBo5PWT1qLiEyqhM7TrG';
const MODEL_ID = 'eleven_multilingual_v2';
```

### 6.3 New Narration Module (`src/utils/narration.js`)

```javascript
// Helper constructors (identical signature to Grade 1 module)
const say       = (text) => ({ text, style: 'statement' });
const ask       = (text) => ({ text, style: 'question' });
const cheer     = (text) => ({ text, style: 'encouragement' });
const emphasize = (text) => ({ text, style: 'emphasis' });
const think     = (text) => ({ text, style: 'thinking' });
const celebrate = (text) => ({ text, style: 'celebration' });

export function wonderNarration() {
  return [
    think("Hmm... I wonder..."),
    ask("If Priya had 37 stickers and got 28 more, how would she count them all?"),
    think("What if some ones become a ten?"),
  ];
}

export function storySlide1Narration() {
  return [
    say("Priya had 37 stickers in her red box and 28 stickers in her blue box."),
    say("She wanted to know how many she had altogether!"),
    cheer("Let's use Tens and Ones to help!"),
  ];
}

export function storySlide2Narration() {
  return [
    say("First, Priya added the Ones: 7 ones plus 8 ones equals 15 ones."),
    emphasize("But 15 is more than 9! She needed to regroup."),
    cheer("When ones are 10 or more, bundle them into a ten!"),
  ];
}

export function storySlide3Narration() {
  return [
    say("Priya carried 1 ten over to the Tens column."),
    say("Now the Tens column had: 3 tens plus 2 tens plus 1 carried ten equals 6 tens!"),
    cheer("The little 1 above the tens column is the carry!"),
  ];
}

export function storySlide4Narration() {
  return [
    celebrate("6 tens and 5 ones equals 65!"),
    say("Priya has 65 stickers altogether. Regrouping made it easy!"),
    celebrate("You've learned regrouping! Let's try it ourselves!"),
  ];
}

export function simulateStationANarration() {
  return [
    say("Click the unit cubes to count up. Watch what happens at 10!"),
    think("Can you fill the frame all the way to 10 ones?"),
  ];
}

export function playCorrectNarration(explanation) {
  return [celebrate("Correct!"), say(explanation)];
}

export function playIncorrectNarration(explanation) {
  return [cheer("Not quite! Let's look again."), say(explanation)];
}

export function reflectNarration() {
  return [
    celebrate("Amazing work today!"),
    say("You learned that when ones add up to 10 or more, we regroup them into a ten."),
    say("We write the ones digit in the Ones column and carry the 1 to the Tens column."),
    celebrate("Addition with regrouping helps us add bigger numbers quickly! Well done!"),
  ];
}
```

### 6.4 Audio Pre-Generation Script (`scripts/generate_audio.js`)

Add the following phrases to the `phrases` array (in addition to the existing Grade 1 entries):

```javascript
const phrases = [
  // Wonder phase
  { text: "Hmm... I wonder...", style: 'thinking' },
  { text: "If Priya had 37 stickers and got 28 more, how would she count them all?", style: 'question' },
  { text: "What if some ones become a ten?", style: 'thinking' },
  // Story slide 1
  { text: "Priya had 37 stickers in her red box and 28 stickers in her blue box.", style: 'statement' },
  { text: "She wanted to know how many she had altogether!", style: 'statement' },
  { text: "Let's use Tens and Ones to help!", style: 'encouragement' },
  // Story slide 2
  { text: "First, Priya added the Ones: 7 ones plus 8 ones equals 15 ones.", style: 'statement' },
  { text: "But 15 is more than 9! She needed to regroup.", style: 'emphasis' },
  { text: "When ones are 10 or more, bundle them into a ten!", style: 'encouragement' },
  // Story slide 3
  { text: "Priya carried 1 ten over to the Tens column.", style: 'statement' },
  { text: "Now the Tens column had: 3 tens plus 2 tens plus 1 carried ten equals 6 tens!", style: 'statement' },
  { text: "The little 1 above the tens column is the carry!", style: 'encouragement' },
  // Story slide 4
  { text: "6 tens and 5 ones equals 65!", style: 'celebration' },
  { text: "Priya has 65 stickers altogether. Regrouping made it easy!", style: 'statement' },
  { text: "You've learned regrouping! Let's try it ourselves!", style: 'celebration' },
  // Simulate
  { text: "Click the unit cubes to count up. Watch what happens at 10!", style: 'instruction' },
  { text: "Can you fill the frame all the way to 10 ones?", style: 'thinking' },
  // Play feedback (static)
  { text: "Correct!", style: 'celebration' },
  { text: "Not quite! Let's look again.", style: 'encouragement' },
  // Reflect
  { text: "Amazing work today!", style: 'celebration' },
  { text: "You learned that when ones add up to 10 or more, we regroup them into a ten.", style: 'statement' },
  { text: "We write the ones digit in the Ones column and carry the 1 to the Tens column.", style: 'statement' },
  { text: "Addition with regrouping helps us add bigger numbers quickly! Well done!", style: 'celebration' },
];
```

Dynamic generation handles: question read-alouds (e.g., "What is 27 plus 35?"), per-question explanation strings, and number words.

---

## 7. Component Specifications

### 7.1 `TopStepper.jsx`

```jsx
// Props
{
  phases: ['wonder', 'story', 'simulate', 'play', 'reflect'],
  currentPhase: String,
  completedPhases: String[],
  onHome: Function,
}

// Renders a horizontal stepper matching the NumberBound reference:
// - Completed: green circle with checkmark ✓
// - Active: yellow/amber circle with number
// - Pending: grey circle with number
// - Each phase has an icon (emoji) and label
```

Phase icons: Wonder 🔮, Story 📖, Simulate ✏️, Play 🎮, Reflect 📋

### 7.2 `QuestionCard.jsx`

```jsx
// Renders different layouts based on question.type

// MCQ: 2x2 grid of answer buttons, each 48px min-height
// Fill: Numeric display + on-screen number pad (0–9, clear, submit)
// TF: Two large buttons "✅ Correct" and "❌ Wrong"
// Order: 3 draggable chips using HTML5 Drag API
// Story: Problem text + MCQ options below
```

### 7.3 `StationA_Blocks.jsx` — Implementation Contract

```jsx
// State
const [ones, setOnes] = useState(0);    // 0–9 before bundling
const [tens, setTens] = useState(0);    // completed ten-rods

// 10 clickable square cells (5×2 grid)
// Each click: fill next empty cell, increment `ones`
// At ones === 10: trigger bundling animation
//   - Cells flash → fly into ten-rod column → ones resets to 0, tens++
// Display: large circular counter showing (tens * 10 + ones)
//          word label beneath counter

// Bundling animation:
// CSS keyframe 'bundle-fly': scale(1.2) then translateX(-120px) translateY(-200px) opacity(0)
// Duration: 600ms ease-in-out
// After animation: update state
```

### 7.4 `StationC_CarryAnim.jsx` — Animation Sequence

```jsx
// 5 hard-coded addition pairs (all require carrying):
const PAIRS = [
  { a: 46, b: 37 }, // 83
  { a: 58, b: 24 }, // 82
  { a: 67, b: 15 }, // 82
  { a: 39, b  43 }, // 82
  { a: 75, b: 18 }, // 93
];

// Animation steps per pair:
// Step 0: Show A and B in vertical layout, both Ones digits highlighted (amber)
// Step 1: Ones sum appears between columns (e.g., "7 + 7 = 14")
// Step 2: "4" drops to Ones result; "1" floats up to carry position (CSS translateY animation)
// Step 3: Carry "1" lands; Tens digits + carry highlight
// Step 4: Tens sum appears; final result row fills in
// Auto-advance steps on 1200ms timer; student can click "Next" to skip
```

### 7.5 `FeedbackModal.jsx`

```jsx
// Props: { correct: Boolean, explanation: String, onNext: Function }
// Correct: green background (#22c55e), 🎉 emoji, "Correct!" heading
// Incorrect: red background (#ef4444), 😟 emoji, "Not quite!" heading
// Both: explanation text, auto-dismiss after 2500ms OR tap-to-dismiss
// XP gain shown in top-right corner of parent screen on correct: "+10 ⭐" float animation
```

---

## 8. Routing Architecture

```jsx
// App.jsx routing (React Router v6)
<Routes>
  <Route path="/" element={<IntroScreen />} />
  <Route path="/wonder" element={<WonderPhase />} />
  <Route path="/story" element={<StoryPhase />} />
  <Route path="/simulate" element={<SimulatePhase />} />
  <Route path="/play" element={<PlayPhase />} />
  <Route path="/play/:worldId" element={<PlayPhase />} />
  <Route path="/reflect" element={<ReflectPhase />} />
  <Route path="*" element={<Navigate to="/" />} />
</Routes>

// Phase advancement is handled in App.jsx via the ADVANCE_PHASE action
// Direct URL access to /play/:worldId validates world unlock status
// If world is locked and directly accessed, redirect to /play
```

---

## 9. CSS Design Tokens (`src/index.css`)

```css
:root {
  /* Background */
  --bg-primary:   #1a0b3d;
  --bg-secondary: #0d0520;
  --bg-card:      rgba(255, 255, 255, 0.07);
  --bg-card-hover:rgba(255, 255, 255, 0.12);

  /* Typography */
  --color-heading:  #fbbf24;   /* amber-400 */
  --color-text:     #ffffff;
  --color-muted:    rgba(255,255,255,0.65);
  --color-accent:   #f97316;   /* orange-500 */

  /* Semantic */
  --color-correct:  #22c55e;   /* green-500 */
  --color-incorrect:#ef4444;   /* red-500 */
  --color-locked:   rgba(255,255,255,0.25);

  /* Stepper */
  --stepper-complete: #22c55e;
  --stepper-active:   #fbbf24;
  --stepper-pending:  rgba(255,255,255,0.3);

  /* Radii & spacing */
  --radius-card: 16px;
  --radius-btn:  12px;
  --spacing-card-pad: 24px;

  /* Font */
  --font-display: 'Nunito', sans-serif;   /* headings, UI labels */
  --font-body:    'Poppins', sans-serif;  /* body text, question text */

  /* Z-index layers */
  --z-background: 0;
  --z-content:    10;
  --z-modal:      50;
  --z-toast:      100;
}
```

### Background Gradient

```css
body {
  background: radial-gradient(ellipse at 20% 50%, #2d1b69 0%, #1a0b3d 40%, #0d0520 100%);
  min-height: 100vh;
}
```

### Primary Action Button

```css
.btn-primary {
  background: linear-gradient(135deg, #f59e0b, #f97316);
  color: #1a0b3d;
  font-weight: 700;
  font-family: var(--font-display);
  border-radius: var(--radius-btn);
  padding: 14px 32px;
  font-size: 1.1rem;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 4px 24px rgba(249, 115, 22, 0.4);
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(249, 115, 22, 0.6);
}
.btn-primary:active { transform: translateY(0); }
```

---

## 10. Animation Specifications

### 10.1 Particle Background

```javascript
// 25 particles, randomly positioned at mount
// Properties per particle:
//   - size: 2–6px random
//   - opacity: 0.15–0.45 random
//   - animation-duration: 8–18s random
//   - animation-delay: 0–6s random
// CSS keyframe 'float-star':
//   0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
//   10%  { opacity: var(--opacity); }
//   90%  { opacity: var(--opacity); }
//   100% { transform: translateY(-120vh) rotate(360deg); opacity: 0; }
```

### 10.2 Phase Transition

```css
/* Fade + slide up on phase mount */
@keyframes phase-enter {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
.phase-container { animation: phase-enter 0.45s ease-out; }
```

### 10.3 Correct Answer Celebration

```css
@keyframes star-burst {
  0%   { transform: scale(0.5); opacity: 0; }
  50%  { transform: scale(1.4); opacity: 1; }
  100% { transform: scale(1.0); opacity: 1; }
}
/* Applied to FeedbackModal on correct answer */
```

### 10.4 XP Float Animation

```css
@keyframes xp-float {
  0%   { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(-60px); }
}
.xp-toast { animation: xp-float 1.2s ease-out forwards; }
```

### 10.5 Block Bundle Animation (Station A)

```css
@keyframes bundle-fly {
  0%   { transform: scale(1);   opacity: 1; }
  30%  { transform: scale(1.3); opacity: 1; }
  100% { transform: translateX(-180px) translateY(-220px) scale(0.3); opacity: 0; }
}
```

---

## 11. Environment Variables

```bash
# .env.local (developer machine only, not committed)
VITE_ELEVENLABS_API_KEY=your_key_here

# .env.production (CI/CD secrets, not in repo)
VITE_ELEVENLABS_API_KEY=production_key_here
```

The audio engine reads `import.meta.env.VITE_ELEVENLABS_API_KEY`. If absent, dynamic generation is skipped and only pre-generated audio plays. No Web Speech fallback.

---

## 12. Performance Requirements

| Metric | Target | Strategy |
|---|---|---|
| Initial load (LCP) | < 2.5s on 4G | Vite code splitting per phase |
| Audio gap between segments | 0ms | Eager preload of segment i+1 |
| First audio play after phase mount | < 200ms | audioMap lookup (static asset) |
| Question generation time | < 1ms | Pre-computed pools at module init |
| Animation frame rate | 60fps | CSS-only where possible; no JS loops |
| Bundle size (initial chunk) | < 150KB gzipped | Dynamic imports for each phase |

### Code Splitting Strategy

```javascript
// App.jsx — lazy load each phase
const WonderPhase   = lazy(() => import('./components/phases/WonderPhase'));
const StoryPhase    = lazy(() => import('./components/phases/StoryPhase'));
const SimulatePhase = lazy(() => import('./components/phases/SimulatePhase'));
const PlayPhase     = lazy(() => import('./components/phases/PlayPhase'));
const ReflectPhase  = lazy(() => import('./components/phases/ReflectPhase'));
```

---

## 13. Accessibility Requirements

| Requirement | Implementation |
|---|---|
| All interactive elements ≥ 44×44px | `min-h-[44px] min-w-[44px]` Tailwind classes |
| Focus visible on all focusable elements | `focus:ring-2 focus:ring-amber-400` |
| Screen reader labels | `aria-label` on icon buttons; `role="main"` on phase containers |
| Question read-aloud | Auto-narrates on question display; replay button always visible |
| Colour contrast | All text ≥ 4.5:1 against dark background (WCAG AA) |
| Keyboard navigation | Tab order follows visual layout; Enter activates buttons |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` disables floating particles and most animations |

---

## 14. Testing Plan

### Unit Tests (`vitest`)

```javascript
// questionEngine.test.js
- generateWorld1Pool() returns exactly 36 unique questions
- generateWorld2Pool() returns exactly 45 unique questions
- generateWorld3Pool() returns exactly 19 unique questions
- drawSession(worldId, seed) returns exactly 8 questions
- No repeated questions within a session
- All distractors differ from correct answer and from each other
- All answers are correct (a + b === answer for all generated questions)

// scoring.test.js
- Streak multiplier: 3 correct → 2x, 5 correct → 3x, wrong resets to 1x
- Stars: correct first try = +10, with hint = +5, wrong = +0
- World unlock: world2 unlocks iff world1 cleared with ≥ 4/8 correct
```

### Integration Tests (`React Testing Library`)

```javascript
// StationA_Blocks.test.jsx
- Clicking 10th cube triggers bundling animation
- After bundle: ones resets to 0, tens increments by 1
- Counter display updates correctly throughout

// FeedbackModal.test.jsx
- Shows green + "Correct!" on correct prop
- Shows red + "Not quite!" on incorrect prop
- Auto-dismisses after 2500ms
- onNext fires on tap

// PlayPhase.test.jsx (world1)
- World 2 locked when world 1 not cleared
- Hearts decrement on wrong answer
- Game over screen shown at 0 hearts
```

### Manual QA Checklist

- Audio plays on first interaction (browser autoplay policy)
- Replay button triggers narration from beginning
- No audio overlap (verify only one Audio instance playing at a time)
- All 5 phases advance in sequence
- Phase stepper updates correctly at each transition
- Story slides back/next navigation
- All 4 simulate stations render without JS errors
- World 1 play session: 8 questions, all unique, all require regrouping
- Correct/incorrect feedback fires audio
- World unlock logic functions correctly
- Reflect screen shows accurate session stats
- Mobile: touch targets usable on iPad (1024×768)

---

## 15. Deployment Configuration

```javascript
// vite.config.js
export default defineConfig({
  base: '/courses/grade-2-math/addition-regrouping/', // matches intelliasg.com path
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          framer: ['framer-motion'],
        }
      }
    }
  }
})
```

Static audio assets in `public/assets/audio/` are served directly by the CDN. No server-side rendering required. The app is a fully static SPA.

---

## 16. Analytics Events

Fire the following events to the existing platform analytics hook (assumed to be `window.intellia?.track(event, properties)`):

| Event | Trigger | Properties |
|---|---|---|
| `module_started` | IntroScreen → Begin | `{ module: 'addition-regrouping', grade: 2 }` |
| `phase_completed` | Phase advances | `{ phase: 'wonder'\|'story'\|... }` |
| `question_answered` | Answer submitted | `{ world, questionId, correct, timeTaken, hintsUsed }` |
| `world_completed` | All 8 questions done | `{ world, score, stars }` |
| `module_completed` | Reflect phase reached | `{ totalStars, totalTime, worldsCleared }` |

---

## 17. Security Considerations

- `VITE_ELEVENLABS_API_KEY` must never be logged or exposed in error messages
- Audio fetch requests to ElevenLabs are made client-side (key is visible in browser); this matches the existing Grade 1 architecture
- For production, consider proxying ElevenLabs calls through a lightweight serverless function to protect the key
- No user data (name, score, session ID) is transmitted to ElevenLabs
- All question data is generated client-side; no question bank API calls

---

## 18. Dependency Versions (Pinned)

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.23.1",
  "framer-motion": "^11.2.10",
  "tailwindcss": "^3.4.4",
  "@vitejs/plugin-react": "^4.3.0",
  "vite": "^5.3.1",
  "vitest": "^1.6.0",
  "@testing-library/react": "^16.0.0"
}
```
