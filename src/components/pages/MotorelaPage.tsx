import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
} from 'lucide-react';
import { EditorialNavbar } from '../ui/EditorialNavbar';
import { MotorelaBlueprint } from './MotorelaBlueprint';

interface MotorelaPageProps {
  targetSection?: string | null;
  onNavigateSection?: (sectionId: string) => void;
  onGoLanding: () => void;
  onBackToMap: () => void;
  onExploreSpotOnMap?: (spotId: string) => void;
  onOpenCredits: () => void;
}

const ARCHIVAL_SPECS = [
  { label: 'Year Invented', value: '1964' },
  { label: 'Inventor', value: 'Rafael D. Floirendo Sr.' },
  { label: 'Philippine Patent', value: 'Patent No. 2243' },
  { label: 'Chassis Stance', value: '4-Wheel Symmetrical' },
  { label: 'Seating Capacity', value: '6 – 8 Passengers' },
  { label: '2026 Base Fare', value: '₱10 – ₱14 (Tiered)' },
];

const CHAPTER_LINKS = [
  { id: 'origins', label: 'Origins' },
  { id: 'chronicle', label: 'Chronicle' },
  { id: 'blueprint', label: 'Blueprint' },
  { id: 'craft', label: 'Folk Craft' },
  { id: 'routes-rta', label: 'Fares & RTA' },
  { id: 'gallery', label: 'Field Gallery' },
  { id: 'higala-guide', label: 'Phrasebook' },
];

const MOTORELA_FARE_TIERS = [
  {
    gasRange: '₱65.01 – ₱75.00 / L',
    regular: '₱10.00',
    discounted: '₱8.00',
    note: 'Baseline inner-city loop',
  },
  {
    gasRange: '₱75.01 – ₱85.00 / L',
    regular: '₱12.00',
    discounted: '₱9.60',
    note: 'Standard fuel bracket',
  },
  {
    gasRange: '₱85.01 – ₱95.00 / L',
    regular: '₱13.00',
    discounted: '₱10.40',
    note: 'Elevated pump-price tier',
  },
  {
    gasRange: '₱95.01 – ₱105.00 / L',
    regular: '₱14.00',
    discounted: '₱11.20',
    note: 'High fuel-price ceiling',
  },
];

const MOTORELA_GALLERY_PLATES = [
  {
    id: 'plate-01',
    num: 'PLATE 01',
    category: 'Symmetrical Profile',
    imageUrl: '/images/motorela/motorela-profile.jpg',
    title: 'Four-Wheel Carriage vs. Sidecar Tricycle',
    caption:
      'Side-by-side street comparison showing how Floirendo’s symmetrical 4-wheel carriage centers weight evenly behind the motorcycle prime mover, eliminating lateral pull.',
  },
  {
    id: 'plate-02',
    num: 'PLATE 02',
    category: 'Proportion & Clearance',
    imageUrl: '/images/motorela/motorela-comparison.jpg',
    title: 'Twin-Bench Cabin & Canopy Stance',
    caption:
      'Notice the high-clearance canopy, welded tubular steel frame, and rear entry step designed for quick boarding along Poblacion and Cogon streets.',
  },
  {
    id: 'plate-03',
    num: 'PLATE 03',
    category: 'Living Streetscape',
    imageUrl: '/images/motorela/motorela-street.jpg',
    title: 'Daily Commuter Service in Northern Mindanao',
    caption:
      'Hand-lettered destination placards, custom vinyl upholstery, and open-air side windows turn every neighborhood ride into a moving civic living room.',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Wheels & Balance',
    motorela: '4 wheels (symmetrical carriage behind motorcycle)',
    tricycle: '3 wheels (asymmetric sidecar attached to one side)',
    jeepney: '4 wheels (full automotive chassis & diesel/Euro-4 van)',
  },
  {
    feature: 'Typical Capacity',
    motorela: '6–8 passengers (facing twin benches + front rider)',
    tricycle: '3–5 passengers (cramped sidecar + backride)',
    jeepney: '16–24 passengers (longitudinal rear cabin)',
  },
  {
    feature: 'Street Agility',
    motorela: 'High — threads narrow Poblacion, Cogon & barangay lanes',
    tricycle: 'High — suited for short subdivision hops',
    jeepney: 'Moderate — built for major arterials (C.M. Recto, Masterson)',
  },
  {
    feature: 'Regional Origin',
    motorela: 'Cagayan de Oro City (1964 • Rafael D. Floirendo Sr.)',
    tricycle: 'Nationwide post-war adaptation',
    jeepney: 'Manila / Luzon post-WWII surplus evolution',
  },
  {
    feature: 'Typical 2026 CDO Fare',
    motorela: '₱10 – ₱14 tiered inner-city loop',
    tricycle: '₱15 – ₱25+ point-to-point',
    jeepney: '₱14 (Trad.) / ₱17 (Modern) base 4 km',
  },
];

const HISTORICAL_CHRONICLE = [
  {
    era: '1890s–1950s',
    tag: 'Pre-Motorized Era',
    title: 'Horse-Drawn Caritelas & Old Cagayan de Misamis',
    summary:
      'Before engines hummed along the Cagayan River, commuters traveled between Gaston Park, St. Augustine Cathedral, Plaza Divisoria, and the 1922 Water Tower aboard wooden horse-drawn caritelas.',
    detail:
      'When Cagayan de Oro received its City Charter in 1950, rapid post-war trade around Cogon Market and Macabalan Port outgrew animal-drawn carts—creating urgent demand for a compact, locally repairable urban carrier.',
  },
  {
    era: '1964',
    tag: 'The Breakthrough',
    title: 'Rafael D. Floirendo Sr. Builds the First Motorela',
    summary:
      'Cagayan de Oro mechanic and automotive entrepreneur Rafael D. Floirendo Sr. welded a balanced four-wheeled carriage directly behind a single motorcycle prime mover.',
    detail:
      'Initially built to haul goods for his family’s Northern Mindanao automotive business, neighbors quickly saw its passenger potential: two inward-facing benches shielded from sun and rain, gliding smoothly without sidecar pull.',
  },
  {
    era: '1965',
    tag: 'Philippine Patent #2243',
    title: 'National Patent Protection & Local Talyer Boom',
    summary:
      'Recognizing the originality of his “four-wheeled motorcycle-driven vehicle,” Floirendo traveled to Manila in 1965 and secured Philippine Patent No. 2243.',
    detail:
      'Neighborhood welding shops (talyer) across Cagayan de Oro began fabricating steel bodies around standard utility motorcycles, turning the motorela into an open-source vernacular manufacturing craft.',
  },
  {
    era: '1970s–1990s',
    tag: 'Regional Identity',
    title: 'Spread Across Mindanao & Rise of Vernacular Folk Art',
    summary:
      'From Cagayan de Oro, the motorela spread to Iligan, Bukidnon, Camiguin, and parts of the Visayas—each city adapting its proportions and route colors.',
    detail:
      'In CDO, drivers and welders transformed cabins into moving folk galleries featuring hand-lettered route placards, vinyl upholstery, curtains, religious medallions, and family mottos.',
  },
  {
    era: '2000s–2010s',
    tag: 'Cultural Icon',
    title: 'Civic Symbol & International Contemporary Art Stage',
    summary:
      'Far more than utility transit, the Cagayan de Oro motorela earned recognition as living Mindanao design heritage—even appearing in international exhibitions such as the Singapore Biennale.',
    detail:
      'Generations of Xavier University, Capitol University, and Lourdes College students grew up commuting shoulder-to-shoulder inside its 6-seat cabin.',
  },
  {
    era: '2020s–Present',
    tag: 'LPTRP & Slow Tourism',
    title: 'Last-Mile Feeder & Car-Free Heritage Exploration',
    summary:
      'Under Cagayan de Oro’s Local Public Transport Route Plan (LPTRP) and Roads and Traffic Administration (RTA) ordinances, motorelas serve as the city’s agile inner-city feeder network.',
    detail:
      'With ₱10–₱13 fares connecting markets, seaports, parks, and century-old museums, the motorela remains the most sustainable, human-scale way to experience the City of Golden Friendship.',
  },
];

const CRAFT_PILLARS = [
  {
    roman: 'I.',
    subtitle: 'Social Architecture',
    title: 'The “Rolling Sala” of Kagay-an',
    body: 'Because two padded benches face inward across a narrow aisle, passengers make natural eye contact. Vendors, students, and visitors pass coins forward hand-to-hand (“Palihug sa plete!”), turning a 6-minute ride into an everyday civic living room.',
  },
  {
    roman: 'II.',
    subtitle: 'Vernacular Folk Art',
    title: 'Talyer Metalcraft & Hand-Lettered Placards',
    body: 'Every unit is hand-built in neighborhood welding shops using tubular steel frames, sheet-metal aprons, custom tufted vinyl, chrome trim, and bold brush-painted destination boards that give each route its unmistakable street personality.',
  },
  {
    roman: 'III.',
    subtitle: 'Tropical Climate Design',
    title: 'Cross-Breeze Windows & Roll-Down Rain Tarps',
    body: 'Wide open-air side windows channel cool river breezes during humid afternoons, while rolled canvas or clear-plastic curtains snap down in seconds whenever sudden Northern Mindanao rainstorms sweep across Poblacion.',
  },
  {
    roman: 'IV.',
    subtitle: 'Equitable Public Space',
    title: 'Heritage Access Without Private Cars',
    body: 'In historic districts like Gaston Park, Cathedral, and Plaza Divisoria where wide buses cannot maneuver, the compact four-wheel motorela keeps public museums and plazas accessible to everyone for ₱10–₱13.',
  },
];

const BISAYA_PHRASES = [
  {
    phrase: 'Lugar lang!',
    meaning: 'Please pull over / stop here.',
    pronunciation: 'loo-GAHR lahng',
    whenToUse:
      'Call out clearly (or tap the metal roof rail) about 10–15 meters before your landmark or corner.',
  },
  {
    phrase: 'Plete, palihug!',
    meaning: 'Here is my fare, please pass it forward.',
    pronunciation: 'PLEH-teh, pah-LEE-hoog',
    whenToUse:
      'Say this while handing ₱10–₱13 coins to the passenger seated closer to the driver.',
  },
  {
    phrase: 'Moagi sa Gaston / Divisoria?',
    meaning: 'Does this pass by Gaston Park / Divisoria?',
    pronunciation: 'mo-AH-gee sah Gahs-TOHN',
    whenToUse:
      'Quick check with the driver at Cogon Market or Velez St. before stepping onto the rear board.',
  },
  {
    phrase: 'Estudyante / Senior ko.',
    meaning: 'I am a student / senior citizen (20% discount).',
    pronunciation: 'es-too-DYAHN-teh ko',
    whenToUse:
      'Present your valid school, senior, or PWD ID when paying to avail the statutory 20% fare discount.',
  },
  {
    phrase: 'Tagpila ang plete paingon sa...?',
    meaning: 'How much is the fare going to...?',
    pronunciation: 'tahg-PEE-lah ahng PLEH-teh',
    whenToUse:
      'Helpful when boarding longer jeepney corridors (Lumbia R1/R2, Carmen R3, Bulua R4/R5, Puerto).',
  },
  {
    phrase: 'Salamat, Kuya!',
    meaning: 'Thank you, driver!',
    pronunciation: 'sah-LAH-maht, KOO-yah',
    whenToUse:
      'A warm Cagayan de Oro farewell as you step off the rear curb platform.',
  },
];

export const MotorelaPage: React.FC<MotorelaPageProps> = ({
  targetSection,
  onNavigateSection,
  onGoLanding,
  onBackToMap,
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

  const [openPhraseIndex, setOpenPhraseIndex] = useState<number>(0);

  const handleJumpToSection = (sectionId: string) => {
    onNavigateSection?.(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!targetSection) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetSection);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [targetSection]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setIsScrolled(e.currentTarget.scrollTop > 56);
  };

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      className="h-[100dvh] w-full overflow-y-auto scroll-smooth bg-[#F5F0E6] text-[#1C1917]"
    >
      {/* Top Reading Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#9A6B2F]"
      />

      <EditorialNavbar
        activePage="motorela"
        isScrolled={isScrolled}
        onGoLanding={onGoLanding}
        onGoMap={onBackToMap}
        onGoMotorela={() =>
          scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
        }
        onOpenCredits={onOpenCredits}
      />

      {/* 1. MUSEUM MONOGRAPH SPLIT COVER HERO (Distinct from Overview Page) */}
      <section className="relative overflow-hidden border-b border-[#1C1917]/20 bg-[#1B1815] text-[#F5F0E6]">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-24 sm:px-8 sm:pt-28 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3 font-mono text-xs uppercase tracking-[0.14em] text-[#D7B377]">
            <span>Monograph No. 01 • Cagayan de Oro Cultural Archive</span>
            <span>Established 1964 • Philippine Patent No. 2243</span>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <span className="inline-block border border-[#E7C68E]/40 bg-[#E7C68E]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E7C68E]">
                Vernacular Paratransit Dossier
              </span>
              <h1 className="mt-4 font-display text-5xl font-light leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.6rem]">
                The 1964{' '}
                <span className="italic font-normal text-[#E7C68E]">
                  Motorela
                </span>
                <br />
                of Kagay-an.
              </h1>

              <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-[#F5F0E6]/85 sm:text-base">
                Invented in Cagayan de Oro in 1964 by{' '}
                <strong className="font-medium text-[#E7C68E]">
                  Rafael D. Floirendo Sr.
                </strong>{' '}
                and patented in 1965, the symmetrical four-wheeled{' '}
                <em>motorela</em> blends “motorized” and “caritela” into
                Northern Mindanao’s enduring rolling sala.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => handleJumpToSection('blueprint')}
                  className="inline-flex items-center gap-2 bg-[#E7C68E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C1917] transition-colors hover:bg-[#F5F0E6]"
                >
                  <span>Inspect 1964 Blueprint</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onBackToMap}
                  className="inline-flex items-center gap-2 border-b border-[#F5F0E6]/50 pb-1 font-display text-xl italic text-[#F5F0E6] transition-colors hover:border-[#E7C68E] hover:text-[#E7C68E]"
                >
                  <Compass className="h-4 w-4" />
                  <span>Plan Your Heritage Commute</span>
                </button>
              </div>
            </motion.div>

            {/* Right: Real Motorela Archival Photograph Plate */}
            <motion.figure
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-6"
            >
              <div className="border border-[#E7C68E]/30 bg-[#F5F0E6] p-2.5 shadow-2xl">
                <div className="aspect-[16/10] overflow-hidden bg-[#2A2520]">
                  <img
                    src="/images/motorela/motorela-profile.jpg"
                    alt="Symmetrical four-wheeled Northern Mindanao motorela beside a sidecar tricycle"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[#1C1917]">
                  <span className="font-display text-base italic font-medium">
                    Archival Field Plate — Symmetrical 4-Wheel Motorela (right) vs. Sidecar Tricycle
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A501C]">
                    Patent No. 2243
                  </span>
                </figcaption>
              </div>
            </motion.figure>
          </div>

          {/* 6-Column Archival Spec Strip */}
          <div className="mt-10 grid grid-cols-2 border-t border-white/15 pt-5 sm:grid-cols-3 lg:grid-cols-6">
            {ARCHIVAL_SPECS.map((item, idx) => (
              <div
                key={item.label}
                className={`py-2 pr-4 ${
                  idx > 0 ? 'lg:border-l lg:border-white/15 lg:pl-4' : ''
                }`}
              >
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D7B377]">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-lg font-normal text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUB-NAV CHAPTER BAR (Centered & Decluttered) */}
      <nav
        aria-label="Folio chapters"
        className="border-b border-[#1C1917]/15 bg-[#EFE8DA]/90"
      >
        <div className="no-scrollbar mx-auto flex max-w-6xl items-center justify-start gap-x-6 gap-y-2 overflow-x-auto px-5 py-3.5 sm:px-8 md:flex-wrap md:justify-center lg:gap-x-8">
          {CHAPTER_LINKS.map((link, idx) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleJumpToSection(link.id)}
              className={`shrink-0 whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.14em] transition-colors hover:text-[#9A6B2F] ${
                targetSection === link.id
                  ? 'text-[#9A6B2F] underline underline-offset-4'
                  : 'text-[#1C1917]/75'
              }`}
            >
              <span className="mr-1.5 text-[10px] text-[#9A6B2F]/80">
                {String(idx + 1).padStart(2, '0')}
              </span>
              {link.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-7xl space-y-24 px-5 py-16 pb-24 sm:px-8 sm:py-20 lg:px-12">
        {/* CHAPTER I: ORIGINS & COMPARISON LEDGER */}
        <motion.section
          id="origins"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-24 space-y-12"
        >
          <div className="border-b border-[#1C1917]/20 pb-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
              Chapter I • Origins &amp; Etymology
            </p>
            <h2 className="mt-2 font-display text-4xl font-light tracking-tight sm:text-5xl">
              “Motorized” + “Caritela”:{' '}
              <span className="italic font-normal">
                Anatomy of a Homegrown Invention
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 text-sm font-light leading-relaxed text-[#1C1917]/80 lg:col-span-7 sm:text-base">
              <p className="first-letter:float-left first-letter:mr-3.5 first-letter:font-display first-letter:text-6xl first-letter:font-normal first-letter:leading-[0.82] first-letter:text-[#9A6B2F]">
                Unlike the asymmetric three-wheeled sidecar tricycles found in
                most Philippine towns, Cagayan de Oro’s{' '}
                <strong className="font-semibold text-[#1C1917]">
                  motorela
                </strong>{' '}
                is a symmetrical{' '}
                <strong className="font-semibold text-[#1C1917]">
                  four-wheeled prime-mover carriage
                </strong>
                . Its very name—coined by combining <em>“motorized”</em> and{' '}
                <em>“caritela”</em> (the Spanish-era horse-drawn carriage)—tells
                the story of how Kagay-anon mechanics modernized street mobility
                without losing human warmth.
              </p>
              <p>
                In <strong className="font-semibold text-[#1C1917]">1964</strong>
                , local businessman and automotive enthusiast{' '}
                <strong className="font-semibold text-[#1C1917]">
                  Rafael D. Floirendo Sr.
                </strong>
                , whose family operated Northern Mindanao automotive
                dealerships, built the first prototype by coupling a covered
                twin-wheel carriage to the rear of a single motorcycle.
                Initially used to ferry business cargo, neighbors immediately
                recognized its promise for everyday commuters—prompting
                Floirendo to secure{' '}
                <strong className="font-semibold text-[#1C1917]">
                  Philippine Patent No. 2243
                </strong>{' '}
                in Manila in 1965.
              </p>

              <div className="border-y border-[#1C1917]/15 bg-[#EFE8DA]/55 px-5 py-4 text-xs text-[#1C1917]/85">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
                  Etymology Note
                </p>
                <p className="mt-1.5 leading-relaxed">
                  <strong>Motor</strong> (motorcycle drive unit) +{' '}
                  <strong>Caretela / Caritela</strong> (traditional two-wheeled
                  passenger carriage) = <strong>Motorela</strong>.
                </p>
              </div>
            </div>

            <aside className="flex flex-col justify-between gap-6 lg:col-span-5">
              <blockquote className="border-l-2 border-[#9A6B2F] pl-6 py-1">
                <p className="font-display text-2xl italic leading-snug text-[#1C1917]">
                  “Where a bus is too wide and a sidecar pulls to one side, the
                  motorela glides straight down old Poblacion streets—carrying
                  six neighbors face-to-face for the price of a snack.”
                </p>
                <footer className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-[#1C1917]/55">
                  • Cagayan de Oro Urban Craft Tradition
                </footer>
              </blockquote>

              <div className="border border-[#1C1917]/15 bg-white p-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
                  Archival Patent Summary
                </p>
                <dl className="mt-3 divide-y divide-[#1C1917]/10 text-xs">
                  <div className="flex justify-between py-2">
                    <dt className="text-[#1C1917]/65">Patent Title</dt>
                    <dd className="font-semibold text-[#1C1917]">4-Wheel Motor Carriage</dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-[#1C1917]/65">Patent No.</dt>
                    <dd className="font-mono font-semibold text-[#1C1917]">PH-2243 (1965)</dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-[#1C1917]/65">Origin City</dt>
                    <dd className="font-semibold text-[#1C1917]">Cagayan de Oro</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>

          {/* Balanced Two-Column Photographic Plates */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <figure className="border border-[#1C1917]/15 bg-white p-2.5 shadow-sm">
              <div className="aspect-[16/10] overflow-hidden bg-[#E2D9C7]">
                <img
                  src="/images/motorela/motorela-comparison.jpg"
                  alt="Real comparison between a four-wheeled motorela (left) and a three-wheeled sidecar tricycle (right)"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 px-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#1C1917]/75">
                Plate A • Symmetrical 4-wheel Motorela (left) vs. 3-wheel sidecar tricycle (right)
              </figcaption>
            </figure>

            <figure className="border border-[#1C1917]/15 bg-white p-2.5 shadow-sm">
              <div className="aspect-[16/10] overflow-hidden bg-[#E2D9C7]">
                <img
                  src="/images/motorela/motorela-street.jpg"
                  alt="Motorelas operating along a Northern Mindanao street"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 px-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#1C1917]/75">
                Plate B • Active motorelas serving daily inner-city street corridors
              </figcaption>
            </figure>
          </div>

          {/* Hairline-Ruled Comparison Ledger */}
          <div className="border-t border-[#1C1917]/20 pt-6">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl font-normal text-[#1C1917]">
                Field Comparison:{' '}
                <span className="italic">
                  Motorela vs. Sidecar Tricycle vs. Jeepney
                </span>
              </h3>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
                Archival Spec Table
              </span>
            </div>
            <div className="overflow-x-auto border-y border-[#1C1917]/20">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#1C1917]/15 bg-[#EFE8DA]/80 font-mono text-xs uppercase tracking-[0.16em] text-[#1C1917]/70">
                    <th className="px-4 py-3.5">Feature</th>
                    <th className="px-4 py-3.5 text-[#9A6B2F]">
                      CDO Motorela (1964)
                    </th>
                    <th className="px-4 py-3.5">Sidecar Tricycle</th>
                    <th className="px-4 py-3.5">LPTRP Jeepney</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1C1917]/10">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#EFE8DA]/40">
                      <td className="px-4 py-3.5 font-semibold text-[#1C1917]">
                        {row.feature}
                      </td>
                      <td className="bg-[#EFE8DA]/45 px-4 py-3.5 font-medium text-[#1C1917]">
                        {row.motorela}
                      </td>
                      <td className="px-4 py-3.5 text-[#1C1917]/70">
                        {row.tricycle}
                      </td>
                      <td className="px-4 py-3.5 text-[#1C1917]/70">
                        {row.jeepney}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.section>

        {/* CHAPTER II: SCULPTURAL HISTORICAL CHRONICLE */}
        <motion.section
          id="chronicle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-24"
        >
          <div className="mb-10 border-b border-[#1C1917]/20 pb-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
              Chapter II • Historical Chronicle
            </p>
            <h2 className="mt-2 font-display text-4xl font-light tracking-tight sm:text-5xl">
              Six Decades on Cagayan de Oro Streets{' '}
              <span className="italic font-normal">(1890s → Present)</span>
            </h2>
          </div>

          <div className="divide-y divide-[#1C1917]/15 border-b border-[#1C1917]/15">
            {HISTORICAL_CHRONICLE.map((item, idx) => (
              <motion.article
                key={item.era}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:gap-10 md:py-10"
              >
                <div className="md:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
                    {item.tag}
                  </p>
                  <p className="mt-1 font-display text-4xl font-light italic text-[#1C1917] sm:text-5xl">
                    {item.era}
                  </p>
                </div>

                <div className="space-y-3 md:col-span-8">
                  <h3 className="font-display text-2xl font-normal text-[#1C1917] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="text-sm font-normal leading-relaxed text-[#1C1917]/85">
                    {item.summary}
                  </p>
                  <p className="text-xs font-light leading-relaxed text-[#1C1917]/70 sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* CHAPTER III: INTERACTIVE ARCHITECTURAL BLUEPRINT */}
        <motion.section
          id="blueprint"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-24"
        >
          <div className="mb-6 border-b border-[#1C1917]/20 pb-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
              Chapter III • Vernacular Engineering
            </p>
            <h2 className="mt-2 font-display text-4xl font-light tracking-tight sm:text-5xl">
              Architectural Anatomy of{' '}
              <span className="italic font-normal">Patent No. 2243</span>
            </h2>
            <p className="mt-2 max-w-3xl text-xs font-light leading-relaxed text-[#1C1917]/75 sm:text-sm">
              Select callouts 01–07 on the drawing or mechanical parts list to
              inspect how Floirendo’s four-wheel prime-mover subframe balances
              stability, tropical airflow, and neighborhood weld-shop
              repairability.
            </p>
          </div>
          <MotorelaBlueprint />
        </motion.section>

        {/* CHAPTER IV: FOLK ART, CRAFTSMANSHIP & SOCIAL SPACE */}
        <motion.section
          id="craft"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-24"
        >
          <div className="mb-8 grid grid-cols-1 items-end gap-8 border-b border-[#1C1917]/20 pb-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
                Chapter IV • Culture, Aesthetics &amp; Social Space
              </p>
              <h2 className="mt-2 font-display text-4xl font-light tracking-tight sm:text-5xl">
                The “Rolling Sala” &amp;{' '}
                <span className="italic font-normal">Vernacular Folk Craft</span>
              </h2>
              <p className="mt-3 max-w-2xl text-xs font-light leading-relaxed text-[#1C1917]/75 sm:text-sm">
                Beyond mechanical ingenuity, every motorela is hand-finished by neighborhood welders, tinsmiths, and upholsterers—turning daily transit into a moving gallery of Cagayan de Oro civic identity.
              </p>
            </div>
            <figure className="border border-[#1C1917]/15 bg-white p-2 shadow-sm lg:col-span-5">
              <div className="aspect-[16/9] overflow-hidden bg-[#E2D9C7]">
                <img
                  src="/images/motorela/motorela-street.jpg"
                  alt="Motorelas operating along a Northern Mindanao street"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-1.5 px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1C1917]/65">
                Northern Mindanao streetscape — active motorelas in daily commuter service
              </figcaption>
            </figure>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CRAFT_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="flex flex-col justify-between border border-[#1C1917]/15 bg-white/85 p-7 shadow-sm transition-colors hover:border-[#9A6B2F]/60"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#1C1917]/12 pb-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A501C]">
                      {pillar.subtitle}
                    </span>
                    <span className="font-display text-3xl italic font-light text-[#9A6B2F]">
                      {pillar.roman}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-normal text-[#1C1917]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-xs font-light leading-relaxed text-[#1C1917]/75 sm:text-sm">
                    {pillar.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* CHAPTER V: ROUTES, COLOR-CODING, FARES & RTA CIVIC GUIDE */}
        <motion.section
          id="routes-rta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-24"
        >
          <div className="mb-8 border-b border-[#1C1917]/20 pb-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
              Chapter V • Civic Transit &amp; Regulation
            </p>
            <h2 className="mt-2 font-display text-4xl font-light tracking-tight sm:text-5xl">
              Routes, RTA Oversight &amp;{' '}
              <span className="italic font-normal">Commuter Rights</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <article className="flex flex-col border border-[#1C1917]/15 bg-white shadow-sm">
              <div className="flex items-center justify-between bg-[#1C1917] px-5 py-3 text-[#F5F0E6]">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E7C68E]">
                  Network Structure
                </span>
                <span className="font-display text-2xl italic text-[#E7C68E]">I</span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-normal text-[#1C1917]">
                    Inner-City Loops &amp; LPTRP
                  </h3>
                  <p className="mt-2.5 text-xs font-light leading-relaxed text-[#1C1917]/75 sm:text-sm">
                    Under Cagayan de Oro’s Local Public Transport Route Plan
                    (LPTRP), <strong>motorelas</strong> serve dense inner-city
                    neighborhoods (Poblacion, Cogon, Divisoria, Gaston, Carmen,
                    Macabalan, Nazareth), while <strong>Jeepneys (R1–R5)</strong>{' '}
                    handle long corridors along C.M. Recto, Masterson Uptown, Bulua,
                    and Puerto.
                  </p>
                </div>
                <p className="mt-5 border-t border-[#1C1917]/10 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7A501C]">
                  Routes: Rela-1..4 · Jeepney R1–R5
                </p>
              </div>
            </article>

            <article className="flex flex-col border border-[#1C1917]/15 bg-white shadow-sm">
              <div className="flex items-center justify-between bg-[#1C1917] px-5 py-3 text-[#F5F0E6]">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E7C68E]">
                  Municipal Enforcement
                </span>
                <span className="font-display text-2xl italic text-[#E7C68E]">II</span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-normal text-[#1C1917]">
                    RTA Regulation &amp; Safety
                  </h3>
                  <p className="mt-2.5 text-xs font-light leading-relaxed text-[#1C1917]/75 sm:text-sm">
                    The <strong>Roads and Traffic Administration (RTA)</strong>{' '}
                    enforces city franchises, color-coded zone markings, anti-colorum
                    checks, and arterial highway restrictions. Look for the{' '}
                    <strong>displayed cabin fare matrix</strong> and official body
                    number on every licensed unit.
                  </p>
                </div>
                <p className="mt-5 border-t border-[#1C1917]/10 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7A501C]">
                  RTA Franchise &amp; Zone Markings
                </p>
              </div>
            </article>

            <article className="flex flex-col border border-[#1C1917]/15 bg-white shadow-sm">
              <div className="flex items-center justify-between bg-[#1C1917] px-5 py-3 text-[#F5F0E6]">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E7C68E]">
                  Statutory Discounts
                </span>
                <span className="font-display text-2xl italic text-[#E7C68E]">III</span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-normal text-[#1C1917]">
                    Fares &amp; 20% Discounts
                  </h3>
                  <p className="mt-2.5 text-xs font-light leading-relaxed text-[#1C1917]/75 sm:text-sm">
                    Under CDO’s March 2026 fuel-indexed fare ordinance,
                    motorela fares adjust between <strong>₱10–₱14</strong>;
                    traditional jeepneys start at <strong>₱14</strong> (modern{' '}
                    <strong>₱17</strong>). Students (RA 11314), Senior Citizens
                    (RA 9994), and PWDs (RA 10754) receive a mandatory{' '}
                    <strong>20% discount</strong>—toggle this in Map Settings.
                  </p>
                </div>
                <p className="mt-5 border-t border-[#1C1917]/10 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7A501C]">
                  ₱10–₱14 Tiered · -20% RA 11314 / 9994 / 10754
                </p>
              </div>
            </article>
          </div>

          {/* Official 2026 CDO Fare Matrices */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="border border-[#1C1917]/20 bg-white lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/15 bg-[#EFE8DA]/80 px-5 py-3.5">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#7A501C]">
                    2026 Official CDO Motorela Fare Matrix
                  </p>
                  <p className="mt-0.5 text-xs text-[#1C1917]/70">
                    Amending City Ord. No. 13431-2018 • Fuel-Indexed Tiered Rates (Posted Matrix Required)
                  </p>
                </div>
                <span className="border border-[#9A6B2F]/40 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#7A501C]">
                  MARCH 2026
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#1C1917]/15 bg-[#FAF7F2] font-mono text-[11px] uppercase tracking-[0.12em] text-[#1C1917]/70">
                      <th className="px-5 py-3">Local Gasoline Price</th>
                      <th className="px-4 py-3">Regular Fare</th>
                      <th className="px-4 py-3 text-[#7A501C]">Student / Senior / PWD (−20%)</th>
                      <th className="px-4 py-3">Tier Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1C1917]/10">
                    {MOTORELA_FARE_TIERS.map((tier) => (
                      <tr key={tier.gasRange} className="hover:bg-[#EFE8DA]/35">
                        <td className="px-5 py-3 font-mono font-medium text-[#1C1917]">
                          {tier.gasRange}
                        </td>
                        <td className="px-4 py-3 font-bold text-[#1C1917]">
                          {tier.regular}
                        </td>
                        <td className="px-4 py-3 font-bold text-[#7A501C]">
                          {tier.discounted}
                        </td>
                        <td className="px-4 py-3 text-[#1C1917]/70">
                          {tier.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <aside className="flex flex-col justify-between border border-[#1C1917]/20 bg-[#1C1917] p-6 text-[#F5F0E6] lg:col-span-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#E7C68E]">
                  LTFRB Region X Reference (2026)
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-normal text-white">
                  PUJ Jeepney <span className="italic">Base Fares</span>
                </h3>
                <div className="mt-4 space-y-3 border-t border-white/15 pt-4 text-xs">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[#F5F0E6]/80">Traditional PUJ (First 4 km)</span>
                    <span className="font-mono text-sm font-bold text-[#E7C68E]">₱14.00</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 text-[11px] text-[#F5F0E6]/65">
                    <span>Succeeding km / −20% Min</span>
                    <span className="font-mono">+₱2.00/km · ₱11.20</span>
                  </div>
                  <div className="my-2 h-px bg-white/10" />
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[#F5F0E6]/80">Modern PUJ (First 4 km)</span>
                    <span className="font-mono text-sm font-bold text-[#E7C68E]">₱17.00</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 text-[11px] text-[#F5F0E6]/65">
                    <span>Succeeding km / −20% Min</span>
                    <span className="font-mono">+₱2.40/km · ₱13.60</span>
                  </div>
                </div>
              </div>
              <p className="mt-5 border-t border-white/15 pt-3 text-[11px] leading-relaxed text-[#F5F0E6]/70">
                Drivers must display an official LGU fare matrix inside the cabin before charging above the base rate.
              </p>
            </aside>
          </div>
        </motion.section>

        {/* CHAPTER VI: MOTORELA FIELD PHOTOGRAPHY & CRAFT GALLERY */}
        <motion.section
          id="gallery"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-24"
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#1C1917]/20 pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
                Chapter VI • Field Photography
              </p>
              <h2 className="mt-2 font-display text-4xl font-light tracking-tight sm:text-5xl">
                The Motorela{' '}
                <span className="italic font-normal">
                  in Frame &amp; Detail
                </span>
              </h2>
            </div>
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex items-center gap-1.5 border-b border-[#1C1917] pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C1917] transition-colors hover:border-[#9A6B2F] hover:text-[#9A6B2F]"
            >
              <span>Open Route Finder</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {MOTORELA_GALLERY_PLATES.map((plate) => (
              <figure
                key={plate.id}
                className="group flex flex-col border border-[#1C1917]/15 bg-white p-3 shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E2D9C7]">
                  <img
                    src={plate.imageUrl}
                    alt={plate.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <figcaption className="mt-4 flex flex-1 flex-col justify-between px-1 pb-1">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
                      <span>{plate.num}</span>
                      <span>{plate.category}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl font-normal text-[#1C1917]">
                      {plate.title}
                    </h3>
                    <p className="mt-2 text-xs font-light leading-relaxed text-[#1C1917]/75">
                      {plate.caption}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </motion.section>

        {/* CHAPTER VII: INTERACTIVE BISAYA PHRASEBOOK & CHECKLIST */}
        <motion.section
          id="higala-guide"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-24"
        >
          <div className="mb-8 border-b border-[#1C1917]/20 pb-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
              Chapter VII • Visitor Field Guide
            </p>
            <h2 className="mt-2 font-display text-4xl font-light tracking-tight sm:text-5xl">
              Ride Like a Higala:{' '}
              <span className="italic font-normal">
                Bisaya Phrasebook &amp; Etiquette
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Minimalist 1px-Ruled Accordion Phrasebook */}
            <div className="divide-y divide-[#1C1917]/15 border-y border-[#1C1917]/15 lg:col-span-7">
              {BISAYA_PHRASES.map((item, idx) => {
                const isOpen = openPhraseIndex === idx;
                return (
                  <div key={item.phrase}>
                    <button
                      type="button"
                      onClick={() => setOpenPhraseIndex(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#9A6B2F]"
                    >
                      <div>
                        <span className="font-display text-2xl italic text-[#1C1917]">
                          “{item.phrase}”
                        </span>
                        <span className="ml-3 text-xs font-light text-[#1C1917]/70">
                          — {item.meaning}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#1C1917]/50 transition-transform ${
                          isOpen ? 'rotate-180 text-[#9A6B2F]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden pb-4 text-xs"
                        >
                          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9A6B2F]">
                            Pronunciation: {item.pronunciation}
                          </p>
                          <p className="mt-1.5 font-light leading-relaxed text-[#1C1917]/80">
                            {item.whenToUse}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Editorial Field Notes */}
            <aside className="bg-[#161412] p-7 text-[#F5F0E6] lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D7B377]">
                First-Timer Field Notes
              </p>
              <h3 className="mt-2 font-display text-3xl font-light">
                Four Golden Rules of{' '}
                <span className="italic">CDO Transit</span>
              </h3>
              <ul className="mt-6 space-y-4 text-xs font-light leading-relaxed text-[#F5F0E6]/85">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D7B377]" />
                  <span>
                    <strong className="font-medium text-white">
                      Carry ₱10 &amp; ₱20 coins/bills:
                    </strong>{' '}
                    Drivers appreciate small change, especially during morning
                    rush at Cogon and Divisoria.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D7B377]" />
                  <span>
                    <strong className="font-medium text-white">
                      Read the windshield placard:
                    </strong>{' '}
                    Bold route boards (“Gaston”, “Cogon”, “Carmen”, “Lumbia
                    R1”) tell you where the unit is bound.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D7B377]" />
                  <span>
                    <strong className="font-medium text-white">
                      Mind your headroom:
                    </strong>{' '}
                    Duck slightly when stepping onto the rear boarding platform;
                    sit comfortably on either bench.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D7B377]" />
                  <span>
                    <strong className="font-medium text-white">
                      Rain-curtain courtesy:
                    </strong>{' '}
                    If a tropical shower starts, help unroll the side tarp
                    nearest you—everyone stays dry together.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </motion.section>

        {/* ARCHIVAL BROCHURE COLOPHON FOOTER */}
        <footer className="flex flex-wrap items-center justify-between gap-6 border-t border-[#1C1917]/25 pt-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
              Sakay Kagay-an • Cagayan de Oro City
            </p>
            <h2 className="mt-1 font-display text-3xl font-light text-[#1C1917]">
              Ready to ride Cagayan de Oro’s{' '}
              <span className="italic">living transit heritage?</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://en.wikipedia.org/wiki/Motorela"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#1C1917]/25 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#1C1917] transition-colors hover:border-[#1C1917]"
            >
              Wikipedia Archive <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex items-center gap-2 bg-[#1C1917] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:bg-[#9A6B2F]"
            >
              <span>Open Interactive Map</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
};
