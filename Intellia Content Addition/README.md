# Addition with Regrouping — Grade 2 Math Module

A gamified, simulation-first educational web module for Grade 2 students (ages 7-8) learning addition with regrouping as per Singapore MOE curriculum. Built with React 18, Vite, and ElevenLabs narration.

## 🎮 Features

### Five Sequential Learning Phases
1. **Wonder** 🔮 - Spark curiosity with a relatable question
2. **Story** 📖 - Learn through 4 illustrated story slides with narration
3. **Simulate** ✏️ - Hands-on exploration with 4 interactive stations
4. **Play** 🎮 - Gamified assessment across 3 progressive worlds
5. **Reflect** 📋 - Consolidate learning with summary and takeaways

### Interactive Simulation Stations
- **Station A: Ones and Tens Blocks** - Visual base-10 block manipulation
- **Station B: Place Value Comparison** - Compare 2-digit numbers
- **Station C: Carry Animation** - Watch the carry-over process
- **Station D: Check My Work** - Verify addition correctness

### Gamified Play Phase
- 3 Progressive Worlds: Ones Street → Tens Tower → Carry Castle
- 100 Unique Questions (36 + 45 + 19)
- 5 Question Types: MCQ, Fill-in, True/False, Ordering, Word Problems
- Star-based scoring with streak multipliers (up to 3x)
- 3-hearts per session with meaningful feedback

### Audio Narration
- ElevenLabs voice ("Alice" voice) with context-aware speaking styles
- 7 speech styles: thinking, statement, question, encouragement, emphasis, celebration, instruction
- Auto-narration on phase entry + replay buttons

## 📋 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── TopStepper.jsx          # Phase progress indicator
│   │   ├── HomeButton.jsx          # Back to course
│   │   └── MascotBubble.jsx        # Aditya owl character
│   ├── phases/
│   │   ├── IntroScreen.jsx         # Landing page
│   │   ├── WonderPhase.jsx         # Phase 1
│   │   ├── StoryPhase.jsx          # Phase 2
│   │   ├── SimulatePhase.jsx       # Phase 3 (station router)
│   │   ├── PlayPhase.jsx           # Phase 4 (world selector)
│   │   ├── ReflectPhase.jsx        # Phase 5
│   │   ├── simulate/
│   │   │   ├── StationA_Blocks.jsx
│   │   │   ├── StationB_PlaceValue.jsx
│   │   │   ├── StationC_CarryAnim.jsx
│   │   │   └── StationD_CheckWork.jsx
│   │   └── play/
│   │       ├── GameScreen.jsx
│   │       ├── GameHUD.jsx
│   │       ├── QuestionCard.jsx
│   │       ├── FeedbackModal.jsx
│   │       ├── GameOverScreen.jsx
│   │       └── WorldCompleteScreen.jsx
│   └── shared/
│       └── ParticleBackground.jsx  # Floating star animations
├── utils/
│   ├── audio.js                    # ElevenLabs API integration
│   ├── narration.js                # Phase narration segments
│   ├── questionEngine.js           # 100-question RNG
│   └── scoring.js                  # Game scoring logic
├── data/
│   ├── storySlides.js              # Story content
│   └── worldConfig.js              # World definitions
├── hooks/
│   └── useGameState.js             # Play phase state machine
├── App.jsx                         # Main router & state
├── main.jsx                        # React entry point
└── index.css                       # Tailwind + CSS variables

public/
└── assets/audio/                   # Pre-generated .mp3 files (future)
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ (LTS recommended)
- npm or yarn

### Installation

1. **Clone/Download the project**
```bash
cd /path/to/Intellia Content Addition
```

2. **Install dependencies**
```bash
npm install
```

3. **Create `.env.local` for ElevenLabs API key** (optional, audio won't play without it)
```bash
cp .env.example .env.local
# Edit .env.local and add your ElevenLabs API key
VITE_ELEVENLABS_API_KEY=your_api_key_here
```

### Development Server

```bash
npm run dev
```

Opens at `http://localhost:3000` with hot module replacement (HMR).

### Production Build

```bash
npm run build
```

Outputs optimized bundle to `dist/` directory.

## 📊 Game Mechanics

### Scoring
- Correct answer on first try: +10 stars (× multiplier)
- Correct with hint: +5 stars
- Streak Multiplier:
  - 3 correct in a row: ×2 multiplier
  - 5 correct in a row: ×3 multiplier
- World completion bonus: +50 (W1), +100 (W2), +150 (W3)

### World Unlock Logic
- **World 1** (Ones Street): Unlocked by default
- **World 2** (Tens Tower): Unlock by scoring ≥50% in World 1
- **World 3** (Carry Castle): Unlock by scoring ≥50% in World 2

### Lives System
- Start with 3 ❤️ per world
- Lose 1 heart per incorrect answer
- Game Over when hearts = 0 → "Let's Practice More" screen

## 🎨 Design System

### Color Palette
```css
Primary Background: #1a0b3d (dark purple)
Accent: #f97316 (orange), #fbbf24 (amber)
Success: #22c55e (green)
Error: #ef4444 (red)
Text: #ffffff (white)
Muted: rgba(255,255,255,0.65)
```

### Typography
- Display Font: Nunito (headings, UI)
- Body Font: Poppins (text, questions)

### Responsive Breakpoints
- Primary: 1280×800 (desktop/laptop)
- Secondary: 1024×768 (tablet landscape)
- Minimum: 768px wide

## 🔊 Audio Integration

### Setup
1. Create a free account at https://elevenlabs.io
2. Find your API key in dashboard
3. Add to `.env.local`:
```
VITE_ELEVENLABS_API_KEY=sk-abc123...
```

### Pre-Generated Audio (Optional)
To pre-generate all narration audio files:
```bash
npm run generate-audio
```
Outputs .mp3 files to `public/assets/audio/`.

### Voice Settings by Phase
- **Wonder**: Thinking (soft, curious)
- **Story**: Statement + Encouragement (warm, upbeat)
- **Simulate**: Instruction (clear, calm)
- **Play**: Question → Celebration/Encouragement (varied)
- **Reflect**: Statement + Celebration (proud, warm)

## 🧪 Testing

Run unit and integration tests:
```bash
npm run test
```

## 🚢 Deployment

### To intelliasg.com
```bash
npm run build
# Deploy dist/ folder to intelliasg.com/courses/grade-2-math/addition-regrouping/
```

### Environment Variables for Production
Set via CI/CD secrets or hosting platform:
```
VITE_ELEVENLABS_API_KEY=prod_key_here
```

## 📖 Curriculum Alignment

**Singapore MOE Grade 2 — Numbers and Operations**
✅ Add 2-digit + 1-digit with regrouping (e.g., 27 + 5 = 32)
✅ Add 2-digit + 2-digit with regrouping (e.g., 46 + 37 = 83)
✅ Understand "making a ten" and carrying
✅ Use place-value charts (Tens and Ones)
✅ Relate regrouping to concrete representations (base-10 blocks)

## ✨ Performance Targets

| Metric | Target |
|--------|--------|
| Completion Rate | ≥70% |
| Average Score (1st attempt) | ≥65% |
| Time-on-task | 15–25 min |
| Audio Failure Rate | <2% |
| Initial Load (LCP) | <2.5s on 4G |

## 🔒 Safety & Privacy

- ✅ COPPA / Singapore PDPA compliant
- ✅ No student login or PII collection
- ✅ Graceful error handling for audio failures
- ✅ Content moderation: no competitive or punishing language

## 📝 License

© 2026 Intellia Education. All rights reserved.

## 🤝 Support

For issues, questions, or feature requests, contact the development team or open an issue in the repository.

---

**Built with ❤️ for young mathematicians** 🦉✨
