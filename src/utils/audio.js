// ──────────────────────────────────────────────────
// Enhanced Audio Narration Engine
// Natural, teacher-like speech for young learners
// ──────────────────────────────────────────────────

import { audioMap as importedAudioMap } from './audioMap.js';

let currentQueue = null;   // active narration queue id
let isSpeaking = false;
let currentAudio = null;   // Active HTMLAudioElement for ElevenLabs
let playId = 0;            // Counter to prevent delayed playback
const elevenLabsCache = new Map(); // Cache generated audio URLs

// Voice ID: Female voice from reference module
const ELEVENLABS_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';

let audioMap = importedAudioMap || {};

console.log('[Audio Engine] Initialized. audioMap entries:', Object.keys(audioMap).length);
console.log('[Audio Engine] Sample audioMap entries:', Object.keys(audioMap).slice(0, 3));

// ─── Speech Types (vary pitch/rate for natural delivery) ──
// Optimized for young learners (6-8 years old)
// Higher pitch = More engaging for children
// Slower rates = Better comprehension and emphasis
const SPEECH_STYLES = {
  // Normal teaching voice - warm and conversational
  statement: { rate: 0.85, pitch: 1.18, volume: 0.95 },

  // Questions — higher pitch, slower for emphasis, encourages engagement
  question: { rate: 0.78, pitch: 1.32, volume: 0.98 },

  // Encouragement — warm, upbeat, excited to support learning
  encouragement: { rate: 0.90, pitch: 1.35, volume: 1.0 },

  // Emphasis on key numbers/words — slower, clearer, friendly
  emphasis: { rate: 0.72, pitch: 1.25, volume: 0.98 },

  // Thinking prompt — gentle, inviting, curious
  thinking: { rate: 0.80, pitch: 1.15, volume: 0.92 },

  // Celebration — excited, faster, joyful
  celebration: { rate: 0.98, pitch: 1.42, volume: 1.0 },

  // Gentle instruction — clear and encouraging
  instruction: { rate: 0.82, pitch: 1.20, volume: 0.95 },
};

// Map our pedagogical styles to ElevenLabs emotional settings
const getElevenLabsSettings = (speechStyle) => {
  // MAXIMUM HUMANIZATION (optimized for eleven_multilingual_v2):
  // - Lower stability (~0.20-0.30): Allows natural breathing, vocal fry, and emotive inflection
  // - Lower similarity_boost (~0.50-0.65): Removes all robotic artifacts and rigidity
  // - Moderate style (~0.30-0.50): Adds warmth without breaking the voice
  switch (speechStyle) {
    case 'celebration':
      return { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true };
    case 'encouragement':
      return { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true };
    case 'question':
      return { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true };
    case 'emphasis':
      return { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true };
    case 'thinking':
      return { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true };
    default: // statement, instruction
      return { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true };
  }
};

export async function getAudioUrl(text, style) {
  // 1. Check if we have a pre-generated static audio file for this exact text
  if (audioMap && audioMap[text]) {
    // Return the static asset URL
    const url = audioMap[text];
    console.log(`[Audio] Found in map: "${text.substring(0, 50)}..." → ${url}`);
    return url;
  }

  // No external API calls - use Web Speech API only
  console.log(`[Audio] Using Web Speech API for: "${text.substring(0, 50)}..."`);
  return null; // Signal to use Web Speech API fallback
}

// ─── Core: speak a single text ──────────────────
export function speak(text, enabled = true, style = 'statement') {
  return new Promise(async (resolve) => {
    if (!enabled || !text) {
      resolve();
      return;
    }

    playId++;
    const currentPlayId = playId;
    isSpeaking = true;

    try {
      console.log(`[Audio] Speaking (${style}): "${text.substring(0, 50)}..."`);
      const audioUrl = await getAudioUrl(text, style);

      // Check if playback was cancelled while fetching
      if (currentPlayId !== playId) {
        console.log(`[Audio] Playback cancelled, skipping`);
        isSpeaking = false;
        resolve();
        return;
      }

      // If we have a static audio URL, play it
      if (audioUrl) {
        if (currentAudio) {
          currentAudio.pause();
          currentAudio.currentTime = 0;
        }

        currentAudio = new Audio(audioUrl);
        
        currentAudio.onloadstart = () => {
          console.log(`[Audio] Loading audio...`);
        };

        currentAudio.oncanplay = () => {
          console.log(`[Audio] Audio ready to play`);
        };

        currentAudio.onended = () => {
          console.log(`[Audio] Audio ended`);
          isSpeaking = false;
          resolve();
        };
        
        currentAudio.onerror = (e) => {
          console.error(`[Audio] Playback error:`, e);
          isSpeaking = false;
          resolve();
        };

        console.log(`[Audio] Playing audio URL: ${audioUrl}`);
        await currentAudio.play();
        return;
      }

      // Fallback: Use Web Speech API
      console.log(`[Audio] Using Web Speech API for: "${text.substring(0, 50)}..."`);
      window.speechSynthesis?.cancel();
      
      const speechStyle = SPEECH_STYLES[style] || SPEECH_STYLES.statement;
      const utterance = new SpeechSynthesisUtterance(text);
      
      utterance.lang = 'en-US';
      utterance.rate = speechStyle.rate;
      utterance.pitch = speechStyle.pitch;
      utterance.volume = speechStyle.volume;

      utterance.onend = () => {
        console.log(`[Audio] Web Speech ended`);
        isSpeaking = false;
        resolve();
      };

      utterance.onerror = (e) => {
        console.error(`[Audio] Web Speech error:`, e);
        isSpeaking = false;
        resolve();
      };

      window.speechSynthesis.speak(utterance);

    } catch (error) {
      console.error(`[Audio] Error in speak():`, error);
      isSpeaking = false;
      resolve();
    }
  });
}

// ─── Narration Segment Types ────────────────────
// Each segment is an object: { text, style, pause }
//   text:  string to speak
//   style: one of SPEECH_STYLES keys
//   pause: ms to wait AFTER this segment (thinking pause, etc.)

/**
 * Build a narration segment.
 * @param {string} text - What to say
 * @param {string} style - Speech style key
 * @param {number} pause - Pause in ms after speaking (default 400)
 */
export function seg(text, style = 'statement', pause = 400) {
  return { text, style, pause };
}

// Shorthand helpers for common segment types (reduced pauses for faster flow)
export const say = (text, pause = 0) => seg(text, 'statement', pause);
export const ask = (text, pause = 0) => seg(text, 'question', pause);
export const cheer = (text, pause = 0) => seg(text, 'encouragement', pause);
export const emphasize = (text, pause = 0) => seg(text, 'emphasis', pause);
export const think = (text, pause = 0) => seg(text, 'thinking', pause);
export const celebrate = (text, pause = 0) => seg(text, 'celebration', pause);
export const instruct = (text, pause = 0) => seg(text, 'instruction', pause);
export const pause = (ms = 0) => seg('', 'statement', ms); // silent pause

/**
 * Preload all audio for a sequence of segments so there is zero latency when playing.
 */
export function preloadNarration(segments) {
  if (!segments) return;
  segments.forEach(seg => {
    if (seg.text && seg.text.trim()) {
      getAudioUrl(seg.text, seg.style).catch(() => { });
    }
  });
}

// ─── Narrate: play a sequence of segments ───────
/**
 * Speak a sequence of narration segments with natural pauses.
 * Returns a cancel function. Calling it stops the narration mid-way.
 *
 * @param {Array} segments - Array of segment objects from seg()/say()/ask()/etc.
 * @param {boolean} enabled - Whether audio is enabled
 * @returns {{ cancel: Function, promise: Promise }}
 */
export function narrate(segments, enabled = true) {
  const queueId = Symbol('narration');
  currentQueue = queueId;
  let cancelled = false;

  console.log(`[Narration] Starting with ${segments?.length || 0} segments, enabled=${enabled}`);

  const cancel = () => {
    cancelled = true;
    if (currentQueue === queueId) {
      window.speechSynthesis?.cancel();
      isSpeaking = false;
      currentQueue = null;
    }
  };

  const promise = (async () => {
    if (!enabled || !segments || segments.length === 0) {
      console.log(`[Narration] Skipped: enabled=${enabled}, segments=${segments?.length || 0}`);
      return;
    }

    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i];
      if (cancelled || currentQueue !== queueId) {
        console.log(`[Narration] Interrupted at segment ${i}`);
        return;
      }

      // PRELOAD the next segment in the background to eliminate loading latency!
      if (i + 1 < segments.length) {
        const nextSeg = segments[i + 1];
        if (nextSeg.text && nextSeg.text.trim()) {
          // Fire and forget preload (the promise is cached)
          getAudioUrl(nextSeg.text, nextSeg.style).catch(console.error);
        }
      }

      // Speak the text (skip if empty — used for silent pauses)
      if (segment.text && segment.text.trim()) {
        console.log(`[Narration] Segment ${i}/${segments.length}: "${segment.text.substring(0, 40)}..." (${segment.style})`);
        await speak(segment.text, true, segment.style);
      }

      // Wait the pause duration
      if (segment.pause > 0 && !cancelled && currentQueue === queueId) {
        console.log(`[Narration] Pause ${segment.pause}ms`);
        await new Promise(r => setTimeout(r, segment.pause));
      }
    }
    console.log(`[Narration] Complete`);
  })();

  return { cancel, promise };
}

// ─── Stop all narration ─────────────────────────
export function stopNarration() {
  playId++; // Invalidate any pending ElevenLabs fetches
  currentQueue = null;
  
  // Cancel Web Speech API
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  
  // Stop current audio element
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  
  isSpeaking = false;
  console.log('[Audio] Narration stopped');
}

// ─── Simple tone generation using AudioContext ──
let audioCtx = null;
function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

export function playTone(frequency, duration = 200) {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration / 1000);
  } catch (e) { /* silent fallback */ }
}

export const sounds = {
  correct: () => { playTone(523, 150); setTimeout(() => playTone(659, 150), 150); setTimeout(() => playTone(784, 200), 300); },
  wrong: () => { playTone(220, 300); },
  badge: () => { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => playTone(f, 200), i * 150)); },
  click: () => playTone(440, 80),
  streak: () => { playTone(880, 100); setTimeout(() => playTone(1100, 150), 100); },
  frogHop: () => playTone(660, 100),
};

// ─── DIAGNOSTICS ────────────────────────────────
export function getAudioStatus() {
  return {
    audioMapSize: Object.keys(audioMap).length,
    audioMapSample: Object.keys(audioMap).slice(0, 3),
    cacheSize: elevenLabsCache.size,
    isSpeaking,
    currentQueue: currentQueue ? 'active' : 'inactive',
    apiKeySet: !!import.meta.env.VITE_ELEVENLABS_API_KEY,
  };
}

export function testAudioPlayback() {
  console.log('[Audio Test] Status:', getAudioStatus());
  const testText = "Welcome to Comparing Numbers! Get ready for a fun adventure with numbers!";
  console.log(`[Audio Test] Testing with: "${testText}"`);
  speak(testText, true, 'celebration').then(() => {
    console.log('[Audio Test] Playback complete');
  }).catch(err => {
    console.error('[Audio Test] Playback failed:', err);
  });
}
