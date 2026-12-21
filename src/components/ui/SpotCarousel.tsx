import React from 'react';
import type { HeritageSpot, SpotCategory } from '../../types';
import { SpotThumbnail } from './SpotThumbnail';

const DOT_COLOR: Record<SpotCategory, string> = {
  museum: 'bg-amber-500',
  park: 'bg-emerald-500',
  religious: 'bg-indigo-500',
  historic: 'bg-rose-500',
  nature: 'bg-teal-600',
};

interface SpotCarouselProps {
  spots: HeritageSpot[];
  onSelectSpot: (spotId: string) => void;
}

export const SpotCarousel: React.FC<SpotCarouselProps> = ({
  spots,
  onSelectSpot,
}) => {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 pb-safe md:hidden">
      <div className="px-3 pb-1.5">
        <span className="inline-block rounded-full bg-espresso/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200 backdrop-blur-sm">
          Tap a CDO landmark to commute
        </span>
      </div>
      <div className="no-scrollbar pointer-events-auto flex gap-2.5 overflow-x-auto px-3 pb-1">
        {spots.map((spot) => (
          <button
            key={spot.id}
            type="button"
            onClick={() => onSelectSpot(spot.id)}
            className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-amber-200/70 bg-white/95 p-2 pr-3.5 text-left shadow-lg backdrop-blur-md transition-transform active:scale-95"
          >
            <SpotThumbnail
              imageUrl={spot.imageUrl}
              alt={spot.name}
              spot={spot}
              className="h-11 w-11 shrink-0 rounded-xl"
            />
            <div className="max-w-[150px]">
              <div className="flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${DOT_COLOR[spot.category]}`}
                />
                <span className="truncate font-display text-xs font-bold text-espresso">
                  {spot.name}
                </span>
              </div>
              <p className="truncate text-[10px] font-medium text-slate-500">
                {spot.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
