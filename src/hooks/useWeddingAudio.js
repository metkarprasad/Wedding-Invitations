import { useCallback, useEffect, useRef, useState } from 'react';

// Module-level reference guarantees only one invitation track plays at a time
let activeGlobalAudio = null;

/**
 * useWeddingAudio
 * ---------------
 * Shared audio controller across all 5 Marathi wedding invitation templates.
 * - Uses configurable audio file URL (`src`)
 * - Prevents duplicate audio instances across re-renders or route changes
 * - Starts playback only after explicit user interaction (never autoplays)
 * - Gracefully handles missing files or browser playback restrictions
 */
export function useWeddingAudio({
  src,
  startOnFirstInteraction = false,
  volume = 0.5,
}) {
  const audioRef = useRef(null);
  const manualPauseRef = useRef(false);
  const startedOnceRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [errorSrc, setErrorSrc] = useState(null);
  const audioError = !src || errorSrc === src;

  // Initialize / update audio instance only when `src` changes
  useEffect(() => {
    manualPauseRef.current = false;
    startedOnceRef.current = false;

    if (!src) {
      return undefined;
    }

    if (activeGlobalAudio && activeGlobalAudio !== audioRef.current) {
      try {
        activeGlobalAudio.pause();
      } catch {
        // ignore
      }
    }

    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = volume;
    audioRef.current = audio;
    activeGlobalAudio = audio;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);
    const handleCanPlay = () => setErrorSrc(null);
    const handleError = () => {
      setErrorSrc(src);
      setIsPlaying(false);
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('error', handleError);
      try {
        audio.pause();
        audio.src = '';
      } catch {
        // ignore
      }
      if (activeGlobalAudio === audio) {
        activeGlobalAudio = null;
      }
      if (audioRef.current === audio) {
        audioRef.current = null;
      }
    };
  }, [src, volume]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || audioError) return false;
    try {
      if (activeGlobalAudio && activeGlobalAudio !== audio) {
        activeGlobalAudio.pause();
      }
      activeGlobalAudio = audio;
      await audio.play();
      startedOnceRef.current = true;
      manualPauseRef.current = false;
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, [audioError]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    manualPauseRef.current = true;
    audio.pause();
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(async () => {
    if (isPlaying) {
      pause();
      return false;
    }
    return play();
  }, [isPlaying, pause, play]);

  // Optional first-gesture start for templates without an opening cover button
  useEffect(() => {
    if (!startOnFirstInteraction || audioError) return undefined;

    const handleFirstGesture = (e) => {
      if (startedOnceRef.current || manualPauseRef.current) return;
      const target = e?.target;
      if (target && target.closest && target.closest('[data-music-toggle="true"]')) {
        return;
      }
      play();
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true, once: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [startOnFirstInteraction, audioError, play]);

  return {
    isPlaying,
    audioError,
    play,
    pause,
    toggle,
  };
}
