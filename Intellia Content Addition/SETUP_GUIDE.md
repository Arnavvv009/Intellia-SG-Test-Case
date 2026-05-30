# Setup and Development Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The application will start at `http://localhost:3000`.

### 3. (Optional) Configure ElevenLabs for Audio

To enable voice narration:

1. Create account at https://elevenlabs.io
2. Get your API key from dashboard
3. Create `.env.local`:
```
VITE_ELEVENLABS_API_KEY=sk_your_key_here
```

Without this, the app runs fine but narration won't play.

## Project Architecture

### State Management

**App-level state** (App.jsx):
- Current phase (intro → wonder → story → simulate → play → reflect)
- Completed phases (for stepper UI)
- World progress (unlock status, scores)
- Total stars accumulated

**Play-phase state** (useGameState hook):
- Current question index
- Hearts remaining
- Stars earned this session
- Streak counter
- Game phase (question, feedback, gameover, complete)

### Component Hierarchy

```
App
├── ParticleBackground
├── TopStepper (all phases except intro & play)
├── HomeButton
└── [Current Phase Component]
    ├── Intro/Wonder/Story/Simulate/Reflect/PlayPhase
    └── Play-specific: GameScreen
        ├── GameHUD
        ├── QuestionCard
        ├── FeedbackModal
        ├── GameOverScreen
        └── WorldCompleteScreen
```

### Question Generation

**Question Engine** (`src/utils/questionEngine.js`):
- 3 question pools (36 + 45 + 19 = 100 unique)
- Seeded PRNG for consistent session replay
- Auto-generated distractors (MCQ options)
- Supports 5 question types (MCQ, Fill, T/F, Order, Story)

### Audio Pipeline

**Audio Engine** (`src/utils/audio.js`):
- Caches audio URLs to avoid re-generation
- Uses ElevenLabs API only (no Web Speech fallback)
- 7 voice styles with customized stability/emotion settings

**Narration Module** (`src/utils/narration.js`):
- Exports narration segments for each phase
- Helper functions: `say()`, `ask()`, `cheer()`, etc.
- All narration is auto-played on phase entry

## Development Tasks

### Adding a New Question

1. Edit `src/utils/questionEngine.js`
2. Add to appropriate pool:
   - World 1: 2-digit + 1-digit with regrouping
   - World 2: 2-digit + 2-digit with regrouping
   - World 3: Mixed challenge types

Example:
```javascript
{
  id: 'w1_27_6',
  world: 'world1',
  type: 'mcq',
  operandA: 27,
  operandB: 6,
  answer: 33,
  distractors: [32, 34, 25],
  question: 'What is 27 + 6?',
  explanation: '27 + 6 = 33. The ones (7+6) equal 13, so we carry 1 ten.',
}
```

### Customizing Narration

1. Edit `src/utils/narration.js`
2. Modify narration function (e.g., `wonderNarration()`)
3. Use helper styles: `say()`, `ask()`, `cheer()`, etc.

Example:
```javascript
export function customNarration() {
  return [
    think('Hmm...'),
    ask('What do you notice?'),
    celebrate('Great observation!'),
  ];
}
```

### Styling

All styling uses:
- CSS variables in `:root` (`src/index.css`)
- Tailwind utility classes (configured in `tailwind.config.js`)
- BEM naming for custom components

To add a new style:
1. Add CSS variable to `:root` in `src/index.css`
2. Or add Tailwind class to component
3. Or use inline `style={}` for dynamic values

Example:
```jsx
<div style={{ background: 'var(--card)', color: 'var(--amber)' }} />
```

### Responsive Design

Breakpoints in `src/index.css`:
```css
@media (max-width: 600px) {
  /* Mobile adjustments */
}
```

Test with:
- Desktop: 1280×800 (primary)
- Tablet: 1024×768 (secondary)
- Phone: 375×812 (min 768px wide)

## Performance Optimization

### Code Splitting
Vite automatically splits per phase. No manual lazy loading needed.

### Animation Performance
- Use CSS keyframes (GPU-accelerated)
- Avoid JS animation loops
- Limit particle count (currently 25)

### Asset Loading
- All images are emoji (no external assets)
- Audio cached after first generation
- No external stylesheets (Tailwind included)

## Debugging

### Enable Console Logging
Question engine logs pool sizes on init:
```
Question engine initialized: W1=36 W2=45 W3=19
```

### Check Audio Cache
```javascript
// In browser console
import { audioCache } from './utils/audio.js'
console.log(audioCache.size) // Number of cached clips
```

### Test Offline
Remove `.env.local` to test without ElevenLabs. App works fine — just no narration.

## Building for Production

```bash
npm run build
```

Outputs:
- `dist/index.html` - Entry point
- `dist/assets/` - Bundled JS, CSS, images
- Source maps disabled in production

### Deploy to Netlify / Vercel

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add env var: `VITE_ELEVENLABS_API_KEY`

## Troubleshooting

### "Audio not playing"
- Check browser console for errors
- Verify `.env.local` has valid API key
- Test with `curl -H "xi-api-key: YOUR_KEY" https://api.elevenlabs.io/v1/voices`

### "Questions not generating"
- Check browser console for errors in `questionEngine.js`
- Verify seeded PRNG is deterministic
- Check question pool sizes in console log

### "Styling looks wrong"
- Clear browser cache (Ctrl+Shift+Del)
- Check Tailwind config is loaded
- Inspect element for CSS conflicts

### "Performance is slow"
- Profile with Chrome DevTools (Lighthouse)
- Check particle count in `ParticleBackground.jsx`
- Reduce animation frame rate if needed

## Next Steps / TODOs

- [ ] Pre-generate audio files to `public/assets/audio/`
- [ ] Add teacher dashboard analytics
- [ ] Implement student login & progress persistence
- [ ] Create Subtraction with Regrouping module
- [ ] Add Mandarin/Tamil language versions
- [ ] Export printable worksheets
- [ ] Multi-player competition mode

---

For questions, contact the development team or open an issue.
