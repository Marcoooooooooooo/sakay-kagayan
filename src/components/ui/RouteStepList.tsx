import React from 'react';
import { motion } from 'framer-motion';
import { Bus, Footprints, Lightbulb } from 'lucide-react';
import type { RouteLeg, TransitMode } from '../../types';
import { JeepneyIcon, MotorelaIcon } from '../icons/CustomIcons';

const MODE_META: Record<
  TransitMode,
  {
    label: string;
    badgeClass: string;
    dotClass: string;
    Icon: React.FC<{ className?: string }>;
  }
> = {
  motorela: {
    label: 'Motorela',
    badgeClass: 'bg-[#EA580C] text-white',
    dotClass: 'border-[#EA580C] bg-orange-50 text-[#EA580C]',
    Icon: MotorelaIcon,
  },
  jeepney: {
    label: 'Jeepney',
    badgeClass: 'bg-[#0284C7] text-white',
    dotClass: 'border-[#0284C7] bg-sky-50 text-[#0284C7]',
    Icon: JeepneyIcon,
  },
  shuttle: {
    label: 'Shuttle',
    badgeClass: 'bg-[#7C3AED] text-white',
    dotClass: 'border-[#7C3AED] bg-violet-50 text-[#7C3AED]',
    Icon: Bus,
  },
  walk: {
    label: 'Walk',
    badgeClass: 'bg-[#1E293B] text-white',
    dotClass: 'border-[#1E293B] bg-slate-100 text-[#1E293B]',
    Icon: Footprints,
  },
};

interface RouteStepListProps {
  legs: RouteLeg[];
  commuterTip: string;
}

export const RouteStepList: React.FC<RouteStepListProps> = ({
  legs,
  commuterTip,
}) => {
  return (
    <div className="space-y-4">
      <ol className="relative space-y-3">
        {legs.map((leg, index) => {
          const meta = MODE_META[leg.mode];
          const IconComponent = meta.Icon;
          const isLast = index === legs.length - 1;

          return (
            <motion.li
              key={`${leg.mode}-${index}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, delay: index * 0.05 }}
              className="relative flex gap-3"
            >
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-[-12px] left-4 top-9 w-px bg-[#1C1917]/20"
                />
              )}

              <div
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${meta.dotClass}`}
              >
                <IconComponent className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1 border border-[#1C1917]/15 bg-white p-3">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${meta.badgeClass}`}
                    >
                      {index + 1}. {meta.label}
                    </span>
                    {leg.routeCodeOrSign && (
                      <span className="border border-[#1C1917]/15 bg-[#EFE8DA]/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1C1917]">
                        {leg.routeCodeOrSign}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#1C1917]">
                    <span>
                      {leg.fareEstimatePhp === 0
                        ? 'Free'
                        : `₱${leg.fareEstimatePhp}`}
                    </span>
                    <span className="opacity-30">•</span>
                    <span className="text-[#1C1917]/60">
                      {leg.durationMinutes} min
                    </span>
                  </div>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#1C1917]/80">
                  {leg.instruction}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ol>

      <div className="flex items-start gap-2.5 border-l-2 border-[#9A6B2F] bg-[#EFE8DA]/80 p-3 text-[#1C1917]">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6B2F]" />
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A6B2F]">
            Local Commuter Tip
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-[#1C1917]/80">
            {commuterTip}
          </p>
        </div>
      </div>
    </div>
  );
};
