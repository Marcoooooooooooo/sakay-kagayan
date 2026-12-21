import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

interface BlueprintPart {
  id: string;
  num: string;
  shortName: string;
  viewLabel: 'Side Profile' | 'Top Plan';
  title: string;
  spec: string;
  materialNote: string;
  description: string;
  pos: { xPct: number; yPct: number };
}

const BLUEPRINT_PARTS: BlueprintPart[] = [
  {
    id: 'powerplant',
    num: '01',
    shortName: 'Engine & Fork',
    viewLabel: 'Side Profile',
    title: 'Motorcycle Powerplant & Front Fork',
    spec: '125cc–175cc 4-Stroke (Barako / TMX / STX)',
    materialNote: 'Standard Japanese/utility motorcycle front prime mover',
    description:
      'Anchored at the front center, a standard utility motorcycle provides steering, telescopic front suspension, and chain drive—allowing fast, inexpensive repair at any neighborhood shop in Cagayan de Oro.',
    pos: { xPct: 21, yPct: 60 },
  },
  {
    id: 'windshield',
    num: '02',
    shortName: 'Windshield & Cowl',
    viewLabel: 'Side Profile',
    title: 'Sheet-Metal Cowl & Route Signboard',
    spec: 'Hand-Formed Steel Apron • Painted Route Board',
    materialNote: 'Gauge-18 sheet metal cowl with laminated safety glass',
    description:
      'A protective front cowl shields the driver from rain and road spray while supporting a wide flat windshield topped by a bold, hand-painted destination placard (e.g., "DIVISORIA", "GASTON", "COGON").',
    pos: { xPct: 18, yPct: 41 },
  },
  {
    id: 'canopy',
    num: '03',
    shortName: 'Canopy & Rack',
    viewLabel: 'Side Profile',
    title: 'Steel Roof Canopy, Cargo Rack & Rain Curtains',
    spec: '1.78m Headroom • Roll-Down Canvas Tarps',
    materialNote: 'Tubular steel roof ribs with rolled weatherproof canvas',
    description:
      'An extended steel canopy with a front sun visor and overhead luggage rack keeps commuters dry during sudden Mindanao downpours via quick-fasten canvas curtains along the open side windows.',
    pos: { xPct: 37, yPct: 31 },
  },
  {
    id: 'rear-axle',
    num: '04',
    shortName: 'Rear Axle & Wheels',
    viewLabel: 'Side Profile',
    title: 'Twin Rear Wheels & Leaf-Spring Axle',
    spec: '4-Wheel Balanced Stance • Heavy-Duty Suspension',
    materialNote: 'Dual spoked rear wheels mounted to welded axle brackets',
    description:
      'Unlike asymmetric sidecar tricycles, twin rear wheels carry the passenger carriage evenly on both sides—eliminating lateral pull on sloping barangay streets and wet intersections.',
    pos: { xPct: 37, yPct: 66 },
  },
  {
    id: 'boarding-step',
    num: '05',
    shortName: 'Boarding Step',
    viewLabel: 'Side Profile',
    title: 'Rear Boarding Step & Vertical Grab Rails',
    spec: 'Low Curb-Height Rear Entry • Open-Air Flow',
    materialNote: 'Non-slip welded steel tread plate & upright grab bars',
    description:
      'A low rear step lets market vendors with baskets, students, and senior citizens board and alight smoothly along J.R. Borja Ave. and Gaston Park without climbing high chassis sills.',
    pos: { xPct: 47, yPct: 62 },
  },
  {
    id: 'benches',
    num: '06',
    shortName: 'Facing Benches',
    viewLabel: 'Top Plan',
    title: 'Parallel Inward-Facing Passenger Benches',
    spec: '6–8 Passenger Capacity (3 + 3 + Front Rider)',
    materialNote: 'Timber-backed foam benches upholstered in custom vinyl',
    description:
      'Two parallel cushioned benches face inward across a narrow center aisle, transforming every ₱10 ride into Cagayan de Oro’s "rolling sala"—a social space for neighbors, students, and travelers.',
    pos: { xPct: 81, yPct: 40 },
  },
  {
    id: 'chassis',
    num: '07',
    shortName: '4-Wheel Chassis',
    viewLabel: 'Top Plan',
    title: 'Central Prime-Mover Tubular Subframe',
    spec: 'Philippine Patent No. 2243 (1965) • Zero Side-Pull',
    materialNote: 'Welded tubular steel carriage bolted to central spine',
    description:
      'Rafael D. Floirendo Sr.’s 1964–1965 patented breakthrough centers the carriage symmetrically around the motorcycle prime mover, uniting caritela posture with motorized stability.',
    pos: { xPct: 72, yPct: 50 },
  },
];

export const MotorelaBlueprint: React.FC = () => {
  const [activePartId, setActivePartId] = useState<string>('powerplant');

  const activePart =
    BLUEPRINT_PARTS.find((p) => p.id === activePartId) ?? BLUEPRINT_PARTS[0];

  return (
    <div className="overflow-hidden border border-[#1C1917]/20 bg-[#0A1E3D] text-slate-100 shadow-2xl">
      {/* Blueprint Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-300/20 bg-[#07162E] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <Wrench className="h-4 w-4 text-amber-400" />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300">
              DWG NO. CDO-1964-2243 • SIDE ELEVATION &amp; TOP CHASSIS PLAN
            </p>
            <h3 className="font-display text-xl font-medium text-white">
              1964 Cagayan de Oro <span className="italic">Motorela</span> Architectural Blueprint
            </h3>
          </div>
        </div>
        <span className="border border-amber-400/35 bg-amber-400/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300">
          PATENT NO. 2243 • 7 CALLOUTS
        </span>
      </div>

      {/* Main Blueprint Image + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative border-b border-sky-300/20 bg-[#0A1E3D] p-3 sm:p-4 lg:col-span-8 lg:border-b-0 lg:border-r">
          <div className="relative overflow-hidden border border-sky-300/25">
            <img
              src="/images/motorela-blueprint.jpg"
              alt="Architectural CAD blueprint of the 1964 Cagayan de Oro Motorela showing side profile elevation and top seating plan"
              className="h-auto w-full select-none object-cover"
            />

            {/* Interactive Hotspots overlaid on the CAD blueprint */}
            {BLUEPRINT_PARTS.map((part) => {
              const isSelected = part.id === activePartId;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setActivePartId(part.id)}
                  title={`${part.num} • ${part.shortName}`}
                  aria-label={`Inspect ${part.shortName}: ${part.title}`}
                  style={{
                    left: `${part.pos.xPct}%`,
                    top: `${part.pos.yPct}%`,
                  }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border-2 font-mono text-[10px] font-bold shadow-lg transition-transform ${
                    isSelected
                      ? 'z-20 scale-125 border-white bg-amber-500 text-slate-950 ring-4 ring-amber-400/40'
                      : 'z-10 border-sky-300 bg-[#0A1E3D]/95 text-sky-100 hover:scale-110 hover:border-amber-300'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="blueprint-pulse"
                      aria-hidden="true"
                      animate={{ scale: [1, 1.55, 1], opacity: [0.65, 0, 0.65] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute inset-0 rounded-full border-2 border-amber-300"
                    />
                  )}
                  <span className="relative z-10">{part.num}</span>
                  <span className="pointer-events-none absolute bottom-full mb-2 hidden whitespace-nowrap rounded-md border border-sky-300/30 bg-[#07162E]/95 px-2 py-0.5 font-sans text-[10px] font-semibold text-white shadow-md group-hover:block">
                    {part.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Component Inspector */}
        <div className="flex flex-col justify-between bg-[#07162E]/95 p-5 lg:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePart.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  Callout {activePart.num} • {activePart.shortName}
                </p>
                <span className="rounded-full border border-sky-300/30 bg-sky-400/10 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-sky-200">
                  {activePart.viewLabel}
                </span>
              </div>
              <h4 className="mt-1.5 font-display text-lg font-bold text-white">
                {activePart.title}
              </h4>
              <p className="mt-1 font-mono text-[11px] text-sky-300">
                {activePart.spec}
              </p>
              <p className="mt-1 text-[11px] italic text-amber-200/80">
                {activePart.materialNote}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                {activePart.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Inspect Mechanical Parts
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {BLUEPRINT_PARTS.map((part) => {
                const active = part.id === activePartId;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setActivePartId(part.id)}
                    className={`truncate border px-2.5 py-2 text-left font-sans text-[11px] font-semibold transition-colors ${
                      active
                        ? 'border-amber-400 bg-amber-500 text-slate-950'
                        : 'border-sky-300/20 bg-[#0A1E3D] text-sky-200 hover:border-sky-300/50 hover:bg-sky-400/15'
                    }`}
                  >
                    <span className="mr-1 font-mono text-[10px] opacity-80">
                      {part.num}
                    </span>
                    {part.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
