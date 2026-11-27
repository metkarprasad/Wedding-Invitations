import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Splits Marathi Devanagari text into true visual graphemes (aksharas)
 * so vowel signs (matras) and conjuncts never split awkwardly.
 */
function splitMarathiGraphemes(text) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter('mr', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/**
 * AksharaReveal
 * -------------
 * Grapheme-by-grapheme Marathi title reveal (respects Devanagari ligatures).
 */
export function AksharaReveal({
  text,
  as = 'h1',
  className = '',
  delay = 0.2,
  stagger = 0.045,
  immediate = false,
}) {
  const prefersReduced = useReducedMotion();
  const graphemes = useMemo(() => splitMarathiGraphemes(text), [text]);
  const Tag = motion[as] || motion.h1;

  if (prefersReduced) {
    const StaticTag = as;
    return <StaticTag className={className}>{text}</StaticTag>;
  }

  return (
    <Tag
      aria-label={text}
      initial="hidden"
      animate={immediate ? 'visible' : undefined}
      whileInView={immediate ? undefined : 'visible'}
      viewport={immediate ? undefined : { once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {graphemes.map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          aria-hidden="true"
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.55, ease: EASE_EDITORIAL },
            },
          }}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </Tag>
  );
}

/**
 * WordReveal
 * ----------
 * Word-by-word Marathi poetry and invitation message reveal.
 */
export function WordReveal({
  text,
  as = 'p',
  className = '',
  delay = 0.1,
  stagger = 0.045,
  immediate = false,
}) {
  const prefersReduced = useReducedMotion();
  const words = useMemo(() => text.split(' '), [text]);
  const Tag = motion[as] || motion.p;

  if (prefersReduced) {
    const StaticTag = as;
    return <StaticTag className={className}>{text}</StaticTag>;
  }

  return (
    <Tag
      initial="hidden"
      animate={immediate ? 'visible' : undefined}
      whileInView={immediate ? undefined : 'visible'}
      viewport={immediate ? undefined : { once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.55, ease: EASE_EDITORIAL },
            },
          }}
          className="inline-block mr-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
