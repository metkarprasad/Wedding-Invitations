import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, QrCode, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  BotanicalSprig,
  RomanticFloralAccent,
  RoyalShubhCrest,
} from '../components/DecorativeElements';
import { destinationData } from '../data/destinationData';
import { heritageData } from '../data/heritageData';
import { templateCatalog, weddingData } from '../data/weddingData';

const EASE = [0.22, 1, 0.36, 1];

function TemplateMiniPreview({ id, previewPhoto }) {
  const { couple, weddingDate } = weddingData;

  if (id === 'royal') {
    return (
      <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-[#2B060D] p-4 flex flex-col items-center justify-center text-center border border-[#D4AF37]/40">
        <RoyalShubhCrest className="w-11 h-8 mb-1" color="#D4AF37" />
        <div className="w-28 h-36 overflow-hidden rounded-t-full rounded-b-lg border border-[#D4AF37]/75 p-0.5 bg-[#3B0912]">
          <img
            src={previewPhoto}
            alt={couple.bride.fullName}
            style={{ objectPosition: 'center 18%' }}
            className="h-full w-full object-cover rounded-t-full rounded-b-md transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <p className="mt-2.5 font-marathi-display text-xl text-[#F6DF9B]">
          {couple.bride.firstName} आणि {couple.groom.firstName}
        </p>
        <p className="text-[11px] font-marathi-sans text-[#FAF3E4]/80">
          {weddingDate.dateMarathi}
        </p>
      </div>
    );
  }

  if (id === 'minimal') {
    return (
      <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-[#FAF8F3] grid grid-cols-12 border border-[#4F6352]/20">
        <div className="col-span-6 p-4 flex flex-col justify-between text-left">
          <BotanicalSprig className="w-16 h-7" />
          <div>
            <p className="font-marathi-sans text-[10px] tracking-[0.2em] text-[#4F6352]">
              सस्नेह निमंत्रण
            </p>
            <p className="mt-1 font-marathi-serif text-xl text-[#1E211D] leading-snug">
              {couple.bride.firstName}
              <span className="block text-xs text-[#B89B6A] my-0.5">आणि</span>
              {couple.groom.firstName}
            </p>
          </div>
          <p className="text-[10px] font-marathi-sans text-[#586055]">
            {weddingDate.shortDate}
          </p>
        </div>
        <div className="col-span-6 h-full overflow-hidden">
          <img
            src={previewPhoto}
            alt={couple.bride.fullName}
            style={{ objectPosition: 'center 18%' }}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </div>
    );
  }

  if (id === 'heritage') {
    return (
      <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#2C050A]">
        <img
          src={previewPhoto}
          alt={heritageData.couple.togetherHeading}
          className="h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C050A] via-[#6B0F1A]/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-center">
          <p className="font-marathi-sans text-[10px] tracking-[0.22em] text-[#E68A1E]">
            {heritageData.invitation.ganeshInvocation}
          </p>
          <p className="mt-1 font-marathi-display text-2xl text-[#F6DF9B]">
            {heritageData.couple.togetherHeading}
          </p>
          <p className="text-[11px] font-marathi-sans text-[#FAF3E4]/85">
            पेशवाई वारसा व सनई संगीत
          </p>
        </div>
      </div>
    );
  }

  if (id === 'destination') {
    return (
      <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-[#C28E7E]/35">
        <img
          src={previewPhoto}
          alt={destinationData.couple.togetherHeading}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#382628]/90 via-[#382628]/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-center text-[#FCF9F4]">
          <p className="font-marathi-sans text-[10px] tracking-[0.22em] text-[#F7D9CA]">
            {destinationData.venue.city}
          </p>
          <p className="mt-1 font-marathi-serif text-2xl font-semibold">
            {destinationData.couple.togetherHeading}
          </p>
          <p className="text-[11px] font-marathi-sans text-[#F3ECE1]/85">
            डेस्टिनेशन विवाह व बासरी संगीत
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-[#C87A82]/30">
      <img
        src={previewPhoto}
        alt={couple.togetherHeading}
        style={{ objectPosition: 'center 20%' }}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2F1218]/90 via-[#2F1218]/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-center text-[#FDF4F5]">
        <RomanticFloralAccent
          className="w-20 h-8 mx-auto"
          petalColor="#F6C8B6"
          leafColor="#D8B3B5"
        />
        <p className="font-marathi-serif text-xl font-bold">
          {couple.bride.firstName} • {couple.groom.firstName}
        </p>
        <p className="text-[11px] font-marathi-sans text-[#FCE7DC]/85">
          रोमँटिक सिनेमॅटिक आमंत्रण
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="min-h-screen w-full bg-[#FAF7F2] text-[#2C1D1A] overflow-x-clip">
      <main className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        <motion.header
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B89B6A]/45 bg-white/85 px-4 py-1.5 text-xs font-marathi-sans text-[#6B3A2E]">
            <QrCode className="h-3.5 w-3.5 text-[#A87C22]" />
            <span>QR कोड आधारित डिजिटल विवाह पत्रिका</span>
          </div>

          <h1 className="mt-5 font-marathi-display text-3xl sm:text-5xl text-[#3A1614] leading-snug">
            मराठी डिजिटल विवाह निमंत्रण संग्रह
          </h1>
          <p className="mt-3 font-marathi-serif text-base sm:text-lg text-[#5C433D] leading-relaxed">
            राजेशाही, संपादकीय, सिनेमॅटिक, पेशवाई वारसा आणि लक्झरी डेस्टिनेशन शैलीतील पाच स्वतंत्र विवाह आमंत्रण पुस्तिका.
          </p>

          <div className="mt-6">
            <Link
              to="/marketing/qr-gallery"
              className="inline-flex items-center gap-2 rounded-full border border-[#3A1614]/25 bg-white px-5 py-2.5 text-xs sm:text-sm font-marathi-sans font-medium text-[#3A1614] shadow-xs hover:bg-[#3A1614] hover:text-[#FAF3E4] transition-colors"
            >
              <QrCode className="h-4 w-4" />
              <span>QR Marketing Gallery पहा (सर्व ५ डेमो QR)</span>
            </Link>
          </div>
        </motion.header>

        <section
          aria-label="विवाह निमंत्रण नमुने"
          className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {templateCatalog.map((tpl, index) => (
            <motion.article
              key={tpl.id}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: prefersReduced ? 0 : index * 0.09,
                ease: EASE,
              }}
              className="group flex flex-col justify-between rounded-3xl border border-[#E5DAC8] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(44,29,26,0.1)]"
            >
              <div>
                <Link to={tpl.route} className="block">
                  <TemplateMiniPreview id={tpl.id} previewPhoto={tpl.previewPhoto} />
                </Link>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-editorial-serif uppercase tracking-wider text-[#7A6258]">
                    {tpl.englishLabel}
                  </span>
                  <div className="flex items-center gap-1.5" aria-label="रंगसंगती">
                    {tpl.palette.map((hex) => (
                      <span
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="h-3.5 w-3.5 rounded-full border border-black/15"
                      />
                    ))}
                  </div>
                </div>

                <h2 className="mt-2 font-marathi-serif text-2xl font-bold text-[#2C1D1A]">
                  {tpl.marathiTitle}
                </h2>
                <p className="mt-2 font-marathi-sans text-sm leading-relaxed text-[#5F4B45]">
                  {tpl.tagline}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[#EFE7DA] pt-4">
                  {tpl.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-marathi-sans text-[#523E38]"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#B89B6A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={tpl.route}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3A1614] px-5 py-3 text-sm font-marathi-sans font-medium text-[#FAF3E4] transition-colors hover:bg-[#521D1A]"
              >
                <span>निमंत्रण उघडून पहा</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.article>
          ))}
        </section>

        <footer className="mt-14 text-center border-t border-[#E6DAC8] pt-6">
          <p className="font-marathi-sans text-xs sm:text-sm text-[#6B5750]">
            टीप: सर्व छायाचित्रे, नावे, सोहळे, संगीत आणि स्थळाचा नकाशा ग्राहकाच्या माहितीनुसार बदलता येतात.
          </p>
        </footer>
      </main>
    </div>
  );
}
