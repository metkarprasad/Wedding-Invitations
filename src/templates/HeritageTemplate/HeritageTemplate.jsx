import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Calendar, ChevronDown, Clock, MapPin, Navigation, Sparkles } from 'lucide-react';
import {
  AnimatedSection,
  MarathiTextReveal,
  StaggerContainer,
  StaggerItem,
} from '../../components/AnimatedSection';
import { PresentationControls } from '../../components/AudioPlayerControl';
import { Countdown } from '../../components/Countdown';
import {
  AnimatedOrnamentDivider,
  CeremonyEmblem,
  FloatingParticles,
  RoyalCornerOrnament,
  ToranGarland,
} from '../../components/DecorativeElements';
import { ImageReveal, ParallaxPhoto } from '../../components/ImageReveal';
import { AksharaReveal, WordReveal } from '../../components/MarathiTypography';
import { useAutoScroll } from '../../hooks/useAutoScroll';
import './heritage.css';

const HERITAGE_SECTIONS = [
  { id: 'heritage-opening', label: 'गणेश वंदन व वधू' },
  { id: 'heritage-invite', label: 'सस्नेह निमंत्रण' },
  { id: 'heritage-groom', label: 'वर परिचय' },
  { id: 'heritage-ceremonies', label: 'विवाह सोहळे' },
  { id: 'heritage-couple', label: 'नवदांपत्य' },
  { id: 'heritage-closing', label: 'परिवार व स्थळ' },
];

const SECTION_IDS = HERITAGE_SECTIONS.map((s) => s.id);

/**
 * Traditional Animated Ganesh Motif SVG (clean sacred geometric silhouette)
 */
function GaneshHeritageMotif({ className = 'w-16 h-16', color = '#D4AF37' }) {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Mukut / Crown */}
      <motion.path
        d="M28 24L40 10L52 24"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={prefersReduced ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Forehead & Tilak */}
      <motion.path
        d="M26 30C26 24 54 24 54 30"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
        initial={prefersReduced ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
      />
      <path d="M40 28V33" stroke="#E68A1E" strokeWidth="2.2" strokeLinecap="round" />
      {/* Ears */}
      <motion.path
        d="M25 32C15 32 14 48 24 50M55 32C65 32 66 48 56 50"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={prefersReduced ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.0, delay: 0.3 }}
      />
      {/* Graceful Trunk Curve */}
      <motion.path
        d="M40 36C37 44 37 54 44 58C49 60 53 56 50 52"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        initial={prefersReduced ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, delay: 0.45 }}
      />
      {/* Outer Halo */}
      <circle cx="40" cy="41" r="33" stroke={color} strokeOpacity="0.28" strokeWidth="1" />
    </svg>
  );
}

export default function HeritageTemplate({ data }) {
  const prefersReduced = useReducedMotion();
  const audioControlRef = useRef(null);
  const coverRef = useRef(null);

  const [isCoverOpen, setIsCoverOpen] = useState(false);
  const [autoStarted, setAutoStarted] = useState(false);

  const {
    couple,
    photos,
    invitation,
    weddingDate,
    venue,
    events,
    families,
    backgroundMusic,
  } = data;

  const { currentIndex, isAutoScrollRunning, stopAutoScroll } = useAutoScroll({
    sectionIds: SECTION_IDS,
    started: autoStarted,
    pauseMs: 2000,
    transitionMs: 950,
    initialDelayMs: 0,
  });

  // Subtle GSAP floating glow on the cover Ganesh crest
  useEffect(() => {
    if (prefersReduced || !coverRef.current || isCoverOpen) return;
    const ctx = gsap.context(() => {
      gsap.to('.heritage-seal-btn', {
        boxShadow: '0 0 36px rgba(230, 138, 30, 0.48)',
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, coverRef);
    return () => ctx.revert();
  }, [prefersReduced, isCoverOpen]);

  const handleOpenInvitation = async (withMusic = true) => {
    setIsCoverOpen(true);
    if (withMusic && audioControlRef.current) {
      await audioControlRef.current.playFromUserGesture();
    }
    // Start page-by-page progression cleanly after the cover exit reveal
    setTimeout(() => {
      setAutoStarted(true);
    }, 1050);
  };

  return (
    <div className="heritage-canvas min-h-screen w-full overflow-x-clip relative selection:bg-[#E68A1E]/30 selection:text-[#FAF3E4]">
      <FloatingParticles variant="royal" />

      <PresentationControls
        audioRef={audioControlRef}
        musicConfig={backgroundMusic}
        sections={HERITAGE_SECTIONS}
        currentIndex={currentIndex}
        isAutoScrollRunning={isAutoScrollRunning}
        onStopAutoScroll={stopAutoScroll}
        theme="heritage"
      />

      {/* =====================================================================
          TRADITIONAL OPENING INVITATION COVER (Tap to unfold + play Shehnai)
      ====================================================================== */}
      <AnimatePresence>
        {!isCoverOpen && (
          <motion.div
            ref={coverRef}
            initial={{ opacity: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }
            }
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#2C050A] px-5 text-center overflow-hidden"
          >
            {/* Shaniwar Wada subtle backdrop */}
            <img
              src={photos.heritageWada.src}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(107,15,26,0.55)_0%,rgba(44,5,10,0.96)_72%)]" />

            <div className="relative z-10 w-full max-w-md border border-[#D4AF37]/50 bg-[#35070D]/90 p-7 sm:p-10 rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
              <RoyalCornerOrnament color="#D4AF37" className="absolute top-2 left-2 h-8 w-8" />
              <RoyalCornerOrnament color="#D4AF37" className="absolute top-2 right-2 h-8 w-8 rotate-90" />
              <RoyalCornerOrnament color="#D4AF37" className="absolute bottom-2 left-2 h-8 w-8 -rotate-90" />
              <RoyalCornerOrnament color="#D4AF37" className="absolute bottom-2 right-2 h-8 w-8 rotate-180" />

              <GaneshHeritageMotif className="w-16 h-16 mx-auto" />
              <p className="mt-2 font-marathi-serif text-sm sm:text-base tracking-[0.2em] text-[#F6DF9B]">
                {invitation.ganeshInvocation}
              </p>

              <ToranGarland className="w-48 mx-auto my-2" />

              <h1 className="mt-2 font-marathi-display text-3xl sm:text-4xl heritage-gold-text">
                {couple.togetherHeading}
              </h1>
              <p className="mt-2 font-marathi-sans text-xs sm:text-sm text-[#FAF3E4]/80">
                {invitation.coverTagline}
              </p>
              <p className="mt-1 font-marathi-serif text-sm text-[#E68A1E]">
                {weddingDate.dateMarathi} • {venue.city}
              </p>

              <button
                type="button"
                data-auto-open="true"
                onClick={() => handleOpenInvitation(true)}
                className="heritage-seal-btn mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-[#F6DF9B]/70 bg-gradient-to-r from-[#6B0F1A] via-[#881624] to-[#6B0F1A] px-8 py-3.5 text-sm sm:text-base font-marathi-serif font-semibold text-[#F6DF9B] cursor-pointer transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4 text-[#E68A1E]" />
                <span>{invitation.openButtonLabel}</span>
              </button>

              <div className="mt-4">
                <button
                  type="button"
                  data-auto-open="true"
                  onClick={() => handleOpenInvitation(false)}
                  className="text-[11px] font-marathi-sans text-[#FAF3E4]/65 underline underline-offset-4 hover:text-[#FAF3E4] cursor-pointer"
                >
                  संगीताशिवाय निमंत्रण उघडा
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          SCREEN 1: TRADITIONAL INVITATION OPENING & BRIDE MASK REVEAL
      ====================================================================== */}
      <section
        id="heritage-opening"
        className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden"
      >
        <div className="heritage-paithani-band relative z-20" aria-hidden="true" />

        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={photos.heritageWada.src}
            alt=""
            className="h-full w-full object-cover opacity-18 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2C050A]/92 via-[#480810]/80 to-[#2C050A]" />
        </div>

        <div className="relative z-20 my-auto mx-auto max-w-2xl w-full px-5 pt-16 pb-10 text-center">
          <StaggerContainer
            key={`her-open-${isCoverOpen}`}
            immediate
            staggerDelay={0.14}
            delayChildren={0.2}
          >
            <StaggerItem>
              <GaneshHeritageMotif className="w-14 h-14 mx-auto" />
              <p className="mt-1 font-marathi-serif text-xs sm:text-sm tracking-[0.22em] text-[#F6DF9B]">
                {invitation.ganeshInvocation}
              </p>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-3 font-marathi-serif text-sm sm:text-base text-[#FAF3E4]/90 italic">
                {couple.bride.shortIntro}
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="relative mx-auto mt-5 w-full max-w-[265px] sm:max-w-[310px]">
                <div className="heritage-mandir-arch p-2 border-2 border-[#D4AF37]/75 bg-[#3D070E] shadow-[0_24px_65px_rgba(0,0,0,0.6)]">
                  <ImageReveal
                    src={photos.bride.src}
                    alt={photos.bride.alt}
                    objectPosition={photos.bride.objectPosition}
                    aspectClass="aspect-[3/4]"
                    revealType="editorial"
                    immediate
                    priority
                    replayKey={isCoverOpen ? 1 : 0}
                    className="heritage-mandir-arch"
                  />
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-5 font-marathi-sans text-xs tracking-[0.22em] text-[#E68A1E]">
                {couple.bride.honorific}
              </p>
              <AksharaReveal
                key={`her-bride-${isCoverOpen}`}
                text={couple.bride.firstName}
                as="h1"
                immediate
                delay={0.45}
                className="mt-1 font-marathi-display text-5xl sm:text-6xl heritage-gold-text"
              />
              <p className="mt-2 font-marathi-sans text-xs sm:text-sm text-[#FAF3E4]/85 max-w-sm mx-auto">
                {couple.bride.familyLine}
              </p>
            </StaggerItem>

            <StaggerItem>
              <a
                href="#heritage-invite"
                className="mt-5 inline-flex flex-col items-center gap-1 text-[11px] font-marathi-sans text-[#F6DF9B]/85"
              >
                <span>पुढील पान पहा</span>
                <motion.span
                  animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </a>
            </StaggerItem>
          </StaggerContainer>
        </div>

        <div className="heritage-paithani-band relative z-20" aria-hidden="true" />
      </section>

      {/* =====================================================================
          SCREEN 2: FAMILY INVITATION (Warm Ivory Paithani Patrika)
      ====================================================================== */}
      <AnimatedSection
        id="heritage-invite"
        className="heritage-ivory-paper relative min-h-[100svh] flex items-center px-5 py-20 sm:px-10"
      >
        <div className="relative z-20 mx-auto max-w-4xl w-full text-center">
          <div className="relative border border-[#6B0F1A]/25 px-6 py-10 sm:px-12 sm:py-14 rounded-2xl">
            <RoyalCornerOrnament color="#8E1B28" className="absolute top-2.5 left-2.5 h-8 w-8" />
            <RoyalCornerOrnament color="#8E1B28" className="absolute top-2.5 right-2.5 h-8 w-8 rotate-90" />
            <RoyalCornerOrnament color="#8E1B28" className="absolute bottom-2.5 left-2.5 h-8 w-8 -rotate-90" />
            <RoyalCornerOrnament color="#8E1B28" className="absolute bottom-2.5 right-2.5 h-8 w-8 rotate-180" />

            <p className="font-marathi-sans text-xs tracking-[0.25em] text-[#E68A1E] font-semibold">
              {invitation.coverTagline}
            </p>
            <h2 className="mt-2 font-marathi-display text-4xl sm:text-5xl text-[#6B0F1A]">
              {invitation.heading}
            </h2>

            <AnimatedOrnamentDivider color="#A87C22" className="w-52 h-7 my-4" />

            <WordReveal
              text={invitation.message}
              className="mt-4 font-marathi-serif text-lg sm:text-xl leading-relaxed text-[#3B0910] max-w-2xl mx-auto"
            />

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5 border-y border-[#6B0F1A]/20 py-6 text-center">
              <div>
                <Calendar className="h-5 w-5 mx-auto text-[#6B0F1A]" />
                <p className="mt-2 font-marathi-serif text-lg font-bold text-[#2C050A]">
                  {weddingDate.dateMarathi}
                </p>
                <p className="text-xs font-marathi-sans text-[#6B2B32]">
                  {weddingDate.dayMarathi} • {weddingDate.tithiMarathi}
                </p>
              </div>

              <div className="sm:border-x border-[#6B0F1A]/20 px-2">
                <Clock className="h-5 w-5 mx-auto text-[#6B0F1A]" />
                <p className="mt-2 font-marathi-serif text-lg font-bold text-[#2C050A]">
                  {weddingDate.muhurtTime}
                </p>
                <p className="text-xs font-marathi-sans text-[#6B2B32]">
                  {weddingDate.muhurtLabel}
                </p>
              </div>

              <div>
                <MapPin className="h-5 w-5 mx-auto text-[#6B0F1A]" />
                <p className="mt-2 font-marathi-serif text-lg font-bold text-[#2C050A]">
                  {venue.name}
                </p>
                <p className="text-xs font-marathi-sans text-[#6B2B32]">
                  {venue.city}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Countdown targetIso={weddingDate.iso} variant="royal" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SCREEN 3: FULL-SCREEN GROOM INTRODUCTION
      ====================================================================== */}
      <AnimatedSection
        id="heritage-groom"
        className="relative min-h-[100svh] flex items-center px-5 py-20 sm:px-10 bg-gradient-to-b from-[#480810] to-[#2C050A]"
      >
        <div className="relative z-20 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-sm heritage-mandir-arch p-2 border-2 border-[#D4AF37]/70 bg-[#2C050A] shadow-[0_26px_65px_rgba(0,0,0,0.55)]">
              <ImageReveal
                src={photos.groom.src}
                alt={photos.groom.alt}
                objectPosition={photos.groom.objectPosition}
                aspectClass="aspect-[3/4]"
                revealType="curtain"
                curtainColor="#480810"
                className="heritage-mandir-arch"
              />
            </div>
          </div>

          <div className="lg:col-span-6 text-center lg:text-left">
            <p className="font-marathi-sans text-xs tracking-[0.25em] text-[#E68A1E]">
              वर परिचय
            </p>
            <p className="mt-3 font-marathi-serif text-base sm:text-lg text-[#FAF3E4]/85 italic">
              {couple.groom.shortIntro}
            </p>
            <p className="mt-4 font-marathi-sans text-xs tracking-[0.22em] text-[#F6DF9B]">
              {couple.groom.honorific}
            </p>
            <AksharaReveal
              text={couple.groom.firstName}
              as="h2"
              className="mt-1 font-marathi-display text-5xl sm:text-6xl heritage-gold-text"
            />
            <p className="mt-3 font-marathi-serif text-lg sm:text-xl text-[#FAF3E4]">
              {couple.groom.fullName}
            </p>

            <AnimatedOrnamentDivider color="#D4AF37" className="w-44 h-6 my-5 mx-auto lg:mx-0" />

            <div className="space-y-1.5 font-marathi-sans text-sm sm:text-base text-[#FAF3E4]/85">
              <p className="font-medium text-[#F6DF9B]">{families.groomSide.familyName}</p>
              {families.groomSide.parents.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="text-xs text-[#FAF3E4]/70 pt-1">{families.groomSide.relatives}</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SCREEN 4: WEDDING CEREMONIES (Traditional Heritage Timeline)
      ====================================================================== */}
      <AnimatedSection
        id="heritage-ceremonies"
        className="heritage-ivory-paper relative min-h-[100svh] px-5 py-20 sm:px-10"
      >
        <div className="relative z-20 mx-auto max-w-5xl">
          <MarathiTextReveal className="text-center mb-12">
            <p className="font-marathi-sans text-xs tracking-[0.25em] text-[#E68A1E] font-semibold">
              मांगलिक विधी वेळापत्रक
            </p>
            <h2 className="mt-2 font-marathi-display text-4xl sm:text-5xl text-[#6B0F1A]">
              मंगल विवाह सोहळे
            </h2>
            <ToranGarland className="w-56 mx-auto mt-2" />
          </MarathiTextReveal>

          <div className="relative space-y-8 sm:space-y-10 before:content-[''] before:absolute before:left-5 sm:before:left-1/2 before:top-3 before:bottom-3 before:w-px before:bg-[#6B0F1A]/30 sm:before:-translate-x-1/2">
            {events.map((ev, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.article
                  key={ev.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7, delay: prefersReduced ? 0 : idx * 0.1 }}
                  className={`relative pl-14 sm:pl-0 sm:w-[45%] ${
                    isLeft ? 'sm:mr-auto sm:text-right' : 'sm:ml-auto sm:text-left'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-1 left-5 -translate-x-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#6B0F1A] text-[#F6DF9B] ${
                      isLeft ? 'sm:left-[calc(100%+11.1%)]' : 'sm:left-[-11.1%]'
                    }`}
                  >
                    <CeremonyEmblem id={ev.id} className="w-5 h-5" />
                  </span>

                  <div className="border-b border-[#6B0F1A]/20 pb-5">
                    <span className="font-marathi-sans text-[11px] tracking-[0.2em] text-[#E68A1E] font-semibold">
                      {ev.numberMarathi} • {ev.accentTag}
                    </span>
                    <h3 className="mt-1 font-marathi-serif text-2xl sm:text-3xl font-bold text-[#480810]">
                      {ev.title}
                    </h3>
                    <p className="mt-1 font-marathi-serif text-sm text-[#6B2B32]">
                      {ev.subtitle}
                    </p>
                    <div className="mt-3 space-y-1 text-xs sm:text-sm font-marathi-sans text-[#2C050A]">
                      <p className="font-semibold">{ev.date}</p>
                      <p className="text-[#8E1B28] font-medium">{ev.time}</p>
                      <p className="text-[#5F272E]">{ev.venue}</p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SCREEN 5: COUPLE PHOTOGRAPH CINEMATIC SHOWCASE
      ====================================================================== */}
      <AnimatedSection
        id="heritage-couple"
        className="relative min-h-[100svh] flex items-center px-5 py-20 sm:px-10 bg-[#2C050A]"
      >
        <div className="relative z-20 mx-auto max-w-5xl w-full text-center">
          <MarathiTextReveal className="mb-8">
            <p className="font-marathi-sans text-xs tracking-[0.25em] text-[#E68A1E]">
              सप्तपदीची मंगल गाठ
            </p>
            <h2 className="mt-2 font-marathi-display text-4xl sm:text-5xl heritage-gold-text">
              {couple.togetherHeading}
            </h2>
          </MarathiTextReveal>

          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border-2 border-[#D4AF37]/60 p-2 bg-[#480810] shadow-[0_30px_70px_rgba(0,0,0,0.6)]">
            <ParallaxPhoto
              src={photos.couple.src}
              alt={photos.couple.alt}
              objectPosition={photos.couple.objectPosition}
              className="rounded-2xl aspect-[4/5] sm:aspect-[16/10]"
              yShift={28}
            />
          </div>

          <WordReveal
            text={couple.togetherCaption}
            className="mt-7 font-marathi-serif text-lg sm:text-2xl text-[#FAF3E4]/95 max-w-2xl mx-auto leading-relaxed"
          />
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SCREEN 6: FAMILY GREETINGS, VENUE & TRADITIONAL CLOSING
      ====================================================================== */}
      <AnimatedSection
        id="heritage-closing"
        className="relative min-h-[95svh] flex flex-col justify-between overflow-hidden"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <ParallaxPhoto
            src={photos.heritageWada.src}
            alt=""
            className="h-full w-full"
            yShift={24}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#220307] via-[#2C050A]/90 to-[#2C050A]/80" />
        </div>

        <div className="relative z-20 my-auto mx-auto max-w-3xl w-full px-5 py-16 text-center">
          <StaggerContainer>
            <StaggerItem>
              <GaneshHeritageMotif className="w-12 h-12 mx-auto" />
              <h2 className="mt-2 font-marathi-display text-3xl sm:text-5xl heritage-gold-text">
                निमंत्रक व स्नेही परिवार
              </h2>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 border-y border-[#D4AF37]/30 py-8">
                <div>
                  <p className="font-marathi-sans text-xs tracking-[0.2em] text-[#E68A1E]">
                    {families.brideSide.heading}
                  </p>
                  <p className="mt-1 font-marathi-serif text-xl font-bold text-[#FAF3E4]">
                    {families.brideSide.familyName}
                  </p>
                  <div className="mt-3 space-y-1 font-marathi-sans text-sm text-[#FAF3E4]/85">
                    {families.brideSide.parents.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-marathi-sans text-xs tracking-[0.2em] text-[#E68A1E]">
                    {families.groomSide.heading}
                  </p>
                  <p className="mt-1 font-marathi-serif text-xl font-bold text-[#FAF3E4]">
                    {families.groomSide.familyName}
                  </p>
                  <div className="mt-3 space-y-1 font-marathi-sans text-sm text-[#FAF3E4]/85">
                    {families.groomSide.parents.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-8">
                <p className="font-marathi-sans text-xs tracking-[0.22em] text-[#E68A1E]">
                  विवाह स्थळ
                </p>
                <h3 className="mt-1.5 font-marathi-serif text-2xl sm:text-3xl font-semibold text-[#FAF3E4]">
                  {venue.name}
                </h3>
                <p className="mt-1 font-marathi-sans text-sm text-[#FAF3E4]/80">
                  {venue.address}
                </p>

                <a
                  href={venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E68A1E] px-7 py-3 text-sm font-marathi-sans font-semibold text-[#2C050A] shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Navigation className="h-4 w-4" />
                  <span>{venue.mapButtonLabel}</span>
                </a>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-10 border-t border-[#D4AF37]/25 pt-6">
                <WordReveal
                  text={`“${invitation.closingMessage}”`}
                  className="font-marathi-serif text-lg sm:text-2xl text-[#F6DF9B] leading-relaxed"
                />
                <p className="mt-3 font-marathi-sans text-xs sm:text-sm text-[#FAF3E4]/75">
                  {invitation.closingSignOff}
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>

        <div className="heritage-paithani-band relative z-20" aria-hidden="true" />
      </AnimatedSection>
    </div>
  );
}
