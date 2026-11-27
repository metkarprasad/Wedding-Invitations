import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { CeremonyEmblem } from './DecorativeElements';

const EASE = [0.22, 1, 0.36, 1];

/**
 * EventTimeline
 * -------------
 * Three genuinely distinct layouts for the 4 Marathi wedding ceremonies:
 *  - "royal": Central antique-gold palace spine with alternating ceremony entries
 *  - "minimal": Luxury magazine typographic index rows (hairline-separated, unboxed)
 *  - "romantic": Alternating sunlit film-chapter entries with large translucent numerals
 */
export function EventTimeline({ events, variant = 'royal' }) {
  const prefersReduced = useReducedMotion();

  if (variant === 'royal') {
    return (
      <div className="relative mx-auto max-w-4xl">
        {/* Vertical antique-gold spine */}
        <div
          aria-hidden="true"
          className="absolute left-5 sm:left-1/2 top-2 bottom-2 w-px sm:-translate-x-1/2 bg-gradient-to-b from-transparent via-[#D4AF37]/70 to-transparent"
        />

        <div className="space-y-10 sm:space-y-12">
          {events.map((ev, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={ev.id}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReduced ? 0.01 : 0.75,
                  delay: prefersReduced ? 0 : index * 0.1,
                  ease: EASE,
                }}
                className={`relative pl-14 sm:pl-0 sm:w-[45%] ${
                  isEven ? 'sm:mr-auto sm:text-right' : 'sm:ml-auto sm:text-left'
                }`}
              >
                {/* Golden node with custom Marathi ceremony emblem */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1 left-5 sm:top-1.5 -translate-x-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/75 bg-[#2B060D] text-[#F6DF9B] shadow-[0_0_16px_rgba(212,175,55,0.35)] ${
                    isEven ? 'sm:left-[calc(100%+11.1%)]' : 'sm:left-[-11.1%]'
                  }`}
                >
                  <CeremonyEmblem id={ev.id} className="w-5 h-5" />
                </span>

                <div className="border-b border-[#D4AF37]/25 pb-6">
                  <span className="font-marathi-sans text-[11px] tracking-[0.22em] text-[#E7C873]">
                    {ev.numberMarathi} • {ev.accentTag}
                  </span>

                  <h3 className="mt-1.5 font-marathi-serif text-2xl sm:text-3xl font-bold text-[#FAF3E4]">
                    {ev.title}
                  </h3>
                  <p className="mt-1 font-marathi-serif text-sm text-[#F3E7D3]/75 italic">
                    {ev.subtitle}
                  </p>

                  <div className="mt-4 space-y-1.5 text-xs sm:text-sm text-[#F6DF9B]/95 font-marathi-sans">
                    <div className={`flex items-center gap-2 ${isEven ? 'sm:justify-end' : ''}`}>
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                      <span>{ev.date}</span>
                    </div>
                    <div className={`flex items-center gap-2 ${isEven ? 'sm:justify-end' : ''}`}>
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                      <span>{ev.time}</span>
                    </div>
                    <div className={`flex items-start gap-2 text-[#FAF3E4]/85 ${isEven ? 'sm:justify-end' : ''}`}>
                      <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#D4AF37]" />
                      <span>{ev.venue}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    );
  }

  if (variant === 'minimal') {
    // Magazine typographic index rows (no boxy cards, clean architectural lines)
    return (
      <div className="mx-auto max-w-5xl divide-y divide-[#4F6352]/25 border-y border-[#4F6352]/25">
        {events.map((ev, index) => (
          <motion.article
            key={ev.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.7,
              delay: prefersReduced ? 0 : index * 0.1,
              ease: EASE,
            }}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 sm:py-9 items-center"
          >
            <div className="md:col-span-2 flex items-center gap-3">
              <span className="font-editorial-serif text-3xl sm:text-4xl text-[#B89B6A]">
                {ev.numberMarathi}
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#4F6352]/25 text-[#4F6352]">
                <CeremonyEmblem id={ev.id} className="w-5 h-5" />
              </span>
            </div>

            <div className="md:col-span-5">
              <p className="font-marathi-sans text-[11px] tracking-[0.2em] text-[#4F6352]">
                {ev.accentTag}
              </p>
              <h3 className="mt-1 font-marathi-serif text-2xl sm:text-3xl font-normal text-[#1E211D]">
                {ev.title}
              </h3>
              <p className="mt-1 font-marathi-sans text-sm text-[#586055]">
                {ev.subtitle}
              </p>
            </div>

            <div className="md:col-span-5 space-y-1.5 text-sm font-marathi-sans text-[#2D322B] md:text-right">
              <p className="font-medium text-[#1E211D]">{ev.date}</p>
              <p className="text-[#4F6352] font-medium">{ev.time}</p>
              <p className="text-xs sm:text-sm text-[#586055]">{ev.venue}</p>
            </div>
          </motion.article>
        ))}
      </div>
    );
  }

  // Romantic Cinematic variant: flowing alternating film-chapter sequence (unboxed)
  return (
    <div className="mx-auto max-w-4xl space-y-10 sm:space-y-12">
      {events.map((ev, index) => {
        const alignRight = index % 2 === 1;
        return (
          <motion.article
            key={ev.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.75,
              delay: prefersReduced ? 0 : index * 0.1,
              ease: EASE,
            }}
            className={`relative flex flex-col sm:flex-row gap-5 sm:gap-8 items-start sm:items-center border-b border-[#C87A82]/25 pb-9 ${
              alignRight ? 'sm:flex-row-reverse sm:text-right' : 'text-left'
            }`}
          >
            <div className="flex items-center gap-4 shrink-0">
              <span className="font-marathi-serif text-4xl sm:text-5xl font-light text-[#C87A82]/55 select-none">
                {ev.numberMarathi}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/75 border border-[#C87A82]/35 text-[#9E4F59] shadow-xs">
                <CeremonyEmblem id={ev.id} className="w-6 h-6" />
              </span>
            </div>

            <div className="flex-1">
              <span className="font-marathi-sans text-xs tracking-[0.2em] text-[#9E4F59]">
                {ev.accentTag}
              </span>
              <h3 className="mt-1 font-marathi-serif text-2xl sm:text-3xl font-semibold text-[#3D1E24]">
                {ev.title}
              </h3>
              <p className="mt-1 font-marathi-serif text-sm sm:text-base text-[#744249] italic">
                {ev.subtitle}
              </p>
            </div>

            <div
              className={`space-y-1 text-xs sm:text-sm font-marathi-sans text-[#4E282F] shrink-0 sm:max-w-[240px] ${
                alignRight ? 'sm:text-left' : 'sm:text-right'
              }`}
            >
              <p className="font-medium">{ev.date}</p>
              <p className="text-[#9E4F59] font-semibold">{ev.time}</p>
              <p className="text-[#6F4349]">{ev.venue}</p>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
