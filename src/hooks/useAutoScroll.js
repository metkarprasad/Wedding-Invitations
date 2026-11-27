import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * useAutoScroll
 * -------------
 * Page-by-page (section-by-section) automatic invitation scrolling.
 *
 * Sequence:
 * 1. Displays the first section still for `pauseMs` (default 2000ms) after `started` & `initialDelayMs`.
 * 2. Smoothly eases (`transitionMs`, default 950ms) to the next section/page stop.
 *    If a section is taller than the viewport, adds an intermediate stop so no content is skipped.
 * 3. Pauses `pauseMs` (2000ms) at every page/stop before advancing.
 * 4. Stops permanently on the final page (no infinite loop).
 * 5. Permanently cancels for the session on ANY user interaction:
 *    wheel, touchstart, touchmove, pointerdown/click (except [data-auto-open="true"]),
 *    manual scroll, keydown, or focusin.
 */
export function useAutoScroll({
  sectionIds,
  started = true,
  pauseMs = 2000,
  transitionMs = 950,
  initialDelayMs = 0,
}) {
  const prefersReduced = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoScrollRunning, setIsAutoScrollRunning] = useState(false);

  const cancelledRef = useRef(false);
  const timerRef = useRef(null);
  const rafIdRef = useRef(null);
  const isTransitioningRef = useRef(false);
  const lastAppliedYRef = useRef(0);

  const clearTimers = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    isTransitioningRef.current = false;
  }, []);

  const cancelPermanently = useCallback(() => {
    cancelledRef.current = true;
    clearTimers();
    setIsAutoScrollRunning(false);
  }, [clearTimers]);

  // Track visible section index for the chapter indicator
  useEffect(() => {
    if (!sectionIds.length) return undefined;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            const idx = sectionIds.indexOf(entry.target.id);
            if (idx !== -1) {
              setCurrentIndex(idx);
            }
          }
        });
      },
      { threshold: [0.35, 0.65] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  // Cancel permanently on any manual user interaction
  useEffect(() => {
    if (!started || prefersReduced || cancelledRef.current) return undefined;

    const onUserInteraction = (event) => {
      const target = event?.target;
      if (target && target.closest && target.closest('[data-auto-open="true"]')) {
        return;
      }
      cancelPermanently();
    };

    lastAppliedYRef.current = window.scrollY;

    const onScroll = () => {
      if (Math.abs(window.scrollY - lastAppliedYRef.current) <= 18) {
        return;
      }
      cancelPermanently();
    };

    const onKeyDown = () => {
      cancelPermanently();
    };

    const onFocusIn = (event) => {
      if (
        event.target &&
        event.target !== document.body &&
        !event.target.closest?.('[data-auto-open="true"]')
      ) {
        cancelPermanently();
      }
    };

    window.addEventListener('wheel', onUserInteraction, { passive: true, capture: true });
    window.addEventListener('touchstart', onUserInteraction, { passive: true, capture: true });
    window.addEventListener('touchmove', onUserInteraction, { passive: true, capture: true });
    window.addEventListener('pointerdown', onUserInteraction, { passive: true, capture: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown, { capture: true });
    document.addEventListener('focusin', onFocusIn, { capture: true });

    return () => {
      window.removeEventListener('wheel', onUserInteraction, { capture: true });
      window.removeEventListener('touchstart', onUserInteraction, { capture: true });
      window.removeEventListener('touchmove', onUserInteraction, { capture: true });
      window.removeEventListener('pointerdown', onUserInteraction, { capture: true });
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown, { capture: true });
      document.removeEventListener('focusin', onFocusIn, { capture: true });
    };
  }, [started, prefersReduced, cancelPermanently]);

  // Page-by-page step machine: Wait `pauseMs` -> Ease to next stop -> Repeat until final page
  useEffect(() => {
    if (!started || prefersReduced || cancelledRef.current || !sectionIds.length) {
      return undefined;
    }

    // Build ordered page stops dynamically so tall sections on mobile aren't skipped
    const buildStops = () => {
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - vh
      );
      const stops = [];

      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = Math.min(
          maxScroll,
          Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY))
        );
        stops.push(top);

        // If a section is significantly taller than the viewport, include a lower stop
        if (el.offsetHeight > vh * 1.2) {
          const midOrBottom = Math.min(
            maxScroll,
            Math.round(top + el.offsetHeight - vh)
          );
          if (midOrBottom - top > vh * 0.35) {
            stops.push(midOrBottom);
          }
        }
      });

      // Deduplicate stops within 40px of each other
      return stops.filter(
        (pos, i) => i === 0 || pos - stops[i - 1] > 40
      );
    };

    const animateScrollTo = (targetY, onComplete) => {
      const startY = window.scrollY;
      const delta = targetY - startY;

      if (Math.abs(delta) < 4) {
        onComplete();
        return;
      }

      isTransitioningRef.current = true;
      lastAppliedYRef.current = startY;
      const startTime = performance.now();

      const frame = (now) => {
        if (cancelledRef.current) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / transitionMs);
        const eased = easeInOutCubic(progress);
        const nextY = Math.round(startY + delta * eased);

        lastAppliedYRef.current = nextY;
        window.scrollTo({ top: nextY, behavior: 'instant' });

        if (progress < 1) {
          rafIdRef.current = requestAnimationFrame(frame);
        } else {
          rafIdRef.current = null;
          isTransitioningRef.current = false;
          onComplete();
        }
      };

      rafIdRef.current = requestAnimationFrame(frame);
    };

    const scheduleStep = (stopIdx, waitMs) => {
      if (cancelledRef.current) return;

      timerRef.current = setTimeout(() => {
        if (cancelledRef.current) return;

        const stops = buildStops();
        const nextStopIdx = stopIdx + 1;

        if (nextStopIdx >= stops.length) {
          setIsAutoScrollRunning(false);
          return;
        }

        animateScrollTo(stops[nextStopIdx], () => {
          if (cancelledRef.current) return;
          if (nextStopIdx >= stops.length - 1) {
            // Reached the final page; stop cleanly
            setIsAutoScrollRunning(false);
            return;
          }
          // Pause 2 seconds on the newly reached page before advancing
          scheduleStep(nextStopIdx, pauseMs);
        });
      }, waitMs);
    };

    // Initial startup: wait for opening curtain (`initialDelayMs`) + 2s on Page 1
    timerRef.current = setTimeout(() => {
      if (cancelledRef.current) return;
      setIsAutoScrollRunning(true);
      scheduleStep(0, pauseMs);
    }, initialDelayMs);

    return () => {
      clearTimers();
      setIsAutoScrollRunning(false);
    };
  }, [
    started,
    prefersReduced,
    sectionIds,
    pauseMs,
    transitionMs,
    initialDelayMs,
    clearTimers,
  ]);

  return {
    currentIndex,
    isAutoScrollRunning,
    stopAutoScroll: cancelPermanently,
  };
}
