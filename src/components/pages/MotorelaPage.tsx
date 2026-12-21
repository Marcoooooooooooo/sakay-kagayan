import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Coins,
  Compass,
  ExternalLink,
  History,
  Info,
  Map as MapIcon,
  MessageCircle,
  Palette,
  Route,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { spots as heritageSpots } from '../../data/spots';
import { MotorelaIcon } from '../icons/CustomIcons';
import { MotorelaBlueprint } from './MotorelaBlueprint';

interface MotorelaPageProps {
  onBackToMap: () => void;
  onOpenCredits: () => void;
}

const ARCHIVAL_SPECS = [
  { label: 'Year Invented', value: '1964' },
  { label: 'Inventor', value: 'Rafael D. Floirendo Sr.' },
  { label: 'Philippine Patent', value: 'Patent No. 2243 (1965)' },
  { label: 'Chassis Stance', value: '4-Wheel Symmetrical' },
  { label: 'Seating Capacity', value: '6 – 8 Passengers' },
  { label: 'CDO Base Fare', value: '₱10 – ₱13' },
];

const CHAPTER_LINKS = [
  { href: '#origins', label: 'Origins' },
  { href: '#chronicle', label: 'Chronicle' },
  { href: '#blueprint', label: 'Blueprint' },
  { href: '#craft', label: 'Craft & Folk Art' },
  { href: '#routes-rta', label: 'Routes & RTA' },
  { href: '#heritage-trail', label: 'Heritage Trail' },
  { href: '#higala-guide', label: 'Higala Guide' },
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
    feature: 'Typical CDO Fare',
    motorela: '₱10 – ₱13 inner-city loop',
    tricycle: '₱15 – ₱25+ point-to-point',
    jeepney: '₱13 – ₱20+ corridor / highway',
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
      'Recognizing the originality of his "four-wheeled motorcycle-driven vehicle," Floirendo traveled to Manila in 1965 and secured Philippine Patent No. 2243.',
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
    icon: Users,
    accent: 'text-amber-700 bg-amber-100 border-amber-300',
    subtitle: 'Social Architecture',
    title: 'The "Rolling Sala" of Kagay-an',
    body: 'Because two padded benches face inward across a narrow aisle, passengers make natural eye contact. Vendors, students, and visitors pass coins forward hand-to-hand ("Palihug sa plete!"), turning a 6-minute ride into an everyday civic living room.',
  },
  {
    icon: Palette,
    accent: 'text-orange-700 bg-orange-100 border-orange-300',
    subtitle: 'Vernacular Folk Art',
    title: 'Talyer Metalcraft & Hand-Lettered Placards',
    body: 'Every unit is hand-built in neighborhood welding shops using tubular steel frames, sheet-metal aprons, custom tufted vinyl, chrome trim, and bold brush-painted destination boards that give each route its unmistakable street personality.',
  },
  {
    icon: Sparkles,
    accent: 'text-sky-700 bg-sky-100 border-sky-300',
    subtitle: 'Tropical Climate Design',
    title: 'Cross-Breeze Windows & Roll-Down Rain Tarps',
    body: 'Wide open-air side windows channel cool river breezes during humid afternoons, while rolled canvas or clear-plastic curtains snap down in seconds whenever sudden Northern Mindanao rainstorms sweep across Poblacion.',
  },
  {
    icon: Compass,
    accent: 'text-emerald-700 bg-emerald-100 border-emerald-300',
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
  onBackToMap,
  onOpenCredits,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [openPhraseIndex, setOpenPhraseIndex] = useState<number>(0);

  return (
    <div
      ref={scrollRef}
      className="h-[100dvh] w-full overflow-y-auto scroll-smooth bg-[#FAF5EB] text-espresso"
    >
      {/* Top Scroll Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-amber-500 via-orange-500 to-teal-600"
      />

      {/* Sticky Editorial Brochure Navigation */}
      <header className="sticky top-0 z-30 border-b border-amber-900/15 bg-[#FAF5EB]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-amber-400" />
              Back to Map
            </button>
            <div className="hidden items-center gap-2 md:flex">
              <MotorelaIcon className="h-5 w-5 text-kagayan-gold" />
              <span className="font-display text-sm font-bold text-espresso">
                Kagay-an Heritage Folio • No. 1964
              </span>
            </div>
          </div>

          <nav
            aria-label="Brochure sections"
            className="hidden items-center gap-1 lg:flex"
          >
            {CHAPTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-2.5 py-1 text-[11px] font-bold text-slate-700 transition-colors hover:bg-amber-200/50 hover:text-espresso"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenCredits}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-900/20 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:bg-amber-50"
          >
            <Info className="h-3.5 w-3.5 text-kagayan-gold" />
            <span>About &amp; Credits</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-6 pb-24 sm:px-6 sm:py-10">
        {/* 1. POSTER COVER HERO */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[2rem] border-2 border-espresso/90 bg-espresso text-white shadow-2xl"
        >
          <img
            src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/CDO_Poblacion%2C_CM_Recto_Avenue-A._Velez%2C_Misamis_Oriental_Provincial_Capitol_drone_%28Cagayan_De_Oro_City%3B_03-21-2026%29.jpg/960px-CDO_Poblacion%2C_CM_Recto_Avenue-A._Velez%2C_Misamis_Oriental_Provincial_Capitol_drone_%28Cagayan_De_Oro_City%3B_03-21-2026%29.jpg"
            alt="Aerial view of Cagayan de Oro Poblacion heritage streets"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="relative bg-gradient-to-br from-espresso/95 via-espresso/88 to-amber-950/80 p-6 sm:p-10 lg:p-12">
            {/* Broadsheet Masthead Rule */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-300/30 pb-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
              <span>Visit Cagayan de Oro • Cultural Heritage Brochure</span>
              <span>Established 1964 • Philippine Patent No. 2243</span>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <Award className="h-3.5 w-3.5" />
                  <span>City of Golden Friendship • Living Transit Icon</span>
                </div>

                <h1 className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
                  Ride the Living{' '}
                  <span className="italic text-amber-300">Heritage</span> of
                  Kagay-an
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  Invented in Cagayan de Oro in 1964 by{' '}
                  <strong className="text-amber-300">
                    Rafael D. Floirendo Sr.
                  </strong>{' '}
                  and granted Philippine Patent No. 2243 in 1965, the symmetrical
                  four-wheeled <em>motorela</em> blends “motorized” and
                  “caritela” into Northern Mindanao’s unmistakable rolling
                  sala—connecting markets, cathedrals, plazas, and century-old
                  museums for ₱10.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onBackToMap}
                    className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-2.5 text-xs font-extrabold text-espresso shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-amber-400 sm:text-sm"
                  >
                    <Compass className="h-4 w-4" />
                    Plan Your Heritage Commute
                  </button>
                  <a
                    href="#blueprint"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:text-sm"
                  >
                    Inspect 1964 Blueprint
                  </a>
                </div>
              </div>

              {/* Collector's Stamp Badge */}
              <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
                <div className="relative flex h-52 w-52 flex-col items-center justify-center rounded-full border-2 border-dashed border-amber-300/60 bg-amber-500/10 p-6 text-center backdrop-blur-sm">
                  <MotorelaIcon className="h-12 w-12 text-amber-300" />
                  <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-200">
                    Born in CDO
                  </p>
                  <p className="font-display text-3xl font-bold text-white">
                    1964
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-slate-300">
                    4-Wheel Paratransit
                  </p>
                </div>
              </div>
            </div>

            {/* 6-Item Archival Data Strip */}
            <div className="mt-8 grid grid-cols-2 gap-2.5 border-t border-white/15 pt-6 sm:grid-cols-3 lg:grid-cols-6">
              {ARCHIVAL_SPECS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md"
                >
                  <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-amber-300">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-xs font-bold text-white sm:text-sm">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 2. FEATURE STORY: WHAT IS A MOTORELA? & COMPARISON POSTER */}
        <motion.section
          id="origins"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-20 space-y-8"
        >
          <div className="border-b-2 border-espresso/15 pb-3">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-kagayan-gold">
              Chapter I • Origins &amp; Etymology
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-espresso sm:text-4xl">
              “Motorized” + “Caritela”: Anatomy of a Homegrown Invention
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 text-sm leading-relaxed text-slate-700 lg:col-span-7 sm:text-base">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-kagayan-gold">
                Unlike the asymmetric three-wheeled sidecar tricycles found in
                most Philippine towns, Cagayan de Oro’s{' '}
                <strong>motorela</strong> is a symmetrical{' '}
                <strong>four-wheeled prime-mover carriage</strong>. Its very
                name—coined by combining <em>“motorized”</em> and{' '}
                <em>“caritela”</em> (the Spanish-era horse-drawn carriage)—tells
                the story of how Kagay-anon mechanics modernized street mobility
                without losing human warmth.
              </p>
              <p>
                In <strong>1964</strong>, local businessman and automotive
                enthusiast <strong>Rafael D. Floirendo Sr.</strong>, whose
                family operated Northern Mindanao automotive dealerships, built
                the first prototype by coupling a covered twin-wheel carriage to
                the rear of a single motorcycle. Initially used to ferry
                business cargo, neighbors immediately recognized its promise for
                everyday commuters—prompting Floirendo to secure{' '}
                <strong>Philippine Patent No. 2243</strong> in Manila in 1965.
              </p>
            </div>

            <aside className="flex flex-col justify-between gap-4 lg:col-span-5">
              <blockquote className="rounded-3xl border-l-4 border-kagayan-gold bg-white p-6 shadow-sm">
                <p className="font-display text-lg italic leading-snug text-espresso">
                  “Where a bus is too wide and a sidecar pulls to one side, the
                  motorela glides straight down old Poblacion streets—carrying
                  six neighbors face-to-face for the price of a snack.”
                </p>
                <footer className="mt-3 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  • Cagayan de Oro Urban Craft Tradition
                </footer>
              </blockquote>

              <div className="rounded-2xl border border-amber-900/15 bg-amber-100/60 p-4 text-xs text-amber-950">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800">
                  Etymology Note
                </p>
                <p className="mt-1 leading-relaxed">
                  <strong>Motor</strong> (motorcycle drive unit) +{' '}
                  <strong>Caretela / Caritela</strong> (traditional two-wheeled
                  passenger carriage) = <strong>Motorela</strong>.
                </p>
              </div>
            </aside>
          </div>

          {/* Comparison Poster Table */}
          <div className="overflow-hidden rounded-3xl border border-amber-900/15 bg-white shadow-sm">
            <div className="border-b border-amber-900/10 bg-espresso px-5 py-3 text-white">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-300">
                Field Comparison Guide
              </p>
              <h3 className="font-display text-base font-bold sm:text-lg">
                Motorela vs. Sidecar Tricycle vs. Jeepney
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-amber-50/70 font-mono text-[10px] uppercase tracking-wider text-slate-600">
                    <th className="px-4 py-3">Feature</th>
                    <th className="px-4 py-3 text-amber-900">
                      CDO Motorela (1964)
                    </th>
                    <th className="px-4 py-3">Sidecar Tricycle</th>
                    <th className="px-4 py-3">LPTRP Jeepney</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-amber-50/30">
                      <td className="px-4 py-3 font-bold text-espresso">
                        {row.feature}
                      </td>
                      <td className="bg-amber-50/40 px-4 py-3 font-semibold text-amber-950">
                        {row.motorela}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {row.tricycle}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {row.jeepney}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.section>

        {/* 3. HISTORICAL CHRONICLE (6-ERA VERTICAL EDITORIAL TIMELINE) */}
        <motion.section
          id="chronicle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-20"
        >
          <div className="mb-8 border-b-2 border-espresso/15 pb-3">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-kagayan-gold">
              Chapter II • Historical Chronicle
            </p>
            <div className="mt-1 flex items-center gap-2.5">
              <History className="h-6 w-6 text-kagayan-gold" />
              <h2 className="font-display text-3xl font-bold text-espresso sm:text-4xl">
                Six Decades on Cagayan de Oro Streets (1890s → Present)
              </h2>
            </div>
          </div>

          <div className="relative pl-6 sm:pl-10">
            {/* Vertical Brass Chronicle Spine */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-2.5 top-4 w-0.5 bg-gradient-to-b from-amber-400 via-amber-600 to-teal-600 sm:left-4"
            />

            <div className="space-y-8">
              {HISTORICAL_CHRONICLE.map((item, idx) => (
                <motion.article
                  key={item.era}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="relative rounded-3xl border border-amber-900/15 bg-white p-5 shadow-sm sm:p-7"
                >
                  {/* Chronicle Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FAF5EB] bg-amber-500 ring-4 ring-amber-200/70 sm:-left-[30px]"
                  />

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start">
                    <div className="md:col-span-4">
                      <span className="inline-block rounded-full bg-amber-100 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-900">
                        {item.tag}
                      </span>
                      <p className="mt-2 font-display text-2xl font-bold text-kagayan-gold sm:text-3xl">
                        {item.era}
                      </p>
                    </div>

                    <div className="space-y-2 md:col-span-8">
                      <h3 className="font-display text-lg font-bold text-espresso sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="text-xs font-medium leading-relaxed text-slate-800 sm:text-sm">
                        {item.summary}
                      </p>
                      <p className="text-xs leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 4. INTERACTIVE ARCHITECTURAL BLUEPRINT */}
        <motion.section
          id="blueprint"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-20"
        >
          <div className="mb-5 border-b-2 border-espresso/15 pb-3">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-kagayan-gold">
              Chapter III • Vernacular Engineering
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-espresso sm:text-4xl">
              Architectural Anatomy of Patent No. 2243
            </h2>
            <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-slate-600 sm:text-sm">
              Select callouts 01–07 on the drawing or parts list to inspect how
              Floirendo’s four-wheel prime-mover subframe balances stability,
              tropical airflow, and neighborhood weld-shop repairability.
            </p>
          </div>
          <MotorelaBlueprint />
        </motion.section>

        {/* 5. FOLK ART, CRAFTSMANSHIP & SOCIAL SPACE */}
        <motion.section
          id="craft"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-20"
        >
          <div className="mb-6 border-b-2 border-espresso/15 pb-3">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-kagayan-gold">
              Chapter IV • Culture, Aesthetics &amp; Social Space
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-espresso sm:text-4xl">
              The “Rolling Sala” &amp; Vernacular Folk Craft
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CRAFT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="rounded-3xl border border-amber-900/15 bg-white p-6 shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${pillar.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        {pillar.subtitle}
                      </p>
                      <h3 className="font-display text-lg font-bold text-espresso">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {pillar.body}
                  </p>
                </article>
              );
            })}
          </div>
        </motion.section>

        {/* 6. ROUTES, COLOR-CODING, FARES & RTA CIVIC GUIDE */}
        <motion.section
          id="routes-rta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-20"
        >
          <div className="mb-6 border-b-2 border-espresso/15 pb-3">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-kagayan-gold">
              Chapter V • Civic Transit &amp; Regulation
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-espresso sm:text-4xl">
              Routes, RTA Oversight &amp; Commuter Rights
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-3xl border border-amber-900/15 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-orange-600">
                <Route className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold text-espresso">
                  Inner-City Loops &amp; LPTRP
                </h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Under Cagayan de Oro’s Local Public Transport Route Plan
                (LPTRP), <strong>motorelas</strong> serve dense inner-city
                neighborhoods (Poblacion, Cogon, Divisoria, Gaston, Carmen,
                Macabalan, Nazareth), while <strong>Jeepneys (R1–R5)</strong>{' '}
                handle long corridors along C.M. Recto, Masterson Uptown, Bulua,
                and Puerto.
              </p>
            </div>

            <div className="rounded-3xl border border-amber-900/15 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sky-600">
                <ShieldCheck className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold text-espresso">
                  RTA Regulation &amp; Safety
                </h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                The <strong>Roads and Traffic Administration (RTA)</strong>{' '}
                enforces city franchises, color-coded zone markings, anti-colorum
                checks, and arterial highway restrictions. Look for the{' '}
                <strong>displayed cabin fare matrix</strong> and official body
                number on every licensed unit.
              </p>
            </div>

            <div className="rounded-3xl border border-amber-900/15 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-600">
                <Coins className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold text-espresso">
                  Fares &amp; 20% Discounts
                </h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Standard downtown motorela trips cost <strong>₱10–₱13</strong>;
                jeepneys start at <strong>₱13</strong>. Students (RA 11314),
                Senior Citizens (RA 9994), and PWDs (RA 10754) receive a
                mandatory <strong>20% discount</strong>—toggle this in Map
                Settings to auto-compute discounted fares.
              </p>
            </div>
          </div>
        </motion.section>

        {/* 7. CURATED HERITAGE POSTCARD TRAIL (ALL 6 LANDMARKS) */}
        <motion.section
          id="heritage-trail"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-20"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b-2 border-espresso/15 pb-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-kagayan-gold">
                Chapter VI • Car-Free Postcard Trail
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-espresso sm:text-4xl">
                Six Cagayan de Oro Landmarks Reached by Public Transit
              </h2>
            </div>
            <button
              type="button"
              onClick={onBackToMap}
              className="rounded-full bg-espresso px-4 py-1.5 text-xs font-bold text-amber-300 transition-colors hover:bg-slate-800"
            >
              Open Interactive Route Finder →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {heritageSpots.map((spot) => (
              <figure
                key={spot.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-amber-900/15 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden bg-slate-200">
                  {spot.imageUrl && (
                    <img
                      src={spot.imageUrl}
                      alt={spot.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-espresso/90 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                    {spot.category}
                  </span>
                </div>
                <figcaption className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-base font-bold text-espresso">
                      {spot.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-semibold text-kagayan-gold">
                      {spot.subtitle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {spot.heritageBlurb}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-amber-100 pt-2.5 text-[11px] italic text-slate-500">
                    {spot.advocacyNote}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </motion.section>

        {/* 8. RIDE LIKE A HIGALA: INTERACTIVE BISAYA PHRASEBOOK & CHECKLIST */}
        <motion.section
          id="higala-guide"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="scroll-mt-20"
        >
          <div className="mb-6 border-b-2 border-espresso/15 pb-3">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-kagayan-gold">
              Chapter VII • Visitor Field Guide
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-espresso sm:text-4xl">
              Ride Like a Higala: Bisaya Phrasebook &amp; Etiquette
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Interactive Bisaya Commuter Phrasebook */}
            <div className="space-y-2.5 lg:col-span-7">
              <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <MessageCircle className="h-4 w-4 text-kagayan-gold" />
                Tap any Bisaya phrase to reveal pronunciation &amp; etiquette
              </p>

              {BISAYA_PHRASES.map((item, idx) => {
                const isOpen = openPhraseIndex === idx;
                return (
                  <div
                    key={item.phrase}
                    className="overflow-hidden rounded-2xl border border-amber-900/15 bg-white shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenPhraseIndex(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-amber-50/60"
                    >
                      <div>
                        <span className="font-display text-base font-bold text-espresso">
                          “{item.phrase}”
                        </span>
                        <span className="ml-2 text-xs text-slate-600">
                          — {item.meaning}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180 text-kagayan-gold' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="border-t border-amber-100 bg-amber-50/40 px-4 py-3 text-xs"
                        >
                          <p className="font-mono text-[11px] font-bold text-amber-900">
                            Pronunciation: {item.pronunciation}
                          </p>
                          <p className="mt-1 leading-relaxed text-slate-700">
                            {item.whenToUse}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* 4-Point Visitor Etiquette Checklist */}
            <aside className="rounded-3xl border border-amber-900/15 bg-espresso p-6 text-white shadow-xl lg:col-span-5">
              <div className="flex items-center gap-2 text-amber-300">
                <BookOpen className="h-5 w-5" />
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest">
                  First-Timer Checklist
                </p>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold">
                Four Golden Rules of CDO Transit
              </h3>
              <ul className="mt-4 space-y-3.5 text-xs leading-relaxed text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong>Carry ₱10 &amp; ₱20 coins/bills:</strong> Drivers
                    appreciate small change, especially during morning rush at
                    Cogon and Divisoria.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong>Read the windshield placard:</strong> Bold route
                    boards (“Gaston”, “Cogon”, “Carmen”, “Lumbia R1”) tell you
                    where the unit is bound.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong>Mind your headroom:</strong> Duck slightly when
                    stepping onto the rear boarding platform; sit comfortably on
                    either bench.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong>Rain-curtain courtesy:</strong> If a tropical
                    shower starts, help unroll the side tarp nearest you—everyone
                    stays dry together.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </motion.section>

        {/* 9. ARCHIVAL BROCHURE FOOTER CTA */}
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-espresso bg-white p-6 shadow-md sm:p-8">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-kagayan-gold">
              Sakay Kagay-an • Cagayan de Oro City
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-espresso sm:text-2xl">
              Ready to ride Cagayan de Oro’s living transit heritage?
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Search routes from any place in CDO, shopping malls, Macabalan
              Seaport, or Laguindingan Airport with live road traffic.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://en.wikipedia.org/wiki/Motorela"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Wikipedia Archive <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-5 py-2.5 text-xs font-extrabold text-espresso shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-amber-400"
            >
              <MapIcon className="h-3.5 w-3.5" />
              Open Interactive Map
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
