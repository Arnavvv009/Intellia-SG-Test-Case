# Product Requirements Document (PRD)
## Addition with Regrouping — Grade 2 Math Module
### Platform: intelliasg.com/courses/grade-2-math/
**Version:** 1.0 | **Date:** May 2026 | **Audience:** Grade 2 Students (7–8 years old), Singapore MOE Curriculum

---

## 1. Executive Summary

This document defines the requirements for a gamified, simulation-first educational web module covering **Addition with Regrouping (within 100)** for Grade 2 students following the Singapore MOE Primary Mathematics syllabus. The module is built as a React single-page application inspired by the NumberBound architecture and the existing Grade 1 "Counting of Numbers" module at intelliasg.com, maintaining strict visual and UX parity with that platform's design system.

The module guides students through five sequential phases — **Wonder → Story → Simulate → Play → Reflect** — with immersive ElevenLabs narration, animated simulations, and 100 randomised practice questions across three progressive game worlds.

---

## 2. Product Goals & Success Metrics

### Goals
- Make the abstract concept of "carrying over" in addition intuitive through visual, simulation-based learning before any formal practice
- Achieve full alignment with Singapore MOE Grade 2 Math: Numbers to 100 / Addition and Subtraction strand
- Maintain brand and UX consistency with intelliasg.com's existing Grade 1 module
- Ensure zero-friction audio narration using the established ElevenLabs pipeline

### Success Metrics
| Metric | Target |
|---|---|
| Module completion rate | ≥ 70% of students who begin |
| Average score on Play phase (first attempt) | ≥ 65% |
| Time-on-task per session | 15–25 minutes |
| Audio playback failure rate | < 2% |
| Question uniqueness per session | 100 distinct randomised questions |

---

## 3. Target Users

**Primary:** Grade 2 students (ages 7–8) in Singapore primary schools, following MOE's Primary 2 Mathematics syllabus.

**Secondary:** Parents reviewing their child's progress; teachers assigning the module as enrichment or consolidation.

**User Constraints:**
- Short attention spans; require frequent celebration and reward signals
- Limited keyboard fluency; interface must rely on large tap/click targets
- May access on school tablets (touch-first design required)
- Some students will not have heard ElevenLabs narration before — onboarding must gracefully handle first-time audio permissions

---

## 4. Singapore MOE Curriculum Alignment

### Strand: Numbers and Operations (Grade 2)
**Specific Learning Objectives Covered:**
1. Add a 2-digit number and a 1-digit number with regrouping (e.g., 27 + 5 = 32)
2. Add two 2-digit numbers with regrouping (e.g., 46 + 37 = 83)
3. Understand the concept of "making a ten" and carrying the ten to the tens column
4. Use place-value charts (Tens and Ones) to organise addition
5. Relate regrouping to concrete representations (base-10 blocks, bundles of sticks)

**MOE Pedagogy Applied:**
- Concrete–Pictorial–Abstract (CPA) approach: simulations serve as the Pictorial bridge
- Number bonds and place-value understanding prerequisite knowledge assumed
- "Making ten" strategy explicitly scaffolded in the Story and Simulate phases

---

## 5. Module Architecture — Five Learning Phases

### Phase 1: Wonder (Spark Curiosity)
**Purpose:** Activate prior knowledge and pose a provocation question.

**Content:**
- Mascot character **Aditya** (a friendly owl 🦉 holding a pencil) greets the student
- Mascot speech bubble: *"Hmm… I wonder…"*
- Central provocation card:
  - **Title (bold):** *"If Priya had 37 stickers and got 28 more, how would she count them all?"*
  - **Subtitle (italic):** *"What if some ones become a ten?"*
- CTA button: **"Let's Find Out! ✨"**

**Narration style:** `thinking` — gentle, inviting, curious

---

### Phase 2: Story (Hear the Tale)
**Purpose:** Embed the concept in a relatable narrative. 4 illustrated story slides.

**Slide 1 — "The Sticker Collection"**
- Image: Priya at her desk with two piles of stickers
- Text: *"Priya had 37 stickers in her red box and 28 stickers in her blue box. She wanted to know how many she had altogether!"*
- Highlight banner: ✨ *"37 + 28 = ?"* ✨
- Mascot tip: *"Let's use Tens and Ones to help! 🔢"*

**Slide 2 — "Counting the Ones"**
- Image: Close-up of the Ones column on a place-value chart
- Text: *"First, Priya added the Ones: 7 ones + 8 ones = 15 ones. But 15 is more than 9! She needed to regroup."*
- Highlight banner: ✨ *"7 + 8 = 15 ones → 1 ten and 5 ones"* ✨
- Mascot tip: *"When ones are 10 or more, bundle them into a ten! 📦"*

**Slide 3 — "Carrying the Ten"**
- Image: Arrow showing the bundled ten moving to the Tens column
- Text: *"Priya carried 1 ten over to the Tens column. Now the Tens column had: 3 tens + 2 tens + 1 carried ten = 6 tens!"*
- Highlight banner: ✨ *"3 + 2 + 1 carry = 6 tens"* ✨
- Mascot tip: *"The little '1' above the tens column is the carry! 🤏"*

**Slide 4 — "The Answer!"**
- Image: Priya cheering with all stickers displayed
- Text: *"6 tens and 5 ones = 65! Priya has 65 stickers altogether. Regrouping made it easy!"*
- Highlight banner: ✨ *"37 + 28 = 65 🎉"* ✨
- Mascot tip: *"You've learned regrouping! Let's try it ourselves! 🦉"*

**Navigation:** Back / Next buttons + dot indicators. Progress bar (1/4 to 4/4).

---

### Phase 3: Simulate (Explore & Discover)
**Purpose:** Hands-on, no-wrong-answers simulation with four interactive stations.

**Sub-navigation:** Icon tabs for stations A, B, C, D (emoji: 🧮, 🔢, ↗️, ✅)

**Station A — "Ones and Tens Blocks" 🧮**
- Title: *"🧮 Building with Blocks"*
- Instruction: *"Click unit cubes to fill the Ones column. When you reach 10, they bundle into a ten-rod automatically!"*
- Visual: Two columns — Ones (unit cubes, max 9 visible) and Tens (ten-rods)
- Counter: Large animated display showing current total
- Word label below counter (e.g., "forty-three")
- Sub-instruction: *"Fill the frame left to right, top to bottom"*
- Magic event: At exactly 10 ones, an animation bundles them into a ten-rod with sparkle effect ✨

**Station B — "Place Value Chart Race" 🔢**
- Title: *"🔢 Place Value Chart"*
- Two H/T/O charts displayed (top and bottom), with a **?** symbol between them
- Student selects **>**, **<**, or **=** to compare the two numbers
- Numbers regenerate randomly each attempt
- Animated confetti on correct answer; gentle shake on wrong

**Station C — "Carrying the One" ↗️**
- Title: *"↗️ Watch the Carry Move!"*
- An animated vertical addition layout:
  - Top number (e.g., 46)
  - Bottom number (e.g., 37)
  - Ones column highlighted; student clicks to add ones
  - When sum ≥ 10, a glowing "1" floats up to Tens column with animation
  - Tens column then highlights; student sees carry added automatically
- Multiple examples cycle through (5 different addition pairs)

**Station D — "Check My Work" ✅**
- Title: *"✅ Am I Right?"*
- A completed addition problem is shown (some correct, some with errors)
- Student taps ✅ Correct or ❌ Wrong
- If wrong: animated correction shows the mistake highlighted
- 6 problems cycle through

---

### Phase 4: Play (Test Your Skills)
**Purpose:** Gamified assessment with 100 randomised questions across 3 worlds.

**World Selection Screen:**
- Title: *"🎮 Play — Choose Your World!"*
- Subtitle: *"Beat each world to unlock the next one. Earn stars and XP!"*

**World 1 — "Ones Street" 🏠**
- Range: 2-digit + 1-digit with regrouping (e.g., 17 + 6, 34 + 9)
- 8 questions per session (drawn from pool of 36 possible)
- Unlocked by default

**World 2 — "Tens Tower" 🏙️**
- Range: 2-digit + 2-digit with regrouping, sum ≤ 100 (e.g., 46 + 37, 55 + 28)
- 8 questions per session (drawn from pool of 45 possible)
- Locked until World 1 cleared with ≥ 50% score

**World 3 — "Carry Castle" 🏰**
- Range: Mixed challenge — missing addend, word problems, sequence fill (e.g., "47 + ? = 83")
- 8 questions per session (drawn from pool of 19 possible)
- Locked until World 2 cleared

**In-game HUD:**
- Stars counter (top-left)
- 3 Hearts / lives (top-centre)
- Streak multiplier e.g. "🔥 3x" (top-right)
- Question progress bar with percentage
- World name badge

**Question Types:**
1. **Multiple choice (4 options):** "What is 27 + 35?" → 52 / 62 / 60 / 72
2. **Fill-in-the-blank (numeric input):** "36 + ___ = 52" (on-screen number pad for tablet users)
3. **True/False:** "45 + 28 = 63. Is this correct?" → ✅ / ❌
4. **Ordering:** "Arrange these sums from smallest to largest" (drag-and-drop, 3 items)
5. **Story problem:** Short 1-sentence word problem with multiple-choice answer

**Feedback Modals:**
- **Correct:** Green card, 🎉 emoji, message e.g. *"Correct! 7 + 5 = 12, so carry the 1."*
- **Incorrect:** Red card, 😟 emoji, message e.g. *"Not quite! Let's count again: 4 + 9 = 13."*

**Scoring:**
- Correct on first try: +10 stars
- Correct with hint used: +5 stars
- Streak of 3: ×2 multiplier; streak of 5: ×3 multiplier
- World completion XP bonus: World 1 = +50, World 2 = +100, World 3 = +150

---

### Phase 5: Reflect (What Did You Learn?)
**Purpose:** Consolidate learning with a summary card and takeaways.

**Content:**
- Summary stats: Stars earned, questions answered, worlds completed, time taken
- 3 "I learned that…" cards:
  1. *"When the ones add up to 10 or more, I regroup them into a ten."*
  2. *"I write the ones digit in the Ones column and carry the 1 to the Tens column."*
  3. *"Addition with regrouping helps me add bigger numbers quickly!"*
- Share badge: "I mastered Regrouping! 🦉" (downloadable image)
- CTA: **"Try Again"** (retakes Play phase) and **"Back to Grade 2 Maths"**

---

## 6. Audio Narration Requirements

The module uses the existing ElevenLabs pipeline as documented in `audio_generation_pipeline.md`.

### Voice Profile (Inherited from Grade 1 Module)
- **Voice:** Alice (Clear, Engaging Educator)
- **Voice ID:** `iBo5PWT1qLiEyqhM7TrG`
- **Model:** `eleven_multilingual_v2`

### Speech Styles Per Phase
| Phase | Style | Rationale |
|---|---|---|
| Wonder | `thinking` | Inviting, curious, slow |
| Story (narrative) | `statement` | Warm, clear storytelling |
| Story (mascot tips) | `encouragement` | Upbeat, affirming |
| Simulate (instructions) | `instruction` | Clear, calm guidance |
| Play (question read-aloud) | `question` | Higher pitch, slower pace |
| Play (correct answer) | `celebration` | Fast, joyful |
| Play (incorrect answer) | `encouragement` | Warm, non-punitive |
| Reflect | `statement` | Calm, proud, warm |

### Audio Assets to Pre-Generate
All phase narrations, story slide paragraphs, mascot tips, and question feedback messages must be pre-generated via `scripts/generate_audio.js` and stored in `public/assets/audio/`. Dynamic generation handles Play phase questions (100 random values) and numeric reads (e.g., "27 plus 35 equals what?").

---

## 7. UI/UX Requirements

### Design System Alignment
- Must match the existing Grade 1 module's dark purple gradient background (`#1a0b3d` → `#0d0520`)
- Amber/orange primary action colour (`#f59e0b` to `#f97316`)
- White text on dark backgrounds; yellow for headings
- Rounded card components with semi-transparent backgrounds (`rgba(255,255,255,0.07)`)
- Progress stepper at top (Wonder → Story → Simulate → Play → Reflect)
- Mascot (Aditya the Owl 🦉) with speech bubble in top-left of content panels
- Floating star/sparkle particle background animations

### Navigation
- Top stepper bar always visible; completed phases show green checkmark
- "Home" button (top-left) navigates back to Grade 2 course index
- Back/Next within Story slides; Next Station within Simulate

### Accessibility
- All interactive elements minimum 44×44px tap target
- High colour contrast (WCAG AA)
- All narrated text also displayed on screen (1:1 parity)
- Pause/replay audio button visible during narration

### Responsive Design
- Primary: 1280×800 (desktop/laptop)
- Secondary: 1024×768 (school tablet landscape)
- Minimum supported: 768px wide

---

## 8. Technical Platform Requirements

- **Framework:** React 18 (Vite build)
- **Language:** JavaScript (ES2022+)
- **Styling:** Tailwind CSS + custom CSS variables
- **State management:** React useState / useReducer (no Redux)
- **Routing:** React Router v6
- **Audio:** Custom `audio.js` engine (ElevenLabs-only, no Web Speech fallback)
- **Hosting:** Deploy to `intelliasg.com/courses/grade-2-math/addition-regrouping`
- **Analytics:** Existing platform analytics hooks (phase completion events, question result events)

---

## 9. Content Moderation & Safety

- All story characters use culturally diverse Singapore-context names (Priya, Wei Ming, Aditya, Rajan)
- No competitive or punishing language — incorrect answers use "Not quite!" not "Wrong!"
- Maximum 3 lives per world; game over leads gracefully to a "Let's Practice More" screen, not a failure state
- No personally identifiable data collected from students
- COPPA / Singapore PDPA compliant

---

## 10. Out of Scope (v1.0)

- Teacher dashboard / class analytics
- Student login / progress persistence across devices
- Subtraction with regrouping (separate module)
- Mandarin or Tamil language versions
- Print worksheet export
- Multiplayer / class competition mode

---

## 11. Delivery Milestones

| Milestone | Deliverable | Timeline |
|---|---|---|
| M1 | PRD + TRD approved | Week 1 |
| M2 | Design mockups (Figma) for all 5 phases | Week 2 |
| M3 | React scaffold + routing + audio engine integrated | Week 3 |
| M4 | Wonder + Story phases complete | Week 4 |
| M5 | Simulate phase (all 4 stations) complete | Week 5 |
| M6 | Play phase (all 3 worlds, 100 questions) complete | Week 6 |
| M7 | Reflect phase + full audio pre-generation | Week 7 |
| M8 | QA, accessibility audit, performance optimisation | Week 8 |
| M9 | Staging deploy + stakeholder review | Week 9 |
| M10 | Production deploy to intelliasg.com | Week 10 |
