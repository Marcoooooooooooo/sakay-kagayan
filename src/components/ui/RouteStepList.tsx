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
    <div className="space-y-3">
      <ol className="relative space-y-3">
        {legs.map((leg, index) => {
          const meta = MODE_META[leg.mode];
          const IconComponent = meta.Icon;
          const isLast = index === legs.length - 1;

          return (
            <motion.li
              key={`${leg.mode}-${index}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: index * 0.06 }}
              className="relative flex gap-3"
            >
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-9 bottom-[-12px] w-0.5 bg-slate-200"
                />
              )}

              <div
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${meta.dotClass}`}
              >
                <IconComponent className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${meta.badgeClass}`}
                    >
                      {index + 1}. {meta.label}
                    </span>
                    {leg.routeCodeOrSign && (
                      <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200">
                        {leg.routeCodeOrSign}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-[11px] font-bold text-slate-700">
                    <span>
                      {leg.fareEstimatePhp === 0
                        ? 'Free'
                        : `₱${leg.fareEstimatePhp}`}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500">
                      {leg.durationMinutes} min
                    </span>
                  </div>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  {leg.instruction}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ol>

      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 p-3 text-amber-950">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-amber-800">
            Local Commuter Tip
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-amber-900">
            {commuterTip}
          </p>
        </div>
      </div>
    </div>
  );
};
