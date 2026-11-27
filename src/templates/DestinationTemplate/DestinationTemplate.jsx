import { useRef, useState } from 'react';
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
  BotanicalSprig,
  CeremonyEmblem,
  FloatingParticles,
  RomanticFloralAccent,
} from '../../components/DecorativeElements';
import { ImageReveal, ParallaxPhoto } from '../../components/ImageReveal';
import { AksharaReveal, WordReveal } from '../../components/MarathiTypography';
import { useAutoScroll } from '../../hooks/useAutoScroll';
import './destination.css';

const DESTINATION_SECTIONS = [
  { id: 'dest-opening', label: 'सिनेमॅटिक सुरुवात' },
  { id: 'dest-story', label: 'प्रेमकथा' },
  { id: 'dest-invitation', label: 'निमंत्रण' },
  { id: 'dest-celebrations', label: 'सोहळे' },
  { id: 'dest-venue', label: 'विवाह स्थळ' },
  { id: 'dest-gallery', label: 'सुंदर क्षण' },
];

const SECTION_IDS = DESTINATION_SECTIONS.map((s) => s.id);

export default function DestinationTemplate({ data }) {
  const prefersReduced = useReducedMotion();
  const audioControlRef = useRef(null);

  const [isCoverOpen, setIsCoverOpen] = useState(false);
  const [autoStarted, setAutoStarted] = useState(false);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);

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

  const handleOpen = async (withMusic = true) => {
    setIsCoverOpen(true);
    if (withMusic && audioControlRef.current) {
      await audioControlRef.current.playFromUserGesture();
    }
    setTimeout(() => {
      setAutoStarted(true);
    }, 1050);
  };

  const activeGalleryItem = photos.gallery[selectedPhotoIdx] || photos.gallery[0];

  return (
    <div className="destination-canvas min-h-screen w-full overflow-x-clip relative selection:bg-[#C98C90]/25 selection:text-[#382628]">
      <FloatingParticles variant="romantic" />

      <PresentationControls
        audioRef={audioControlRef}
        musicConfig={backgroundMusic}
        sections={DESTINATION_SECTIONS}
        currentIndex={currentIndex}
        isAutoScrollRunning={isAutoScrollRunning}
        onStopAutoScroll={stopAutoScroll}
        theme="destination"
      />

      {/* =====================================================================
          LUXURY RESORT OPENING COVER (Starts Flute/Santoor + Auto-Scroll)
      ====================================================================== */}
      <AnimatePresence>
        {!isCoverOpen && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'circle(0% at 50% 50%)' }
            }
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#F3ECE1] px-5 text-center overflow-hidden"
          >
            <img
              src={photos.destinationVenue.src}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FCF9F4]/85 via-[#F3ECE1]/80 to-[#F7D9CA]/85" />

            <div className="relative z-10 max-w-md w-full rounded-[32px] border border-[#C28E7E]/40 bg-[#FCF9F4]/88 backdrop-blur-md px-7 py-10 sm:px-10 sm:py-12 shadow-[0_28px_70px_rgba(92,50,54,0.16)]">
              <RomanticFloralAccent className="w-28 h-12 mx-auto" />
              <p className="mt-1 font-marathi-sans text-xs tracking-[0.25em] text-[#9E5E63]">
                {invitation.auspiciousInvocation}
              </p>

              <h1 className="mt-4 font-marathi-serif text-4xl sm:text-5xl font-semibold destination-rosegold-text">
                {couple.togetherHeading}
              </h1>
              <p className="mt-2 font-marathi-serif text-sm sm:text-base text-[#6E484B]">
                {weddingDate.dateMarathi} • {venue.city}
              </p>

              <button
                type="button"
                data-auto-open="true"
                onClick={() => handleOpen(true)}
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C98C90] to-[#C28E7E] px-8 py-3.5 text-sm sm:text-base font-marathi-sans font-medium text-white shadow-[0_14px_32px_rgba(201,140,144,0.38)] cursor-pointer transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" />
                <span>{invitation.openButtonLabel}</span>
              </button>

              <div className="mt-4">
                <button
                  type="button"
                  data-auto-open="true"
                  onClick={() => handleOpen(false)}
                  className="text-[11px] font-marathi-sans text-[#7E575A] underline underline-offset-4 hover:text-[#382628] cursor-pointer"
                >
                  संगीताशिवाय निमंत्रण उघडा
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          SCREEN 1: FULL-SCREEN CINEMATIC BRIDE OPENING
      ====================================================================== */}
      <section
        id="dest-opening"
        className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden"
      >
        <div className="absolute inset-0">
          <ImageReveal
            src={photos.bride.src}
            alt={photos.bride.alt}
            objectPosition={photos.bride.objectPosition}
            aspectClass="h-full w-full"
            revealType="iris"
            immediate
            priority
            replayKey={isCoverOpen ? 1 : 0}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#2E1B1D] via-[#2E1B1D]/35 to-transparent"
          />
        </div>

        <div className="relative z-20 mx-auto max-w-4xl w-full px-5 pb-12 pt-28 text-center text-[#FCF9F4]">
          <StaggerContainer
            key={`dest-hero-${isCoverOpen}`}
            immediate
            staggerDelay={0.14}
            delayChildren={0.25}
          >
            <StaggerItem>
              <RomanticFloralAccent
                className="w-28 h-12 mx-auto"
                petalColor="#F7D9CA"
                leafColor="#D9C6B8"
              />
            </StaggerItem>

            <StaggerItem>
              <p className="mt-1 font-marathi-serif text-base sm:text-xl text-[#F7D9CA]">
                {couple.bride.shortIntro}
              </p>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-3 font-marathi-sans text-xs tracking-[0.24em] text-[#E8DFD1]">
                {couple.bride.honorific}
              </p>
              <AksharaReveal
                key={`dest-bride-${isCoverOpen}`}
                text={couple.bride.firstName}
                as="h1"
                immediate
                delay={0.45}
                className="mt-1 font-marathi-serif text-5xl sm:text-6xl md:text-7xl font-bold text-[#FCF9F4]"
              />
              <p className="mt-2 font-marathi-sans text-xs sm:text-sm text-[#F3ECE1]/90 max-w-sm mx-auto">
                {couple.bride.familyLine}
              </p>
            </StaggerItem>

            <StaggerItem>
              <a
                href="#dest-story"
                className="mt-6 inline-flex flex-col items-center gap-1 text-xs font-marathi-sans text-[#F7D9CA] hover:text-white"
              >
                <span>आमची गोष्ट पहा</span>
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
          SCREEN 2: COUPLE STORY (Overlapping Editorial Photographs)
      ====================================================================== */}
      <AnimatedSection
        id="dest-story"
        className="relative min-h-[100svh] flex items-center px-5 py-20 sm:px-10 bg-[#FCF9F4]"
      >
        <div className="relative z-20 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Overlapping Photographs Composition */}
          <div className="lg:col-span-7 relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8 overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(56,38,40,0.14)]">
                <ParallaxPhoto
                  src={photos.coupleHero.src}
                  alt={photos.coupleHero.alt}
                  objectPosition={photos.coupleHero.objectPosition}
                  className="aspect-[3/4]"
                  yShift={26}
                />
              </div>
              <div className="col-span-4 -ml-8 mb-6 z-10 overflow-hidden rounded-2xl border-4 border-[#FCF9F4] shadow-[0_20px_50px_rgba(56,38,40,0.18)]">
                <ImageReveal
                  src={photos.groom.src}
                  alt={photos.groom.alt}
                  objectPosition={photos.groom.objectPosition}
                  aspectClass="aspect-[3/4]"
                  revealType="editorial"
                />
              </div>
            </div>
          </div>

          {/* Editorial Couple Story Text */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <BotanicalSprig className="w-24 h-10 mx-auto lg:mx-0" color="#C28E7E" accent="#C98C90" />
            <p className="mt-2 font-marathi-sans text-xs tracking-[0.24em] text-[#9E5E63]">
              प्रेम आणि सहजीवन
            </p>
            <h2 className="mt-2 font-marathi-serif text-4xl sm:text-5xl font-semibold destination-rosegold-text">
              {couple.togetherHeading}
            </h2>

            <WordReveal
              text={couple.storyParagraph}
              className="mt-5 font-marathi-serif text-lg leading-relaxed text-[#4E3538]"
            />

            <div className="mt-7 border-t border-[#C28E7E]/30 pt-5 space-y-2 text-sm font-marathi-sans text-[#6E484B]">
              <p>
                <span className="font-semibold text-[#382628]">{couple.bride.fullName}</span>
                {' '}— {couple.bride.familyLine}
              </p>
              <p>
                <span className="font-semibold text-[#382628]">{couple.groom.fullName}</span>
                {' '}— {couple.groom.familyLine}
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SCREEN 3: WEDDING INVITATION (Champagne Editorial Letter)
      ====================================================================== */}
      <AnimatedSection
        id="dest-invitation"
        className="destination-champagne relative min-h-[95svh] flex items-center px-5 py-20 sm:px-10"
      >
        <div className="relative z-20 mx-auto max-w-3xl w-full text-center">
          <RomanticFloralAccent className="w-28 h-12 mx-auto" />
          <p className="mt-2 font-marathi-sans text-xs tracking-[0.25em] text-[#9E5E63]">
            {invitation.auspiciousInvocation}
          </p>
          <h2 className="mt-3 font-marathi-serif text-4xl sm:text-5xl font-semibold destination-rosegold-text">
            {invitation.heading}
          </h2>

          <WordReveal
            text={invitation.message}
            className="mt-6 font-marathi-serif text-lg sm:text-xl leading-relaxed text-[#492F32] max-w-2xl mx-auto"
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[#C28E7E]/30 py-7 text-center">
            <div>
              <p className="font-marathi-sans text-xs tracking-[0.2em] text-[#9E5E63]">
                {families.brideSide.heading}
              </p>
              <div className="mt-2 space-y-1 font-marathi-serif text-lg text-[#382628]">
                {families.brideSide.parents.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div>
              <p className="font-marathi-sans text-xs tracking-[0.2em] text-[#9E5E63]">
                {families.groomSide.heading}
              </p>
              <div className="mt-2 space-y-1 font-marathi-serif text-lg text-[#382628]">
                {families.groomSide.parents.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Countdown targetIso={weddingDate.iso} variant="romantic" />
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SCREEN 4: WEDDING CELEBRATIONS (Editorial 2x2 Layout)
      ====================================================================== */}
      <AnimatedSection
        id="dest-celebrations"
        className="destination-beige relative min-h-[100svh] flex items-center px-5 py-20 sm:px-10"
      >
        <div className="relative z-20 mx-auto max-w-5xl w-full">
          <MarathiTextReveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#C28E7E]/35 pb-6 mb-10">
            <div>
              <p className="font-marathi-sans text-xs tracking-[0.24em] text-[#9E5E63]">
                समारंभांचे वेळापत्रक
              </p>
              <h2 className="mt-1.5 font-marathi-serif text-3xl sm:text-5xl font-semibold text-[#382628]">
                मंगल सोहळे
              </h2>
            </div>
            <p className="font-marathi-sans text-xs sm:text-sm text-[#6E484B]">
              {weddingDate.dateMarathi} • {venue.city}
            </p>
          </MarathiTextReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {events.map((ev, idx) => (
              <motion.article
                key={ev.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: prefersReduced ? 0 : idx * 0.1 }}
                className="border-b border-[#C28E7E]/30 pb-6 flex gap-4 items-start"
              >
                <div className="flex flex-col items-center shrink-0 pt-1">
                  <span className="font-editorial-serif text-2xl text-[#C28E7E]">
                    {ev.numberMarathi}
                  </span>
                  <span className="mt-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#FCF9F4] text-[#9E5E63] border border-[#C28E7E]/35">
                    <CeremonyEmblem id={ev.id} className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <span className="font-marathi-sans text-[11px] tracking-[0.2em] text-[#9E5E63]">
                    {ev.accentTag}
                  </span>
                  <h3 className="mt-0.5 font-marathi-serif text-2xl font-semibold text-[#382628]">
                    {ev.title}
                  </h3>
                  <p className="mt-1 font-marathi-sans text-xs sm:text-sm text-[#6E484B]">
                    {ev.subtitle}
                  </p>
                  <div className="mt-3 space-y-1 text-xs sm:text-sm font-marathi-sans text-[#4E3538]">
                    <p className="font-medium text-[#382628]">
                      {ev.date} • {ev.time}
                    </p>
                    <p className="text-[#6E484B]">{ev.venue}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SCREEN 5: FULL-SCREEN WEDDING DESTINATION VENUE
      ====================================================================== */}
      <AnimatedSection
        id="dest-venue"
        className="relative min-h-[100svh] flex items-center justify-center px-5 py-20 overflow-hidden"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <ParallaxPhoto
            src={photos.destinationVenue.src}
            alt={photos.destinationVenue.alt}
            className="h-full w-full"
            yShift={28}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#281618]/92 via-[#382628]/65 to-[#382628]/50" />
        </div>

        <div className="relative z-20 mx-auto max-w-2xl w-full text-center text-[#FCF9F4]">
          <StaggerContainer>
            <StaggerItem>
              <p className="font-marathi-sans text-xs tracking-[0.28em] text-[#F7D9CA]">
                डेस्टिनेशन विवाह स्थळ
              </p>
              <h2 className="mt-2 font-marathi-serif text-3xl sm:text-5xl font-bold text-white">
                {venue.name}
              </h2>
              <p className="mt-2 font-marathi-serif text-base sm:text-lg text-[#F3ECE1]/90">
                {venue.resortDetail}
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 border-y border-[#F7D9CA]/30 py-6 text-sm">
                <div>
                  <Calendar className="h-4 w-4 mx-auto text-[#F7D9CA]" />
                  <p className="mt-1.5 font-marathi-serif font-semibold">
                    {weddingDate.dateMarathi}
                  </p>
                  <p className="text-xs font-marathi-sans text-[#E8DFD1]">
                    {weddingDate.dayMarathi}
                  </p>
                </div>

                <div>
                  <Clock className="h-4 w-4 mx-auto text-[#F7D9CA]" />
                  <p className="mt-1.5 font-marathi-serif font-semibold">
                    {weddingDate.muhurtTime}
                  </p>
                  <p className="text-xs font-marathi-sans text-[#E8DFD1]">
                    {weddingDate.muhurtLabel}
                  </p>
                </div>

                <div>
                  <MapPin className="h-4 w-4 mx-auto text-[#F7D9CA]" />
                  <p className="mt-1.5 font-marathi-serif font-semibold">
                    {venue.city}
                  </p>
                  <p className="text-xs font-marathi-sans text-[#E8DFD1]">
                    {venue.address}
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <a
                href={venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E4B8A8] to-[#C98C90] px-7 py-3.5 text-sm font-marathi-sans font-semibold text-[#2E1B1D] shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <Navigation className="h-4 w-4" />
                <span>{venue.mapButtonLabel}</span>
              </a>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SCREEN 6: FINAL COUPLE GALLERY & THANK YOU SCREEN
      ====================================================================== */}
      <AnimatedSection
        id="dest-gallery"
        className="relative min-h-[100svh] flex items-center px-5 py-20 sm:px-10 bg-[#FCF9F4]"
      >
        <div className="relative z-20 mx-auto max-w-5xl w-full">
          <MarathiTextReveal className="text-center mb-10">
            <RomanticFloralAccent className="w-28 h-12 mx-auto" />
            <p className="mt-1 font-marathi-sans text-xs tracking-[0.24em] text-[#9E5E63]">
              आठवणींचा अल्बम
            </p>
            <h2 className="mt-1.5 font-marathi-serif text-3xl sm:text-5xl font-semibold destination-rosegold-text">
              स्नेह व सुंदर क्षण
            </h2>
          </MarathiTextReveal>

          {/* Featured Active Gallery Portrait with Smooth Crossfade */}
          <div className="mx-auto max-w-3xl">
            <div className="relative aspect-[4/5] sm:aspect-[16/10] overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(56,38,40,0.16)] bg-[#E8DFD1]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeGalleryItem.src}
                  src={activeGalleryItem.src}
                  alt={activeGalleryItem.caption}
                  style={{ objectPosition: activeGalleryItem.objectPosition }}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <p className="mt-3 text-center font-marathi-serif text-sm sm:text-base text-[#6E484B] italic">
              {activeGalleryItem.caption}
            </p>

            {/* Thumbnail Strip */}
            <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-4 max-w-xl mx-auto">
              {photos.gallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    stopAutoScroll();
                    setSelectedPhotoIdx(idx);
                  }}
                  aria-label={item.caption}
                  className={`relative aspect-square overflow-hidden rounded-xl transition-all cursor-pointer ${
                    idx === selectedPhotoIdx
                      ? 'ring-2 ring-[#C98C90] ring-offset-2 ring-offset-[#FCF9F4] scale-[1.03]'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    style={{ objectPosition: item.objectPosition }}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Closing Thank-You Message */}
          <div className="mt-12 border-t border-[#C28E7E]/30 pt-8 text-center max-w-2xl mx-auto">
            <WordReveal
              text={`“${invitation.closingThankYou}”`}
              className="font-marathi-serif text-lg sm:text-xl leading-relaxed text-[#382628]"
            />
            <p className="mt-3 font-marathi-sans text-xs sm:text-sm text-[#9E5E63]">
              {invitation.closingSignOff}
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
