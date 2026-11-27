import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Calendar, ChevronDown, Clock, Heart, MapPin, Navigation } from 'lucide-react';
import {
  AnimatedSection,
  MarathiTextReveal,
  StaggerContainer,
  StaggerItem,
} from '../../components/AnimatedSection';
import { Countdown } from '../../components/Countdown';
import {
  FloatingParticles,
  RomanticFloralAccent,
} from '../../components/DecorativeElements';
import { EventTimeline } from '../../components/EventTimeline';
import {
  ImageReveal,
  OpeningCurtain,
  ParallaxPhoto,
} from '../../components/ImageReveal';
import { AksharaReveal, WordReveal } from '../../components/MarathiTypography';
import { StudioControls } from '../../components/StudioControls';
import './romantic.css';

const ROMANTIC_SECTIONS = [
  { id: 'romantic-opening', label: 'सुंदर सुरुवात' },
  { id: 'romantic-invitation', label: 'सस्नेह निमंत्रण' },
  { id: 'romantic-events', label: 'मंगल सोहळे' },
  { id: 'romantic-couple', label: 'प्रेमकथा' },
  { id: 'romantic-closing', label: 'आशीर्वाद' },
];

export default function RomanticTemplate({ data }) {
  const prefersReduced = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);
  const [activeReel, setActiveReel] = useState(0);
  const { couple, photos, invitation, weddingDate, venue, events, families } = data;

  const coupleReels = [
    {
      label: 'नवदांपत्य छायाचित्र',
      photo: photos.couple,
    },
    {
      label: 'सप्तपदी सोहळा',
      photo: photos.coupleCeremony,
    },
  ];

  return (
    <div className="romantic-canvas min-h-screen w-full overflow-x-clip relative selection:bg-[#C87A82]/25 selection:text-[#3D1E24]">
      <OpeningCurtain
        replayKey={replayKey}
        title={invitation.auspiciousInvocation}
        subtitle="प्रेम आणि मंगल बंध"
        theme="romantic"
      />
      <FloatingParticles variant="romantic" />
      <StudioControls
        sections={ROMANTIC_SECTIONS}
        theme="romantic"
        onReplay={() => setReplayKey((k) => k + 1)}
      />

      {/* =====================================================================
          SECTION 1: FULL-SCREEN CINEMATIC FILM STILL OPENING (Bride Portrait)
      ====================================================================== */}
      <section
        id="romantic-opening"
        className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden"
      >
        {/* Full-bleed Bride Portrait with Iris Reveal & Slow Cinema Scale */}
        <div className="absolute inset-0">
          <ImageReveal
            src={photos.bride.src}
            alt={photos.bride.alt}
            objectPosition="center 16%"
            aspectClass="h-full w-full"
            revealType="iris"
            immediate
            priority
            replayKey={replayKey}
          />
          {/* Lower-third plum/rose cinema gradient only so bride face remains luminous */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#291015] via-[#291015]/45 to-transparent"
          />
        </div>

        <div className="relative z-20 mx-auto max-w-3xl w-full px-5 pb-12 pt-28 text-center text-[#FDF4F5]">
          <StaggerContainer
            key={`rom-hero-${replayKey}`}
            immediate
            staggerDelay={0.14}
            delayChildren={0.95}
          >
            <StaggerItem yOffset={12}>
              <p className="font-marathi-sans text-xs tracking-[0.25em] text-[#F6C8B6]">
                {invitation.auspiciousInvocation}
              </p>
            </StaggerItem>

            <StaggerItem yOffset={14}>
              <p className="mt-2 font-marathi-serif text-base sm:text-xl text-[#FCE7DC]/95">
                {couple.bride.shortIntro}
              </p>
            </StaggerItem>

            <StaggerItem yOffset={16}>
              <p className="mt-3 font-marathi-sans text-xs tracking-[0.22em] text-[#F6C8B6]">
                {couple.bride.honorific}
              </p>
              <AksharaReveal
                key={`rom-name-${replayKey}`}
                text={couple.bride.firstName}
                as="h1"
                delay={1.25}
                immediate
                className="mt-1 font-marathi-serif text-5xl sm:text-6xl md:text-7xl font-bold text-[#FFF7F5] drop-shadow-md"
              />
              <p className="mt-2 font-marathi-sans text-xs sm:text-sm text-[#FCE7DC]/85 max-w-sm mx-auto">
                {couple.bride.subTitle}
              </p>
            </StaggerItem>

            <StaggerItem yOffset={8}>
              <a
                href="#romantic-invitation"
                className="mt-6 inline-flex flex-col items-center gap-1 text-xs font-marathi-sans text-[#F6C8B6] hover:text-white transition-colors"
              >
                <span>पुढील प्रवास पहा</span>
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
      </section>

      {/* =====================================================================
          SECTION 2: SUNSET INVITATION LETTER + HENNA VIGNETTE
      ====================================================================== */}
      <AnimatedSection
        id="romantic-invitation"
        className="relative min-h-[100svh] flex items-center px-5 py-20 sm:px-10"
      >
        <div className="relative z-20 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Arched Henna Photograph */}
          <div className="lg:col-span-5">
            <div className="romantic-arch-top overflow-hidden p-2 bg-white/80 border border-[#C87A82]/30 shadow-[0_24px_60px_rgba(158,79,89,0.18)] max-w-sm mx-auto">
              <ParallaxPhoto
                src={photos.mehndiDetail.src}
                alt={photos.mehndiDetail.alt}
                className="romantic-arch-top aspect-[3/4]"
                yShift={24}
              />
            </div>
          </div>

          {/* Right Invitation Letter */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <RomanticFloralAccent className="w-28 h-12 mx-auto lg:mx-0" />
            <p className="mt-1 font-marathi-sans text-xs tracking-[0.24em] text-[#9E4F59]">
              {invitation.tagline}
            </p>
            <h2 className="mt-2 font-marathi-serif text-4xl sm:text-5xl font-bold romantic-rosegold-text">
              {invitation.heading}
            </h2>

            <WordReveal
              text={invitation.message}
              className="mt-5 font-marathi-serif text-base sm:text-lg leading-relaxed text-[#542B32] max-w-xl mx-auto lg:mx-0"
            />

            {/* Unboxed Couple Pairing with Heart Seal */}
            <div className="my-8 flex flex-col sm:flex-row items-center gap-5 sm:gap-7 border-y border-[#C87A82]/25 py-6">
              <div className="flex-1 text-center lg:text-left">
                <h3 className="font-marathi-serif text-2xl sm:text-3xl font-semibold text-[#5C2931]">
                  {couple.bride.honorific} {couple.bride.firstName}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-marathi-sans text-[#7B4B52]">
                  {families.brideSide.parents[0]} व {families.brideSide.parents[1]} यांची कन्या
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F6C8B6] to-[#C87A82] text-white shadow-sm">
                <Heart className="h-4 w-4 fill-current" />
              </div>

              <div className="flex-1 text-center lg:text-right">
                <h3 className="font-marathi-serif text-2xl sm:text-3xl font-semibold text-[#5C2931]">
                  {couple.groom.honorific} {couple.groom.firstName}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-marathi-sans text-[#7B4B52]">
                  {families.groomSide.parents[0]} व {families.groomSide.parents[1]} यांचे सुपुत्र
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <Calendar className="h-4 w-4 shrink-0 text-[#C87A82]" />
                <span className="font-marathi-serif font-semibold text-[#3D1E24]">
                  {weddingDate.dateMarathi}
                </span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#C87A82]" />
                <span className="font-marathi-serif font-semibold text-[#3D1E24]">
                  {weddingDate.muhurtTime}
                </span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#C87A82]" />
                <span className="font-marathi-serif font-semibold text-[#3D1E24]">
                  {venue.name}
                </span>
              </div>
            </div>

            <div className="mt-8 max-w-md mx-auto lg:mx-0">
              <Countdown targetIso={weddingDate.iso} variant="romantic" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SECTION 3: FILM-CHAPTER CEREMONY SEQUENCE
      ====================================================================== */}
      <AnimatedSection
        id="romantic-events"
        className="relative min-h-[95svh] px-5 py-20 sm:px-10 bg-white/45"
      >
        <div className="relative z-20 mx-auto max-w-4xl">
          <MarathiTextReveal className="text-center mb-12 sm:mb-16">
            <RomanticFloralAccent className="w-28 h-12 mx-auto" />
            <p className="mt-1 font-marathi-sans text-xs tracking-[0.24em] text-[#9E4F59]">
              आनंदाचे सोहळे
            </p>
            <h2 className="mt-1.5 font-marathi-serif text-3xl sm:text-5xl font-bold romantic-rosegold-text">
              विवाह कार्यक्रम
            </h2>
          </MarathiTextReveal>

          <EventTimeline events={events} variant="romantic" />
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SECTION 4: INTERACTIVE CINEMATIC COUPLE & GROOM FILM REEL
      ====================================================================== */}
      <AnimatedSection
        id="romantic-couple"
        className="relative min-h-[100svh] px-5 py-20 sm:px-10 flex items-center"
      >
        <div className="relative z-20 mx-auto max-w-6xl w-full">
          <MarathiTextReveal className="text-center mb-12">
            <p className="font-marathi-sans text-xs tracking-[0.24em] text-[#9E4F59]">
              सात जन्माची साथ
            </p>
            <h2 className="mt-1.5 font-marathi-serif text-3xl sm:text-5xl font-bold romantic-rosegold-text">
              वर व सुंदर जोडी
            </h2>
          </MarathiTextReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Groom Portrait */}
            <div className="lg:col-span-5 text-center">
              <div className="mx-auto max-w-[290px] romantic-arch-top p-2 bg-white/80 border border-[#C87A82]/30 shadow-[0_20px_50px_rgba(158,79,89,0.18)]">
                <ImageReveal
                  src={photos.groom.src}
                  alt={photos.groom.alt}
                  objectPosition={photos.groom.objectPosition}
                  aspectClass="aspect-[3/4]"
                  revealType="iris"
                  className="romantic-arch-top"
                />
              </div>

              <MarathiTextReveal delay={0.12} className="mt-5">
                <p className="font-marathi-sans text-xs tracking-[0.2em] text-[#9E4F59]">
                  {couple.groom.honorific}
                </p>
                <h3 className="mt-1 font-marathi-serif text-3xl font-bold text-[#5C2931]">
                  {couple.groom.firstName}
                </h3>
                <p className="mt-1 font-marathi-sans text-xs sm:text-sm text-[#7B4B52] max-w-xs mx-auto">
                  {couple.groom.subTitle}
                </p>
              </MarathiTextReveal>
            </div>

            {/* Interactive Crossfade Film Reel for Couple */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-[30px] p-2 bg-white/85 border border-[#C87A82]/30 shadow-[0_26px_65px_rgba(158,79,89,0.22)]">
                <div className="relative aspect-[4/5] sm:aspect-[5/4] overflow-hidden rounded-[24px]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={coupleReels[activeReel].photo.src}
                      src={coupleReels[activeReel].photo.src}
                      alt={coupleReels[activeReel].photo.alt}
                      style={{
                        objectPosition: coupleReels[activeReel].photo.objectPosition,
                      }}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>

              {/* Subtle Reel Switcher Pills */}
              <div className="mt-4 flex items-center justify-center lg:justify-start gap-2.5">
                {coupleReels.map((reel, idx) => (
                  <button
                    key={reel.label}
                    type="button"
                    onClick={() => setActiveReel(idx)}
                    className={`rounded-full px-4 py-1.5 text-xs font-marathi-sans transition-all cursor-pointer border ${
                      activeReel === idx
                        ? 'bg-[#9E4F59] text-white border-[#9E4F59] shadow-sm'
                        : 'bg-white/75 text-[#6D2E3A] border-[#C87A82]/35 hover:bg-white'
                    }`}
                  >
                    {reel.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 text-center lg:text-left">
                <h3 className="font-marathi-serif text-2xl sm:text-3xl font-bold text-[#5C2931]">
                  {couple.togetherHeading}
                </h3>
                <WordReveal
                  text={couple.togetherMessage}
                  className="mt-2 font-marathi-serif text-base sm:text-lg leading-relaxed text-[#542B32]"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SECTION 5: FULL-SCREEN GOLDEN-HOUR SUNSET VENUE & FINALE
      ====================================================================== */}
      <AnimatedSection
        id="romantic-closing"
        className="relative min-h-[95svh] flex items-center justify-center px-5 py-20 overflow-hidden"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <ParallaxPhoto
            src={photos.venueSunset.src}
            alt=""
            className="h-full w-full"
            yShift={26}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2F1218] via-[#4A2029]/82 to-[#5C2931]/68" />
        </div>

        <div className="relative z-20 mx-auto max-w-3xl w-full text-center text-[#FDF4F5]">
          <StaggerContainer>
            <StaggerItem>
              <RomanticFloralAccent
                className="w-32 h-14 mx-auto"
                petalColor="#F6C8B6"
                leafColor="#D8B3B5"
              />
              <h2 className="mt-1 font-marathi-serif text-3xl sm:text-5xl font-bold text-[#FFF5F2]">
                सस्नेह निमंत्रक परिवार
              </h2>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 border-y border-[#F6C8B6]/30 py-8">
                <div>
                  <p className="font-marathi-sans text-xs tracking-[0.2em] text-[#F6C8B6]">
                    {families.brideSide.heading}
                  </p>
                  <p className="mt-1.5 font-marathi-serif text-xl font-semibold text-white">
                    {families.brideSide.familyName}
                  </p>
                  <div className="mt-3 space-y-1 font-marathi-sans text-sm text-[#FCE7DC]/90">
                    {families.brideSide.parents.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-marathi-sans text-xs tracking-[0.2em] text-[#F6C8B6]">
                    {families.groomSide.heading}
                  </p>
                  <p className="mt-1.5 font-marathi-serif text-xl font-semibold text-white">
                    {families.groomSide.familyName}
                  </p>
                  <div className="mt-3 space-y-1 font-marathi-sans text-sm text-[#FCE7DC]/90">
                    {families.groomSide.parents.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-8">
                <p className="font-marathi-sans text-xs tracking-[0.22em] text-[#F6C8B6]">
                  विवाह स्थळ व दिशादर्शन
                </p>
                <h3 className="mt-1.5 font-marathi-serif text-2xl sm:text-3xl font-semibold text-white">
                  {venue.name}
                </h3>
                <p className="mt-1 font-marathi-sans text-sm text-[#FCE7DC]/85">
                  {venue.hallDetail}, {venue.address}
                </p>

                <a
                  href={venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E69D9B] to-[#C87A82] px-7 py-3 text-sm font-marathi-sans font-semibold text-white shadow-[0_12px_28px_rgba(0,0,0,0.28)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Navigation className="h-4 w-4" />
                  <span>{venue.mapButtonLabel}</span>
                </a>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-10 border-t border-[#F6C8B6]/25 pt-6">
                <WordReveal
                  text={`“${invitation.closingBlessing}”`}
                  className="font-marathi-serif text-lg sm:text-2xl leading-relaxed text-[#FFF5F2]"
                />
                <p className="mt-3 font-marathi-sans text-xs sm:text-sm text-[#F6C8B6]">
                  {invitation.closingSignOff}
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </AnimatedSection>
    </div>
  );
}
