import { useEffect, useCallback } from 'react';
import { narrate, stopNarration } from '../utils/audio';

export function useAudio() {
  const speak = useCallback((segments) => {
    narrate(segments, true);
  }, []);

  const stop = useCallback(() => {
    stopNarration();
  }, []);

  useEffect(() => {
    return () => stop();
  }, [stop]);

  return { speak, stop };
}
