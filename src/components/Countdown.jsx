import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const MARATHI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

function toMarathiDigits(value) {
  return String(value)
    .padStart(2, '0')
    .split('')
    .map((char) => (/\d/.test(char) ? MARATHI_DIGITS[Number(char)] : char))
    .join('');
}

function getRemaining(targetIso) {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, completed: diff === 0 };
}

/**
 * Refined Marathi wedding countdown timer without heavy boxy borders.
 */
export function Countdown({ targetIso, variant = 'royal' }) {
  const [timeLeft, setTimeLeft] = useState(() => getRemaining(targetIso));
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getRemaining(targetIso));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetIso]);

  const units = [
    { key: 'days', label: 'दिवस', value: toMarathiDigits(timeLeft.days) },
    { key: 'hours', label: 'तास', value: toMarathiDigits(timeLeft.hours) },
    { key: 'minutes', label: 'मिनिटे', value: toMarathiDigits(timeLeft.minutes) },
    { key: 'seconds', label: 'सेकंद', value: toMarathiDigits(timeLeft.seconds) },
  ];

  if (timeLeft.completed) {
    return (
      <p className="font-marathi-serif text-base sm:text-lg tracking-wide">
        ॥ शुभमंगल सोहळा संपन्न होत आहे ॥
      </p>
    );
  }

  const styles = {
    royal: {
      wrapper: 'grid grid-cols-4 divide-x divide-[#A87C22]/30 max-w-md mx-auto border-y border-[#A87C22]/35 py-3.5',
      cell: 'px-2 text-center',
      num: 'font-marathi-serif text-2xl sm:text-3xl font-semibold text-[#5B111E]',
      label: 'font-marathi-sans text-[11px] sm:text-xs text-[#7D4047] mt-0.5',
    },
    minimal: {
      wrapper: 'grid grid-cols-4 divide-x divide-[#4F6352]/20 max-w-md border-y border-[#4F6352]/25 py-3.5',
      cell: 'px-2 text-center',
      num: 'font-marathi-serif text-2xl sm:text-3xl font-normal text-[#1E211D]',
      label: 'font-marathi-sans text-[11px] sm:text-xs text-[#4F6352] mt-0.5 tracking-wide',
    },
    romantic: {
      wrapper: 'grid grid-cols-4 divide-x divide-[#C87A82]/25 max-w-md mx-auto border-y border-[#C87A82]/30 py-4',
      cell: 'px-2 text-center',
      num: 'font-marathi-serif text-2xl sm:text-3xl font-semibold text-[#5C2931]',
      label: 'font-marathi-sans text-[11px] sm:text-xs text-[#9E4F59] mt-0.5',
    },
  }[variant];

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      className={styles.wrapper}
      aria-label="विवाह सोहळ्याची उलटगणती"
    >
      {units.map((unit) => (
        <div key={unit.key} className={styles.cell}>
          <div className={styles.num}>{unit.value}</div>
          <div className={styles.label}>{unit.label}</div>
        </div>
      ))}
    </motion.div>
  );
}
