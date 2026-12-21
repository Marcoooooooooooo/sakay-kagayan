import React from 'react';
import { ArrowRight, Clock, Navigation, Route, Ticket, X } from 'lucide-react';
import type {
  CommercialAttraction,
  CommuteRoute,
  FareProfile,
  HeritageSpot,
  TransitHub,
} from '../../types';
import { evaluateOpenStatus } from '../../utils/openHours';

interface CommutePopupProps {
  kind: 'spot' | 'attraction' | 'hub';
  spot?: HeritageSpot;
  attraction?: CommercialAttraction;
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
  attraction,
  hub,
  route,
  fareProfile,
  originLabel,
  isCurrentOrigin,
  onAction,
  onClose,
}) => {
  const title =
    kind === 'spot'
      ? spot?.name ?? ''
      : kind === 'attraction'
        ? attraction?.name ?? ''
        : hub?.name ?? '';
  const subtitle =
    kind === 'spot'
      ? spot?.subtitle ?? ''
      : kind === 'attraction'
        ? attraction?.subtitle ?? ''
        : hub
          ? `${hub.area} · ${hub.kind.toUpperCase()}`
          : '';
  const imageUrl =
    kind === 'spot'
      ? spot?.imageUrl
      : kind === 'attraction'
        ? attraction?.imageUrl
        : hub?.imageUrl;
  const tag =
    kind === 'spot'
      ? spot?.category ?? 'HERITAGE'
      : kind === 'attraction'
        ? 'ATTRACTION'
        : hub?.kind ?? 'HUB';
  const hours =
    kind === 'spot'
      ? spot?.hours
      : kind === 'attraction'
        ? attraction?.hours
        : hub?.hours;
  const openStatus = hours ? evaluateOpenStatus(hours) : null;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-72 overflow-hidden rounded-xl border border-[#D8CEBE] bg-[#F5F0E6] shadow-2xl sm:w-80"
    >
      {imageUrl && (
        <div className="relative h-28 w-full overflow-hidden bg-[#1C1917]">
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-transparent to-transparent" />
          <div className="absolute left-3 top-2.5 flex items-center gap-1.5">
            <span className="rounded bg-[#1C1917]/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E6B84C] backdrop-blur-sm">
              {tag}
            </span>
            {openStatus && (
              <span
                className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm ${
                  openStatus.isOpen
                    ? 'bg-emerald-950/85 text-emerald-300'
                    : 'bg-rose-950/85 text-rose-200'
                }`}
              >
                {openStatus.isOpen ? 'Open' : 'Closed'}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#1C1917]/80 text-[#F5F0E6] transition-colors hover:bg-[#1C1917]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-display text-xl font-bold leading-tight text-[#1C1917]">
              {title}
            </h4>
            <p className="mt-1 text-[13px] font-medium leading-snug text-[#3D3630]">
              {subtitle}
            </p>
          </div>
          {!imageUrl && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="rounded-lg p-1 text-[#3D3630] hover:bg-[#EFE8DA]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {openStatus && (
          <p className="mt-2 font-mono text-xs font-semibold text-[#3D3630]">
            <span
              className={
                openStatus.isOpen
                  ? 'font-bold text-emerald-800'
                  : 'font-bold text-rose-800'
              }
            >
              {openStatus.statusLabel}
            </span>{' '}
            · {openStatus.detailText}
          </p>
        )}

        {route ? (
          <div className="mt-2.5 space-y-2 border-t border-[#D8CEBE] pt-2.5">
            <p className="text-xs font-medium text-[#5C544B]">
              From <span className="font-semibold text-[#1C1917]">{originLabel}</span>
            </p>
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
              <span className="inline-flex items-center gap-1 rounded border border-[#D8CEBE] bg-[#EFE8DA] px-2 py-0.5 font-semibold text-[#7A501C]">
                <Ticket className="h-3 w-3" />
                {route.totalFareRangePhp}
                {fareProfile === 'discounted' ? ' (-20%)' : ''}
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-[#D8CEBE] bg-[#EFE8DA] px-2 py-0.5 font-semibold text-emerald-800">
                <Clock className="h-3 w-3" />
                {route.totalDurationMin} min
              </span>
              {route.distanceKm !== undefined && (
                <span className="inline-flex items-center gap-1 rounded border border-[#D8CEBE] bg-[#EFE8DA] px-2 py-0.5 font-semibold text-[#5C544B]">
                  <Route className="h-3 w-3" />
                  {route.distanceKm} km
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onAction}
              className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1C1917] px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F0E6] transition-colors hover:bg-[#312B27]"
            >
              View Route &amp; Dossier
              <ArrowRight className="h-3.5 w-3.5 text-[#E6B84C]" />
            </button>
          </div>
        ) : (
          <div className="mt-2.5 space-y-2 border-t border-[#D8CEBE] pt-2.5">
            {hub && (
              <p className="text-xs leading-relaxed text-[#5C544B] line-clamp-2">
                {hub.description}
              </p>
            )}
            <button
              type="button"
              onClick={onAction}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1C1917] px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F0E6] transition-colors hover:bg-[#312B27]"
            >
              <Navigation className="h-3.5 w-3.5 text-[#E6B84C]" />
              {isCurrentOrigin ? 'Inspect Active Origin' : 'Inspect & Route Here'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
