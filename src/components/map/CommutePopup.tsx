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
      className="pointer-events-auto w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-2xl"
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-label={`${title ?? 'Location'} preview`}
    >
      {/* Photo + Close */}
      <div className="relative">
        <SpotThumbnail
          imageUrl={kind === 'spot' ? spot?.imageUrl : hub?.imageUrl}
          alt={title ?? 'Cagayan de Oro landmark'}
          spot={spot}
          hub={hub}
          className="h-24 w-full"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/75 text-white backdrop-blur-sm hover:bg-slate-900"
        >
          <X className="h-3.5 w-3.5" />
        </button>
        <span className="absolute bottom-2 left-2 rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
          {kind === 'spot' ? spot?.category : hub?.kind}
        </span>
      </div>

      {/* Info + Metrics */}
      <div className="p-3">
        <h3 className="line-clamp-1 font-display text-xs font-bold text-espresso">
          {title}
        </h3>
        <p className="line-clamp-1 text-[10px] text-slate-500">{subtitle}</p>

        {kind === 'spot' && route ? (
          <div className="mt-2 space-y-1.5">
            <p className="text-[10px] font-semibold text-slate-500">
              From <span className="font-bold text-slate-800">{originLabel}</span>
            </p>
            <div className="flex flex-wrap items-center gap-1 font-accent text-[10px] font-bold">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-amber-900">
                <Wallet className="h-2.5 w-2.5" />
                {route.totalFareRangePhp}
                {fareProfile === 'discounted' && ' (−20%)'}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-2 py-0.5 text-teal-900">
                <Clock className="h-2.5 w-2.5" />
                {route.totalDurationMin} min
              </span>
              {route.distanceKm !== undefined && (
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">
                  <Route className="h-2.5 w-2.5" />
                  {route.distanceKm} km
                </span>
              )}
            </div>
          </div>
        ) : (
          hub && (
            <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-slate-600">
              {hub.description}
            </p>
          )
        )}

        {/* Action CTA */}
        <button
          type="button"
          onClick={onAction}
          className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-slate-800"
        >
          {kind === 'spot' ? (
            <>
              <span>View Route Steps</span>
              <ArrowRight className="h-3.5 w-3.5 text-amber-400" />
            </>
          ) : isCurrentOrigin ? (
            <>
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              <span>Active Starting Point</span>
            </>
          ) : (
            <>
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              <span>Set as Starting Point</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
