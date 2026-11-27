import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

/**
 * ImageReveal
 * -----------
 * Smooth portrait/landscape reveal component with zero layout shift.
 * Supports:
 *  - "curtain": twin silk curtain veil parting from center (Royal)
 *  - "editorial": architectural vertical mask wipe + slow zoom settle (Minimal)
 *  - "iris": cinematic circular bloom reveal + slow zoom (Romantic)
 *  - "cinematic": smooth opacity + slow Ken Burns settle
 */
export function ImageReveal({
  src,
  alt,
  objectPosition = 'center 20%',
  aspectClass = 'aspect-[3/4]',
  revealType = 'curtain',
  curtainColor = '#3E0A14',
  className = '',
  imgClassName = '',
  priority = false,
  immediate = false,
  replayKey = 0,
  children,
}) {
  const prefersReduced = useReducedMotion();

  const initialClip =
    revealType === 'editorial'
      ? 'inset(100% 0% 0% 0%)'
      : revealType === 'iris'
      ? 'circle(10% at 50% 42%)'
      : 'inset(0% 0% 0% 0%)';

  const visibleClip =
    revealType === 'iris' ? 'circle(100% at 50% 50%)' : 'inset(0% 0% 0% 0%)';

  const containerMotionProps = immediate
    ? {
        initial: prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, clipPath: initialClip },
        animate: { opacity: 1, clipPath: visibleClip },
      }
    : {
        initial: prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, clipPath: initialClip },
        whileInView: { opacity: 1, clipPath: visibleClip },
        viewport: { once: true, amount: 0.12 },
      };

  const imageMotionProps = immediate
    ? {
        initial: prefersReduced ? { scale: 1 } : { scale: 1.12 },
        animate: { scale: 1 },
      }
    : {
        initial: prefersReduced ? { scale: 1 } : { scale: 1.09 },
        whileInView: { scale: 1 },
        viewport: { once: true, amount: 0.12 },
      };

  return (
    <motion.div
      key={immediate ? `reveal-${replayKey}` : undefined}
      {...containerMotionProps}
      transition={{
        duration: prefersReduced ? 0.01 : 1.25,
        ease: EASE_CINEMATIC,
      }}
      className={`relative overflow-hidden ${aspectClass} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        style={{ objectPosition }}
        {...imageMotionProps}
        transition={{
          duration: prefersReduced ? 0.01 : 1.65,
          ease: EASE_CINEMATIC,
        }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />

      {revealType === 'curtain' && !prefersReduced && (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ x: '0%' }}
            animate={immediate ? { x: '-103%' } : undefined}
            whileInView={immediate ? undefined : { x: '-103%' }}
            viewport={immediate ? undefined : { once: true, amount: 0.15 }}
            transition={{ duration: 1.25, delay: 0.2, ease: EASE_CINEMATIC }}
            style={{ backgroundColor: curtainColor }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-10 border-r border-[#D4AF37]/45"
          />
          <motion.div
            aria-hidden="true"
            initial={{ x: '0%' }}
            animate={immediate ? { x: '103%' } : undefined}
            whileInView={immediate ? undefined : { x: '103%' }}
            viewport={immediate ? undefined : { once: true, amount: 0.15 }}
            transition={{ duration: 1.25, delay: 0.2, ease: EASE_CINEMATIC }}
            style={{ backgroundColor: curtainColor }}
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 z-10 border-l border-[#D4AF37]/45"
          />
        </>
      )}

      {children}
    </motion.div>
  );
}

/**
 * ParallaxPhoto (GSAP ScrollTrigger)
 * ----------------------------------
 * Scroll-linked cinematic image scaling and gentle vertical parallax.
 * Gracefully static when user prefers reduced motion.
 */
export function ParallaxPhoto({
  src,
  alt,
  objectPosition = 'center center',
  className = '',
  imgClassName = '',
  scaleFrom = 1.14,
  scaleTo = 1.0,
  yShift = 28,
}) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !containerRef.current || !imgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: scaleFrom, y: -yShift / 2 },
        {
          scale: scaleTo,
          y: yShift / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReduced, scaleFrom, scaleTo, yShift]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        style={{ objectPosition }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/**
 * OpeningCurtain (GSAP Sequence)
 * ------------------------------
 * Brief, polished GSAP opening invitation cover veil that parts smoothly
 * on initial load or when replayed (`replayKey`). Never traps scrolling.
 */
export function OpeningCurtain({
  replayKey = 0,
  title = '॥ श्री गणेशाय नमः ॥',
  subtitle = 'सस्नेह निमंत्रण',
  theme = 'royal',
}) {
  const prefersReduced = useReducedMotion();
  const rootRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const sealRef = useRef(null);

  useEffect(() => {
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });

      gsap.set(rootRef.current, { display: 'flex', opacity: 1 });
      gsap.set([leftRef.current, rightRef.current], { xPercent: 0 });
      gsap.set(sealRef.current, { opacity: 1, scale: 0.94 });

      tl.to(sealRef.current, { scale: 1.04, opacity: 1, duration: 0.45 })
        .to(sealRef.current, { opacity: 0, scale: 1.12, duration: 0.35, delay: 0.25 })
        .to(leftRef.current, { xPercent: -102, duration: 1.0 }, '-=0.1')
        .to(rightRef.current, { xPercent: 102, duration: 1.0 }, '<')
        .set(rootRef.current, { display: 'none' });
    }, rootRef);

    return () => ctx.revert();
  }, [replayKey, prefersReduced]);

  if (prefersReduced) return null;

  const palette = {
    royal: {
      panel: 'bg-[#2C060D]',
      border: 'border-[#D4AF37]/45',
      text: 'text-[#F6DF9B]',
      sub: 'text-[#FAF3E4]/80',
    },
    minimal: {
      panel: 'bg-[#EFE7D8]',
      border: 'border-[#4F6352]/25',
      text: 'text-[#1E211D]',
      sub: 'text-[#4F6352]',
    },
    romantic: {
      panel: 'bg-[#F8DCE0]',
      border: 'border-[#C87A82]/35',
      text: 'text-[#5C2931]',
      sub: 'text-[#9E4F59]',
    },
  }[theme];

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
    >
      <div
        ref={leftRef}
        className={`absolute inset-y-0 left-0 w-1/2 ${palette.panel} border-r ${palette.border}`}
      />
      <div
        ref={rightRef}
        className={`absolute inset-y-0 right-0 w-1/2 ${palette.panel} border-l ${palette.border}`}
      />
      <div ref={sealRef} className="relative z-10 text-center px-6">
        <p className={`font-marathi-serif text-lg sm:text-2xl tracking-wider ${palette.text}`}>
          {title}
        </p>
        <p className={`mt-1.5 font-marathi-sans text-xs sm:text-sm tracking-[0.25em] ${palette.sub}`}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}
