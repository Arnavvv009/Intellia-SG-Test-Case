/**
 * audio.js — Core Audio Engine
 *
 * Plays ONLY pre-generated .mp3 files from audioMap.
 * No Web Speech fallback. No live ElevenLabs API calls.
 * If a segment is not in audioMap → silent skip, playback continues.
 *
 * To add audio: run `node scripts/generate_audio.js`
 */

import { audioMap } from './audioMap.js';

// ─── Playback control ─────────────────────────────────────────────────────────
let _currentAudio = null;
let _stopRequested = false;

export function stopNarration() {
  _stopRequested = true;
  if (_currentAudio) {
    _currentAudio.pause();
    _currentAudio.currentTime = 0;
    _currentAudio = null;
  }
}

// ─── Resolve URL from audioMap only ──────────────────────────────────────────
function getAudioUrl(text) {
  const url = audioMap[text];
  if (!url) {
    console.log(`[Audio] No pre-generated file for: "${text.slice(0, 50)}" — skipping`);
  }
  return url || null;
}

// ─── Play one segment ─────────────────────────────────────────────────────────
export async function speak(text) {
  if (_stopRequested) return;

  const url = getAudioUrl(text);
  if (!url) return; // silent skip

  return new Promise((resolve) => {
    const audio = new Audio(url);
    _currentAudio = audio;

    audio.onended = () => { _currentAudio = null; resolve(); };
    audio.onerror = () => {
      console.warn(`[Audio] Playback error: ${url}`);
      _currentAudio = null;
      resolve();
    };
    audio.play().catch((err) => {
      console.warn('[Audio] play() blocked by browser:', err.message);
      _currentAudio = null;
      resolve();
    });
  });
}

// ─── Play segments sequentially with eager preloading ────────────────────────
export async function narrate(segments) {
  if (!segments || segments.length === 0) return;

  _stopRequested = false;
  console.log(`[Narration] Starting — ${segments.length} segment(s)`);

  for (let i = 0; i < segments.length; i++) {
    if (_stopRequested) break;

    const { text } = segments[i];
    const url = getAudioUrl(text);

    // Preload next segment while this one plays
    if (i + 1 < segments.length) {
      const nextUrl = getAudioUrl(segments[i + 1].text);
      if (nextUrl) {
        const preload = new Audio();
        preload.preload = 'auto';
        preload.src = nextUrl;
      }
    }

    if (!url || _stopRequested) continue;

    await new Promise((resolve) => {
      const audio = new Audio(url);
      _currentAudio = audio;
      audio.onended = () => { _currentAudio = null; resolve(); };
      audio.onerror = () => { _currentAudio = null; resolve(); };
      audio.play().catch(() => { _currentAudio = null; resolve(); });
    });
  }

  _currentAudio = null;
  console.log('[Narration] Complete');
}

// ─── Debug helpers ────────────────────────────────────────────────────────────
if (typeof window !== 'undefined') {
  window.getAudioStatus = () => {
    const mapped = Object.keys(audioMap).length;
    console.table({ audioMapEntries: mapped, currentlyPlaying: !!_currentAudio });
    return { audioMapEntries: mapped, currentlyPlaying: !!_currentAudio };
  };
}
