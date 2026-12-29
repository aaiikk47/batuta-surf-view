import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Icons8Icon } from './components/Icons8Icon';
import RotatingText from './components/RotatingText/RotatingText';
import { SurfTicketCalculator, type RoomKey } from './components/SurfTicketCalculator';
import {
  BATUTA_CONTACT,
  FAQ_ENTRIES,
  GUEST_QUOTES,
  ISLAND_VERBS,
  REEL_FRAMES,
  ROOM_SHOWCASES,
  SURF_SHEETS,
} from './data/batuta';

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

export function App() {
  const [reelIndex, setReelIndex] = useState<number>(0);
  const [selectedRoom, setSelectedRoom] = useState<RoomKey>('sea-view');
  const [activeQuoteIndex, setActiveQuoteIndex] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % REEL_FRAMES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const currentFrame = REEL_FRAMES[reelIndex];
  const prevFrame = REEL_FRAMES[(reelIndex - 1 + REEL_FRAMES.length) % REEL_FRAMES.length];
  const nextFrame = REEL_FRAMES[(reelIndex + 1) % REEL_FRAMES.length];

  const handleChooseRoom = (roomId: string) => {
    setSelectedRoom(roomId === 'standard' ? 'standard' : 'sea-view');
    const el = document.getElementById('rates');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-[100svh] bg-[var(--bg)] text-[var(--ink)]">
      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      {/* Top Navigation */}
      <header className="relative z-30 w-full px-5 pt-6 pb-4 md:px-8">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1376px] items-center justify-between gap-4"
        >
          <a
            href="#top"
            className="font-display text-[18px] font-extrabold tracking-[-0.03em] text-white"
          >
            BATUTA
          </a>

          <div className="flex items-center gap-3.5 sm:gap-7">
            <a
              href="#rooms"
              className="nav-link font-display text-[14px] font-semibold text-white sm:text-[15px]"
            >
              Rooms
            </a>
            <a
              href="#island"
              className="nav-link hidden sm:inline font-display text-[15px] font-semibold text-white"
            >
              Breaks
            </a>
            <a
              href="#rates"
              className="nav-link font-display text-[14px] font-semibold text-white sm:text-[15px]"
            >
              Rates
            </a>
            <a
              href="#visit"
              className="nav-link hidden sm:inline font-display text-[15px] font-semibold text-white"
            >
              Visit
            </a>
            <a
              href="#rates"
              className="btn-primary inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap bg-[var(--accent)] px-3.5 font-display text-[14px] font-bold text-[var(--accent-ink)] sm:px-4 sm:text-[15px]"
            >
              <Icons8Icon name="surfing" color="111111" size={15} />
              Book direct
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* HERO — Sentence split by a frame (Cobalt field) */}
        <section
          aria-label="Batuta Maldives Surf View hero"
          className="relative flex min-h-[calc(100svh-84px)] flex-col justify-between px-5 pb-10 pt-4 md:px-8"
        >
          {/* Main H1 & Supporting line directly under it */}
          <div className="mx-auto w-full max-w-[1376px]">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: REVEAL_EASE }}
              className="font-display text-[clamp(2.5rem,5.4vw,4.9rem)] font-bold uppercase tracking-[-0.04em] text-white"
            >
              Batuta Surf View
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: REVEAL_EASE }}
              className="mt-5 max-w-[44ch] text-[clamp(1.125rem,1.4vw,1.35rem)] leading-[1.45] text-[var(--muted)]"
            >
              Six beachfront rooms on Thulusdhoo where you wake up and{' '}
              <RotatingText
                texts={[
                  'check Cokes from bed.',
                  'watch Chickens at sunrise.',
                  'paddle out in two minutes.',
                ]}
                mainClassName="inline-flex font-semibold text-white overflow-hidden align-bottom"
                staggerDuration={0.015}
                rotationInterval={3400}
                effect="slide"
              />
            </motion.p>
          </div>

          {/* Center Split-Frame Reef Reel */}
          <div className="mx-auto my-8 grid w-full max-w-[1376px] grid-cols-1 items-center gap-5 md:my-6 md:grid-cols-[1fr_minmax(320px,42vw)_1fr] md:gap-6">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: REVEAL_EASE }}
              className="font-display text-[clamp(2rem,3.6vw,3.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em] text-white"
            >
              Watch Cokes
            </motion.div>

            {/* Vertical Reel Strip */}
            <div className="relative mx-auto w-full">
              {/* Top sliver of previous frame */}
              <div className="mb-3 h-7 overflow-hidden bg-[var(--surface-deep)] opacity-60 md:h-10">
                <img
                  src={prevFrame.image}
                  alt=""
                  aria-hidden="true"
                  width={1024}
                  height={683}
                  className="h-full w-full object-cover object-bottom"
                />
              </div>

              {/* Active 16:9 hero photograph */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-deep)]">
                <img
                  key={currentFrame.id}
                  src={currentFrame.image}
                  alt={currentFrame.alt}
                  width={1024}
                  height={683}
                  className="photo-drift h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-[#071130]/85 px-4 py-2.5 text-[14px] text-white">
                  <span className="font-display font-semibold">{currentFrame.label}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous island frame"
                      onClick={() =>
                        setReelIndex((i) => (i - 1 + REEL_FRAMES.length) % REEL_FRAMES.length)
                      }
                      className="flex h-8 w-8 cursor-pointer items-center justify-center bg-[var(--bg)] text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next island frame"
                      onClick={() => setReelIndex((i) => (i + 1) % REEL_FRAMES.length)}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center bg-[var(--bg)] text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom sliver of next frame */}
              <div className="mt-3 h-7 overflow-hidden bg-[var(--surface-deep)] opacity-60 md:h-10">
                <img
                  src={nextFrame.image}
                  alt=""
                  aria-hidden="true"
                  width={1024}
                  height={683}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: REVEAL_EASE }}
              className="text-right font-display text-[clamp(2rem,3.6vw,3.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em] text-white"
            >
              From Your Bed
            </motion.div>
          </div>

          {/* Bottom Action + Key Island Proof */}
          <div className="mx-auto flex w-full max-w-[1376px] flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: REVEAL_EASE }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#rates"
                className="btn-primary inline-flex h-13 items-center gap-2.5 bg-[var(--accent)] px-6 font-display text-[16px] font-bold text-[var(--accent-ink)]"
              >
                <Icons8Icon name="surfing" color="111111" size={18} />
                Plan your direct stay
                <Icons8Icon name="arrowRight" color="111111" size={16} />
              </a>
              <a
                href="#rooms"
                className="btn-secondary inline-flex h-13 items-center gap-2 bg-[var(--surface-deep)] px-5 font-display text-[15px] font-semibold text-white"
              >
                See the rooms
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="max-w-[40ch] text-[15px] text-[var(--muted)] sm:text-right tabular-nums"
            >
              9.6 Location & 9.7 Couples on Booking.com · 25-min speedboat from Malé Airport (MLE)
            </motion.p>
          </div>
        </section>

        {/* SECTION 1: SHOWCASE — Close-up with Column Card (Rooms) */}
        <section id="rooms" aria-labelledby="rooms-heading" className="w-full">
          {ROOM_SHOWCASES.map((room, index) => (
            <div
              key={room.id}
              className="relative min-h-[92svh] w-full overflow-hidden bg-[var(--surface-ink)]"
            >
              <img
                src={room.detailPhoto}
                alt={room.detailAlt}
                width={1600}
                height={1200}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Flat dark scrim strictly to ensure visual balance */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#071130]/28"
              />

              <div className="relative z-10 mx-auto grid min-h-[92svh] max-w-[1376px] grid-cols-1 items-end px-5 py-10 md:px-8 lg:grid-cols-4 lg:items-center lg:py-16">
                <motion.article
                  initial={{ opacity: 0.92, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, ease: REVEAL_EASE }}
                  className={`${room.cardColumnClass} flex w-full flex-col justify-between bg-[var(--surface-ink)] p-6 text-white lg:min-h-[54svh] lg:p-7`}
                >
                  <div>
                    {index === 0 ? (
                      <h2
                        id="rooms-heading"
                        className="font-display text-[clamp(1.75rem,2.4vw,2.2rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white"
                      >
                        {room.name}
                      </h2>
                    ) : (
                      <h3 className="font-display text-[clamp(1.75rem,2.4vw,2.2rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white">
                        {room.name}
                      </h3>
                    )}

                    <p className="mt-3 text-[16px] text-[var(--muted)]">{room.variant}</p>
                    <p className="mt-2 font-display text-[17px] font-bold text-[var(--accent)] tabular-nums">
                      Direct from US${room.rateFrom} / night
                    </p>
                  </div>

                  <div className="my-5 flex items-center gap-4 lg:block">
                    <div className="aspect-[3/2] w-28 shrink-0 overflow-hidden bg-[var(--surface-deep)] lg:w-full">
                      <img
                        src={room.wholePhoto}
                        alt={room.wholeAlt}
                        width={1024}
                        height={768}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="text-[15px] leading-[1.45] text-[var(--muted)] lg:mt-4">
                      {room.summary} {room.bedSetup}.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChooseRoom(room.id)}
                    className="btn-primary flex h-12 w-full cursor-pointer items-center justify-center gap-2 bg-[var(--accent)] px-4 font-display text-[15px] font-bold text-[var(--accent-ink)]"
                  >
                    Estimate this room
                    <Icons8Icon name="arrowRight" color="111111" size={16} />
                  </button>
                </motion.article>
              </div>
            </div>
          ))}
        </section>

        {/* SECTION 2: FEATURES — Colour Sheets */}
        <section
          id="island"
          aria-labelledby="island-heading"
          className="w-full bg-[var(--bg)] px-5 pt-20 pb-12 md:px-8 md:pt-32"
        >
          <div className="mx-auto max-w-[1376px]">
            <motion.h2
              id="island-heading"
              initial={{ opacity: 0.92, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, ease: REVEAL_EASE }}
              className="mb-10 font-display text-[length:var(--step-display)] font-bold tracking-[-0.035em] text-white"
            >
              Built around the reef
            </motion.h2>

            <div className="space-y-6">
              {SURF_SHEETS.map((sheet) => (
                <article
                  key={sheet.id}
                  style={{
                    backgroundColor: sheet.bgColor,
                    color: sheet.inkColor,
                  }}
                  className="grid grid-cols-1 overflow-hidden lg:min-h-[540px] lg:grid-cols-12"
                >
                  <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5 lg:p-12">
                    <motion.h3
                      initial={{ opacity: 0.92, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.45, ease: REVEAL_EASE }}
                      className="font-display text-[length:var(--step-head)] font-bold leading-[1.02] tracking-[-0.03em]"
                    >
                      {sheet.title}
                    </motion.h3>

                    <motion.div
                      initial={{ opacity: 0.92, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.45, delay: 0.08, ease: REVEAL_EASE }}
                      className="mt-6 space-y-4 lg:mt-14"
                    >
                      <p
                        className="max-w-[38ch] text-[length:var(--step-body)] leading-[1.55]"
                        style={{ color: sheet.inkColor }}
                      >
                        {sheet.copy}
                      </p>
                      <p
                        className="font-display text-[length:var(--step-small)] font-semibold"
                        style={{ color: sheet.mutedColor }}
                      >
                        {sheet.detailLine}
                      </p>
                    </motion.div>
                  </div>

                  <div className="aspect-[4/3] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:h-full">
                    <img
                      src={sheet.image}
                      alt={sheet.alt}
                      width={1600}
                      height={1200}
                      loading="lazy"
                      className={`h-full w-full object-cover ${
                        sheet.image.includes('aerial-thulusdhoo') ? 'scale-[1.12] object-left-top' : ''
                      }`}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: HOW-IT-WORKS — One Verb at a Time (Full-bleed 3 panels) */}
        <section aria-label="How a stay at Batuta unfolds" className="w-full pt-8">
          {ISLAND_VERBS.map((step) => (
            <div
              key={step.verb}
              className="relative h-[68svh] w-full overflow-hidden bg-[var(--surface-ink)] md:h-[86svh]"
            >
              <img
                src={step.image}
                alt={step.alt}
                width={1024}
                height={768}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#071130]/36"
              />

              <div className="relative z-10 flex h-full flex-col justify-between px-5 py-8 md:px-8 md:py-10">
                <div className="my-auto text-center">
                  <motion.h2
                    initial={{ opacity: 0.92, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.55, ease: REVEAL_EASE }}
                    className="font-display text-[clamp(4.25rem,14vw,11rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-white"
                  >
                    {step.verb}
                  </motion.h2>
                </div>

                <div className="mx-auto w-full max-w-[1376px]">
                  <p className="max-w-[44ch] bg-[#071130]/88 px-5 py-4 text-[length:var(--step-body)] leading-[1.5] text-white">
                    {step.sentence}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* SECTION 4: PRICING — The Ticket (Interactive Direct Surf Stay Builder) */}
        <section
          id="rates"
          aria-labelledby="rates-heading"
          className="w-full bg-[var(--surface-deep)] px-5 py-20 md:px-8 md:py-32"
        >
          <motion.div
            initial={{ opacity: 0.92, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: REVEAL_EASE }}
          >
            <SurfTicketCalculator
              selectedRoom={selectedRoom}
              onSelectRoom={setSelectedRoom}
            />
          </motion.div>
        </section>

        {/* SECTION 5: TESTIMONIAL — Quotes in the Gutters */}
        <section
          aria-labelledby="reviews-heading"
          className="w-full px-5 py-28 transition-colors duration-300 md:px-8 md:py-36"
          style={{ backgroundColor: GUEST_QUOTES[activeQuoteIndex].stageBg }}
        >
          <div className="mx-auto max-w-[1376px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <motion.h2
                id="reviews-heading"
                initial={{ opacity: 0.92, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, ease: REVEAL_EASE }}
                className="font-display text-[clamp(2.5rem,7.2vw,6.2rem)] font-bold tracking-[-0.04em] text-white"
              >
                Word from shore
              </motion.h2>

              <p className="font-display text-[16px] font-semibold text-[var(--muted)] tabular-nums">
                Booking.com 8.3/10 (245) · Agoda 8.3/10 (577) · Google 4.2/5 (131)
              </p>
            </div>

            {/* Desktop Gutter Layout + Interactive Selector */}
            <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_minmax(320px,32vw)_1fr]">
              {/* Left gutter */}
              <div className="flex flex-col justify-center">
                {GUEST_QUOTES[activeQuoteIndex].gutter === 'left-mid' ? (
                  <motion.blockquote
                    key={GUEST_QUOTES[activeQuoteIndex].id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: REVEAL_EASE }}
                    className="max-w-[30ch]"
                  >
                    <p className="font-body text-[22px] font-semibold italic leading-[1.35] text-white">
                      “{GUEST_QUOTES[activeQuoteIndex].quote}”
                    </p>
                    <footer className="mt-4 font-display text-[15px] font-semibold text-[var(--muted)]">
                      {GUEST_QUOTES[activeQuoteIndex].author}
                    </footer>
                  </motion.blockquote>
                ) : (
                  <div className="space-y-4">
                    <p className="font-display text-[16px] font-bold text-white">
                      Verified traveler scores
                    </p>
                    <ul className="space-y-2.5 text-[16px] text-[var(--muted)] tabular-nums">
                      <li>Location on Thulusdhoo beach: 9.6 / 10</li>
                      <li>Couples stay rating: 9.7 / 10</li>
                      <li>Staff & host Ibrahim: 9.3 / 10</li>
                      <li>Beachfront access: 8.8 / 10</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Center 4:5 Portrait */}
              <motion.div
                key={`img-${GUEST_QUOTES[activeQuoteIndex].id}`}
                initial={{ opacity: 0.75, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: REVEAL_EASE }}
                className="mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden bg-[var(--surface-ink)]"
              >
                <img
                  src={GUEST_QUOTES[activeQuoteIndex].image}
                  alt={GUEST_QUOTES[activeQuoteIndex].alt}
                  width={960}
                  height={1280}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              {/* Right gutter */}
              <div className="flex flex-col justify-between gap-8">
                {GUEST_QUOTES[activeQuoteIndex].gutter !== 'left-mid' ? (
                  <motion.blockquote
                    key={GUEST_QUOTES[activeQuoteIndex].id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: REVEAL_EASE }}
                    className="max-w-[30ch]"
                  >
                    <p className="font-body text-[22px] font-semibold italic leading-[1.35] text-white">
                      “{GUEST_QUOTES[activeQuoteIndex].quote}”
                    </p>
                    <footer className="mt-4 font-display text-[15px] font-semibold text-[var(--muted)]">
                      {GUEST_QUOTES[activeQuoteIndex].author}
                    </footer>
                  </motion.blockquote>
                ) : (
                  <p className="max-w-[30ch] text-[16px] text-[var(--muted)]">
                    “The owner and the staff are super friendly, organised great tours and the speedboats for us, and overall we had a great stay.” — Jennie, Google Maps (5/5)
                  </p>
                )}

                <div className="flex flex-wrap gap-2.5">
                  {GUEST_QUOTES.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveQuoteIndex(idx)}
                      aria-pressed={activeQuoteIndex === idx}
                      className={`cursor-pointer px-4 py-2.5 font-display text-[14px] font-bold ${
                        activeQuoteIndex === idx
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'bg-[var(--surface-ink)] text-white hover:bg-[#14286b]'
                      }`}
                    >
                      {item.author.split(' · ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: FAQ — Answers as Reading Text (Programme Notes) */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="w-full bg-[var(--bg)] px-5 py-28 md:px-8 md:py-36"
        >
          <div className="mx-auto grid max-w-[1376px] grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <motion.h2
                id="faq-heading"
                initial={{ opacity: 0.92, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, ease: REVEAL_EASE }}
                className="font-display text-[clamp(1.75rem,2.4vw,2.25rem)] font-bold tracking-[-0.03em] text-white"
              >
                Island notes
              </motion.h2>
              <p className="mt-4 text-[16px] text-[var(--muted)]">
                Practical answers for surfers, couples, and families flying into Velana International Airport.
              </p>
            </div>

            <div className="md:columns-2 md:gap-14 lg:col-span-8 lg:col-start-5">
              {FAQ_ENTRIES.map((item) => (
                <p
                  key={item.question}
                  className="mb-6 break-inside-avoid text-[16.5px] leading-[1.58] text-white"
                >
                  <strong className="font-display font-bold text-white">{item.question}</strong>{' '}
                  {item.answer}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: CONTACT — Visit Card on a Photograph */}
        <section
          id="visit"
          aria-labelledby="visit-heading"
          className="relative w-full bg-[var(--surface-deep)]"
        >
          <div className="relative h-[46svh] w-full overflow-hidden md:h-[88svh]">
            <img
              src="/images/beachfront-exterior-patio-d31322.jpg"
              alt="Batuta Maldives Surf View blue-and-white beachfront guesthouse on Thulusdhoo sand"
              width={1600}
              height={1200}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1376px] px-5 pb-14 md:pointer-events-none md:absolute md:inset-0 md:flex md:items-start md:justify-end md:px-8 md:pt-14 md:pb-0">
            <div className="-mt-16 w-full bg-[var(--paper)] p-7 text-[var(--paper-ink)] md:pointer-events-auto md:mt-0 md:w-[390px] md:p-8">
              <h2
                id="visit-heading"
                className="font-display text-[28px] font-bold tracking-[-0.03em] text-[var(--paper-ink)]"
              >
                Visit Batuta
              </h2>

              <address className="mt-4 flex items-start gap-2 not-italic text-[16px] leading-[1.5] text-[var(--paper-muted)]">
                <Icons8Icon name="location" color="0034eb" size={18} className="mt-1" />
                <span>
                  {BATUTA_CONTACT.addressLine1}
                  <br />
                  {BATUTA_CONTACT.addressLine2}
                </span>
              </address>

              <dl className="mt-6 space-y-2.5 text-[15px] tabular-nums">
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--paper-muted)]">Check-in / Check-out</dt>
                  <dd className="font-display font-bold text-[var(--paper-ink)]">13:00 / 11:00</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--paper-muted)]">Breakfast patio</dt>
                  <dd className="font-display font-bold text-[var(--paper-ink)]">07:00 to 10:00</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--paper-muted)]">MLE Speedboat</dt>
                  <dd className="font-display font-bold text-[var(--paper-ink)]">25 minutes</dd>
                </div>
              </dl>

              <div className="mt-6 space-y-1 text-[16px] tabular-nums">
                <p className="font-display font-bold text-[var(--paper-ink)]">
                  <a href={`tel:${BATUTA_CONTACT.phonePrimary.replace(/[^+\d]/g, '')}`}>
                    {BATUTA_CONTACT.phonePrimary}
                  </a>{' '}
                  / {BATUTA_CONTACT.phoneSecondary}
                </p>
                <p className="text-[15px] text-[var(--paper-muted)]">
                  <a href={`mailto:${BATUTA_CONTACT.email}`}>{BATUTA_CONTACT.email}</a>
                </p>
              </div>

              <a
                href={`https://wa.me/${BATUTA_CONTACT.whatsappDigits}?text=${encodeURIComponent(
                  'Hello Batuta Maldives Surf View, I would like to check room availability and speedboat transfers to Thulusdhoo.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-7 flex h-13 w-full items-center justify-center gap-2 bg-[var(--accent)] font-display text-[16px] font-bold text-[var(--accent-ink)]"
              >
                <Icons8Icon name="whatsapp" color="111111" size={18} />
                Message desk on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 8: FOOTER — Invitation over a Cropped Name */}
      <footer className="relative overflow-hidden bg-[var(--surface-ink)] px-5 pt-20 text-white md:px-8 md:pt-28">
        <div className="mx-auto max-w-[1376px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[length:var(--step-display)] font-bold leading-[0.96] tracking-[-0.04em] text-white">
                Paddle out from
                <br />
                your doorstep
              </h2>

              <a
                href="#rates"
                className="btn-primary mt-8 inline-flex h-13 items-center gap-2.5 bg-[var(--accent)] px-7 font-display text-[length:var(--step-body)] font-bold text-[var(--accent-ink)]"
              >
                Check direct room dates
                <Icons8Icon name="arrowRight" color="111111" size={16} />
              </a>
            </div>

            <div className="flex flex-col gap-3 font-display text-[length:var(--step-body)] font-semibold lg:col-span-4 lg:col-start-9">
              <a
                href={`https://wa.me/${BATUTA_CONTACT.whatsappDigits}`}
                target="_blank"
                rel="noreferrer"
                className="nav-link inline-flex items-center gap-2 text-white"
              >
                <Icons8Icon name="whatsapp" color="e9e34a" size={16} />
                WhatsApp {BATUTA_CONTACT.phonePrimary}
              </a>
              <a href={`mailto:${BATUTA_CONTACT.email}`} className="nav-link inline-flex items-center gap-2 text-white">
                <Icons8Icon name="mail" color="e9e34a" size={16} />
                {BATUTA_CONTACT.email}
              </a>
              <a
                href={BATUTA_CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                className="nav-link inline-flex items-center gap-2 text-white"
              >
                <Icons8Icon name="surfing" color="e9e34a" size={16} />
                Instagram {BATUTA_CONTACT.instagramHandle}
              </a>
              <a href="#visit" className="nav-link inline-flex items-center gap-2 text-[var(--muted)]">
                <Icons8Icon name="location" color="e9e34a" size={16} />
                Sunrise, Randhaa Magu, Thulusdhoo
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 text-[length:var(--step-small)] text-[var(--muted)]">
            <p>
              Batuta Maldives Travel and Tours Pvt Ltd · {BATUTA_CONTACT.registration} ·{' '}
              <a href="https://icons8.com" target="_blank" rel="noreferrer" className="underline hover:text-white">
                Icons by Icons8
              </a>
            </p>
            <p>Direct beachfront surf guesthouse · North Malé Atoll, Maldives</p>
          </div>
        </div>

        {/* Monumental cropped wordmark */}
        <div
          aria-hidden="true"
          className="mt-4 w-full select-none overflow-hidden text-center font-display text-[21.5vw] font-extrabold leading-[0.82] tracking-[-0.055em] text-white whitespace-nowrap translate-y-[22%]"
        >
          BATUTA
        </div>
      </footer>
    </div>
  );
}

export default App;
