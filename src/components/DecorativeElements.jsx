import { motion, useReducedMotion } from 'framer-motion';

/**
 * Traditional Royal Maharashtrian Kalash & Lotus Crest SVG
 */
export function RoyalShubhCrest({ className = 'w-20 h-20', color = '#D4AF37' }) {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 12C64 24 70 30 60 40C50 30 56 24 60 12Z"
        stroke={color}
        strokeWidth="1.6"
        fill={color}
        fillOpacity="0.18"
      />
      <path
        d="M60 39C48 33 41 25 43 17C50 22 55 29 60 39Z"
        stroke={color}
        strokeWidth="1.4"
      />
      <path
        d="M60 39C72 33 79 25 77 17C70 22 65 29 60 39Z"
        stroke={color}
        strokeWidth="1.4"
      />
      <path
        d="M46 48C46 43 52 40 60 40C68 40 74 43 74 48C78 52 80 59 77 67C74 75 68 79 60 79C52 79 46 75 43 67C40 59 42 52 46 48Z"
        stroke={color}
        strokeWidth="1.6"
        fill={color}
        fillOpacity="0.12"
      />
      <path d="M48 47H72" stroke={color} strokeWidth="1.5" />
      <path d="M49 82H71" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M16 58C26 58 30 48 38 48M104 58C94 58 90 48 82 48"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="14" cy="58" r="2.2" fill={color} />
      <circle cx="106" cy="58" r="2.2" fill={color} />
      <circle cx="60" cy="60" r="3" fill={color} fillOpacity="0.65" />
    </svg>
  );
}

/**
 * Peshwai Corner Filigree Ornament
 */
export function RoyalCornerOrnament({ className = 'w-12 h-12', color = '#D4AF37' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 54V18C6 11.373 11.373 6 18 6H54"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 44V20C12 15.582 15.582 12 20 12H44"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <path
        d="M16 16C22 16 24 22 19 25C16 27 14 23 16 16Z"
        stroke={color}
        strokeWidth="1.2"
        fill={color}
        fillOpacity="0.25"
      />
      <circle cx="6" cy="56" r="2" fill={color} />
      <circle cx="56" cy="6" r="2" fill={color} />
    </svg>
  );
}

/**
 * Animated Ornamental Border Divider
 */
export function AnimatedOrnamentDivider({
  className = 'w-56 h-8 mx-auto',
  color = '#D4AF37',
}) {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 260 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M8 16H104M156 16H252"
        stroke={color}
        strokeWidth="1.2"
        strokeOpacity="0.7"
        initial={prefersReduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <path
        d="M130 5L139 16L130 27L121 16L130 5Z"
        stroke={color}
        strokeWidth="1.3"
        fill={color}
        fillOpacity="0.2"
      />
      <circle cx="112" cy="16" r="2" fill={color} fillOpacity="0.75" />
      <circle cx="148" cy="16" r="2" fill={color} fillOpacity="0.75" />
    </svg>
  );
}

/**
 * Marigold & Mango Leaf Toran Garland Divider
 */
export function ToranGarland({ className = 'w-full max-w-md mx-auto' }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 420 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      animate={prefersReduced ? undefined : { y: [0, 2, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <path
        d="M10 10C75 34 140 34 210 12C280 34 345 34 410 10"
        stroke="#D4AF37"
        strokeWidth="1.4"
        strokeOpacity="0.85"
      />
      {[55, 110, 165, 255, 310, 365].map((x, idx) => (
        <g key={x} transform={`translate(${x}, ${idx === 1 || idx === 4 ? 26 : 20})`}>
          <path
            d="M0 0C-5 7 -4 15 0 19C4 15 5 7 0 0Z"
            fill="#4F772D"
            fillOpacity="0.82"
            stroke="#D4AF37"
            strokeWidth="0.7"
          />
        </g>
      ))}
      {[32, 84, 138, 210, 282, 336, 388].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={x === 210 ? 15 : idx % 2 === 0 ? 22 : 28}
          r={x === 210 ? 7 : 5}
          fill={x === 210 ? '#E88D14' : '#F3A712'}
          stroke="#FBE49D"
          strokeWidth="1.1"
        />
      ))}
    </motion.svg>
  );
}

/**
 * Minimal Editorial Botanical Sprig (for Minimal Editorial Template)
 */
export function BotanicalSprig({
  className = 'w-24 h-12',
  color = '#4F6352',
  accent = '#B89B6A',
}) {
  return (
    <svg
      viewBox="0 0 140 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 48C42 40 84 26 126 12"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M38 40C35 28 43 20 54 22C50 32 45 38 38 40Z"
        stroke={color}
        strokeWidth="1.1"
        fill={color}
        fillOpacity="0.12"
      />
      <path
        d="M64 31C64 20 74 13 84 16C79 25 72 30 64 31Z"
        stroke={color}
        strokeWidth="1.1"
        fill={color}
        fillOpacity="0.12"
      />
      <path
        d="M52 36C62 42 70 40 74 32C65 31 58 32 52 36Z"
        stroke={color}
        strokeWidth="1.1"
      />
      <path
        d="M86 24C94 31 102 30 108 22C99 20 92 21 86 24Z"
        stroke={color}
        strokeWidth="1.1"
      />
      <circle cx="127" cy="12" r="2.4" fill={accent} />
      <circle cx="96" cy="14" r="1.7" fill={accent} />
    </svg>
  );
}

/**
 * Romantic Rose & Blossom Cluster SVG
 */
export function RomanticFloralAccent({
  className = 'w-28 h-14',
  petalColor = '#C87A82',
  leafColor = '#879A85',
}) {
  return (
    <svg
      viewBox="0 0 160 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 42C52 38 108 38 140 42"
        stroke={petalColor}
        strokeWidth="1.2"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      <path
        d="M52 39C44 30 34 30 30 37C39 41 46 41 52 39Z"
        fill={leafColor}
        fillOpacity="0.32"
        stroke={leafColor}
        strokeWidth="1"
      />
      <path
        d="M108 39C116 30 126 30 130 37C121 41 114 41 108 39Z"
        fill={leafColor}
        fillOpacity="0.32"
        stroke={leafColor}
        strokeWidth="1"
      />
      <circle cx="80" cy="36" r="10" fill={petalColor} fillOpacity="0.2" />
      <path
        d="M80 22C85 28 85 33 80 36C75 33 75 28 80 22Z"
        fill={petalColor}
        fillOpacity="0.52"
      />
      <path
        d="M66 36C72 31 77 31 80 36C77 41 72 41 66 36Z"
        fill={petalColor}
        fillOpacity="0.52"
      />
      <path
        d="M94 36C88 31 83 31 80 36C83 41 88 41 94 36Z"
        fill={petalColor}
        fillOpacity="0.52"
      />
      <path
        d="M80 50C75 44 75 39 80 36C85 39 85 44 80 50Z"
        fill={petalColor}
        fillOpacity="0.52"
      />
      <circle cx="80" cy="36" r="2.8" fill="#E3B18D" />
    </svg>
  );
}

/**
 * Custom Refined Ceremony Emblem Icons (Haldi, Mehndi, Vivah, Reception)
 */
export function CeremonyEmblem({ id, className = 'w-6 h-6', color = 'currentColor' }) {
  if (id === 'haldi') {
    // Brass Urli / Haldi Bowl & Marigold
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <path
          d="M6 14C6 19.5 9.5 23 14 23C18.5 23 22 19.5 22 14H6Z"
          stroke={color}
          strokeWidth="1.5"
          fill={color}
          fillOpacity="0.14"
        />
        <path d="M9 25H19" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M14 5C15.5 8 15.5 10.5 14 12C12.5 10.5 12.5 8 14 5Z"
          stroke={color}
          strokeWidth="1.3"
        />
        <path d="M9.5 8.5C11 9.5 11.5 11 11 12.2" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M18.5 8.5C17 9.5 16.5 11 17 12.2" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'mehndi') {
    // Delicate Lotus / Henna Mandala Drop
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <path
          d="M14 4C18 9 20 13.5 20 17.5C20 21 17.3 23.5 14 23.5C10.7 23.5 8 21 8 17.5C8 13.5 10 9 14 4Z"
          stroke={color}
          strokeWidth="1.5"
          fill={color}
          fillOpacity="0.12"
        />
        <path
          d="M14 11C16 14 16 17.5 14 19.5C12 17.5 12 14 14 11Z"
          stroke={color}
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (id === 'vivah') {
    // Sacred Mangalsutra / Twin Rings & Flame
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <circle cx="11" cy="16" r="5" stroke={color} strokeWidth="1.5" />
        <circle cx="17" cy="16" r="5" stroke={color} strokeWidth="1.5" />
        <path
          d="M14 5C15.5 7.5 15.5 9.5 14 11C12.5 9.5 12.5 7.5 14 5Z"
          fill={color}
          fillOpacity="0.4"
          stroke={color}
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  // Reception: Festive Diya Lamp
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 17C6.5 21 10 23 14 23C18 23 21.5 21 23 17H5Z"
        stroke={color}
        strokeWidth="1.5"
        fill={color}
        fillOpacity="0.14"
      />
      <path
        d="M14 6C16 9 16 12 14 14C12 12 12 9 14 6Z"
        stroke={color}
        strokeWidth="1.4"
      />
    </svg>
  );
}

/**
 * Delicate Organic Falling Petals & Zari Sparks (NO generic circles!)
 * Disabled automatically when user prefers reduced motion.
 */
const PETAL_SET = [
  { id: 1, left: '9%', scale: 0.9, duration: 15, delay: 0, drift: 26 },
  { id: 2, left: '26%', scale: 0.75, duration: 18, delay: 3, drift: -22 },
  { id: 3, left: '49%', scale: 0.85, duration: 16, delay: 6, drift: 20 },
  { id: 4, left: '71%', scale: 0.8, duration: 19, delay: 2, drift: -24 },
  { id: 5, left: '89%', scale: 0.95, duration: 17, delay: 5, drift: -18 },
];

export function FloatingParticles({ variant = 'royal' }) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  const isRoyal = variant === 'royal';
  const fill =
    variant === 'royal'
      ? '#E7C873'
      : variant === 'minimal'
      ? '#879A85'
      : '#D98C94';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {PETAL_SET.map((p) => (
        <motion.svg
          key={p.id}
          viewBox="0 0 20 20"
          initial={{ y: '-8vh', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: '108vh',
            x: [0, p.drift, -p.drift * 0.5, 0],
            opacity: [0, 0.55, 0.45, 0],
            rotate: [0, 140, 260, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: p.left, width: 16 * p.scale, height: 16 * p.scale }}
          className="absolute top-0"
        >
          {isRoyal ? (
            /* Delicate four-point zari diamond spark */
            <path
              d="M10 1L12.4 7.6L19 10L12.4 12.4L10 19L7.6 12.4L1 10L7.6 7.6L10 1Z"
              fill={fill}
              fillOpacity="0.65"
            />
          ) : (
            /* Delicate botanical leaf / rose petal silhouette */
            <path
              d="M10 2C15 5 17 11 13 16C9 18 4 15 4 10C4 6 7 3 10 2Z"
              fill={fill}
              fillOpacity="0.48"
            />
          )}
        </motion.svg>
      ))}
    </div>
  );
}
