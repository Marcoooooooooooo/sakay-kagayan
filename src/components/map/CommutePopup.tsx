import React from 'react';
import { ArrowRight, Clock, MapPin, Route, Wallet, X } from 'lucide-react';
import type {
  CommuteRoute,
  FareProfile,
  HeritageSpot,
  TransitHub,
} from '../../types';
import { SpotThumbnail } from '../ui/SpotThumbnail';

interface CommutePopupProps {
  kind: 'spot' | 'hub';
  spot?: HeritageSpot;
  hub?: TransitHub;
  route?: CommuteRoute | null;
  fareProfile: FareProfile;
  originLabel: string;
  isCurrentOrigin?: boolean;
  onAction: () => void;
  onClose: () => void;
}

export const CommutePopup: React.FC<CommutePopupProps> = ({
  kind,
  spot,
  hub,
  route,
  fareProfile,
  originLabel,
  isCurrentOrigin,
  onAction,
  onClose,
}) => {
  const title = kind === 'spot' ? spot?.name : hub?.name;
  const subtitle =
    kind === 'spot'
      ? spot?.subtitle
      : hub
      ? `${hub.area} • ${
          hub.kind === 'seaport'
            ? 'Seaport'
            : hub.kind === 'airport'
            ? 'Airport'
            : hub.kind === 'mall'
            ? 'Mall'
            : 'Transit Hub'
        }`
      : '';

  return (
    <div
      className="pointer-events-auto w-72 overflow-hidden border border-[#1C1917]/25 bg-[#F5F0E6] text-left text-[#1C1917] shadow-2xl sm:w-80"
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-label={`${title ?? 'Location'} preview`}
    >
      {/* Photo + Close */}
      <div className="relative border-b border-[#1C1917]/15">
        <SpotThumbnail
          imageUrl={kind === 'spot' ? spot?.imageUrl : hub?.imageUrl}
          alt={title ?? 'Cagayan de Oro landmark'}
          spot={spot}
          hub={hub}
          className="h-32 w-full rounded-none"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center bg-[#1C1917]/85 text-[#F5F0E6] backdrop-blur-sm transition-colors hover:bg-[#1C1917]"
        >
          <X className="h-4 w-4" />
        </button>
        <span className="absolute bottom-2.5 left-2.5 bg-[#1C1917]/90 px-2.5 py-0.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#E7C68E] backdrop-blur-sm">
          {kind === 'spot' ? spot?.category : hub?.kind}
        </span>
      </div>

      {/* Info + Metrics */}
      <div className="p-4">
        <h3 className="font-display text-2xl font-medium leading-tight text-[#1C1917]">
          {title}
        </h3>
        <p className="mt-0.5 font-display text-base italic leading-snug text-[#1C1917]/75">
          {subtitle}
        </p>

        {kind === 'spot' && route ? (
          <div className="mt-3 space-y-2 border-t border-[#1C1917]/15 pt-3">
            <p className="text-xs text-[#1C1917]/70">
              From{' '}
              <span className="font-semibold text-[#1C1917]">
                {originLabel}
              </span>
            </p>
            <div className="grid grid-cols-3 border border-[#1C1917]/15 bg-white text-center text-xs font-semibold text-[#1C1917]">
              <span className="flex items-center justify-center gap-1 py-1.5">
                <Wallet className="h-3.5 w-3.5 text-[#9A6B2F]" />
                {route.totalFareRangePhp}
                {fareProfile === 'discounted' && ' (−20%)'}
              </span>
              <span className="flex items-center justify-center gap-1 border-x border-[#1C1917]/15 py-1.5">
                <Clock className="h-3.5 w-3.5 text-[#0284C7]" />
                {route.totalDurationMin} min
              </span>
              <span className="flex items-center justify-center gap-1 py-1.5">
                <Route className="h-3.5 w-3.5 text-[#1C1917]/65" />
                {route.distanceKm !== undefined ? `${route.distanceKm} km` : '—'}
              </span>
            </div>
          </div>
        ) : (
          hub && (
            <p className="mt-2.5 line-clamp-2 border-t border-[#1C1917]/15 pt-2.5 text-xs leading-relaxed text-[#1C1917]/80">
              {hub.description}
            </p>
          )
        )}

        {/* Action CTA */}
        <button
          type="button"
          onClick={onAction}
          className="mt-3.5 flex w-full items-center justify-center gap-2 bg-[#1C1917] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:bg-[#9A6B2F]"
        >
          {kind === 'spot' ? (
            <>
              <span>Inspect &amp; Route</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E7C68E]" />
            </>
          ) : isCurrentOrigin ? (
            <>
              <MapPin className="h-3.5 w-3.5 text-[#E7C68E]" />
              <span>Active Starting Point</span>
            </>
          ) : (
            <>
              <MapPin className="h-3.5 w-3.5 text-[#E7C68E]" />
              <span>Inspect Place</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
