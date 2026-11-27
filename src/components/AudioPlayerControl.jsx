import { useImperativeHandle } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWeddingAudio } from '../hooks/useWeddingAudio';

const MARATHI_NUMS = ['०१', '०२', '०३', '०४', '०५', '०६'];

/**
 * PresentationControls
 * --------------------
 * Floating wedding presentation control bar for Templates 4 & 5:
 *  - Uses shared `useWeddingAudio` hook (single active instance, graceful fallback)
 *  - Never autoplays before explicit user interaction
 *  - Visible playing/paused music indicator + title
 *  - Visible auto-scroll status pill (allows immediate manual stop)
 *  - Top reading progress bar + chapter indicator
 */
export function PresentationControls({
  audioRef: externalRef,
  musicConfig,
  sections,
  currentIndex,
  isAutoScrollRunning,
  onStopAutoScroll,
  theme = 'heritage',
}) {
  const prefersReduced = useReducedMotion();

  const { isPlaying, audioError, play, pause, toggle } = useWeddingAudio({
    src: musicConfig?.src,
    startOnFirstInteraction: false,
    volume: 0.5,
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const handleToggleMusic = async () => {
    onStopAutoScroll?.();
    await toggle();
  };

  useImperativeHandle(externalRef, () => ({
    playFromUserGesture: play,
    pause,
  }));

  const styles = {
    heritage: {
      bar: 'bg-gradient-to-r from-[#D4AF37] via-[#E68A1E] to-[#F6DF9B]',
      pill: 'bg-[#2C050A]/85 text-[#F6DF9B] border-[#D4AF37]/45 hover:bg-[#480810]',
      activeMusic: 'bg-[#6B0F1A] text-[#FAF3E4] border-[#F6DF9B]/70',
      dotActive: 'bg-[#F6DF9B] scale-125',
      dotIdle: 'bg-[#D4AF37]/35 hover:bg-[#D4AF37]/75',
      tooltip: 'bg-[#2C050A] text-[#FAF3E4] border-[#D4AF37]/45',
    },
    destination: {
      bar: 'bg-gradient-to-r from-[#C98C90] via-[#E4B8A8] to-[#C28E7E]',
      pill: 'bg-[#FCF9F4]/88 text-[#382628] border-[#C28E7E]/35 hover:bg-[#F3ECE1]',
      activeMusic: 'bg-[#C98C90] text-white border-[#C98C90]',
      dotActive: 'bg-[#C98C90] scale-125',
      dotIdle: 'bg-[#C28E7E]/35 hover:bg-[#C28E7E]/75',
      tooltip: 'bg-[#382628] text-[#FCF9F4] border-[#C28E7E]/40',
    },
  }[theme];

  return (
    <>
      {/* Top Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReduced ? 1 : scaleX, transformOrigin: '0% 50%' }}
        className={`fixed top-0 left-0 right-0 z-50 h-[3px] ${styles.bar}`}
      />

      {/* Top Studio Bar */}
      <div className="fixed top-3 left-3 right-3 sm:top-5 sm:left-5 sm:right-5 z-40 flex items-center justify-between gap-2 pointer-events-none">
        <Link
          to="/"
          onClick={onStopAutoScroll}
          className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-marathi-sans backdrop-blur-md shadow-sm transition-colors ${styles.pill}`}
          aria-label="सर्व आमंत्रणे पहा"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>सर्व आमंत्रणे</span>
        </Link>

        <div className="pointer-events-auto flex items-center gap-2">
          {/* Auto-scroll status indicator */}
          {isAutoScrollRunning && (
            <button
              type="button"
              onClick={onStopAutoScroll}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[11px] font-marathi-sans backdrop-blur-md shadow-sm transition-colors cursor-pointer ${styles.pill}`}
              title="स्वयंचलित स्क्रोल थांबवा"
              aria-label="स्वयंचलित प्रवास थांबवा"
            >
              <Pause className="h-3 w-3" />
              <span className="hidden sm:inline">स्वयंचलित: चालू</span>
              <span className="sm:hidden">थांबवा</span>
            </button>
          )}

          {/* Chapter indicator */}
          <span
            aria-label="पृष्ठ क्रमांक"
            className={`hidden xs:inline-flex items-center rounded-full border px-2.5 py-2 text-[11px] font-marathi-sans backdrop-blur-md ${styles.pill}`}
          >
            {MARATHI_NUMS[currentIndex] || '०१'} / {MARATHI_NUMS[sections.length - 1] || '०६'}
          </span>

          {/* Music Play/Pause Control with visible playing/paused state */}
          <button
            type="button"
            data-music-toggle="true"
            onClick={handleToggleMusic}
            disabled={audioError}
            aria-pressed={isPlaying}
            aria-label={
              audioError
                ? 'संगीत उपलब्ध नाही'
                : isPlaying
                ? 'संगीत थांबवा'
                : 'संगीत सुरू करा'
            }
            title={musicConfig?.title || 'मंगल संगीत'}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-marathi-sans backdrop-blur-md shadow-sm transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              isPlaying ? styles.activeMusic : styles.pill
            }`}
          >
            {audioError ? (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">अनुपलब्ध</span>
              </>
            ) : isPlaying ? (
              <>
                <Volume2 className="h-3.5 w-3.5 animate-pulse" />
                <span>वाजत आहे</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>संगीत</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Side Chapter Navigation */}
      <nav
        aria-label="निमंत्रण पृष्ठ क्रम"
        className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-3"
      >
        {sections.map((sec, idx) => {
          const active = idx === currentIndex;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={() => onStopAutoScroll?.()}
              className="group flex items-center gap-2 py-0.5"
              aria-label={sec.label}
            >
              <span
                className={`opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-full border px-2.5 py-0.5 text-[11px] font-marathi-sans shadow-sm ${styles.tooltip}`}
              >
                {sec.label}
              </span>
              <span
                className={`block h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                  active ? styles.dotActive : styles.dotIdle
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
