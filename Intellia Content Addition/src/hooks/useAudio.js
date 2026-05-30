/**
 * useAudio — lightweight hook for one-shot speak() calls.
 *
 * Usage:
 *   const { speak: playSound, isPlaying } = useAudio();
 *   playSound('Correct!');
 */

import { useState, useCallback } from 'react';
import { speak as engineSpeak, stopNarration } from '../utils/audio.js';

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false);

  const speak = useCallback(async (text) => {
    setIsPlaying(true);
    await engineSpeak(text);
    setIsPlaying(false);
  }, []);

  const stop = useCallback(() => {
    stopNarration();
    setIsPlaying(false);
  }, []);

  return { speak, stop, isPlaying };
}
