import { useMemo } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { Link } from 'react-router-dom';
import { templateAudioConfig } from '../data/audioConfig';
import { useAutoScroll } from '../hooks/useAutoScroll';
import { useWeddingAudio } from '../hooks/useWeddingAudio';

const MARATHI_NUMS = ['०१', '०२', '०३', '०४', '०५', '०६'];

/**
 * StudioControls
 * --------------
 * Shared controls for Templates 1-3 (Royal, Minimal, Romantic):
 *  - Top-edge scroll progress ribbon
 *  - Smooth faster rAF automatic scrolling (stops permanently on any interaction)
 *  - Theme-matched Marathi wedding instrumental audio (starts on first user gesture)
 *  - Visible Music Play/Pause button & playing indicator
 *  - Chapter indicator (`०१ / ०५`) + Replay opening sequence button
 */
export function StudioControls({
  sections,
  theme = 'royal',
  musicConfig,
  onReplay,
}) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);
  const resolvedMusic = musicConfig || templateAudioConfig[theme];

  const { isPlaying, audioError, toggle: toggleMusic } = useWeddingAudio({
    src: resolvedMusic?.src,
    startOnFirstInteraction: true,
    volume: 0.48,
  });

  const { currentIndex, isAutoScrollRunning, stopAutoScroll } = useAutoScroll({
    sectionIds,
    started: true,
    pauseMs: 2000,
    transitionMs: 950,
    initialDelayMs: 1700,
  });

  const handleMusicClick = async () => {
    stopAutoScroll();
    await toggleMusic();
  };

  const handleReplayClick = () => {
    stopAutoScroll();
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    if (onReplay) {
      setTimeout(() => onReplay(), 280);
    }
  };

  const styles = {
    royal: {
      bar: 'bg-gradient-to-r from-[#C89B2B] via-[#F6DF9B] to-[#D4AF37]',
      pill: 'bg-[#2B060D]/80 text-[#F6DF9B] border-[#D4AF37]/40 hover:bg-[#3E0A14]',
      activeMusic: 'bg-[#6B0F1A] text-[#FAF3E4] border-[#F6DF9B]/70',
      dotActive: 'bg-[#F6DF9B] scale-125',
      dotIdle: 'bg-[#D4AF37]/35 hover:bg-[#D4AF37]/75',
      tooltip: 'bg-[#2B060D] text-[#FAF3E4] border-[#D4AF37]/40',
    },
    minimal: {
      bar: 'bg-[#4F6352]',
      pill: 'bg-[#FAF8F3]/88 text-[#1E211D] border-[#4F6352]/25 hover:bg-[#EFE7D8]',
      activeMusic: 'bg-[#4F6352] text-[#FAF8F3] border-[#4F6352]',
      dotActive: 'bg-[#4F6352] scale-125',
      dotIdle: 'bg-[#4F6352]/30 hover:bg-[#4F6352]/65',
      tooltip: 'bg-[#1E211D] text-[#FAF8F3] border-[#4F6352]/30',
    },
    romantic: {
      bar: 'bg-gradient-to-r from-[#D98C94] via-[#E8A598] to-[#C87A82]',
      pill: 'bg-white/80 text-[#5C2931] border-[#C87A82]/30 hover:bg-white',
      activeMusic: 'bg-[#9E4F59] text-white border-[#9E4F59]',
      dotActive: 'bg-[#C87A82] scale-125',
      dotIdle: 'bg-[#C87A82]/35 hover:bg-[#C87A82]/75',
      tooltip: 'bg-[#5C2931] text-[#FDF4F5] border-[#C87A82]/40',
    },
  }[theme];

  return (
    <>
      {/* Subtle Top Reading Progress Ribbon */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReduced ? 1 : scaleX, transformOrigin: '0% 50%' }}
        className={`fixed top-0 left-0 right-0 z-50 h-[3px] ${styles.bar}`}
      />

      {/* Top Navigation & Studio Controls */}
      <div className="fixed top-3 left-3 right-3 sm:top-5 sm:left-5 sm:right-5 z-40 flex items-center justify-between gap-2 pointer-events-none">
        <Link
          to="/"
          onClick={stopAutoScroll}
          className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-marathi-sans backdrop-blur-md shadow-sm transition-colors ${styles.pill}`}
          aria-label="सर्व आमंत्रणे पहा"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>सर्व आमंत्रणे</span>
        </Link>

        <div className="pointer-events-auto flex items-center gap-2">
          {/* Auto-Scroll Status Indicator */}
          {isAutoScrollRunning && (
            <button
              type="button"
              onClick={stopAutoScroll}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[11px] font-marathi-sans backdrop-blur-md shadow-sm transition-colors cursor-pointer ${styles.pill}`}
              aria-label="स्वयंचलित स्क्रोल थांबवा"
              title="स्वयंचलित स्क्रोल थांबवा"
            >
              <Pause className="h-3 w-3" />
              <span className="hidden sm:inline">स्वयंचलित: चालू</span>
              <span className="sm:hidden">थांबवा</span>
            </button>
          )}

          {/* Chapter Progress Indicator */}
          <span
            aria-label="पृष्ठ क्रमांक"
            className={`hidden xs:inline-flex items-center rounded-full border px-2.5 py-2 text-[11px] font-marathi-sans backdrop-blur-md ${styles.pill}`}
          >
            {MARATHI_NUMS[currentIndex] || '०१'} / {MARATHI_NUMS[sections.length - 1] || '०५'}
          </span>

          {/* Replay Opening Sequence */}
          {onReplay && (
            <button
              type="button"
              onClick={handleReplayClick}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-marathi-sans backdrop-blur-md shadow-sm transition-colors cursor-pointer ${styles.pill}`}
              aria-label="निमंत्रण पुन्हा पहा"
              title="निमंत्रण सुरुवातीपासून पहा"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">पुन्हा पहा</span>
            </button>
          )}

          {/* Visible Music Play/Pause Control & Playing Status */}
          <button
            type="button"
            data-music-toggle="true"
            onClick={handleMusicClick}
            disabled={audioError}
            aria-pressed={isPlaying}
            aria-label={
              audioError
                ? 'संगीत उपलब्ध नाही'
                : isPlaying
                ? 'संगीत बंद करा'
                : 'मंगल संगीत चालू करा'
            }
            title={resolvedMusic?.title || 'मंगल संगीत'}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-marathi-sans backdrop-blur-md shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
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

      {/* Right-Edge Section Dots */}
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
              onClick={stopAutoScroll}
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
