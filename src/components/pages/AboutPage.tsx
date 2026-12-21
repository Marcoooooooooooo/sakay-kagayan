import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  ExternalLink,
  HeartHandshake,
  Info,
  Scale,
} from 'lucide-react';
import { sourceAcknowledgments } from '../../data/citations';
import { EditorialNavbar } from '../ui/EditorialNavbar';

interface AboutPageProps {
  onGoLanding: () => void;
  onGoMap: () => void;
  onGoMotorela: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onGoLanding,
  onGoMap,
  onGoMotorela,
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
        activePage="about"
        isScrolled={isScrolled}
        onGoLanding={onGoLanding}
        onGoMap={onGoMap}
        onGoMotorela={onGoMotorela}
        onOpenCredits={() =>
          scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
        }
      />

      {/* Dark Editorial Header Banner */}
      <section className="border-b border-[#1C1917]/20 bg-[#1B1815] text-[#F5F0E6]">
        <div className="mx-auto max-w-5xl px-5 pb-12 pt-28 sm:px-8 sm:pt-32">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3 font-mono text-xs uppercase tracking-[0.14em] text-[#D7B377]">
            <span>Sakay Kagay-an • Project Dossier &amp; Credits</span>
            <span>Public Beta • Cagayan de Oro City</span>
          </div>

          <h1 className="mt-7 font-display text-5xl font-light leading-[0.98] tracking-tight sm:text-6xl">
            About{' '}
            <span className="italic font-normal text-[#E7C68E]">
              Sakay Kagay-an
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-[#F5F0E6]/85 sm:text-base">
            An open cultural heritage and public-transit atlas for Cagayan de Oro
            City—built to help visitors and locals explore museums, plazas,
            cathedrals, markets, and seaports without a private car.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onGoMap}
              className="inline-flex items-center gap-2 bg-[#E7C68E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C1917] transition-colors hover:bg-[#F5F0E6]"
            >
              <Compass className="h-4 w-4" />
              <span>Open Interactive Map</span>
            </button>
            <button
              type="button"
              onClick={onGoMotorela}
              className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:border-[#E7C68E] hover:text-[#E7C68E]"
            >
              <span>1964 Motorela Folio</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl space-y-16 px-5 py-16 sm:px-8">
        {/* Mission & Beta Status */}
        <section className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
              I. Civic &amp; Cultural Mission
            </p>
            <h2 className="font-display text-3xl font-light tracking-tight sm:text-4xl">
              Preserving Public Space at{' '}
              <span className="italic font-normal">Human Speed</span>
            </h2>
            <p className="text-sm font-light leading-relaxed text-[#1C1917]/80">
              Cagayan de Oro’s historic core—stretching from Gaston Park and St.
              Augustine Metropolitan Cathedral to Plaza Divisoria, Cogon Market,
              and Macabalan Port—was shaped around walkable plazas and shared
              street life. Centered on Rafael D. Floirendo Sr.’s{' '}
              <strong>1964 Motorela</strong> (Philippine Patent No. 2243), this
              atlas pairs vernacular transit knowledge with modern street
              routing.
            </p>
          </div>

          <aside className="space-y-4 border border-[#1C1917]/15 bg-white p-6 md:col-span-5">
            <div className="flex items-center gap-2 text-[#7A501C]">
              <Info className="h-4 w-4" />
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
                Public Beta Notice
              </p>
            </div>
            <p className="text-xs leading-relaxed text-[#1C1917]/80">
              Sakay Kagay-an is currently in <strong>public beta</strong>.
              Core Poblacion, Carmen, Cogon, Agora, Bulua, Uptown, and
              Laguindingan corridors are live, with additional barangay motorela
              loops and suburban jeepney spurs expanding continuously.
            </p>
            <div className="border-t border-[#1C1917]/12 pt-3 text-xs text-[#1C1917]/75">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#7A501C]">
                Academic Attribution
              </p>
              <p className="mt-1 font-medium text-[#1C1917]">
                Arts 1 — Department of Art Studies, Asso. Prof. Gonzales,
                University of the Philippines
              </p>
            </div>
          </aside>
        </section>

        {/* Data & Map Acknowledgments */}
        <section>
          <div className="mb-6 flex items-center gap-2.5 border-b border-[#1C1917]/20 pb-3">
            <HeartHandshake className="h-5 w-5 text-[#0284C7]" />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
                II. Open Cartography &amp; Sources
              </p>
              <h2 className="font-display text-3xl font-light text-[#1C1917]">
                Map, Telemetry &amp;{' '}
                <span className="italic font-normal">Archive Acknowledgments</span>
              </h2>
            </div>
          </div>

          <div className="divide-y divide-[#1C1917]/15 border-y border-[#1C1917]/15 bg-white">
            {sourceAcknowledgments.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 px-5 py-4"
              >
                <div>
                  <p className="text-sm font-semibold text-[#1C1917]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#1C1917]/70">
                    {item.description}
                  </p>
                </div>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${item.name}`}
                    className="shrink-0 border border-[#1C1917]/20 p-2 text-[#1C1917] transition-colors hover:border-[#9A6B2F] hover:text-[#9A6B2F]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Fare & Open Heritage Notice */}
        <section className="flex items-start gap-3 border-l-2 border-[#9A6B2F] bg-[#EFE8DA]/75 p-5 text-[#1C1917]/85">
          <Scale className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6B2F]" />
          <div className="space-y-1.5 text-xs leading-relaxed">
            <p className="font-semibold text-[#1C1917]">
              2026 Fare Matrix &amp; Open License Notice
            </p>
            <p>
              Base map data © OpenStreetMap contributors via OpenFreeMap; live
              traffic telemetry powered by TomTom; road routing via OSRM; terrain
              elevation via Mapzen Terrarium DEM; environmental layers referenced
              against DENR-EMB Region X and CDRRMD / Project NOAH baselines.
            </p>
            <p>
              Motorela fares follow Cagayan de Oro’s 2026 fuel-indexed tiered
              ordinance (<strong>₱10–₱14 regular</strong>), and jeepney fares
              follow the 2026 LTFRB Region X matrix (<strong>₱14 traditional</strong>{' '}
              / <strong>₱17 modern</strong> base 4 km), with statutory{' '}
              <strong>20% discounts</strong> for Students (RA 11314), Senior
              Citizens (RA 9994), and PWDs (RA 10754).
            </p>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1C1917]/20 pt-8">
          <button
            type="button"
            onClick={onGoLanding}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C1917] hover:text-[#9A6B2F]"
          >
            ← Back to Overview
          </button>
          <button
            type="button"
            onClick={onGoMap}
            className="inline-flex items-center gap-2 bg-[#1C1917] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:bg-[#9A6B2F]"
          >
            <span>Explore Interactive Map</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </footer>
      </main>
    </div>
  );
};
