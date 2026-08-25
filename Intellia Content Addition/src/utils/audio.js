/**
 * audio.js — Core Audio Engine with Mute/Unmute State & Web Speech Fallback
 *
 * Plays pre-generated .mp3 files from audioMap.
 * Falls back gracefully to Web Speech API if audio is missing or blocked.
 */

import { audioMap } from './audioMap.js';

// ─── Playback & Mute state ───────────────────────────────────────────────────
let _currentAudio = null;
let _stopRequested = false;
let _isMuted = false;
const _muteListeners = new Set();

export function isMuted() {
  return _isMuted;
}

export function setMuted(muted) {
  _isMuted = muted;
  if (_isMuted) {
    stopNarration();
  }
  _muteListeners.forEach((fn) => fn(_isMuted));
}

export function toggleMute() {
  const next = !_isMuted;
  setMuted(next);
  return next;
}

export function subscribeMuteChange(listener) {
  _muteListeners.add(listener);
  return () => _muteListeners.delete(listener);
}

export function stopNarration() {
  _stopRequested = true;
  if (_currentAudio) {
    try {
      _currentAudio.pause();
      _currentAudio.currentTime = 0;
    } catch (e) {
      // Ignore pause errors
    }
    _currentAudio = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

// ─── Resolve URL from audioMap ────────────────────────────────────────────────
function getAudioUrl(text) {
  if (!text) return null;
  const url = audioMap[text];
  return url || null;
}

// ─── Web Speech Fallback ──────────────────────────────────────────────────────
function speakWebSpeech(text) {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.speechSynthesis || _stopRequested || _isMuted) {
      resolve();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('[Audio] WebSpeech fallback error:', err);
      resolve();
    }
  });
}

// ─── Play one segment ─────────────────────────────────────────────────────────
export async function speak(text) {
  if (_isMuted || _stopRequested || !text) return;

  const url = getAudioUrl(text);
  if (!url) {
    await speakWebSpeech(text);
    return;
  }

  return new Promise((resolve) => {
    const audio = new Audio(url);
    _currentAudio = audio;

    audio.onended = () => { _currentAudio = null; resolve(); };
    audio.onerror = async () => {
      _currentAudio = null;
      await speakWebSpeech(text);
      resolve();
    };
    audio.play().catch(async (err) => {
      console.warn('[Audio] play() error, using fallback:', err?.message);
      _currentAudio = null;
      await speakWebSpeech(text);
      resolve();
    });
  });
}

// ─── Play segments sequentially ──────────────────────────────────────────────
export async function narrate(segments) {
  if (_isMuted || !segments || segments.length === 0) return;

  _stopRequested = false;

  for (let i = 0; i < segments.length; i++) {
    if (_stopRequested || _isMuted) break;

    const { text } = segments[i];
    if (!text) continue;

    const url = getAudioUrl(text);

    // Preload next segment if available
    if (i + 1 < segments.length) {
      const nextUrl = getAudioUrl(segments[i + 1].text);
      if (nextUrl) {
        const preload = new Audio();
        preload.preload = 'auto';
        preload.src = nextUrl;
      }
    }

    if (!url) {
      await speakWebSpeech(text);
      continue;
    }

    await new Promise((resolve) => {
      const audio = new Audio(url);
      _currentAudio = audio;

      audio.onended = () => { _currentAudio = null; resolve(); };
      audio.onerror = async () => {
        _currentAudio = null;
        if (!_stopRequested && !_isMuted) {
          await speakWebSpeech(text);
        }
        resolve();
      };
      audio.play().catch(async (err) => {
        console.warn('[Audio] play() blocked or failed:', err?.message);
        _currentAudio = null;
        if (!_stopRequested && !_isMuted) {
          await speakWebSpeech(text);
        }
        resolve();
      });
    });
  }

  _currentAudio = null;
}

// ─── Debug helpers ────────────────────────────────────────────────────────────
if (typeof window !== 'undefined') {
  window.getAudioStatus = () => {
    const mapped = Object.keys(audioMap).length;
    console.table({ audioMapEntries: mapped, currentlyPlaying: !!_currentAudio });
    return { audioMapEntries: mapped, currentlyPlaying: !!_currentAudio };
  };
}
