import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, ChevronDown, Clock, MapPin, Navigation } from 'lucide-react';
import {
  AnimatedSection,
  MarathiTextReveal,
  StaggerContainer,
  StaggerItem,
} from '../../components/AnimatedSection';
import { Countdown } from '../../components/Countdown';
import {
  AnimatedOrnamentDivider,
  FloatingParticles,
  RoyalCornerOrnament,
  RoyalShubhCrest,
  ToranGarland,
} from '../../components/DecorativeElements';
import { EventTimeline } from '../../components/EventTimeline';
import {
  ImageReveal,
  OpeningCurtain,
  ParallaxPhoto,
} from '../../components/ImageReveal';
import { AksharaReveal, WordReveal } from '../../components/MarathiTypography';
import { StudioControls } from '../../components/StudioControls';
import './royal.css';

const ROYAL_SECTIONS = [
  { id: 'royal-opening', label: 'वधू अनावरण' },
  { id: 'royal-invitation', label: 'सस्नेह निमंत्रण' },
  { id: 'royal-events', label: 'विवाह सोहळे' },
  { id: 'royal-couple', label: 'वर व नवदांपत्य' },
  { id: 'royal-closing', label: 'परिवार व स्थळ' },
];

export default function RoyalTemplate({ data }) {
  const prefersReduced = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);
  const { couple, photos, invitation, weddingDate, venue, events, families } = data;

  return (
    <div className="royal-canvas min-h-screen w-full overflow-x-clip relative selection:bg-[#D4AF37]/30 selection:text-[#FAF3E4]">
      <OpeningCurtain
        replayKey={replayKey}
        title={invitation.auspiciousInvocation}
        subtitle={invitation.tagline}
        theme="royal"
      />
      <FloatingParticles variant="royal" />
      <StudioControls
        sections={ROYAL_SECTIONS}
        theme="royal"
        onReplay={() => setReplayKey((k) => k + 1)}
      />

      {/* =====================================================================
          SECTION 1: FULL-SCREEN PALACE & BRIDE REVEAL
      ====================================================================== */}
      <section
        id="royal-opening"
        className="relative min-h-[100svh] flex flex-col items-center justify-center px-4 pt-20 pb-12 overflow-hidden"
      >
        {/* Atmospheric Heritage Palace Background */}
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={photos.venuePalace.src}
            alt=""
            className="h-full w-full object-cover opacity-20 mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#24040A]/90 via-[#3B0912]/78 to-[#2B060D]" />
        </div>

        <div className="relative z-20 w-full max-w-2xl mx-auto text-center">
          <StaggerContainer
            key={`hero-copy-${replayKey}`}
            immediate
            staggerDelay={0.14}
            delayChildren={0.85}
          >
            <StaggerItem yOffset={10}>
              <p className="font-marathi-serif text-xs sm:text-sm tracking-[0.25em] text-[#F6DF9B]">
                {invitation.auspiciousInvocation}
              </p>
            </StaggerItem>

            <StaggerItem yOffset={12}>
              <ToranGarland className="w-56 sm:w-72 mx-auto mt-1" />
            </StaggerItem>

            <StaggerItem yOffset={14}>
              <p className="mt-2 font-marathi-serif text-sm sm:text-base text-[#FAF3E4]/90 italic">
                {couple.bride.shortIntro}
              </p>
            </StaggerItem>

            {/* Bride Portrait inside Royal Peshwai Arch */}
            <StaggerItem yOffset={18}>
              <div className="relative mx-auto mt-5 w-full max-w-[270px] sm:max-w-[325px]">
                <RoyalCornerOrnament
                  color="#D4AF37"
                  className="hidden sm:block absolute -top-5 -left-6 h-10 w-10 opacity-75"
                />
                <RoyalCornerOrnament
                  color="#D4AF37"
                  className="hidden sm:block absolute -top-5 -right-6 h-10 w-10 rotate-90 opacity-75"
                />
                <div className="royal-arch-frame p-2 border border-[#D4AF37]/75 bg-gradient-to-b from-[#D4AF37]/25 via-[#2B060D] to-[#D4AF37]/15 shadow-[0_26px_70px_rgba(0,0,0,0.65)]">
                  <ImageReveal
                    src={photos.bride.src}
                    alt={photos.bride.alt}
                    objectPosition={photos.bride.objectPosition}
                    aspectClass="aspect-[3/4]"
                    revealType="curtain"
                    curtainColor="#3E0A14"
                    immediate
                    priority
                    replayKey={replayKey}
                    className="royal-arch-frame"
                  />
                </div>
              </div>
            </StaggerItem>

            <StaggerItem yOffset={14}>
              <p className="mt-6 font-marathi-sans text-xs tracking-[0.24em] text-[#E7C873]">
                {couple.bride.honorific}
              </p>
              <AksharaReveal
                key={`bride-name-${replayKey}`}
                text={couple.bride.firstName}
                as="h1"
                delay={1.25}
                immediate
                className="mt-1 font-marathi-display text-5xl sm:text-6xl leading-tight royal-gold-gradient-text"
              />
              <p className="mt-2 font-marathi-sans text-xs sm:text-sm text-[#FAF3E4]/85 max-w-sm mx-auto">
                {couple.bride.subTitle}
              </p>
            </StaggerItem>

            <StaggerItem yOffset={8}>
              <a
                href="#royal-invitation"
                className="mt-6 inline-flex flex-col items-center gap-1 text-[11px] font-marathi-sans text-[#F6DF9B]/85 hover:text-[#F6DF9B] transition-colors"
              >
                <span>निमंत्रण पान उघडा</span>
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
          SECTION 2: SPLIT HERITAGE FOLIO (Warm Ivory Patrika + Palace Arch)
      ====================================================================== */}
      <AnimatedSection
        id="royal-invitation"
        className="royal-ivory-band relative min-h-[100svh] flex items-center px-5 py-16 sm:px-10 sm:py-24"
      >
        <div className="relative z-20 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left / Top Heritage Architecture Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="royal-arch-frame overflow-hidden border border-[#A87C22]/55 p-2 bg-[#FAF3E4] shadow-[0_24px_60px_rgba(43,6,13,0.18)] max-w-sm mx-auto">
              <ParallaxPhoto
                src={photos.venueHeritage.src}
                alt={photos.venueHeritage.alt}
                className="royal-arch-frame aspect-[3/4]"
                yShift={24}
              />
            </div>
            <div className="mt-3 text-center font-marathi-sans text-xs tracking-widest text-[#7E1F2D]">
              {weddingDate.dateMarathi} • {venue.city}
            </div>
          </div>

          {/* Right: Classic Patrika Calligraphy & Lineage */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <RoyalShubhCrest
              color="#A87C22"
              className="w-16 h-13 mx-auto lg:mx-0"
            />
            <p className="mt-2 font-marathi-sans text-xs tracking-[0.24em] text-[#8B1D2C] font-semibold">
              {invitation.tagline}
            </p>
            <h2 className="mt-2 font-marathi-display text-4xl sm:text-5xl text-[#3B0912]">
              {invitation.heading}
            </h2>

            <WordReveal
              text={invitation.message}
              className="mt-5 font-marathi-serif text-base sm:text-lg leading-relaxed text-[#4E1A22] max-w-xl mx-auto lg:mx-0"
            />

            <AnimatedOrnamentDivider
              color="#A87C22"
              className="w-48 h-7 my-6 mx-auto lg:mx-0"
            />

            {/* Unboxed Ceremonial Couple Pairing */}
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4 py-2">
              <div>
                <span className="text-[11px] font-marathi-sans tracking-widest text-[#8B1D2C]">
                  वधू
                </span>
                <h3 className="mt-0.5 font-marathi-serif text-2xl sm:text-3xl font-bold text-[#3B0912]">
                  {couple.bride.honorific} {couple.bride.firstName}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-marathi-sans text-[#61272E]">
                  {families.brideSide.parents[0]} व {families.brideSide.parents[1]} यांची सुकन्या
                </p>
              </div>

              <span className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A87C22]/55 bg-[#3B0912] font-marathi-serif text-xs text-[#F6DF9B]">
                शुभ
              </span>

              <div>
                <span className="text-[11px] font-marathi-sans tracking-widest text-[#8B1D2C]">
                  वर
                </span>
                <h3 className="mt-0.5 font-marathi-serif text-2xl sm:text-3xl font-bold text-[#3B0912]">
                  {couple.groom.honorific} {couple.groom.firstName}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-marathi-sans text-[#61272E]">
                  {families.groomSide.parents[0]} व {families.groomSide.parents[1]} यांचे सुपुत्र
                </p>
              </div>
            </div>

            {/* Date / Time / Venue Strip */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#A87C22]/25 pt-5 text-sm">
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <Calendar className="h-4 w-4 shrink-0 text-[#8B1D2C]" />
                <div className="text-left">
                  <p className="font-marathi-serif font-bold text-[#3B0912]">
                    {weddingDate.dateMarathi}
                  </p>
                  <p className="text-xs font-marathi-sans text-[#6B333A]">
                    {weddingDate.dayMarathi}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#8B1D2C]" />
                <div className="text-left">
                  <p className="font-marathi-serif font-bold text-[#3B0912]">
                    {weddingDate.muhurtTime}
                  </p>
                  <p className="text-xs font-marathi-sans text-[#6B333A]">
                    {weddingDate.muhurtLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#8B1D2C]" />
                <div className="text-left">
                  <p className="font-marathi-serif font-bold text-[#3B0912]">
                    {venue.name}
                  </p>
                  <p className="text-xs font-marathi-sans text-[#6B333A]">
                    {venue.city}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 max-w-md mx-auto lg:mx-0">
              <Countdown targetIso={weddingDate.iso} variant="royal" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SECTION 3: ROYAL CEREMONY SCROLL + RITUAL PHOTOGRAPHY INTERLUDE
      ====================================================================== */}
      <AnimatedSection
        id="royal-events"
        className="relative min-h-[100svh] px-5 py-20 sm:px-10 sm:py-24 bg-[#2B060D]"
      >
        <div className="relative z-20 mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <MarathiTextReveal className="lg:col-span-7 text-center lg:text-left">
              <p className="font-marathi-sans text-xs tracking-[0.25em] text-[#E7C873]">
                मंगल कार्यक्रम वेळापत्रक
              </p>
              <h2 className="mt-2 font-marathi-display text-4xl sm:text-5xl royal-gold-gradient-text">
                शुभविवाह सोहळे
              </h2>
              <p className="mt-3 font-marathi-serif text-base text-[#FAF3E4]/80 max-w-lg mx-auto lg:mx-0">
                हळदीच्या पिवळ्या रंगापासून ते सप्तपदीच्या पावन सोहळ्यापर्यंत प्रत्येक मंगल क्षणी आपली स्नेहपूर्ण उपस्थिती अपेक्षित आहे.
              </p>
            </MarathiTextReveal>

            {/* Editorial Ritual Hands & Mehndi Accent */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3 max-w-md mx-auto w-full">
              <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/40">
                <ImageReveal
                  src={photos.ritualAccent.src}
                  alt={photos.ritualAccent.alt}
                  aspectClass="aspect-[4/3]"
                  revealType="cinematic"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/40 translate-y-3">
                <ImageReveal
                  src={photos.brideMehndi.src}
                  alt={photos.brideMehndi.alt}
                  aspectClass="aspect-[4/3]"
                  revealType="cinematic"
                />
              </div>
            </div>
          </div>

          <EventTimeline events={events} variant="royal" />
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SECTION 4: GROOM & COUPLE ROYAL PORTRAIT GALLERY
      ====================================================================== */}
      <AnimatedSection
        id="royal-couple"
        className="royal-ivory-band relative min-h-[100svh] px-5 py-20 sm:px-10 sm:py-24 flex items-center"
      >
        <div className="relative z-20 mx-auto max-w-6xl w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Groom Portrait Arch */}
            <div className="lg:col-span-5 text-center">
              <div className="mx-auto max-w-[290px] royal-arch-frame p-2 border border-[#A87C22]/60 bg-[#FAF3E4] shadow-[0_22px_55px_rgba(43,6,13,0.18)]">
                <ImageReveal
                  src={photos.groom.src}
                  alt={photos.groom.alt}
                  objectPosition={photos.groom.objectPosition}
                  aspectClass="aspect-[3/4]"
                  revealType="cinematic"
                  className="royal-arch-frame"
                />
              </div>
              <MarathiTextReveal delay={0.12} className="mt-5">
                <p className="font-marathi-sans text-xs tracking-[0.22em] text-[#8B1D2C]">
                  {couple.groom.honorific}
                </p>
                <h3 className="mt-1 font-marathi-display text-3xl text-[#3B0912]">
                  {couple.groom.firstName}
                </h3>
                <p className="mt-1 font-marathi-sans text-xs sm:text-sm text-[#61272E] max-w-xs mx-auto">
                  {couple.groom.subTitle}
                </p>
              </MarathiTextReveal>
            </div>

            {/* Layered Couple Ceremonial Feature */}
            <div className="lg:col-span-7">
              <div className="relative">
                <div className="overflow-hidden rounded-3xl border border-[#A87C22]/55 p-2 bg-[#FAF3E4] shadow-[0_28px_65px_rgba(43,6,13,0.2)]">
                  <ImageReveal
                    src={photos.coupleCeremony.src}
                    alt={photos.coupleCeremony.alt}
                    objectPosition={photos.coupleCeremony.objectPosition}
                    aspectClass="aspect-[4/5] sm:aspect-[5/4]"
                    revealType="curtain"
                    curtainColor="#3B0912"
                    className="rounded-2xl"
                  />
                </div>

                {/* Inset Mandap Detail */}
                <div className="hidden sm:block absolute -bottom-6 -right-4 w-44 overflow-hidden rounded-2xl border-2 border-[#FAF3E4] shadow-xl">
                  <ImageReveal
                    src={photos.coupleMandap.src}
                    alt={photos.coupleMandap.alt}
                    aspectClass="aspect-[4/3]"
                    revealType="cinematic"
                  />
                </div>
              </div>

              <div className="mt-8 text-center lg:text-left">
                <p className="font-marathi-sans text-xs tracking-[0.22em] text-[#8B1D2C]">
                  सप्तपदीची पावन गाठ
                </p>
                <h3 className="mt-1.5 font-marathi-display text-3xl sm:text-4xl text-[#3B0912]">
                  {couple.togetherHeading}
                </h3>
                <WordReveal
                  text={couple.togetherMessage}
                  className="mt-2.5 font-marathi-serif text-base sm:text-lg leading-relaxed text-[#4E1A22] max-w-xl mx-auto lg:mx-0"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SECTION 5: FULL-SCREEN PALACE CLOSING & FAMILY BLESSINGS
      ====================================================================== */}
      <AnimatedSection
        id="royal-closing"
        className="relative min-h-[95svh] flex items-center justify-center px-5 py-20 overflow-hidden"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <ParallaxPhoto
            src={photos.venuePalace.src}
            alt=""
            className="h-full w-full"
            yShift={26}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E0308] via-[#2B060D]/88 to-[#2B060D]/75" />
        </div>

        <div className="relative z-20 mx-auto max-w-3xl w-full text-center">
          <StaggerContainer>
            <StaggerItem>
              <RoyalShubhCrest color="#D4AF37" className="w-16 h-14 mx-auto" />
              <h2 className="mt-2 font-marathi-display text-3xl sm:text-5xl royal-gold-gradient-text">
                निमंत्रक परिवार
              </h2>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-8 border-y border-[#D4AF37]/30 py-8">
                <div>
                  <p className="font-marathi-sans text-xs tracking-[0.2em] text-[#E7C873]">
                    {families.brideSide.heading}
                  </p>
                  <p className="mt-1.5 font-marathi-serif text-xl font-bold text-[#FAF3E4]">
                    {families.brideSide.familyName}
                  </p>
                  <div className="mt-3 space-y-1 font-marathi-sans text-sm text-[#FAF3E4]/85">
                    {families.brideSide.parents.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-marathi-sans text-xs tracking-[0.2em] text-[#E7C873]">
                    {families.groomSide.heading}
                  </p>
                  <p className="mt-1.5 font-marathi-serif text-xl font-bold text-[#FAF3E4]">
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
                <p className="font-marathi-sans text-xs tracking-[0.24em] text-[#E7C873]">
                  विवाह स्थळ
                </p>
                <h3 className="mt-1.5 font-marathi-serif text-2xl sm:text-3xl font-semibold text-[#FAF3E4]">
                  {venue.name}
                </h3>
                <p className="mt-1 font-marathi-sans text-sm text-[#FAF3E4]/80">
                  {venue.hallDetail}, {venue.address}
                </p>

                <a
                  href={venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C86B] px-7 py-3 text-sm font-marathi-sans font-semibold text-[#2B060D] shadow-[0_12px_30px_rgba(212,175,55,0.3)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Navigation className="h-4 w-4" />
                  <span>{venue.mapButtonLabel}</span>
                </a>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-10 pt-6 border-t border-[#D4AF37]/25">
                <WordReveal
                  text={`“${invitation.closingBlessing}”`}
                  className="font-marathi-serif text-lg sm:text-2xl text-[#F6DF9B] leading-relaxed"
                />
                <p className="mt-3 font-marathi-sans text-xs sm:text-sm text-[#FAF3E4]/75">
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
