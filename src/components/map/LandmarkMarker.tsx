import React from 'react';
import { Anchor, MapPin, Plane, ShoppingBag } from 'lucide-react';
import type { HeritageSpot, SpotCategory, TransitHub } from '../../types';
import { MotorelaIcon, PlazaIcon, SpotIcon } from '../icons/CustomIcons';

const CATEGORY_COLORS: Record<
  SpotCategory,
  { bg: string; border: string; text: string; ring: string }
> = {
  museum: {
    bg: 'bg-amber-600',
    border: 'border-amber-200',
    text: 'text-white',
    ring: 'ring-amber-400/50',
  },
  park: {
    bg: 'bg-emerald-600',
    border: 'border-emerald-200',
    text: 'text-white',
    ring: 'ring-emerald-400/50',
  },
  religious: {
    bg: 'bg-indigo-600',
    border: 'border-indigo-200',
    text: 'text-white',
    ring: 'ring-indigo-400/50',
  },
  historic: {
    bg: 'bg-rose-600',
    border: 'border-rose-200',
    text: 'text-white',
    ring: 'ring-rose-400/50',
  },
  nature: {
    bg: 'bg-teal-700',
    border: 'border-teal-200',
    text: 'text-white',
    ring: 'ring-teal-400/50',
  },
};

interface LandmarkMarkerProps {
  spot: HeritageSpot;
  isSelected: boolean;
  onSelect: (spotId: string) => void;
  onFocusPoint?: () => void;
  onBlurPoint?: () => void;
}

export const LandmarkMarker: React.FC<LandmarkMarkerProps> = ({
  spot,
  isSelected,
  onSelect,
  onFocusPoint,
  onBlurPoint,
}) => {
  const palette = CATEGORY_COLORS[spot.category];

  return (
    <div className="group relative flex flex-col items-center">
      {/* Subtle 1-line hover pill when zoomed out */}
      <span className="pointer-events-none mb-1 max-w-[165px] truncate rounded-full bg-slate-900/90 px-2 py-0.5 text-[10px] font-bold text-white opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100">
        {spot.name}
      </span>

      <button
        type="button"
        onMouseEnter={onFocusPoint}
        onMouseLeave={onBlurPoint}
        onFocus={onFocusPoint}
        onBlur={onBlurPoint}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(spot.id);
        }}
        aria-label={`Select ${spot.name}`}
        aria-pressed={isSelected}
        className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-lg transition-transform duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
          palette.bg
        } ${palette.border} ${palette.text} ${
          isSelected
            ? `z-20 scale-125 ring-4 ${palette.ring}`
            : 'z-10 hover:scale-110'
        }`}
      >
        <SpotIcon iconKey={spot.iconKey} className="h-5 w-5" />
        <span
          className={`absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 ${palette.bg} ${palette.border}`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
};

interface HubMarkerProps {
  hub: TransitHub;
  isActive: boolean;
  onSelect: (hubId: string) => void;
  onFocusPoint?: () => void;
  onBlurPoint?: () => void;
}

export const HubMarker: React.FC<HubMarkerProps> = ({
  hub,
  isActive,
  onSelect,
  onFocusPoint,
  onBlurPoint,
}) => {
  const renderIcon = () => {
    if (hub.kind === 'seaport') return <Anchor className="h-4 w-4" />;
    if (hub.kind === 'airport') return <Plane className="h-4 w-4" />;
    if (hub.kind === 'mall') return <ShoppingBag className="h-3.5 w-3.5" />;
    if (hub.id === 'hub-divisoria') return <PlazaIcon className="h-4 w-4" />;
    return <MotorelaIcon className="h-4 w-4" />;
  };

  const inactiveColor =
    hub.kind === 'seaport'
      ? 'border-cyan-200 bg-cyan-700 text-white'
      : hub.kind === 'airport'
      ? 'border-violet-200 bg-violet-700 text-white'
      : hub.kind === 'mall'
      ? 'border-sky-200 bg-sky-700 text-white'
      : 'border-slate-300 bg-slate-800/95 text-slate-100';

  return (
    <div className="group relative flex flex-col items-center">
      <span
        className={`pointer-events-none mb-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-sm transition-opacity ${
          isActive
            ? 'bg-amber-600 text-white opacity-100'
            : 'bg-slate-900/90 text-white opacity-0 group-hover:opacity-100'
        }`}
      >
        {isActive ? `Start: ${hub.shortName}` : hub.shortName}
      </span>

      <button
        type="button"
        onMouseEnter={onFocusPoint}
        onMouseLeave={onBlurPoint}
        onFocus={onFocusPoint}
        onBlur={onBlurPoint}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(hub.id);
        }}
        aria-label={`Set starting point to ${hub.name}`}
        aria-pressed={isActive}
        className={`relative flex h-8 w-8 items-center justify-center rounded-xl border-2 shadow-md transition-transform duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
          isActive
            ? 'z-20 scale-115 border-white bg-slate-900 text-amber-400 ring-4 ring-amber-500/40'
            : `z-10 hover:scale-105 ${inactiveColor}`
        }`}
      >
        {renderIcon()}
      </button>
    </div>
  );
};

interface CustomOriginMarkerProps {
  label: string;
}

export const CustomOriginMarker: React.FC<CustomOriginMarkerProps> = ({
  label,
}) => (
  <div className="relative flex flex-col items-center">
    <span className="pointer-events-none mb-1 max-w-[160px] truncate rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-md">
      Start: {label}
    </span>
    <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-rose-600 text-white shadow-lg ring-4 ring-rose-500/35">
      <MapPin className="h-4 w-4" />
    </div>
  </div>
);

export const CustomDestinationMarker: React.FC<CustomOriginMarkerProps> = ({
  label,
}) => (
  <div className="relative flex flex-col items-center">
    <span className="pointer-events-none mb-1 max-w-[160px] truncate rounded-full bg-teal-700 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-md">
      To: {label}
    </span>
    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-teal-600 text-white shadow-lg ring-4 ring-teal-500/35">
      <MapPin className="h-5 w-5" />
    </div>
  </div>
);
