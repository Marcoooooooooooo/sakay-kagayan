import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass } from 'lucide-react';
import { spots } from '../../data/spots';
import { EditorialNavbar } from '../ui/EditorialNavbar';

interface LandingPageProps {
  onExploreMap: () => void;
  onOpenMotorela: () => void;
  onOpenBlueprint: () => void;
  onExploreSpotOnMap: (spotId: string) => void;
  onOpenCredits: () => void;
}

const STAT_LEDGER = [
  { figure: '1964', label: 'Motorela Invented' },
  { figure: '16', label: 'Hubs, Malls & Ports' },
  { figure: '10', label: 'Heritage Landmarks' },
  { figure: '06', label: 'Scenic Attractions' },
];

const HOW_IT_WORKS = [
  {
    num: 'I',
    kicker: 'SEARCH & GEOCODING',
    title: 'Search Any CDO Street',
    detail:
      'Start from Cogon Market, Macabalan Seaport, Laguindingan Airport, SM, Ayala, or any Cagayan de Oro street, barangay, or school.',
    spec: '32 Verified Anchors + Live Photon/TomTom',
  },
  {
    num: 'II',
    kicker: 'LIVE TELEMETRY',
    title: 'Live TomTom Road Flow',
    detail:
      'Real-time traffic speeds snapped onto 21 continuous OpenStreetMap corridors—paired with official LPTRP jeepney codes and motorela fares.',
    spec: 'IDW Live-Calibrated Highway Network',
  },
  {
    num: 'III',
    kicker: 'ON-DEMAND 3D',
    title: '2D, 2.5D & 3D Terrain',
    detail:
      'Begin in fast flat 2D, tilt into 2.5D city buildings, or switch to 3D terrain elevation and topographic layers only when you choose to explore.',
    spec: 'On-Demand Elevation & Layers',
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onExploreMap,
  onOpenMotorela,
  onOpenBlueprint,
  onExploreSpotOnMap,
  onOpenCredits,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll({ container: scrollRef });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setIsScrolled(e.currentTarget.scrollTop > 56);
  };

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      className="h-[100dvh] w-full overflow-y-auto scroll-smooth bg-[#F5F0E6] text-[#1C1917]"
    >
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#9A6B2F]"
      />

      <EditorialNavbar
        activePage="landing"
        isScrolled={isScrolled}
        onGoLanding={() =>
          scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
        }
        onGoMap={onExploreMap}
        onGoMotorela={onOpenMotorela}
        onOpenCredits={onOpenCredits}
      />

      {/* 1. FULL-BLEED CINEMATIC TOURISM HERO */}
      <section className="relative flex min-h-[100dvh] w-full flex-col justify-end overflow-hidden bg-[#161412] text-[#F5F0E6]">
        <motion.img
          initial={{ scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          src="/images/places/spot-provincial-capitol.jpg"
          alt="Aerial view of Cagayan de Oro Poblacion & Misamis Oriental Provincial Capitol"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#14110E] via-[#14110E]/55 to-[#14110E]/35"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#D7B377] sm:text-[11px]">
              8.4772° N, 124.6459° E — Cagayan de Oro, Northern Mindanao
            </p>

            <h1 className="mt-5 max-w-4xl font-display text-5xl font-light leading-[0.96] tracking-tight sm:text-7xl lg:text-[5.5rem]">
              Cagayan de Oro,
              <br />
              <span className="italic font-normal text-[#E7C68E]">
                as seen from the
              </span>{' '}
              Motorela.
            </h1>

            <p className="mt-6 max-w-xl text-sm font-light leading-relaxed text-[#F5F0E6]/85 sm:text-base">
              An editorial cultural transit guide to the City of Golden
              Friendship. Trace historic plazas, riverfront cathedrals, and
              living neighborhood routes—without a private car.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onExploreMap}
                className="inline-flex items-center gap-2.5 bg-[#F5F0E6] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C1917] transition-colors hover:bg-[#E7C68E]"
              >
                <Compass className="h-4 w-4" />
                <span>Launch Interactive Map</span>
              </button>

              <button
                type="button"
                onClick={onOpenMotorela}
                className="group inline-flex items-center gap-2 border-b border-[#F5F0E6]/50 pb-1 font-display text-xl italic text-[#F5F0E6] transition-colors hover:border-[#E7C68E] hover:text-[#E7C68E]"
              >
                <span>Read the 1964 Motorela Folio</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>

          <div className="mt-12 flex items-center justify-between border-t border-white/15 pt-5 font-mono text-xs uppercase tracking-[0.14em] text-[#F5F0E6]/65">
            <span>City of Golden Friendship • Heritage &amp; Commuter Atlas</span>
            <span className="hidden sm:inline">Scroll to Explore</span>
          </div>
        </div>
      </section>

      {/* 2. ASYMMETRIC PRINT MAGAZINE INTRODUCTION (5/7 SPLIT) */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
              I. The Living Transit Guide
            </p>
            <h2 className="mt-3 font-display text-4xl font-light leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              A city built for{' '}
              <span className="italic font-normal text-[#9A6B2F]">
                human speed.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-sm font-light leading-relaxed text-[#1C1917]/80 sm:text-base">
              <p className="first-letter:float-left first-letter:mr-3.5 first-letter:font-display first-letter:text-6xl first-letter:font-normal first-letter:leading-[0.82] first-letter:text-[#9A6B2F]">
                Long before ride-hailing apps, Cagayan de Oro engineered its own
                answer to tropical urban mobility. In 1964, local mechanic and
                entrepreneur Rafael D. Floirendo Sr. welded a symmetrical
                four-wheeled passenger carriage around a motorcycle—creating the
                beloved <em>motorela</em>.
              </p>
              <p>
                Today, for ₱10 to ₱14, that same open-air craft threads narrow
                Poblacion avenues between centuries-old cathedrals, bustling
                markets, university campuses, and riverside parks. Sakay
                Kagay-an maps every official route, real-time road speed, and
                cultural story in one quiet, navigable atlas.
              </p>
            </div>

            {/* Hairline Stat Ledger */}
            <div className="mt-12 grid grid-cols-2 border-y border-[#1C1917]/15 sm:grid-cols-4">
              {STAT_LEDGER.map((item, idx) => (
                <div
                  key={item.label}
                  className={`py-5 pr-4 ${
                    idx > 0 ? 'sm:border-l sm:border-[#1C1917]/15 sm:pl-5' : ''
                  }`}
                >
                  <p className="font-display text-3xl font-light italic text-[#1C1917] sm:text-4xl">
                    {item.figure}
                  </p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#1C1917]/60">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure>
              <div className="aspect-[4/5] overflow-hidden bg-[#E6DEC8]">
                <img
                  src="/images/places/spot-gaston-park.jpg"
                  alt="Gaston Park Fountain at sunset in Cagayan de Oro"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#1C1917]/15 pb-3">
                <span className="font-display text-lg italic text-[#1C1917]">
                  Gaston Park, Cagayan de Oro
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#1C1917]/55">
                  ₱10 from Cogon
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </motion.section>

      {/* 3. STAGGERED HERITAGE LANDMARK GALLERY */}
      <section className="border-t border-[#1C1917]/15 bg-[#EFE8DA]/65 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1C1917]/15 pb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
                II. Curated Heritage Trail
              </p>
              <h2 className="mt-2 font-display text-4xl font-light tracking-tight sm:text-5xl">
                Ten Landmarks,{' '}
                <span className="italic font-normal">Connected by Transit</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={onExploreMap}
              className="inline-flex items-center gap-2 border-b border-[#1C1917] pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C1917] transition-colors hover:border-[#9A6B2F] hover:text-[#9A6B2F]"
            >
              <span>View All on Map</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:gap-x-14">
            {spots.map((spot, idx) => (
              <motion.article
                key={spot.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
                className={idx % 2 === 1 ? 'md:mt-14' : ''}
              >
                <div className="group aspect-[4/3] overflow-hidden bg-[#E2D9C7]">
                  {spot.imageUrl && (
                    <img
                      src={spot.imageUrl}
                      alt={spot.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
                  <span>PLATE {String(idx + 1).padStart(2, '0')}</span>
                  <span>{spot.category}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-normal tracking-tight text-[#1C1917] sm:text-3xl">
                  {spot.name}
                </h3>
                <p className="mt-0.5 font-display text-lg italic text-[#1C1917]/70">
                  {spot.subtitle}
                </p>
                <p className="mt-3 text-xs font-light leading-relaxed text-[#1C1917]/75 sm:text-sm">
                  {spot.heritageBlurb}
                </p>

                <button
                  type="button"
                  onClick={() => onExploreSpotOnMap(spot.id)}
                  className="mt-4 inline-flex items-center gap-1.5 border-b border-[#1C1917]/35 pb-0.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] transition-colors hover:border-[#9A6B2F] hover:text-[#9A6B2F]"
                >
                  <span>Plan Route on Map</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DARK EDITORIAL TEASER FOR THE 1964 MOTORELA FOLIO */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.5 }}
        className="bg-[#161412] py-20 text-[#F5F0E6] sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <div className="border border-white/15 bg-[#0A1E3D] p-2">
              <img
                src="/images/motorela-blueprint.jpg"
                alt="1964 Cagayan de Oro Motorela architectural CAD blueprint"
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D7B377]">
              III. Philippine Patent No. 2243
            </p>
            <h2 className="mt-3 font-display text-4xl font-light leading-[1.04] tracking-tight sm:text-5xl">
              The 1964 Motorela{' '}
              <span className="italic font-normal text-[#E7C68E]">
                Monograph
              </span>
            </h2>
            <p className="mt-5 text-sm font-light leading-relaxed text-[#F5F0E6]/80">
              Explore the complete seven-chapter heritage brochure: from
              Spanish-era <em>caritelas</em> and Rafael D. Floirendo Sr.’s 1964
              prime-mover patent to an interactive seven-part mechanical
              blueprint, vernacular folk art, RTA route rules, and a Bisaya
              commuter phrasebook.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenMotorela}
                className="inline-flex items-center gap-2.5 border border-[#E7C68E]/60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#E7C68E] transition-colors hover:bg-[#E7C68E] hover:text-[#161412]"
              >
                <span>Read the Full Brochure</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenBlueprint}
                className="inline-flex items-center gap-2 border-b border-[#E7C68E]/50 pb-1 font-display text-lg italic text-[#E7C68E] transition-colors hover:border-[#E7C68E]"
              >
                <span>Inspect 1964 Blueprint</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 5. HOW THE INTERACTIVE MAP WORKS + EDITORIAL COLOPHON FOOTER */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1C1917]/15 pb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
              IV. Navigating Cagayan de Oro
            </p>
            <h2 className="mt-2 font-display text-3xl font-light tracking-tight sm:text-5xl">
              Built for Everyday Commuters &amp;{' '}
              <span className="italic font-normal">First-Time Visitors</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onExploreMap}
            className="inline-flex items-center gap-2 bg-[#1C1917] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:bg-[#9A6B2F]"
          >
            <span>Enter Interactive Map</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <article
              key={item.num}
              className="flex flex-col justify-between border border-[#1C1917]/15 bg-white/80 p-7 shadow-sm transition-colors hover:border-[#9A6B2F]/60"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#1C1917]/12 pb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A501C]">
                    {item.kicker}
                  </span>
                  <span className="font-display text-3xl italic font-light text-[#9A6B2F]">
                    {item.num}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-normal text-[#1C1917]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs font-light leading-relaxed text-[#1C1917]/75 sm:text-sm">
                  {item.detail}
                </p>
              </div>
              <p className="mt-6 border-t border-[#1C1917]/10 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1C1917]/55">
                {item.spec}
              </p>
            </article>
          ))}
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#1C1917]/20 pt-8 text-xs text-[#1C1917]/65">
          <div>
            <span className="font-display text-lg font-medium text-[#1C1917]">
              Sakay <span className="italic font-normal">Kagay-an</span>
            </span>
            <span className="ml-3 font-mono text-xs uppercase tracking-[0.16em]">
              Arts 1 • UP Diliman • Cagayan de Oro City
            </span>
          </div>

          <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-[0.18em]">
            <button
              type="button"
              onClick={onOpenMotorela}
              className="hover:text-[#1C1917]"
            >
              1964 Motorela
            </button>
            <button
              type="button"
              onClick={onExploreMap}
              className="hover:text-[#1C1917]"
            >
              Interactive Map
            </button>
            <button
              type="button"
              onClick={onOpenCredits}
              className="hover:text-[#1C1917]"
            >
              About &amp; Credits
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
};
