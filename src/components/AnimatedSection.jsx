import { motion, useReducedMotion } from 'framer-motion';

const EASE_LUXURY = [0.22, 1, 0.36, 1];

/**
 * Full-screen / near-full-screen booklet page wrapper with smooth reveal
 * and reduced-motion support.
 */
export function AnimatedSection({
  id,
  children,
  className = '',
  delay = 0,
  as = 'section',
}) {
  const prefersReduced = useReducedMotion();
  const MotionTag = motion[as] || motion.section;

  return (
    <MotionTag
      id={id}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: prefersReduced ? 0.01 : 0.85,
        delay: prefersReduced ? 0 : delay,
        ease: EASE_LUXURY,
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Staggered children container for Marathi headings, paragraphs, and cards.
 */
export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.12,
  delayChildren = 0.08,
  immediate = false,
}) {
  const prefersReduced = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: prefersReduced ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReduced ? 0 : staggerDelay,
        delayChildren: prefersReduced ? 0 : delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
  yOffset = 22,
  duration = 0.75,
}) {
  const prefersReduced = useReducedMotion();

  const itemVariants = {
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReduced ? 0.01 : duration,
        ease: EASE_LUXURY,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Smooth Marathi text block reveal with subtle upward glide.
 */
export function MarathiTextReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}) {
  const prefersReduced = useReducedMotion();
  const initial = prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 };
  const target = { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      animate={immediate ? target : undefined}
      whileInView={immediate ? undefined : target}
      viewport={immediate ? undefined : { once: true, amount: 0.25 }}
      transition={{
        duration: prefersReduced ? 0.01 : 0.8,
        delay: prefersReduced ? 0 : delay,
        ease: EASE_LUXURY,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
