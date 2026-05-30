/**
 * useNarration — plays a narration sequence on mount, stops on unmount.
 *
 * Handles React 18 Strict Mode double-invoke correctly:
 * the cleanup from the first run stops any in-progress audio before
 * the second run starts, so only one voice plays at a time.
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { narrate, stopNarration } from '../utils/audio.js';

export function useNarration(narrationFn, deps = []) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Tracks whether this hook instance is still the active one
  const activeRef = useRef(false);

  const play = useCallback(async () => {
    if (!narrationFn) return;
    const segments = narrationFn();
    if (!segments || segments.length === 0) return;

    setIsPlaying(true);
    await narrate(segments);
    // Only clear isPlaying if this instance is still mounted
    if (activeRef.current) setIsPlaying(false);
  }, [narrationFn]);

  useEffect(() => {
    // Mark this instance as active
    activeRef.current = true;

    // Stop anything already playing before starting (handles Strict Mode re-run)
    stopNarration();
    play();

    return () => {
      // Mark inactive and stop audio on unmount / dep change
      activeRef.current = false;
      stopNarration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const replay = useCallback(() => {
    stopNarration();
    play();
  }, [play]);

  return { replay, isPlaying };
}
