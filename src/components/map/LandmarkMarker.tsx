import React from 'react';
import {
  Anchor,
  Building2,
  Bus,
  Church,
  Compass,
  Landmark,
  MapPin,
  Mountain,
  Plane,
  ShoppingBag,
  Sparkles,
  Store,
  Trees,
  Waves,
} from 'lucide-react';
import type {
  AttractionCategory,
  CommercialAttraction,
  HeritageSpot,
  HubKind,
  OperatingHours,
  SpotCategory,
  TransitHub,
} from '../../types';
import { evaluateOpenStatus } from '../../utils/openHours';

export const CATEGORY_COLORS: Record<SpotCategory, string> = {
  museum: '#B45309',
  religious: '#4338CA',
  park: '#047857',
  historic: '#8B2635',
  nature: '#0F766E',
};

export const ATTRACTION_COLOR = '#BE123C';

export const HUB_KIND_COLORS: Record<HubKind, string> = {
  terminal: '#0F766E',
  market: '#D97706',
  mall: '#2563EB',
  seaport: '#0369A1',
  airport: '#4F46E5',
};

function MiniMapPopup({
  label,
  hours,
}: {
  label: string;
  hours: OperatingHours;
}) {
  const status = evaluateOpenStatus(hours);
  return (
    <div className="pointer-events-none mb-1.5 flex flex-col items-center">
      <div className="flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#1C1917]/40 bg-[#FFFDF8] px-2.5 py-1 shadow-lg">
        <span
          className={`h-2 w-2 shrink-0 rounded-full ${
            status.isOpen ? 'bg-emerald-600' : 'bg-rose-600'
          }`}
        />
        <span className="max-w-[160px] truncate text-xs font-bold tracking-normal text-[#1C1917]">
          {label}
        </span>
      </div>
      <div className="-mt-1 h-2 w-2 rotate-45 border-b border-r border-[#1C1917]/40 bg-[#FFFDF8]" />
    </div>
  );
}

function SpotIcon({ iconKey }: { iconKey: HeritageSpot['iconKey'] }) {
  const cls = 'h-4 w-4 text-white';
  switch (iconKey) {
    case 'cathedral':
      return <Church className={cls} />;
    case 'park':
    case 'plaza':
      return <Trees className={cls} />;
    case 'cave':
      return <Mountain className={cls} />;
    case 'culture':
      return <Building2 className={cls} />;
    case 'museum':
    default:
      return <Landmark className={cls} />;
  }
}

function AttractionIcon({ category }: { category: AttractionCategory }) {
  const cls = 'h-4 w-4 text-white';
  switch (category) {
    case 'mountain-view':
    case 'resort':
      return <Mountain className={cls} />;
    case 'waterpark':
    case 'riverfront':
      return <Waves className={cls} />;
    case 'shrine':
      return <Compass className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

function HubIcon({ kind }: { kind: HubKind }) {
  const cls = 'h-3.5 w-3.5 text-white';
  switch (kind) {
    case 'airport':
      return <Plane className={cls} />;
    case 'seaport':
      return <Anchor className={cls} />;
    case 'mall':
      return <ShoppingBag className={cls} />;
    case 'market':
      return <Store className={cls} />;
    case 'terminal':
    default:
      return <Bus className={cls} />;
  }
}

interface LandmarkMarkerProps {
  spot: HeritageSpot;
  isSelected: boolean;
  compact?: boolean;
  showMiniPopup?: boolean;
  dimmed?: boolean;
  onSelect: (spotId: string) => void;
  onFocusPoint?: () => void;
  onBlurPoint?: () => void;
}

export const LandmarkMarker: React.FC<LandmarkMarkerProps> = ({
  spot,
  isSelected,
  compact = false,
  showMiniPopup = false,
  dimmed = false,
  onSelect,
  onFocusPoint,
  onBlurPoint,
}) => {
  const color = CATEGORY_COLORS[spot.category];
  const isCompact = compact && !isSelected && !showMiniPopup;

  if (isCompact) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(spot.id);
        }}
        onMouseEnter={onFocusPoint}
        onMouseLeave={onBlurPoint}
        aria-label={`Inspect ${spot.name}`}
        className={`group relative flex flex-col items-center transition-all duration-200 focus:outline-none ${
          dimmed ? 'scale-90 opacity-25' : 'opacity-100'
        }`}
      >
        <div
          className="h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm transition-transform duration-150 group-hover:scale-125"
          style={{ backgroundColor: color }}
        />
        <span className="mt-1 whitespace-nowrap rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-semibold tracking-tight text-[#1C1917] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
          {spot.name}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onSelect(spot.id);
      }}
      onMouseEnter={onFocusPoint}
      onMouseLeave={onBlurPoint}
      aria-label={`Inspect ${spot.name}`}
      className={`group relative flex flex-col items-center transition-all duration-200 focus:outline-none ${
        dimmed ? 'scale-90 opacity-25' : 'opacity-100'
      }`}
    >
      {showMiniPopup && <MiniMapPopup label={spot.name} hours={spot.hours} />}

      {isSelected && (
        <span
          className="absolute -inset-2 animate-ping rounded-full opacity-35"
          style={{ backgroundColor: color }}
        />
      )}

      <div
        className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-white shadow-md transition-transform duration-200 ${
          isSelected
            ? 'scale-125 ring-4 ring-[#C89B3C]/45'
            : 'group-hover:scale-110'
        }`}
        style={{ backgroundColor: color }}
      >
        <SpotIcon iconKey={spot.iconKey} />
      </div>

      <div
        className="-mt-1 h-2.5 w-2.5 rotate-45 border-b-2 border-r-2 border-white shadow-sm"
        style={{ backgroundColor: color }}
      />

      {!showMiniPopup && (
        <span
          className={`mt-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-bold tracking-normal shadow-lg transition-all ${
            isSelected
              ? 'border border-[#E7C68E]/70 bg-[#1C1917] text-[#FFFDF8]'
              : 'border border-[#1C1917]/20 bg-[#FFFDF8] text-[#1C1917] opacity-0 group-hover:opacity-100'
          }`}
        >
          {spot.name}
        </span>
      )}
    </button>
  );
};

interface AttractionMarkerProps {
  attraction: CommercialAttraction;
  isSelected: boolean;
  compact?: boolean;
  showMiniPopup?: boolean;
  dimmed?: boolean;
  onSelect: (attractionId: string) => void;
  onFocusPoint?: () => void;
  onBlurPoint?: () => void;
}

export const AttractionMarker: React.FC<AttractionMarkerProps> = ({
  attraction,
  isSelected,
  compact = false,
  showMiniPopup = false,
  dimmed = false,
  onSelect,
  onFocusPoint,
  onBlurPoint,
}) => {
  const isCompact = compact && !isSelected && !showMiniPopup;

  if (isCompact) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(attraction.id);
        }}
        onMouseEnter={onFocusPoint}
        onMouseLeave={onBlurPoint}
        aria-label={`Inspect ${attraction.name}`}
        className={`group relative flex flex-col items-center transition-all duration-200 focus:outline-none ${
          dimmed ? 'scale-90 opacity-25' : 'opacity-100'
        }`}
      >
        <div
          className="h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm transition-transform duration-150 group-hover:scale-125"
          style={{ backgroundColor: ATTRACTION_COLOR }}
        />
        <span className="mt-1 whitespace-nowrap rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-semibold tracking-tight text-[#1C1917] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
          {attraction.name}
        </span>
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onSelect(attraction.id);
      }}
      onMouseEnter={onFocusPoint}
      onMouseLeave={onBlurPoint}
      aria-label={`Inspect ${attraction.name}`}
      className={`group relative flex flex-col items-center transition-all duration-200 focus:outline-none ${
        dimmed ? 'scale-90 opacity-25' : 'opacity-100'
      }`}
    >
      {showMiniPopup && (
        <MiniMapPopup label={attraction.name} hours={attraction.hours} />
      )}

      {isSelected && (
        <span
          className="absolute -inset-2 animate-ping rounded-full opacity-35"
          style={{ backgroundColor: ATTRACTION_COLOR }}
        />
      )}

      <div
        className={`relative flex h-8 w-8 items-center justify-center rounded-xl border-2 border-white shadow-md transition-transform duration-200 ${
          isSelected
            ? 'scale-125 ring-4 ring-rose-500/35'
            : 'group-hover:scale-110'
        }`}
        style={{ backgroundColor: ATTRACTION_COLOR }}
      >
        <AttractionIcon category={attraction.category} />
      </div>

      <div
        className="-mt-1 h-2 w-2 rotate-45 border-b-2 border-r-2 border-white shadow-sm"
        style={{ backgroundColor: ATTRACTION_COLOR }}
      />

      {!showMiniPopup && (
        <span
          className={`mt-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-bold tracking-normal shadow-lg transition-all ${
            isSelected
              ? 'border border-[#E7C68E]/70 bg-[#881337] text-white'
              : 'border border-[#1C1917]/20 bg-[#FFFDF8] text-[#1C1917] opacity-0 group-hover:opacity-100'
          }`}
        >
          {attraction.name}
        </span>
      )}
    </button>
  );
};

interface HubMarkerProps {
  hub: TransitHub;
  isActive: boolean;
  isSelected?: boolean;
  compact?: boolean;
  showMiniPopup?: boolean;
  dimmed?: boolean;
  onSelect: (hubId: string) => void;
  onFocusPoint?: () => void;
  onBlurPoint?: () => void;
}

export const HubMarker: React.FC<HubMarkerProps> = ({
  hub,
  isActive,
  isSelected = false,
  compact = false,
  showMiniPopup = false,
  dimmed = false,
  onSelect,
  onFocusPoint,
  onBlurPoint,
}) => {
  const color = HUB_KIND_COLORS[hub.kind];
  const isCompact = compact && !isActive && !isSelected && !showMiniPopup;

  if (isCompact) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(hub.id);
        }}
        onMouseEnter={onFocusPoint}
        onMouseLeave={onBlurPoint}
        title={`${hub.name} — Click to inspect or route`}
        aria-label={`Inspect or start from ${hub.name}`}
        className={`group flex flex-col items-center transition-all duration-200 focus:outline-none ${
          dimmed ? 'scale-90 opacity-25' : 'opacity-100'
        }`}
      >
        <div
          className="h-3 w-3 rounded-[4px] border-[1.5px] border-white shadow-sm transition-transform duration-150 group-hover:scale-125"
          style={{ backgroundColor: color }}
        />
        <span className="mt-1 whitespace-nowrap rounded bg-white/95 px-1.5 py-0.5 text-[10px] font-semibold text-[#1C1917] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
          {hub.shortName}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onSelect(hub.id);
      }}
      onMouseEnter={onFocusPoint}
      onMouseLeave={onBlurPoint}
      title={`${hub.name} — Click to inspect or route`}
      aria-label={`Inspect or start from ${hub.name}`}
      className={`group flex flex-col items-center transition-all duration-200 focus:outline-none ${
        dimmed ? 'scale-90 opacity-25' : 'opacity-100'
      }`}
    >
      {showMiniPopup && (
        <MiniMapPopup label={hub.shortName} hours={hub.hours} />
      )}
      {isActive && !showMiniPopup && (
        <span className="mb-1 rounded-full bg-[#1C1917] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E6B84C] shadow-md">
          START: {hub.shortName}
        </span>
      )}
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-lg border-2 shadow-sm transition-transform ${
          isActive
            ? 'scale-110 border-[#E6B84C] bg-[#1C1917] ring-4 ring-[#C89B3C]/35'
            : isSelected
              ? 'scale-115 border-white ring-4 ring-sky-500/35'
              : 'border-white group-hover:scale-110'
        }`}
        style={isActive ? undefined : { backgroundColor: color }}
      >
        <HubIcon kind={hub.kind} />
      </div>
      {!showMiniPopup && (
        <span
          className={`mt-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-bold tracking-normal shadow-lg transition-opacity ${
            isSelected
              ? 'border border-[#E7C68E]/70 bg-[#1C1917] text-[#FFFDF8] opacity-100'
              : 'border border-[#1C1917]/20 bg-[#FFFDF8] text-[#1C1917] opacity-0 group-hover:opacity-100'
          }`}
        >
          {hub.shortName}
        </span>
      )}
    </button>
  );
};

export const CustomOriginMarker: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex flex-col items-center">
    <span className="mb-1 whitespace-nowrap rounded-full bg-[#8B2635] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white shadow-md">
      START: {label}
    </span>
    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#8B2635] text-white shadow-lg ring-4 ring-[#8B2635]/25">
      <MapPin className="h-4 w-4" />
    </div>
    <div className="-mt-1 h-2.5 w-2.5 rotate-45 border-b-2 border-r-2 border-white bg-[#8B2635]" />
  </div>
);

export const CustomDestinationMarker: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex flex-col items-center">
    <span className="mb-1 whitespace-nowrap rounded-full bg-[#1C1917] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E6B84C] shadow-md">
      DEST: {label}
    </span>
    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#1C1917] text-[#E6B84C] shadow-lg ring-4 ring-[#1C1917]/25">
      <MapPin className="h-4 w-4" />
    </div>
    <div className="-mt-1 h-2.5 w-2.5 rotate-45 border-b-2 border-r-2 border-white bg-[#1C1917]" />
  </div>
);
