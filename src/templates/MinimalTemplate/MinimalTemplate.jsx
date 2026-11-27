import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, MapPin, Navigation } from 'lucide-react';
import {
  AnimatedSection,
  MarathiTextReveal,
  StaggerContainer,
  StaggerItem,
} from '../../components/AnimatedSection';
import { Countdown } from '../../components/Countdown';
import {
  BotanicalSprig,
  FloatingParticles,
} from '../../components/DecorativeElements';
import { EventTimeline } from '../../components/EventTimeline';
import {
  ImageReveal,
  OpeningCurtain,
  ParallaxPhoto,
} from '../../components/ImageReveal';
import { AksharaReveal, WordReveal } from '../../components/MarathiTypography';
import { StudioControls } from '../../components/StudioControls';
import './minimal.css';

const MINIMAL_SECTIONS = [
  { id: 'minimal-opening', label: 'मुखपृष्ठ' },
  { id: 'minimal-invitation', label: 'सस्नेह निमंत्रण' },
  { id: 'minimal-events', label: 'सोहळे' },
  { id: 'minimal-couple', label: 'वर व नवदांपत्य' },
  { id: 'minimal-closing', label: 'कुटुंबीय व स्थळ' },
];

export default function MinimalTemplate({ data }) {
  const prefersReduced = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);
  const { couple, photos, invitation, weddingDate, venue, events, families } = data;

  return (
    <div className="minimal-canvas min-h-screen w-full overflow-x-clip relative selection:bg-[#4F6352]/20 selection:text-[#1E211D]">
      <OpeningCurtain
        replayKey={replayKey}
        title={invitation.auspiciousInvocation}
        subtitle="विशेष विवाह अंक"
        theme="minimal"
      />
      <FloatingParticles variant="minimal" />
      <StudioControls
        sections={MINIMAL_SECTIONS}
        theme="minimal"
        onReplay={() => setReplayKey((k) => k + 1)}
      />

      {/* =====================================================================
          SECTION 1: FULL-BLEED LUXURY EDITORIAL MAGAZINE COVER
      ====================================================================== */}
      <section
        id="minimal-opening"
        className="relative min-h-[100svh] grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        {/* Full-Bleed Editorial Bride Photograph (Top on Mobile, Right 7 cols on Desktop) */}
        <div className="lg:col-span-7 lg:order-2 relative min-h-[58svh] lg:min-h-[100svh]">
          <ImageReveal
            src={photos.brideEditorial.src}
            alt={photos.brideEditorial.alt}
            objectPosition={photos.brideEditorial.objectPosition}
            aspectClass="h-full w-full min-h-[58svh] lg:min-h-[100svh]"
            revealType="editorial"
            immediate
            priority
            replayKey={replayKey}
          />
          {/* Subtle feather fade on mobile bottom only so text sits cleanly below face */}
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FAF8F3] to-transparent"
          />
        </div>

        {/* Asymmetric Typographic Cover Column (Left 5 cols on Desktop, Clean Ivory below photo on Mobile) */}
        <div className="lg:col-span-5 lg:order-1 flex flex-col justify-between px-6 py-10 sm:px-12 lg:py-20 bg-[#FAF8F3]">
          <div className="hidden lg:flex items-center gap-3 text-xs font-marathi-sans tracking-[0.22em] text-[#4F6352] pt-6">
            <span>{weddingDate.shortDate}</span>
            <span className="h-px w-10 bg-[#B89B6A]" />
            <span>{venue.city}</span>
          </div>

          <StaggerContainer
            key={`min-hero-${replayKey}`}
            immediate
            staggerDelay={0.14}
            delayChildren={0.85}
            className="my-auto text-center lg:text-left"
          >
            <StaggerItem>
              <BotanicalSprig className="w-24 h-10 mx-auto lg:mx-0" />
            </StaggerItem>

            <StaggerItem>
              <p className="mt-3 font-marathi-serif text-base sm:text-lg text-[#586055]">
                {couple.bride.shortIntro}
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-4 lg:border-l border-[#B89B6A] lg:pl-6">
                <p className="font-marathi-sans text-xs tracking-[0.22em] text-[#4F6352]">
                  {couple.bride.honorific}
                </p>
                <AksharaReveal
                  key={`min-name-${replayKey}`}
                  text={couple.bride.firstName}
                  as="h1"
                  delay={1.15}
                  immediate
                  className="mt-1 font-marathi-serif text-5xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-[#1E211D]"
                />
              </div>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-4 font-marathi-sans text-sm leading-relaxed text-[#4A5046] max-w-sm mx-auto lg:mx-0">
                {couple.bride.subTitle}
              </p>
            </StaggerItem>

            <StaggerItem>
              <a
                href="#minimal-invitation"
                className="mt-8 inline-flex items-center gap-2.5 border-b border-[#4F6352]/45 pb-1.5 text-xs font-marathi-sans tracking-wider text-[#1E211D] hover:text-[#4F6352] transition-colors"
              >
                <span>निमंत्रण पान उघडा</span>
                <motion.span
                  animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </motion.span>
              </a>
            </StaggerItem>
          </StaggerContainer>

          <p className="hidden lg:block font-marathi-sans text-[11px] tracking-[0.24em] text-[#7A7E74]">
            {invitation.tagline}
          </p>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: TYPOGRAPHIC SPREAD + MACRO SILK & GOLD DETAIL
      ====================================================================== */}
      <AnimatedSection
        id="minimal-invitation"
        className="relative min-h-[100svh] flex items-center px-5 py-20 sm:px-10 border-t minimal-hairline"
      >
        <div className="relative z-20 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 7 Columns: Editorial Typography & Couple Lineage */}
          <div className="lg:col-span-7">
            <p className="font-marathi-sans text-xs tracking-[0.25em] text-[#4F6352]">
              {invitation.auspiciousInvocation}
            </p>
            <h2 className="mt-3 font-marathi-serif text-4xl sm:text-5xl font-normal text-[#1E211D]">
              {invitation.heading}
            </h2>

            <WordReveal
              text={invitation.message}
              className="mt-6 font-marathi-serif text-lg sm:text-xl leading-relaxed text-[#353A31] max-w-xl"
            />

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 border-y minimal-hairline py-7">
              <div>
                <span className="font-marathi-sans text-[11px] tracking-[0.2em] text-[#4F6352]">
                  वधू
                </span>
                <h3 className="mt-1.5 font-marathi-serif text-2xl sm:text-3xl text-[#1E211D]">
                  {couple.bride.honorific} {couple.bride.firstName}
                </h3>
                <p className="mt-1.5 font-marathi-sans text-xs sm:text-sm text-[#586055]">
                  {families.brideSide.parents[0]} व {families.brideSide.parents[1]} यांची सुकन्या
                </p>
              </div>

              <div>
                <span className="font-marathi-sans text-[11px] tracking-[0.2em] text-[#4F6352]">
                  वर
                </span>
                <h3 className="mt-1.5 font-marathi-serif text-2xl sm:text-3xl text-[#1E211D]">
                  {couple.groom.honorific} {couple.groom.firstName}
                </h3>
                <p className="mt-1.5 font-marathi-sans text-xs sm:text-sm text-[#586055]">
                  {families.groomSide.parents[0]} व {families.groomSide.parents[1]} यांचे सुपुत्र
                </p>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-marathi-sans text-xs text-[#4F6352]">शुभ दिनांक</p>
                <p className="mt-1 font-marathi-serif text-lg text-[#1E211D]">
                  {weddingDate.dateMarathi}
                </p>
              </div>
              <div>
                <p className="font-marathi-sans text-xs text-[#4F6352]">
                  {weddingDate.muhurtLabel}
                </p>
                <p className="mt-1 font-marathi-serif text-lg text-[#1E211D]">
                  {weddingDate.muhurtTime}
                </p>
              </div>
              <div>
                <p className="font-marathi-sans text-xs text-[#4F6352]">विवाह स्थळ</p>
                <p className="mt-1 font-marathi-serif text-lg text-[#1E211D]">
                  {venue.name}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Countdown targetIso={weddingDate.iso} variant="minimal" />
            </div>
          </div>

          {/* Right 5 Columns: Emerald Silk & Temple Jewelry Macro Photograph */}
          <div className="lg:col-span-5">
            <div className="relative max-w-sm mx-auto lg:ml-auto">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 h-full w-full translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5 border border-[#B89B6A]/45"
              />
              <ParallaxPhoto
                src={photos.brideMehndi.src}
                alt={photos.brideMehndi.alt}
                className="relative aspect-[3/4]"
                yShift={24}
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SECTION 3: CHAMPAGNE ARCHITECTURAL CEREMONY INDEX
      ====================================================================== */}
      <AnimatedSection
        id="minimal-events"
        className="minimal-champagne-band relative min-h-[95svh] px-5 py-20 sm:px-10 flex items-center"
      >
        <div className="relative z-20 mx-auto max-w-5xl w-full">
          <MarathiTextReveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="font-marathi-sans text-xs tracking-[0.22em] text-[#4F6352]">
                सोहळ्यांची रूपरेषा
              </p>
              <h2 className="mt-1.5 font-marathi-serif text-3xl sm:text-5xl font-normal text-[#1E211D]">
                विवाह सोहळे
              </h2>
            </div>
            <BotanicalSprig className="w-24 h-10 shrink-0" />
          </MarathiTextReveal>

          <EventTimeline events={events} variant="minimal" />
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SECTION 4: OVERLAPPING MAGAZINE DIPTYCH (Groom & Couple)
      ====================================================================== */}
      <AnimatedSection
        id="minimal-couple"
        className="relative min-h-[100svh] px-5 py-20 sm:px-10 flex items-center"
      >
        <div className="relative z-20 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Groom Vertical Editorial Portrait */}
          <div className="lg:col-span-5">
            <div className="max-w-sm mx-auto lg:mx-0">
              <ImageReveal
                src={photos.groom.src}
                alt={photos.groom.alt}
                objectPosition={photos.groom.objectPosition}
                aspectClass="aspect-[3/4]"
                revealType="editorial"
              />
              <MarathiTextReveal delay={0.12} className="mt-5 border-l border-[#4F6352]/40 pl-4">
                <span className="font-marathi-sans text-xs tracking-[0.2em] text-[#4F6352]">
                  {couple.groom.honorific}
                </span>
                <h3 className="mt-1 font-marathi-serif text-3xl text-[#1E211D]">
                  {couple.groom.firstName}
                </h3>
                <p className="mt-1 font-marathi-sans text-sm text-[#586055]">
                  {couple.groom.subTitle}
                </p>
              </MarathiTextReveal>
            </div>
          </div>

          {/* Couple Feature Photograph + Editorial Story */}
          <div className="lg:col-span-7">
            <div className="relative">
              <ParallaxPhoto
                src={photos.couple.src}
                alt={photos.couple.alt}
                objectPosition={photos.couple.objectPosition}
                className="aspect-[4/5] sm:aspect-[5/4]"
                yShift={26}
              />
            </div>

            <div className="mt-8">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#B89B6A]" />
                <span className="font-marathi-sans text-xs tracking-[0.22em] text-[#4F6352]">
                  नवदांपत्य
                </span>
              </div>
              <h3 className="mt-2 font-marathi-serif text-3xl sm:text-4xl text-[#1E211D]">
                {couple.togetherHeading}
              </h3>
              <WordReveal
                text={couple.togetherMessage}
                className="mt-3 font-marathi-serif text-base sm:text-lg leading-relaxed text-[#4A5046] max-w-xl"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* =====================================================================
          SECTION 5: ARCHITECTURAL SPLIT CLOSING SPREAD
      ====================================================================== */}
      <AnimatedSection
        id="minimal-closing"
        className="minimal-champagne-band relative min-h-[95svh] grid grid-cols-1 lg:grid-cols-12 items-stretch border-t minimal-hairline"
      >
        <div className="lg:col-span-5 relative min-h-[45svh] lg:min-h-[95svh]">
          <ParallaxPhoto
            src={photos.venueSunset.src}
            alt={photos.venueSunset.alt}
            className="h-full w-full min-h-[45svh] lg:min-h-[95svh]"
            yShift={24}
          />
        </div>

        <div className="lg:col-span-7 flex items-center px-6 py-16 sm:px-14">
          <div className="w-full max-w-2xl mx-auto">
            <StaggerContainer>
              <StaggerItem>
                <BotanicalSprig className="w-24 h-10" />
                <h2 className="mt-3 font-marathi-serif text-3xl sm:text-4xl font-normal text-[#1E211D]">
                  स्नेहपूर्ण निमंत्रक
                </h2>
              </StaggerItem>

              <StaggerItem>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 border-y minimal-hairline py-7">
                  <div>
                    <p className="font-marathi-sans text-xs tracking-[0.2em] text-[#4F6352]">
                      {families.brideSide.heading}
                    </p>
                    <h3 className="mt-1.5 font-marathi-serif text-xl text-[#1E211D]">
                      {families.brideSide.familyName}
                    </h3>
                    <div className="mt-3 space-y-1 font-marathi-sans text-sm text-[#4A5046]">
                      {families.brideSide.parents.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="font-marathi-sans text-xs tracking-[0.2em] text-[#4F6352]">
                      {families.groomSide.heading}
                    </p>
                    <h3 className="mt-1.5 font-marathi-serif text-xl text-[#1E211D]">
                      {families.groomSide.familyName}
                    </h3>
                    <div className="mt-3 space-y-1 font-marathi-sans text-sm text-[#4A5046]">
                      {families.groomSide.parents.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="mt-7">
                  <div className="inline-flex items-center gap-1.5 text-xs font-marathi-sans tracking-widest text-[#4F6352]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>विवाह स्थळ</span>
                  </div>
                  <p className="mt-1.5 font-marathi-serif text-2xl text-[#1E211D]">
                    {venue.name}
                  </p>
                  <p className="mt-1 font-marathi-sans text-sm text-[#586055]">
                    {venue.hallDetail}, {venue.address}
                  </p>

                  <a
                    href={venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#4F6352] px-7 py-3 text-sm font-marathi-sans text-[#FAF8F3] transition-colors hover:bg-[#3F5142]"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>{venue.mapButtonLabel}</span>
                  </a>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="mt-10 pt-6 border-t minimal-hairline">
                  <WordReveal
                    text={`“${invitation.closingBlessing}”`}
                    className="font-marathi-serif text-lg sm:text-xl leading-relaxed text-[#1E211D]"
                  />
                  <p className="mt-2 font-marathi-sans text-xs text-[#4F6352]">
                    {invitation.closingSignOff}
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
