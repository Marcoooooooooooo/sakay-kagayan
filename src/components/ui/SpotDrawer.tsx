import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  MapPin,
  Megaphone,
  Navigation,
  Route,
  Wallet,
  X,
} from 'lucide-react';
import type {
  CommuteRoute,
  DestinationPoint,
  FareProfile,
  OriginPoint,
} from '../../types';
import { RouteStepList } from './RouteStepList';
import { SpotThumbnail } from './SpotThumbnail';

interface SpotDrawerProps {
  destination: DestinationPoint | null;
  origin: OriginPoint;
  route: CommuteRoute | null;
  fareProfile: FareProfile;
  onChangeOriginClick?: () => void;
  onSwapOriginDest?: () => void;
  onClose: () => void;
  variant: 'mobile' | 'desktop';
}

const SOURCE_BADGE_LABEL: Record<string, string> = {
  official: 'Official',
  archive: 'Archive',
  article: 'Article',
  map: 'Map',
};

export const SpotDrawer: React.FC<SpotDrawerProps> = ({
  destination,
  origin,
  route,
  fareProfile,
  onChangeOriginClick,
  onSwapOriginDest,
  onClose,
  variant,
}) => {
  const [activeTab, setActiveTab] = useState<'commute' | 'heritage'>('commute');
  const [isExpandedMobile, setIsExpandedMobile] = useState(false);

  const destId =
    destination?.type === 'heritage'
      ? destination.spot.id
      : destination?.type === 'attraction'
        ? destination.attraction.id
        : destination?.type === 'hub'
          ? destination.hub.id
          : destination?.id ?? null;

  useEffect(() => {
    setActiveTab('commute');
    setIsExpandedMobile(false);
  }, [destId]);

  if (!destination) return null;

  const isHeritage = destination.type === 'heritage';
  const title = isHeritage
    ? destination.spot.name
    : destination.type === 'attraction'
      ? destination.attraction.name
      : destination.type === 'hub'
        ? destination.hub.name
        : destination.name;
  const subtitle = isHeritage
    ? destination.spot.subtitle
    : destination.type === 'attraction'
      ? destination.attraction.subtitle
      : destination.type === 'hub'
        ? destination.hub.area
        : destination.subtitle;
  const categoryLabel = isHeritage
    ? destination.spot.category
    : destination.type === 'attraction'
      ? 'Attraction'
      : destination.type === 'hub'
        ? destination.hub.kind
        : 'CDO Place';
  const destCoords = isHeritage
    ? destination.spot.coordinates
    : destination.type === 'attraction'
      ? destination.attraction.coordinates
      : destination.type === 'hub'
        ? destination.hub.coordinates
        : destination.coordinates;
  const heroImageUrl = isHeritage
    ? destination.spot.imageUrl
    : destination.type === 'attraction'
      ? destination.attraction.imageUrl
      : destination.type === 'hub'
        ? destination.hub.imageUrl
        : undefined;

  const originShortLabel =
    origin.type === 'preset' ? origin.hub.shortName : origin.shortLabel;

  const content = (
    <div className="flex h-full flex-col overflow-hidden bg-white">
      {variant === 'mobile' && (
        <div className="flex items-center justify-center pt-2 pb-1">
          <button
            type="button"
            onClick={() => setIsExpandedMobile((v) => !v)}
            aria-label={isExpandedMobile ? 'Collapse drawer' : 'Expand drawer'}
            className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-0.5 text-[10px] font-semibold text-slate-500 hover:bg-slate-200"
          >
            <span className="h-1 w-6 rounded-full bg-slate-300" />
            {isExpandedMobile ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronUp className="h-3 w-3" />
            )}
          </button>
        </div>
      )}

      {/* Header */}
      {isHeritage || heroImageUrl ? (
        <div className="relative shrink-0">
          {isHeritage ? (
            <SpotThumbnail
              imageUrl={destination.spot.imageUrl}
              alt={title}
              spot={destination.spot}
              className="h-28 w-full sm:h-32"
            />
          ) : (
            <img
              src={heroImageUrl}
              alt={title}
              className="h-28 w-full object-cover sm:h-32"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/40 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination details"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-espresso/75 text-white backdrop-blur-sm transition-colors hover:bg-espresso"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute inset-x-4 bottom-2.5 text-white">
            <span className="inline-block rounded-full bg-amber-500/90 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-espresso">
              {categoryLabel}
            </span>
            <h2 className="mt-0.5 font-display text-sm font-bold leading-snug sm:text-base">
              {title}
            </h2>
            <p className="truncate text-[11px] text-slate-200">{subtitle}</p>
          </div>
        </div>
      ) : (
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 bg-espresso px-4 py-3.5 text-white">
          <div className="flex min-w-0 items-start gap-2.5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500 text-white">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-teal-400/20 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-teal-300">
                {categoryLabel}
              </span>
              <h2 className="mt-0.5 font-display text-sm font-bold leading-snug sm:text-base">
                {title}
              </h2>
              <p className="truncate text-[11px] text-slate-300">{subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination details"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-200 hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Commute Summary Strip */}
      <div className="border-b border-slate-100 bg-ivory/70 px-4 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-slate-700">
            <Navigation className="h-3.5 w-3.5 shrink-0 text-kagayan-gold" />
            <span className="truncate font-bold text-espresso">
              {originShortLabel}
            </span>
            <ArrowRight className="h-3 w-3 shrink-0 text-slate-400" />
            <span className="truncate text-slate-600">{title}</span>
          </div>

          <div className="flex items-center gap-1">
            {onSwapOriginDest && (
              <button
                type="button"
                onClick={onSwapOriginDest}
                title="Swap starting point and destination"
                aria-label="Swap starting point and destination"
                className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
              >
                <ArrowLeftRight className="h-3 w-3" />
                <span>Swap</span>
              </button>
            )}
            {onChangeOriginClick && (
              <button
                type="button"
                onClick={onChangeOriginClick}
                className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200 hover:bg-amber-50"
              >
                Change Origin
              </button>
            )}
          </div>
        </div>

        {route && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5 font-accent text-[11px] font-bold">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-900">
              <Wallet className="h-3 w-3" />
              {route.totalFareRangePhp}
              {fareProfile === 'discounted' && ' (−20%)'}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-2.5 py-0.5 text-teal-900">
              <Clock className="h-3 w-3" />
              {route.totalDurationMin} min
            </span>
            {route.distanceKm !== undefined && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-200/80 px-2.5 py-0.5 text-slate-700">
                <Route className="h-3 w-3" />
                {route.distanceKm} km
              </span>
            )}
          </div>
        )}
      </div>

      {/* Segmented Tabs (Heritage spots have 2 tabs; generic CDO places show Commute + OSM link) */}
      {isHeritage && (
        <div className="grid grid-cols-2 gap-1 border-b border-slate-100 bg-white px-4 py-2">
          <button
            type="button"
            onClick={() => setActiveTab('commute')}
            className={`rounded-lg py-1.5 text-xs font-bold transition-colors ${
              activeTab === 'commute'
                ? 'bg-espresso text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            How to Commute
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('heritage')}
            className={`rounded-lg py-1.5 text-xs font-bold transition-colors ${
              activeTab === 'heritage'
                ? 'bg-espresso text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Heritage &amp; Links
          </button>
        </div>
      )}

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 py-3 pb-safe">
        {!isHeritage || activeTab === 'commute' ? (
          <div className="space-y-3">
            {route ? (
              <RouteStepList legs={route.legs} commuterTip={route.commuterTip} />
            ) : (
              <p className="text-xs text-slate-500">
                No route found for this origin pair.
              </p>
            )}
            {!isHeritage && (
              <a
                href={`https://www.openstreetmap.org/?mlat=${destCoords[1]}&mlon=${destCoords[0]}#map=17/${destCoords[1]}/${destCoords[0]}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 hover:border-teal-300 hover:bg-teal-50/40"
              >
                <span>View {title} on OpenStreetMap</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              </a>
            )}
          </div>
        ) : (
          <div className="space-y-3.5">
            <div className="space-y-3">
              {(destination.spot.historyParagraphs ?? [
                destination.spot.heritageBlurb,
              ]).map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-xs leading-relaxed text-slate-700 sm:text-[13px]"
                >
                  {para}
                </p>
              ))}
            </div>

            {destination.spot.timelineMilestones &&
              destination.spot.timelineMilestones.length > 0 && (
                <div className="border-y border-slate-200 py-2.5">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                    Timeline
                  </h3>
                  <div className="mt-1.5 space-y-1.5">
                    {destination.spot.timelineMilestones.map((m) => (
                      <p key={m.year} className="text-xs text-slate-700">
                        <strong className="text-amber-800">{m.year}:</strong>{' '}
                        {m.event}
                      </p>
                    ))}
                  </div>
                </div>
              )}

            <div className="flex items-start gap-2.5 rounded-xl border border-teal-200 bg-teal-50/80 p-3">
              <Megaphone className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-teal-800">
                  Public-Space Advocacy
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-teal-950">
                  {destination.spot.advocacyNote}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Learn More (External Sources)
              </h3>
              <div className="mt-1.5 space-y-2">
                {destination.spot.externalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-amber-300 hover:bg-amber-50/50"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-slate-600">
                        {SOURCE_BADGE_LABEL[link.sourceType] ?? link.sourceType}
                      </span>
                      <span className="truncate">{link.label}</span>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (variant === 'desktop') {
    return (
      <motion.div
        key={destId ?? 'dest'}
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -12 }}
        transition={{ duration: 0.2 }}
        className="flex min-h-0 flex-1 flex-col"
      >
        {content}
      </motion.div>
    );
  }

  return (
    <AnimatePresence>
      <motion.section
        key={destId ?? 'dest'}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        aria-label={`${title} commute details`}
        className={`fixed inset-x-0 bottom-0 z-30 flex flex-col overflow-hidden rounded-t-3xl border-t border-slate-200 bg-white shadow-2xl md:hidden ${
          isExpandedMobile ? 'max-h-[84dvh]' : 'max-h-[58dvh]'
        }`}
      >
        {content}
      </motion.section>
    </AnimatePresence>
  );
};
