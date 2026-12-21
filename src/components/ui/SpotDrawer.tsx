import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Church,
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
import { evaluateOpenStatus } from '../../utils/openHours';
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
  const hours = isHeritage
    ? destination.spot.hours
    : destination.type === 'attraction'
      ? destination.attraction.hours
      : destination.type === 'hub'
        ? destination.hub.hours
        : undefined;
  const openStatus = hours ? evaluateOpenStatus(hours) : null;
  const massSchedule = isHeritage
    ? destination.spot.massSchedule
    : destination.type === 'attraction'
      ? destination.attraction.massSchedule
      : undefined;

  const originShortLabel =
    origin.type === 'preset' ? origin.hub.shortName : origin.shortLabel;

  // Compact Mobile Peek Bar (leaves ~80% of screen clear for the map & route!)
  if (variant === 'mobile' && !isExpandedMobile) {
    return (
      <section
        aria-label={`${title} quick commute summary`}
        className="fixed inset-x-0 bottom-0 z-30 flex flex-col border-t border-[#1C1917]/20 bg-[#F5F0E6] px-4 pb-3 pt-2 text-[#1C1917] shadow-2xl md:hidden"
      >
          {/* Drag / Expand Handle */}
          <button
            type="button"
            onClick={() => setIsExpandedMobile(true)}
            aria-label="Expand route steps and place details"
            className="mx-auto mb-1.5 flex items-center gap-1.5 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A501C]"
          >
            <span className="h-1 w-7 rounded-full bg-[#1C1917]/25" />
            <span>Steps &amp; Details</span>
            <ChevronUp className="h-3 w-3" />
          </button>

          {/* Row 1: Title + Status + Close */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7A501C]">
                  {categoryLabel}
                </span>
                {openStatus && (
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                      openStatus.isOpen
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {openStatus.isOpen ? 'Open' : 'Closed'}
                  </span>
                )}
              </div>
              <h2 className="mt-0.5 truncate font-display text-lg font-bold leading-tight text-[#1C1917]">
                {title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close destination details"
              className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#1C1917]/20 bg-white text-[#1C1917]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Row 2: Route Pills + Expand CTA */}
          <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#1C1917]/12 pt-2">
            {route ? (
              <div className="flex min-w-0 flex-wrap items-center gap-1.5 font-mono text-[11px] font-semibold">
                <span className="border border-[#1C1917]/15 bg-white px-2 py-0.5 text-[#7A501C]">
                  {route.totalFareRangePhp}
                  {fareProfile === 'discounted' && ' −20%'}
                </span>
                <span className="border border-[#1C1917]/15 bg-white px-2 py-0.5 text-emerald-800">
                  {route.totalDurationMin} min
                </span>
                {route.distanceKm !== undefined && (
                  <span className="text-[#1C1917]/70">{route.distanceKm} km</span>
                )}
              </div>
            ) : (
              <span className="truncate text-xs text-[#1C1917]/70">
                From {originShortLabel}
              </span>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsExpandedMobile(true);
              }}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1 bg-[#1C1917] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E7C68E] active:bg-[#9A6B2F]"
            >
              <span>Route Steps</span>
              <ChevronUp className="h-3.5 w-3.5" />
            </button>
          </div>
      </section>
    );
  }

  const content = (
    <div className="flex h-full flex-col overflow-hidden bg-[#F5F0E6] text-[#1C1917]">
      {variant === 'mobile' && (
        <div className="flex items-center justify-center bg-[#EFE8DA] pb-1 pt-2">
          <button
            type="button"
            onClick={() => setIsExpandedMobile(false)}
            aria-label="Collapse drawer to peek view"
            className="flex items-center gap-1.5 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A501C]"
          >
            <span className="h-1 w-7 rounded-full bg-[#1C1917]/25" />
            <span>Show Map</span>
            <ChevronDown className="h-3 w-3" />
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
              className="h-28 w-full rounded-none sm:h-32"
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
            className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/40 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination details"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/25 bg-[#1C1917]/80 text-white transition-colors hover:bg-[#1C1917]"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute inset-x-4 bottom-2.5 text-white">
            <span className="inline-block bg-[#1C1917]/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E7C68E]">
              {categoryLabel}
            </span>
            <h2 className="mt-0.5 font-display text-lg font-bold leading-snug">
              {title}
            </h2>
            <p className="truncate text-xs text-[#F5F0E6]/85">{subtitle}</p>
          </div>
        </div>
      ) : (
        <div className="flex items-start justify-between gap-3 border-b border-[#1C1917]/15 bg-[#1C1917] px-4 py-3.5 text-white">
          <div className="flex min-w-0 items-start gap-2.5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#E7C68E]/40 bg-[#E7C68E]/10 text-[#E7C68E]">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <span className="inline-block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E7C68E]">
                {categoryLabel}
              </span>
              <h2 className="mt-0.5 font-display text-lg font-bold leading-snug">
                {title}
              </h2>
              <p className="truncate text-xs text-[#F5F0E6]/80">{subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination details"
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/20 text-[#F5F0E6] hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Commute Summary Strip */}
      <div className="border-b border-[#1C1917]/15 bg-[#EFE8DA]/80 px-4 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
            <Navigation className="h-3.5 w-3.5 shrink-0 text-[#9A6B2F]" />
            <span className="truncate font-bold">{originShortLabel}</span>
            <ArrowRight className="h-3 w-3 shrink-0 text-[#1C1917]/45" />
            <span className="truncate text-[#1C1917]/80">{title}</span>
          </div>

          <div className="flex items-center gap-1">
            {onSwapOriginDest && (
              <button
                type="button"
                onClick={onSwapOriginDest}
                title="Swap starting point and destination"
                aria-label="Swap starting point and destination"
                className="inline-flex items-center gap-1 border border-[#1C1917]/20 bg-white px-2 py-0.5 text-[11px] font-semibold text-[#1C1917]"
              >
                <ArrowLeftRight className="h-3 w-3" />
                <span>Swap</span>
              </button>
            )}
            {onChangeOriginClick && (
              <button
                type="button"
                onClick={onChangeOriginClick}
                className="border border-[#9A6B2F]/40 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#7A501C]"
              >
                Change Origin
              </button>
            )}
          </div>
        </div>

        {route && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-bold">
            <span className="inline-flex items-center gap-1 border border-[#1C1917]/15 bg-white px-2.5 py-0.5 text-[#7A501C]">
              <Wallet className="h-3 w-3" />
              {route.totalFareRangePhp}
              {fareProfile === 'discounted' && ' (−20%)'}
            </span>
            <span className="inline-flex items-center gap-1 border border-[#1C1917]/15 bg-white px-2.5 py-0.5 text-emerald-800">
              <Clock className="h-3 w-3" />
              {route.totalDurationMin} min
            </span>
            {route.distanceKm !== undefined && (
              <span className="inline-flex items-center gap-1 border border-[#1C1917]/15 bg-white px-2.5 py-0.5 text-[#1C1917]/75">
                <Route className="h-3 w-3" />
                {route.distanceKm} km
              </span>
            )}
          </div>
        )}
      </div>

      {/* Segmented Tabs */}
      {(isHeritage || massSchedule) && (
        <div className="grid grid-cols-2 gap-1 border-b border-[#1C1917]/15 bg-[#EFE8DA]/50 px-4 py-2">
          <button
            type="button"
            onClick={() => setActiveTab('commute')}
            className={`py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeTab === 'commute'
                ? 'bg-[#1C1917] text-[#E7C68E]'
                : 'text-[#1C1917]/70 hover:bg-white'
            }`}
          >
            How to Commute
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('heritage')}
            className={`py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeTab === 'heritage'
                ? 'bg-[#1C1917] text-[#E7C68E]'
                : 'text-[#1C1917]/70 hover:bg-white'
            }`}
          >
            {massSchedule ? 'Mass & Details' : 'Heritage & Links'}
          </button>
        </div>
      )}

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 py-3 pb-safe">
        {(!isHeritage && !massSchedule) || activeTab === 'commute' ? (
          <div className="space-y-3">
            {route ? (
              <RouteStepList legs={route.legs} commuterTip={route.commuterTip} />
            ) : (
              <p className="text-xs text-[#1C1917]/65">
                No route found for this origin pair.
              </p>
            )}
            {!isHeritage && (
              <a
                href={`https://www.openstreetmap.org/?mlat=${destCoords[1]}&mlon=${destCoords[0]}#map=17/${destCoords[1]}/${destCoords[0]}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 border border-[#1C1917]/20 bg-white px-3 py-2.5 text-xs font-semibold text-[#1C1917] hover:border-[#9A6B2F]"
              >
                <span>View {title} on OpenStreetMap</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#7A501C]" />
              </a>
            )}
          </div>
        ) : (
          <div className="space-y-3.5">
            {massSchedule && (
              <div className="border border-[#9A6B2F]/35 bg-[#FAF6EE] p-3.5">
                <div className="flex items-center gap-2 border-b border-[#9A6B2F]/20 pb-2">
                  <Church className="h-4 w-4 text-[#7A501C]" />
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#7A501C]">
                    Holy Mass Schedule
                  </p>
                </div>
                <dl className="mt-2 space-y-1.5 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase text-[#1C1917]/65">
                      Sunday
                    </dt>
                    <dd className="font-medium text-[#1C1917]">
                      {massSchedule.sunday}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase text-[#1C1917]/65">
                      Weekdays
                    </dt>
                    <dd className="font-medium text-[#1C1917]">
                      {massSchedule.weekday}
                    </dd>
                  </div>
                  {massSchedule.saturday && (
                    <div>
                      <dt className="font-mono text-[10px] font-semibold uppercase text-[#1C1917]/65">
                        Saturday
                      </dt>
                      <dd className="font-medium text-[#1C1917]">
                        {massSchedule.saturday}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            )}

            {isHeritage && (
              <>
                <div className="space-y-3">
                  {(destination.spot.historyParagraphs ?? [
                    destination.spot.heritageBlurb,
                  ]).map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-xs leading-relaxed text-[#1C1917]/85 sm:text-[13px]"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {destination.spot.timelineMilestones &&
                  destination.spot.timelineMilestones.length > 0 && (
                    <div className="border-y border-[#1C1917]/15 py-2.5">
                      <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#7A501C]">
                        Timeline
                      </h3>
                      <div className="mt-1.5 space-y-1.5">
                        {destination.spot.timelineMilestones.map((m) => (
                          <p key={m.year} className="text-xs text-[#1C1917]/85">
                            <strong className="text-[#7A501C]">{m.year}:</strong>{' '}
                            {m.event}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                <div className="flex items-start gap-2.5 border-l-2 border-[#9A6B2F] bg-[#EFE8DA]/75 p-3">
                  <Megaphone className="mt-0.5 h-4 w-4 shrink-0 text-[#7A501C]" />
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wide text-[#7A501C]">
                      Public-Space Advocacy
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#1C1917]/85">
                      {destination.spot.advocacyNote}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7A501C]">
                    Learn More (External Sources)
                  </h3>
                  <div className="mt-1.5 space-y-2">
                    {destination.spot.externalLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 border border-[#1C1917]/20 bg-white px-3 py-2.5 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#9A6B2F]"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="shrink-0 bg-[#EFE8DA] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#7A501C]">
                            {SOURCE_BADGE_LABEL[link.sourceType] ?? link.sourceType}
                          </span>
                          <span className="truncate">{link.label}</span>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#7A501C]" />
                      </a>
                    ))}
                  </div>
                </div>
              </>
            )}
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
        key={`${destId ?? 'dest'}-expanded`}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        aria-label={`${title} commute details`}
        className="fixed inset-x-0 bottom-0 z-30 flex max-h-[78dvh] flex-col overflow-hidden rounded-t-2xl border-t border-[#1C1917]/20 bg-[#F5F0E6] shadow-2xl md:hidden"
      >
        {content}
      </motion.section>
    </AnimatePresence>
  );
};
