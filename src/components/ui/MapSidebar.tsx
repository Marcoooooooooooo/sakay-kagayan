import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Anchor,
  ArrowLeft,
  ArrowLeftRight,
  Bus,
  ChevronLeft,
  ChevronRight,
  Church,
  Clock,
  Compass,
  CornerUpRight,
  Crosshair,
  ExternalLink,
  Globe,
  Info,
  Landmark,
  Loader2,
  LocateFixed,
  MapPin,
  Megaphone,
  Navigation,
  Phone,
  Plane,
  Route as RouteIcon,
  Search,
  Settings2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Wallet,
  X,
} from 'lucide-react';
import type {
  CommercialAttraction,
  CommuteRoute,
  DestinationPoint,
  FareProfile,
  HeritageSpot,
  HubKind,
  MapCategoryFilter,
  OperatingHours,
  OriginPoint,
  TransitHub,
} from '../../types';
import { type GeocodedPlace, searchCdoPlaces } from '../../utils/geocoder';
import { evaluateOpenStatus } from '../../utils/openHours';
import { resolveAnyToAnyRoute } from '../../utils/routeEngine';
import { MotorelaIcon } from '../icons/CustomIcons';
import { RouteStepList } from './RouteStepList';
import { SpotThumbnail } from './SpotThumbnail';

export type SidebarPanelMode = 'explore' | 'place' | 'directions';

interface MapSidebarProps {
  panelMode: SidebarPanelMode;
  isCollapsed: boolean;
  activeCategoryFilter?: MapCategoryFilter | null;
  onChangeCategoryFilter?: (cat: MapCategoryFilter | null) => void;
  onToggleCollapse: () => void;
  onChangePanelMode: (mode: SidebarPanelMode) => void;
  onGoLanding: () => void;
  onOpenMotorela: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
  onOpenInstallApp?: () => void;
  isAppInstalled?: boolean;
  spots: HeritageSpot[];
  attractions: CommercialAttraction[];
  hubs: TransitHub[];
  origin: OriginPoint;
  destination: DestinationPoint | null;
  activeRoute: CommuteRoute | null;
  fareProfile: FareProfile;
  tomtomApiKey: string;
  isPickingOrigin: boolean;
  onStartPickOnMap: () => void;
  onSelectPresetHubAsOrigin: (hub: TransitHub) => void;
  onUseCustomOrigin: (origin: OriginPoint) => void;
  onSelectDestination: (dest: DestinationPoint, nextMode?: SidebarPanelMode) => void;
  onClearDestination: () => void;
  onSwapOriginDest: () => void;
}

const SOURCE_BADGE_LABEL: Record<string, string> = {
  official: 'Official',
  archive: 'Archive',
  article: 'Article',
  map: 'Map',
};

function renderHubIcon(kind: HubKind) {
  if (kind === 'seaport') return <Anchor className="h-3.5 w-3.5 text-sky-700" />;
  if (kind === 'airport') return <Plane className="h-3.5 w-3.5 text-indigo-600" />;
  if (kind === 'mall') return <ShoppingBag className="h-3.5 w-3.5 text-blue-600" />;
  if (kind === 'market') return <Store className="h-3.5 w-3.5 text-amber-600" />;
  if (kind === 'terminal') return <Bus className="h-3.5 w-3.5 text-teal-700" />;
  return <MotorelaIcon className="h-3.5 w-3.5 text-[#9A6B2F]" />;
}

function OpenStatusPill({ hours, compact = false }: { hours: OperatingHours; compact?: boolean }) {
  const status = evaluateOpenStatus(hours);
  return (
    <span
      className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
        status.isOpen
          ? 'bg-emerald-100/90 text-emerald-800'
          : 'bg-rose-100/90 text-rose-800'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status.isOpen ? 'bg-emerald-600' : 'bg-rose-600'
        }`}
      />
      {compact ? (status.badgeTone === 'always' ? '24h' : status.isOpen ? 'Open' : 'Closed') : status.statusLabel}
    </span>
  );
}

export const MapSidebar: React.FC<MapSidebarProps> = ({
  panelMode,
  isCollapsed,
  activeCategoryFilter = null,
  onChangeCategoryFilter,
  onToggleCollapse,
  onChangePanelMode,
  onGoLanding,
  onOpenMotorela,
  onOpenSettings,
  onOpenCredits,
  onOpenInstallApp,
  isAppInstalled = false,
  spots,
  attractions,
  hubs,
  origin,
  destination,
  activeRoute,
  fareProfile,
  tomtomApiKey,
  isPickingOrigin,
  onStartPickOnMap,
  onSelectPresetHubAsOrigin,
  onUseCustomOrigin,
  onSelectDestination,
  onClearDestination,
  onSwapOriginDest,
}) => {
  // Explore / Place search box state
  const [exploreQuery, setExploreQuery] = useState('');
  const [placeTab, setPlaceTab] = useState<'overview' | 'heritage'>('overview');

  // Directions inline field editor state
  const [editingField, setEditingField] = useState<'from' | 'to' | null>(null);
  const [dirQuery, setDirQuery] = useState('');
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);

  // Live geocoded places (shared by Explore search and Directions inline search)
  const activeQuery = editingField ? dirQuery : exploreQuery;
  const [livePlaces, setLivePlaces] = useState<GeocodedPlace[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const destId =
    destination?.type === 'heritage'
      ? destination.spot.id
      : destination?.type === 'attraction'
        ? destination.attraction.id
        : destination?.type === 'hub'
          ? destination.hub.id
          : destination?.id ?? null;

  useEffect(() => {
    setPlaceTab('overview');
  }, [destId]);

  useEffect(() => {
    const q = activeQuery.trim();
    if (q.length < 2) {
      setLivePlaces([]);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    setIsSearching(true);
    const timer = window.setTimeout(() => {
      searchCdoPlaces(q, controller.signal, tomtomApiKey).then((places) => {
        if (!controller.signal.aborted) {
          setLivePlaces(places);
          setIsSearching(false);
        }
      });
    }, 260);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [activeQuery, tomtomApiKey]);

  const matchingSpots = useMemo(() => {
    const q = activeQuery.trim().toLowerCase();
    if (!q) return [];
    return spots.filter((s) =>
      `${s.name} ${s.subtitle} ${s.category}`.toLowerCase().includes(q)
    );
  }, [activeQuery, spots]);

  const matchingAttractions = useMemo(() => {
    const q = activeQuery.trim().toLowerCase();
    if (!q) return [];
    return attractions.filter((a) =>
      `${a.name} ${a.subtitle} ${a.area} ${a.category}`.toLowerCase().includes(q)
    );
  }, [activeQuery, attractions]);

  const matchingHubs = useMemo(() => {
    const q = activeQuery.trim().toLowerCase();
    if (!q) return [];
    return hubs
      .filter((h) =>
        `${h.name} ${h.shortName} ${h.area} ${(h.aliases ?? []).join(' ')}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 5);
  }, [activeQuery, hubs]);

  const originLabel =
    origin.type === 'preset' ? origin.hub.name : origin.label;
  const originShortLabel =
    origin.type === 'preset' ? origin.hub.shortName : origin.shortLabel;

  const destLabel = destination
    ? destination.type === 'heritage'
      ? destination.spot.name
      : destination.type === 'attraction'
        ? destination.attraction.name
        : destination.type === 'hub'
          ? destination.hub.name
          : destination.name
    : '';

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGpsStatus('Geolocation is not supported in this browser.');
      return;
    }
    setGpsStatus('Locating...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsStatus(null);
        onUseCustomOrigin({
          type: 'custom',
          id: 'custom-gps',
          label: 'My Current Location (GPS)',
          shortLabel: 'My Location',
          coordinates: [
            Math.round(pos.coords.longitude * 100000) / 100000,
            Math.round(pos.coords.latitude * 100000) / 100000,
          ],
        });
        setEditingField(null);
        setDirQuery('');
      },
      () => {
        setGpsStatus('Location permission denied or unavailable.');
      },
      { enableHighAccuracy: false, timeout: 6000 }
    );
  };

  const handleSelectExplorePlace = (dest: DestinationPoint) => {
    setExploreQuery('');
    onSelectDestination(dest, 'place');
  };

  const handleSelectDirectionsEntry = (
    entry:
      | { kind: 'spot'; spot: HeritageSpot }
      | { kind: 'attraction'; attraction: CommercialAttraction }
      | { kind: 'hub'; hub: TransitHub }
      | { kind: 'place'; place: GeocodedPlace }
  ) => {
    if (editingField === 'from') {
      if (entry.kind === 'hub') {
        onSelectPresetHubAsOrigin(entry.hub);
      } else if (entry.kind === 'spot') {
        onUseCustomOrigin({
          type: 'custom',
          id: `from-${entry.spot.id}`,
          label: entry.spot.name,
          shortLabel:
            entry.spot.name.length > 24
              ? `${entry.spot.name.slice(0, 22)}…`
              : entry.spot.name,
          coordinates: entry.spot.coordinates,
        });
      } else if (entry.kind === 'attraction') {
        onUseCustomOrigin({
          type: 'custom',
          id: `from-${entry.attraction.id}`,
          label: entry.attraction.name,
          shortLabel:
            entry.attraction.name.length > 24
              ? `${entry.attraction.name.slice(0, 22)}…`
              : entry.attraction.name,
          coordinates: entry.attraction.coordinates,
        });
      } else {
        onUseCustomOrigin({
          type: 'custom',
          id: entry.place.id,
          label: entry.place.name,
          shortLabel: entry.place.shortName,
          coordinates: entry.place.coordinates,
        });
      }
    } else {
      if (entry.kind === 'spot') {
        onSelectDestination({ type: 'heritage', spot: entry.spot }, 'directions');
      } else if (entry.kind === 'attraction') {
        onSelectDestination(
          { type: 'attraction', attraction: entry.attraction },
          'directions'
        );
      } else if (entry.kind === 'hub') {
        onSelectDestination({ type: 'hub', hub: entry.hub }, 'directions');
      } else {
        onSelectDestination(
          {
            type: 'place',
            id: entry.place.id,
            name: entry.place.name,
            shortName: entry.place.shortName,
            subtitle: entry.place.subtitle,
            coordinates: entry.place.coordinates,
          },
          'directions'
        );
      }
    }
    setEditingField(null);
    setDirQuery('');
  };

  const handleStartFromSelectedPlace = () => {
    if (!destination) return;
    if (destination.type === 'heritage') {
      onUseCustomOrigin({
        type: 'custom',
        id: `from-${destination.spot.id}`,
        label: destination.spot.name,
        shortLabel:
          destination.spot.name.length > 24
            ? `${destination.spot.name.slice(0, 22)}…`
            : destination.spot.name,
        coordinates: destination.spot.coordinates,
      });
    } else if (destination.type === 'attraction') {
      onUseCustomOrigin({
        type: 'custom',
        id: `from-${destination.attraction.id}`,
        label: destination.attraction.name,
        shortLabel:
          destination.attraction.name.length > 24
            ? `${destination.attraction.name.slice(0, 22)}…`
            : destination.attraction.name,
        coordinates: destination.attraction.coordinates,
      });
    } else if (destination.type === 'hub') {
      onSelectPresetHubAsOrigin(destination.hub);
    } else {
      onUseCustomOrigin({
        type: 'custom',
        id: `from-${destination.id}`,
        label: destination.name,
        shortLabel: destination.shortName,
        coordinates: destination.coordinates,
      });
    }
    onClearDestination();
    onChangePanelMode('directions');
    setEditingField('to');
  };

  const previewRouteForPlace = useMemo(() => {
    if (!destination || panelMode !== 'place') return null;
    return resolveAnyToAnyRoute(origin, destination, fareProfile);
  }, [destination, fareProfile, origin, panelMode]);

  const featuredHighlights = useMemo(() => {
    const items: Array<{
      id: string;
      name: string;
      kicker: string;
      imageUrl?: string;
      hours: OperatingHours;
      dest: DestinationPoint;
    }> = [];
    const gaston = spots.find((s) => s.id === 'spot-gaston-park') ?? spots[0];
    if (gaston) {
      items.push({
        id: gaston.id,
        name: gaston.name,
        kicker: `Heritage · ${gaston.category}`,
        imageUrl: gaston.imageUrl,
        hours: gaston.hours,
        dest: { type: 'heritage', spot: gaston },
      });
    }
    const museum = spots.find((s) => s.id === 'spot-city-museum') ?? spots[1];
    if (museum) {
      items.push({
        id: museum.id,
        name: museum.name,
        kicker: `Heritage · ${museum.category}`,
        imageUrl: museum.imageUrl,
        hours: museum.hours,
        dest: { type: 'heritage', spot: museum },
      });
    }
    const amaya = attractions.find((a) => a.id === 'attr-amaya-view') ?? attractions[0];
    if (amaya) {
      items.push({
        id: amaya.id,
        name: amaya.name,
        kicker: `Scenic Spot · ${amaya.area}`,
        imageUrl: amaya.imageUrl,
        hours: amaya.hours,
        dest: { type: 'attraction', attraction: amaya },
      });
    }
    const limketkai = hubs.find((h) => h.id === 'hub-limketkai') ?? hubs[0];
    if (limketkai) {
      items.push({
        id: limketkai.id,
        name: limketkai.name,
        kicker: `Commercial · ${limketkai.area}`,
        imageUrl: limketkai.imageUrl,
        hours: limketkai.hours,
        dest: { type: 'hub', hub: limketkai },
      });
    }
    return items;
  }, [attractions, hubs, spots]);

  const displayedHubs = useMemo(() => {
    if (activeCategoryFilter === 'transit') {
      return hubs.filter(
        (h) =>
          h.kind === 'terminal' || h.kind === 'seaport' || h.kind === 'airport'
      );
    }
    return hubs.filter((h) => h.kind === 'mall' || h.kind === 'market');
  }, [activeCategoryFilter, hubs]);

  return (
    <>
      {/* Attached Full-Height Left Editorial Sidebar (Desktop >= 768px) */}
      <aside
        aria-label="Sakay Kagay-an navigator"
        className={`pointer-events-auto fixed bottom-0 left-0 top-0 z-20 hidden w-[22.5rem] flex-col border-r border-[#1C1917]/15 bg-[#F5F0E6] text-[#1C1917] shadow-2xl transition-transform duration-300 ease-out md:flex lg:w-[25.5rem] ${
          isCollapsed ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        {/* Top Editorial Masthead */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#1C1917]/15 bg-[#1C1917] px-4 py-3 text-[#F5F0E6]">
          <button
            type="button"
            onClick={onGoLanding}
            title="Return to Sakay Kagay-an Landing Page"
            className="text-left transition-opacity hover:opacity-85"
          >
            <h1 className="font-display text-xl font-medium tracking-tight leading-none">
              Sakay <span className="italic font-normal text-[#E7C68E]">Kagay-an</span>
            </h1>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F0E6]/75">
              CDO Transit Atlas
            </p>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenMotorela}
              title="1964 Motorela Cultural Folio"
              className="border border-[#E7C68E]/40 bg-[#E7C68E]/10 px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#E7C68E] transition-colors hover:bg-[#E7C68E] hover:text-[#1C1917]"
            >
              1964 Folio
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              title="Map & Commuter Settings"
              aria-label="Open map and commuter settings"
              className="flex h-7 w-7 items-center justify-center border border-white/15 text-[#F5F0E6]/80 transition-colors hover:border-white/40 hover:text-white"
            >
              <Settings2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenCredits}
              title="About & Credits"
              aria-label="About and Credits"
              className="flex h-7 w-7 items-center justify-center border border-white/15 text-[#F5F0E6]/80 transition-colors hover:border-white/40 hover:text-white"
            >
              <Info className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* ============================================================
            MODE 1: EXPLORE (Google Maps Single Search Bar + Directory)
           ============================================================ */}
        {panelMode === 'explore' && (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="border-b border-[#1C1917]/15 bg-[#EFE8DA]/80 p-3.5">
              <div className="relative flex items-center border border-[#1C1917]/25 bg-white shadow-xs focus-within:border-[#9A6B2F]">
                <Search className="pointer-events-none ml-3 h-4 w-4 shrink-0 text-[#9A6B2F]" />
                <input
                  type="text"
                  value={exploreQuery}
                  onChange={(e) => setExploreQuery(e.target.value)}
                  placeholder="Search CDO place, barangay, mall..."
                  aria-label="Search any place in Cagayan de Oro"
                  className="w-full bg-transparent py-2.5 pl-2.5 pr-2 text-xs font-medium text-[#1C1917] placeholder:text-[#1C1917]/45 focus:outline-none"
                />
                {exploreQuery && (
                  <button
                    type="button"
                    onClick={() => setExploreQuery('')}
                    aria-label="Clear search"
                    className="p-1.5 text-[#1C1917]/50 hover:text-[#1C1917]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onChangePanelMode('directions');
                    setEditingField(destination ? null : 'to');
                  }}
                  title="Get commute directions"
                  aria-label="Open Directions"
                  className="flex h-full shrink-0 items-center gap-1.5 border-l border-[#1C1917]/15 bg-[#1C1917] px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E7C68E] transition-colors hover:bg-[#9A6B2F] hover:text-white"
                >
                  <CornerUpRight className="h-3.5 w-3.5" />
                  <span>Directions</span>
                </button>
              </div>
            </div>

            {exploreQuery.trim().length >= 2 ? (
              <div className="min-h-0 flex-1 overflow-y-auto divide-y divide-[#1C1917]/10">
                {matchingSpots.map((spot) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() =>
                      handleSelectExplorePlace({ type: 'heritage', spot })
                    }
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[#EFE8DA]/70"
                  >
                    <Sparkles className="h-4 w-4 shrink-0 text-[#9A6B2F]" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-lg font-medium leading-tight text-[#1C1917]">
                        {spot.name}
                      </p>
                      <p className="truncate text-[11px] text-[#1C1917]/65">
                        Heritage Landmark • {spot.subtitle}
                      </p>
                    </div>
                  </button>
                ))}

                {matchingAttractions.map((attraction) => (
                  <button
                    key={attraction.id}
                    type="button"
                    onClick={() =>
                      handleSelectExplorePlace({
                        type: 'attraction',
                        attraction,
                      })
                    }
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[#EFE8DA]/70"
                  >
                    <Compass className="h-4 w-4 shrink-0 text-[#BE123C]" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#1C1917]">
                        {attraction.name}
                      </p>
                      <p className="truncate text-[11px] text-[#1C1917]/65">
                        Commercial Attraction • {attraction.subtitle}
                      </p>
                    </div>
                  </button>
                ))}

                {matchingHubs.map((hub) => (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() =>
                      handleSelectExplorePlace({
                        type: 'hub',
                        hub,
                      })
                    }
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[#EFE8DA]/70"
                  >
                    {renderHubIcon(hub.kind)}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#1C1917]">
                        {hub.name}
                      </p>
                      <p className="truncate text-[11px] text-[#1C1917]/60">
                        {hub.area} • {hub.kind}
                      </p>
                    </div>
                  </button>
                ))}

                <div className="bg-[#EFE8DA]/50 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#7A501C]">
                  <span className="inline-flex items-center gap-1.5">
                    {isSearching && <Loader2 className="h-3 w-3 animate-spin" />}
                    {isSearching
                      ? 'Searching Cagayan de Oro...'
                      : `Places in Cagayan de Oro (${livePlaces.length})`}
                  </span>
                </div>

                {livePlaces.map((place) => (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() =>
                      handleSelectExplorePlace({
                        type: 'place',
                        id: place.id,
                        name: place.name,
                        shortName: place.shortName,
                        subtitle: place.subtitle,
                        coordinates: place.coordinates,
                      })
                    }
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[#EFE8DA]/70"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#1C1917]/60" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#1C1917]">
                        {place.name}
                      </p>
                      <p className="truncate text-[11px] text-[#1C1917]/60">
                        {place.subtitle}
                      </p>
                    </div>
                  </button>
                ))}

                {!isSearching &&
                  matchingSpots.length === 0 &&
                  matchingAttractions.length === 0 &&
                  matchingHubs.length === 0 &&
                  livePlaces.length === 0 && (
                    <p className="px-4 py-8 text-center text-xs text-[#1C1917]/60">
                      No matching places found in Cagayan de Oro. Try another
                      barangay, street, or use Directions → Pick on Map.
                    </p>
                  )}
              </div>
            ) : !activeCategoryFilter ? (
              <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 space-y-6">
                {/* Curated Featured Highlights (Clean Explore Home) */}
                <section>
                  <div className="mb-3 flex items-baseline justify-between border-b border-[#1C1917]/15 pb-2">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A501C]">
                      Featured in Cagayan de Oro
                    </p>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1C1917]/50">
                      32 Places Mapped
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {featuredHighlights.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectExplorePlace(item.dest)}
                        className="group flex w-full items-center gap-3.5 border border-[#1C1917]/12 bg-white p-2.5 text-left transition-colors hover:border-[#9A6B2F]/60 hover:bg-[#EFE8DA]/45"
                      >
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            loading="lazy"
                            className="h-14 w-16 shrink-0 border border-[#1C1917]/10 object-cover"
                          />
                        ) : (
                          <div className="flex h-14 w-16 shrink-0 items-center justify-center border border-[#1C1917]/10 bg-[#EFE8DA]">
                            <MapPin className="h-4 w-4 text-[#7A501C]" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A501C]">
                              {item.kicker}
                            </p>
                            <OpenStatusPill hours={item.hours} compact />
                          </div>
                          <p className="mt-0.5 truncate font-display text-lg font-medium leading-snug text-[#1C1917] group-hover:text-[#9A6B2F]">
                            {item.name}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Browse by Category (Synced with Map Top Filter Pills) */}
                <section>
                  <p className="mb-2.5 border-b border-[#1C1917]/15 pb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A501C]">
                    Browse by Category
                  </p>
                  <div className="divide-y divide-[#1C1917]/10 border border-[#1C1917]/12 bg-white">
                    {(
                      [
                        {
                          id: 'heritage' as const,
                          label: 'Heritage Landmarks',
                          count: spots.length,
                          icon: <Landmark className="h-4 w-4 text-[#B45309]" />,
                          bg: 'bg-amber-50',
                        },
                        {
                          id: 'attractions' as const,
                          label: 'Scenic & Tourist Spots',
                          count: attractions.length,
                          icon: <Compass className="h-4 w-4 text-[#BE123C]" />,
                          bg: 'bg-rose-50',
                        },
                        {
                          id: 'commercial' as const,
                          label: 'Malls & Public Markets',
                          count: hubs.filter((h) => h.kind === 'mall' || h.kind === 'market').length,
                          icon: <ShoppingBag className="h-4 w-4 text-[#2563EB]" />,
                          bg: 'bg-blue-50',
                        },
                        {
                          id: 'transit' as const,
                          label: 'Transit Hubs & Ports',
                          count: hubs.filter(
                            (h) =>
                              h.kind === 'terminal' ||
                              h.kind === 'seaport' ||
                              h.kind === 'airport'
                          ).length,
                          icon: <Bus className="h-4 w-4 text-[#0F766E]" />,
                          bg: 'bg-teal-50',
                        },
                      ]
                    ).map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => onChangeCategoryFilter?.(cat.id)}
                        className="group flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors hover:bg-[#EFE8DA]/55"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${cat.bg}`}
                          >
                            {cat.icon}
                          </div>
                          <span className="text-xs font-semibold text-[#1C1917] group-hover:text-[#9A6B2F]">
                            {cat.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#1C1917]/55">
                          <span>{cat.count}</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            ) : (
              <>
                {/* Sticky Active Category Header */}
                <div className="flex items-center justify-between gap-2 border-b border-[#1C1917]/15 bg-[#EFE8DA]/80 px-4 py-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <button
                      type="button"
                      onClick={() => onChangeCategoryFilter?.(null)}
                      aria-label="Back to Explore home"
                      className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#1C1917]/15 bg-white text-[#1C1917] hover:bg-[#1C1917] hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <p className="truncate font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1C1917]">
                      {activeCategoryFilter === 'heritage'
                        ? `Heritage Landmarks (${spots.length})`
                        : activeCategoryFilter === 'attractions'
                          ? `Scenic Spots (${attractions.length})`
                          : activeCategoryFilter === 'commercial'
                            ? `Malls & Markets (${displayedHubs.length})`
                            : `Hubs & Ports (${displayedHubs.length})`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onChangeCategoryFilter?.(null)}
                    className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8B2635] hover:underline"
                  >
                    Clear
                  </button>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto divide-y divide-[#1C1917]/10">
                  {activeCategoryFilter === 'heritage'
                    ? spots.map((spot) => (
                        <button
                          key={spot.id}
                          type="button"
                          onClick={() =>
                            handleSelectExplorePlace({ type: 'heritage', spot })
                          }
                          className="group flex w-full items-start gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-[#EFE8DA]/65"
                        >
                          <SpotThumbnail
                            imageUrl={spot.imageUrl}
                            alt={spot.name}
                            spot={spot}
                            className="h-16 w-20 shrink-0 rounded-none border border-[#1C1917]/15"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1.5">
                              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#7A501C]">
                                {spot.category}
                              </p>
                              <OpenStatusPill hours={spot.hours} compact />
                            </div>
                            <p className="mt-0.5 truncate font-display text-lg font-medium leading-snug text-[#1C1917] group-hover:text-[#9A6B2F]">
                              {spot.name}
                            </p>
                            <p className="truncate font-display text-sm italic text-[#1C1917]/65">
                              {spot.subtitle}
                            </p>
                          </div>
                        </button>
                      ))
                    : activeCategoryFilter === 'attractions'
                      ? attractions.map((attraction) => (
                          <button
                            key={attraction.id}
                            type="button"
                            onClick={() =>
                              handleSelectExplorePlace({
                                type: 'attraction',
                                attraction,
                              })
                            }
                            className="group flex w-full items-start gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-[#EFE8DA]/65"
                          >
                            {attraction.imageUrl ? (
                              <img
                                src={attraction.imageUrl}
                                alt={attraction.name}
                                loading="lazy"
                                className="h-16 w-20 shrink-0 border border-[#1C1917]/15 object-cover"
                              />
                            ) : (
                              <div className="flex h-16 w-20 shrink-0 items-center justify-center border border-[#1C1917]/15 bg-rose-50">
                                <Compass className="h-5 w-5 text-[#BE123C]" />
                              </div>
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1.5">
                                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#BE123C]">
                                  {attraction.area}
                                </p>
                                <OpenStatusPill hours={attraction.hours} compact />
                              </div>
                              <p className="mt-0.5 truncate font-display text-lg font-medium leading-snug text-[#1C1917] group-hover:text-[#BE123C]">
                                {attraction.name}
                              </p>
                              <p className="truncate font-display text-sm italic text-[#1C1917]/65">
                                {attraction.subtitle}
                              </p>
                            </div>
                          </button>
                        ))
                      : displayedHubs.map((hub) => (
                          <button
                            key={hub.id}
                            type="button"
                            onClick={() =>
                              handleSelectExplorePlace({
                                type: 'hub',
                                hub,
                              })
                            }
                            className="group flex w-full items-start gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-[#EFE8DA]/65"
                          >
                            {hub.imageUrl ? (
                              <img
                                src={hub.imageUrl}
                                alt={hub.shortName}
                                loading="lazy"
                                className="h-14 w-16 shrink-0 border border-[#1C1917]/15 object-cover"
                              />
                            ) : (
                              <div className="flex h-14 w-16 shrink-0 items-center justify-center border border-[#1C1917]/15 bg-[#EFE8DA]">
                                {renderHubIcon(hub.kind)}
                              </div>
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1.5">
                                <p className="truncate font-mono text-[11px] uppercase tracking-[0.1em] text-[#7A501C]">
                                  {hub.area} • {hub.kind}
                                </p>
                                <OpenStatusPill hours={hub.hours} compact />
                              </div>
                              <p className="mt-0.5 truncate font-display text-lg font-medium leading-snug text-[#1C1917] group-hover:text-[#9A6B2F]">
                                {hub.name}
                              </p>
                              <p className="line-clamp-1 text-[11px] text-[#1C1917]/65">
                                {hub.description}
                              </p>
                            </div>
                          </button>
                        ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* ============================================================
            MODE 2: PLACE VIEW (Google Maps Single-Place Inspection)
           ============================================================ */}
        {panelMode === 'place' && destination && (
          <AnimatePresence mode="wait">
            <motion.div
              key={destId ?? 'place'}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.18 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              {/* Google-Maps-style top bar with Back + Place Name + Clear */}
              <div className="flex items-center gap-2 border-b border-[#1C1917]/15 bg-[#EFE8DA]/90 px-3 py-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearDestination();
                    onChangePanelMode('explore');
                  }}
                  aria-label="Back to search"
                  className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#1C1917]/15 bg-white text-[#1C1917] hover:bg-[#1C1917] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="min-w-0 flex-1 truncate bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917] border border-[#1C1917]/15">
                  {destLabel}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClearDestination();
                    onChangePanelMode('explore');
                  }}
                  aria-label="Close place"
                  className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#1C1917]/15 bg-white text-[#1C1917]/70 hover:text-[#1C1917]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Single-Place Body */}
              <div className="min-h-0 flex-1 overflow-y-auto">
                {destination.type === 'heritage' ? (
                  <div className="relative h-48 w-full overflow-hidden border-b border-[#1C1917]/15 bg-[#1C1917]">
                    <SpotThumbnail
                      imageUrl={destination.spot.imageUrl}
                      alt={destination.spot.name}
                      spot={destination.spot}
                      className="h-full w-full rounded-none"
                    />
                  </div>
                ) : destination.type === 'attraction' && destination.attraction.imageUrl ? (
                  <div className="relative h-48 w-full overflow-hidden border-b border-[#1C1917]/15 bg-[#1C1917]">
                    <img
                      src={destination.attraction.imageUrl}
                      alt={destination.attraction.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : destination.type === 'hub' && destination.hub.imageUrl ? (
                  <div className="relative h-48 w-full overflow-hidden border-b border-[#1C1917]/15 bg-[#1C1917]">
                    <img
                      src={destination.hub.imageUrl}
                      alt={destination.hub.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-28 items-end border-b border-[#1C1917]/15 bg-[#1C1917] px-5 pb-4 text-[#F5F0E6]">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#E7C68E]">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Cagayan de Oro Place</span>
                    </div>
                  </div>
                )}

                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]">
                      {destination.type === 'heritage'
                        ? `Heritage · ${destination.spot.category}`
                        : destination.type === 'attraction'
                          ? `Attraction · ${destination.attraction.area}`
                          : destination.type === 'hub'
                            ? `${destination.hub.kind} · ${destination.hub.area}`
                            : 'CDO Location'}
                    </p>
                    {(destination.type === 'heritage' ||
                      destination.type === 'attraction' ||
                      destination.type === 'hub') && (
                      <OpenStatusPill
                        hours={
                          destination.type === 'heritage'
                            ? destination.spot.hours
                            : destination.type === 'attraction'
                              ? destination.attraction.hours
                              : destination.hub.hours
                        }
                      />
                    )}
                  </div>
                  <h2 className="mt-1.5 font-display text-3xl font-normal leading-[1.06] text-[#1C1917]">
                    {destLabel}
                  </h2>
                  <p className="mt-1 font-display text-lg italic text-[#1C1917]/70">
                    {destination.type === 'heritage'
                      ? destination.spot.subtitle
                      : destination.type === 'attraction'
                        ? destination.attraction.subtitle
                        : destination.type === 'hub'
                          ? destination.hub.description
                          : destination.subtitle}
                  </p>

                  {(destination.type === 'heritage' ||
                    destination.type === 'attraction' ||
                    destination.type === 'hub') && (
                    <div className="mt-3 flex items-center gap-2 border border-[#1C1917]/15 bg-white px-3 py-2 text-xs">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#7A501C]" />
                      <span className="font-medium text-[#1C1917]">
                        {
                          evaluateOpenStatus(
                            destination.type === 'heritage'
                              ? destination.spot.hours
                              : destination.type === 'attraction'
                                ? destination.attraction.hours
                                : destination.hub.hours
                          ).detailText
                        }
                      </span>
                    </div>
                  )}

                  {/* Google-Maps-style Action Strip */}
                  <div className="mt-5 grid grid-cols-3 gap-2 border-y border-[#1C1917]/15 py-3.5">
                    <button
                      type="button"
                      onClick={() => onChangePanelMode('directions')}
                      className="flex flex-col items-center justify-center gap-1 bg-[#1C1917] py-2.5 text-[#F5F0E6] transition-colors hover:bg-[#9A6B2F]"
                    >
                      <Navigation className="h-4 w-4" />
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em]">
                        Directions
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleStartFromSelectedPlace}
                      className="flex flex-col items-center justify-center gap-1 border border-[#1C1917]/20 bg-white py-2.5 text-[#1C1917] transition-colors hover:border-[#9A6B2F] hover:text-[#9A6B2F]"
                    >
                      <MapPin className="h-4 w-4" />
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em]">
                        Start Here
                      </span>
                    </button>

                    {(() => {
                      const coords =
                        destination.type === 'heritage'
                          ? destination.spot.coordinates
                          : destination.type === 'attraction'
                            ? destination.attraction.coordinates
                            : destination.type === 'hub'
                              ? destination.hub.coordinates
                              : destination.coordinates;
                      return (
                        <a
                          href={`https://www.openstreetmap.org/?mlat=${coords[1]}&mlon=${coords[0]}#map=17/${coords[1]}/${coords[0]}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center justify-center gap-1 border border-[#1C1917]/20 bg-white py-2.5 text-[#1C1917] transition-colors hover:border-[#9A6B2F] hover:text-[#9A6B2F]"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em]">
                            OSM Map
                          </span>
                        </a>
                      );
                    })()}
                  </div>

                  {/* Overview & History / Timeline & Sources Tabs */}
                  {destination.type === 'heritage' && (
                    <div className="mt-4 grid grid-cols-2 border-b border-[#1C1917]/15 font-mono text-xs uppercase tracking-[0.1em]">
                      <button
                        type="button"
                        onClick={() => setPlaceTab('overview')}
                        className={`border-b-2 py-2.5 text-center ${
                          placeTab === 'overview'
                            ? 'border-[#9A6B2F] font-semibold text-[#1C1917]'
                            : 'border-transparent text-[#1C1917]/55'
                        }`}
                      >
                        Overview &amp; History
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlaceTab('heritage')}
                        className={`border-b-2 py-2.5 text-center ${
                          placeTab === 'heritage'
                            ? 'border-[#9A6B2F] font-semibold text-[#1C1917]'
                            : 'border-transparent text-[#1C1917]/55'
                        }`}
                      >
                        Timeline &amp; Sources
                      </button>
                    </div>
                  )}

                  {destination.type !== 'heritage' || placeTab === 'overview' ? (
                    <div className="mt-4 space-y-4 text-xs leading-relaxed text-[#1C1917]/85">
                      {destination.type === 'heritage' ? (
                        <>
                          {/* Quick Facts Ledger */}
                          <div className="divide-y divide-[#1C1917]/15 border-y border-[#1C1917]/15 bg-white text-xs">
                            {destination.spot.yearEstablished && (
                              <div className="flex justify-between gap-3 px-3 py-2">
                                <span className="font-mono text-xs uppercase text-[#7A501C]">
                                  Established
                                </span>
                                <span className="text-right font-semibold text-[#1C1917]">
                                  {destination.spot.yearEstablished}
                                </span>
                              </div>
                            )}
                            {destination.spot.address && (
                              <div className="px-3 py-2">
                                <span className="font-mono text-xs uppercase text-[#7A501C]">
                                  Address:{' '}
                                </span>
                                <span className="text-[#1C1917]">
                                  {destination.spot.address}
                                </span>
                              </div>
                            )}
                            {destination.spot.visitingInfo && (
                              <div className="px-3 py-2">
                                <span className="font-mono text-xs uppercase text-[#7A501C]">
                                  Visiting:{' '}
                                </span>
                                <span className="text-[#1C1917]/80">
                                  {destination.spot.visitingInfo}
                                </span>
                              </div>
                            )}
                            <div className="px-3 py-2">
                              <span className="font-mono text-xs uppercase text-[#7A501C]">
                                Hours:{' '}
                              </span>
                              <span className="text-[#1C1917]">
                                {destination.spot.hours.displayHours}
                              </span>
                            </div>
                            {destination.spot.phone && (
                              <div className="flex items-center justify-between gap-2 px-3 py-2">
                                <span className="font-mono text-xs uppercase text-[#7A501C]">
                                  Phone
                                </span>
                                <a
                                  href={`tel:${destination.spot.phone}`}
                                  className="inline-flex items-center gap-1 font-medium text-[#1C1917] hover:text-[#9A6B2F]"
                                >
                                  <Phone className="h-3 w-3" />
                                  {destination.spot.phone}
                                </a>
                              </div>
                            )}
                            {destination.spot.website && (
                              <div className="flex items-center justify-between gap-2 px-3 py-2">
                                <span className="font-mono text-xs uppercase text-[#7A501C]">
                                  Website
                                </span>
                                <a
                                  href={destination.spot.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 truncate font-medium text-[#7A501C] underline underline-offset-2 hover:text-[#1C1917]"
                                >
                                  <Globe className="h-3 w-3 shrink-0" />
                                  Visit Site
                                </a>
                              </div>
                            )}
                          </div>

                          {/* Mass Schedule (for Cathedrals & Shrines) */}
                          {destination.spot.massSchedule && (
                            <div className="border border-[#9A6B2F]/35 bg-[#FAF6EE] p-3.5">
                              <div className="flex items-center gap-2 border-b border-[#9A6B2F]/20 pb-2">
                                <Church className="h-4 w-4 text-[#7A501C]" />
                                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#7A501C]">
                                  Holy Mass Schedule
                                </p>
                              </div>
                              <dl className="mt-2.5 space-y-2 text-xs">
                                <div>
                                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1C1917]/65">
                                    Sunday
                                  </dt>
                                  <dd className="mt-0.5 font-medium text-[#1C1917]">
                                    {destination.spot.massSchedule.sunday}
                                  </dd>
                                </div>
                                <div>
                                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1C1917]/65">
                                    Weekdays (Mon–Fri)
                                  </dt>
                                  <dd className="mt-0.5 font-medium text-[#1C1917]">
                                    {destination.spot.massSchedule.weekday}
                                  </dd>
                                </div>
                                {destination.spot.massSchedule.saturday && (
                                  <div>
                                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1C1917]/65">
                                      Saturday
                                    </dt>
                                    <dd className="mt-0.5 font-medium text-[#1C1917]">
                                      {destination.spot.massSchedule.saturday}
                                    </dd>
                                  </div>
                                )}
                              </dl>
                              {destination.spot.massSchedule.notes && (
                                <p className="mt-2 border-t border-[#9A6B2F]/15 pt-2 text-[11px] italic text-[#1C1917]/70">
                                  {destination.spot.massSchedule.notes}
                                </p>
                              )}
                            </div>
                          )}

                          {/* Multi-paragraph History */}
                          <div className="space-y-3">
                            <h3 className="font-display text-xl font-medium text-[#1C1917]">
                              Historical Context
                            </h3>
                            {(destination.spot.historyParagraphs ?? [
                              destination.spot.heritageBlurb,
                            ]).map((para, pIdx) => (
                              <p key={pIdx} className="leading-relaxed">
                                {para}
                              </p>
                            ))}
                          </div>

                          {/* Architectural & Cultural Highlights */}
                          {destination.spot.highlights &&
                            destination.spot.highlights.length > 0 && (
                              <div className="border-t border-[#1C1917]/15 pt-3">
                                <h3 className="font-display text-xl font-medium text-[#1C1917]">
                                  Highlights
                                </h3>
                                <ul className="mt-2 space-y-1.5 pl-4 text-xs text-[#1C1917]/80 list-disc">
                                  {destination.spot.highlights.map((hl) => (
                                    <li key={hl}>{hl}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                          <div className="border-l-2 border-[#9A6B2F] bg-[#EFE8DA]/60 p-3">
                            <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#7A501C]">
                              <Megaphone className="h-3.5 w-3.5" />
                              Public-Space Note
                            </p>
                            <p className="mt-1 text-xs text-[#1C1917]/85">
                              {destination.spot.advocacyNote}
                            </p>
                          </div>
                        </>
                      ) : destination.type === 'hub' ? (
                        <>
                          <div className="divide-y divide-[#1C1917]/15 border-y border-[#1C1917]/15 bg-white text-xs">
                            <div className="px-3 py-2">
                              <span className="font-mono text-xs uppercase text-[#7A501C]">
                                Hours:{' '}
                              </span>
                              <span className="font-medium text-[#1C1917]">
                                {destination.hub.hours.displayHours}
                              </span>
                              {destination.hub.hours.notes && (
                                <p className="mt-0.5 text-[11px] text-[#1C1917]/70">
                                  {destination.hub.hours.notes}
                                </p>
                              )}
                            </div>
                            <div className="px-3 py-2">
                              <span className="font-mono text-xs uppercase text-[#7A501C]">
                                Address:{' '}
                              </span>
                              <span className="text-[#1C1917]">
                                {destination.hub.address}
                              </span>
                            </div>
                            {destination.hub.phone && (
                              <div className="flex items-center justify-between gap-2 px-3 py-2">
                                <span className="font-mono text-xs uppercase text-[#7A501C]">
                                  Contact
                                </span>
                                <a
                                  href={`tel:${destination.hub.phone}`}
                                  className="inline-flex items-center gap-1 font-medium text-[#1C1917] hover:text-[#9A6B2F]"
                                >
                                  <Phone className="h-3 w-3" />
                                  {destination.hub.phone}
                                </a>
                              </div>
                            )}
                            {destination.hub.website && (
                              <div className="flex items-center justify-between gap-2 px-3 py-2">
                                <span className="font-mono text-xs uppercase text-[#7A501C]">
                                  Website
                                </span>
                                <a
                                  href={destination.hub.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-medium text-[#7A501C] underline underline-offset-2 hover:text-[#1C1917]"
                                >
                                  <Globe className="h-3 w-3 shrink-0" />
                                  {destination.hub.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                                </a>
                              </div>
                            )}
                          </div>

                          {destination.hub.routesNote && (
                            <div className="border-l-2 border-[#9A6B2F] bg-[#EFE8DA]/60 p-3">
                              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#7A501C]">
                                Transit &amp; Route Notes
                              </p>
                              <p className="mt-1 text-xs text-[#1C1917]/85">
                                {destination.hub.routesNote}
                              </p>
                            </div>
                          )}
                        </>
                      ) : destination.type === 'attraction' ? (
                        <>
                          <div className="divide-y divide-[#1C1917]/15 border-y border-[#1C1917]/15 bg-white text-xs">
                            <div className="px-3 py-2">
                              <span className="font-mono text-xs uppercase text-[#BE123C]">
                                Hours:{' '}
                              </span>
                              <span className="font-medium text-[#1C1917]">
                                {destination.attraction.hours.displayHours}
                              </span>
                              {destination.attraction.hours.notes && (
                                <p className="mt-0.5 text-[11px] text-[#1C1917]/70">
                                  {destination.attraction.hours.notes}
                                </p>
                              )}
                            </div>
                            <div className="px-3 py-2">
                              <span className="font-mono text-xs uppercase text-[#BE123C]">
                                Address:{' '}
                              </span>
                              <span className="text-[#1C1917]">
                                {destination.attraction.address}
                              </span>
                            </div>
                            {destination.attraction.admissionNote && (
                              <div className="px-3 py-2">
                                <span className="font-mono text-xs uppercase text-[#BE123C]">
                                  Admission:{' '}
                                </span>
                                <span className="text-[#1C1917]/85">
                                  {destination.attraction.admissionNote}
                                </span>
                              </div>
                            )}
                            {destination.attraction.phone && (
                              <div className="flex items-center justify-between gap-2 px-3 py-2">
                                <span className="font-mono text-xs uppercase text-[#BE123C]">
                                  Contact
                                </span>
                                <a
                                  href={`tel:${destination.attraction.phone}`}
                                  className="inline-flex items-center gap-1 font-medium text-[#1C1917] hover:text-[#BE123C]"
                                >
                                  <Phone className="h-3 w-3" />
                                  {destination.attraction.phone}
                                </a>
                              </div>
                            )}
                            {destination.attraction.website && (
                              <div className="flex items-center justify-between gap-2 px-3 py-2">
                                <span className="font-mono text-xs uppercase text-[#BE123C]">
                                  Website
                                </span>
                                <a
                                  href={destination.attraction.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-medium text-[#BE123C] underline underline-offset-2 hover:text-[#1C1917]"
                                >
                                  <Globe className="h-3 w-3 shrink-0" />
                                  Official Page
                                </a>
                              </div>
                            )}
                          </div>

                          {destination.attraction.massSchedule && (
                            <div className="border border-[#9A6B2F]/35 bg-[#FAF6EE] p-3.5">
                              <div className="flex items-center gap-2 border-b border-[#9A6B2F]/20 pb-2">
                                <Church className="h-4 w-4 text-[#7A501C]" />
                                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#7A501C]">
                                  Holy Mass Schedule
                                </p>
                              </div>
                              <dl className="mt-2.5 space-y-2 text-xs">
                                <div>
                                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1C1917]/65">
                                    Sunday
                                  </dt>
                                  <dd className="mt-0.5 font-medium text-[#1C1917]">
                                    {destination.attraction.massSchedule.sunday}
                                  </dd>
                                </div>
                                <div>
                                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1C1917]/65">
                                    Weekdays (Mon–Fri)
                                  </dt>
                                  <dd className="mt-0.5 font-medium text-[#1C1917]">
                                    {destination.attraction.massSchedule.weekday}
                                  </dd>
                                </div>
                                {destination.attraction.massSchedule.saturday && (
                                  <div>
                                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1C1917]/65">
                                      Saturday
                                    </dt>
                                    <dd className="mt-0.5 font-medium text-[#1C1917]">
                                      {destination.attraction.massSchedule.saturday}
                                    </dd>
                                  </div>
                                )}
                              </dl>
                              {destination.attraction.massSchedule.notes && (
                                <p className="mt-2 border-t border-[#9A6B2F]/15 pt-2 text-[11px] italic text-[#1C1917]/70">
                                  {destination.attraction.massSchedule.notes}
                                </p>
                              )}
                            </div>
                          )}

                          <p className="leading-relaxed">
                            {destination.attraction.description}
                          </p>

                          {destination.attraction.highlights &&
                            destination.attraction.highlights.length > 0 && (
                              <div className="border-t border-[#1C1917]/15 pt-3">
                                <h3 className="font-display text-xl font-medium text-[#1C1917]">
                                  Highlights
                                </h3>
                                <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-[#1C1917]/80">
                                  {destination.attraction.highlights.map((hl) => (
                                    <li key={hl}>{hl}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                          <div className="border-l-2 border-[#BE123C] bg-rose-50/60 p-3">
                            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#BE123C]">
                              How to Commute
                            </p>
                            <p className="mt-1 text-xs text-[#1C1917]/85">
                              {destination.attraction.commuteNote}
                            </p>
                          </div>
                        </>
                      ) : (
                        <p className="font-mono text-xs text-[#1C1917]/70">
                          {destination.coordinates[1].toFixed(4)}° N,{' '}
                          {destination.coordinates[0].toFixed(4)}° E — Cagayan
                          de Oro City
                        </p>
                      )}

                      {previewRouteForPlace && (
                        <div className="border border-[#1C1917]/15 bg-white p-3.5">
                          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#7A501C]">
                            Quick Estimate From {originShortLabel}
                          </p>
                          <div className="mt-1.5 flex items-center gap-3 text-xs font-semibold text-[#1C1917]">
                            <span>{previewRouteForPlace.totalFareRangePhp}</span>
                            <span>•</span>
                            <span>{previewRouteForPlace.totalDurationMin} min</span>
                            {previewRouteForPlace.distanceKm !== undefined && (
                              <>
                                <span>•</span>
                                <span>{previewRouteForPlace.distanceKm} km</span>
                              </>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="mt-4 space-y-5 text-xs">
                      {/* Chronological Milestones */}
                      {destination.spot.timelineMilestones &&
                        destination.spot.timelineMilestones.length > 0 && (
                          <div>
                            <h3 className="font-display text-xl font-medium text-[#1C1917]">
                              Chronology
                            </h3>
                            <div className="mt-2 divide-y divide-[#1C1917]/15 border-y border-[#1C1917]/15 bg-white">
                              {destination.spot.timelineMilestones.map((m) => (
                                <div key={m.year} className="px-3 py-2.5">
                                  <p className="font-display text-base italic font-medium text-[#7A501C]">
                                    {m.year}
                                  </p>
                                  <p className="mt-0.5 text-xs leading-relaxed text-[#1C1917]/80">
                                    {m.event}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      {/* Sources */}
                      {destination.spot.sources &&
                        destination.spot.sources.length > 0 && (
                          <div>
                            <h3 className="font-display text-xl font-medium text-[#1C1917]">
                              Sources &amp; Archives
                            </h3>
                            <ul className="mt-2 space-y-1.5 pl-4 text-xs text-[#1C1917]/75 list-disc">
                              {destination.spot.sources.map((src) => (
                                <li key={src}>{src}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                      {/* External Links */}
                      <div>
                        <h3 className="font-display text-xl font-medium text-[#1C1917]">
                          Further Reading &amp; Maps
                        </h3>
                        <div className="mt-2 divide-y divide-[#1C1917]/15 border-y border-[#1C1917]/15 bg-white">
                          {destination.spot.externalLinks.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between gap-2 px-3 py-3 text-xs font-medium text-[#1C1917] hover:text-[#9A6B2F]"
                            >
                              <div className="flex min-w-0 items-center gap-2">
                                <span className="border border-[#1C1917]/20 bg-[#EFE8DA]/60 px-2 py-0.5 font-mono text-xs uppercase">
                                  {SOURCE_BADGE_LABEL[link.sourceType] ??
                                    link.sourceType}
                                </span>
                                <span className="truncate">{link.label}</span>
                              </div>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* ============================================================
            MODE 3: DIRECTIONS (Clean Google Maps From/To + Step List)
           ============================================================ */}
        {panelMode === 'directions' && (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="border-b border-[#1C1917]/15 bg-[#EFE8DA]/90 p-3.5">
              <div className="mb-2.5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setEditingField(null);
                    setDirQuery('');
                    onChangePanelMode(destination ? 'place' : 'explore');
                  }}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#1C1917] hover:text-[#9A6B2F]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{destination ? 'Back to Place' : 'Explore'}</span>
                </button>
                <span className="font-display text-lg italic text-[#1C1917]">
                  Commute Directions
                </span>
              </div>

              {/* Stacked From / To Boxes + Swap */}
              <div className="flex items-stretch gap-2">
                <div className="min-w-0 flex-1 space-y-2">
                  {/* FROM */}
                  <div className="relative flex items-center border border-[#1C1917]/20 bg-white focus-within:border-[#9A6B2F]">
                    <span className="pl-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#7A501C]">
                      From
                    </span>
                    <input
                      type="text"
                      value={editingField === 'from' ? dirQuery : originLabel}
                      onFocus={() => {
                        setEditingField('from');
                        setDirQuery('');
                      }}
                      onChange={(e) => {
                        setEditingField('from');
                        setDirQuery(e.target.value);
                      }}
                      placeholder="Search origin (Carmen, Pagatpat, Cogon...)"
                      aria-label="Starting point"
                      className="w-full bg-transparent px-2 py-2 text-xs font-medium text-[#1C1917] focus:outline-none"
                    />
                    {editingField === 'from' && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingField(null);
                          setDirQuery('');
                        }}
                        className="pr-2 text-[#1C1917]/50 hover:text-[#1C1917]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {/* TO */}
                  <div className="relative flex items-center border border-[#1C1917]/20 bg-white focus-within:border-[#9A6B2F]">
                    <span className="pl-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                      To
                    </span>
                    <input
                      type="text"
                      value={editingField === 'to' ? dirQuery : destLabel}
                      onFocus={() => {
                        setEditingField('to');
                        setDirQuery('');
                      }}
                      onChange={(e) => {
                        setEditingField('to');
                        setDirQuery(e.target.value);
                      }}
                      placeholder="Choose destination in Cagayan de Oro..."
                      aria-label="Destination"
                      className="w-full bg-transparent px-2 py-2 text-xs font-medium text-[#1C1917] focus:outline-none"
                    />
                    {editingField === 'to' && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingField(null);
                          setDirQuery('');
                        }}
                        className="pr-2 text-[#1C1917]/50 hover:text-[#1C1917]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {destination && (
                  <button
                    type="button"
                    onClick={onSwapOriginDest}
                    title="Swap origin and destination"
                    aria-label="Swap origin and destination"
                    className="flex w-9 shrink-0 items-center justify-center border border-[#1C1917]/20 bg-white text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-white"
                  >
                    <ArrowLeftRight className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Quick Pin / GPS Actions */}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingField(null);
                    onStartPickOnMap();
                  }}
                  className={`flex items-center justify-center gap-1.5 border py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                    isPickingOrigin
                      ? 'border-rose-700 bg-rose-700 text-white'
                      : 'border-[#1C1917]/20 bg-white text-[#1C1917] hover:border-[#9A6B2F]'
                  }`}
                >
                  <Crosshair className="h-3 w-3" />
                  <span>{isPickingOrigin ? 'Click Map...' : 'Pick on Map'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleUseMyLocation}
                  className="flex items-center justify-center gap-1.5 border border-[#1C1917]/20 bg-white py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1C1917] transition-colors hover:border-[#9A6B2F]"
                >
                  <LocateFixed className="h-3 w-3 text-[#9A6B2F]" />
                  <span>Use My GPS</span>
                </button>
              </div>
              {gpsStatus && (
                <p className="mt-1.5 text-[11px] text-[#1C1917]/70">
                  {gpsStatus}
                </p>
              )}
            </div>

            {/* Inline Autocomplete Dropdown OR Route Instructions */}
            {editingField ? (
              <div className="min-h-0 flex-1 overflow-y-auto divide-y divide-[#1C1917]/10 bg-white">
                {dirQuery.trim().length < 2 ? (
                  <>
                    <p className="bg-[#EFE8DA]/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#7A501C]">
                      {editingField === 'from'
                        ? 'Suggested Starting Hubs, Malls & Ports'
                        : 'Suggested Heritage Landmarks'}
                    </p>
                    {(editingField === 'from' ? hubs : spots).map((item) =>
                      editingField === 'from' ? (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            handleSelectDirectionsEntry({
                              kind: 'hub',
                              hub: item as TransitHub,
                            })
                          }
                          className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left hover:bg-[#EFE8DA]/50"
                        >
                          {renderHubIcon((item as TransitHub).kind)}
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-[#1C1917]">
                              {item.name}
                            </p>
                            <p className="truncate text-[10px] text-[#1C1917]/60">
                              {(item as TransitHub).area}
                            </p>
                          </div>
                        </button>
                      ) : (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            handleSelectDirectionsEntry({
                              kind: 'spot',
                              spot: item as HeritageSpot,
                            })
                          }
                          className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left hover:bg-[#EFE8DA]/50"
                        >
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#9A6B2F]" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-[#1C1917]">
                              {item.name}
                            </p>
                            <p className="truncate text-[10px] text-[#1C1917]/60">
                              {(item as HeritageSpot).subtitle}
                            </p>
                          </div>
                        </button>
                      )
                    )}
                  </>
                ) : (
                  <>
                    {matchingSpots.map((spot) => (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() =>
                          handleSelectDirectionsEntry({ kind: 'spot', spot })
                        }
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left hover:bg-[#EFE8DA]/50"
                      >
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#9A6B2F]" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#1C1917]">
                            {spot.name}
                          </p>
                          <p className="truncate text-[10px] text-[#1C1917]/60">
                            Heritage Landmark • {spot.subtitle}
                          </p>
                        </div>
                      </button>
                    ))}

                    {matchingAttractions.map((attraction) => (
                      <button
                        key={attraction.id}
                        type="button"
                        onClick={() =>
                          handleSelectDirectionsEntry({
                            kind: 'attraction',
                            attraction,
                          })
                        }
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left hover:bg-[#EFE8DA]/50"
                      >
                        <Compass className="h-3.5 w-3.5 shrink-0 text-[#BE123C]" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#1C1917]">
                            {attraction.name}
                          </p>
                          <p className="truncate text-[10px] text-[#1C1917]/60">
                            Attraction • {attraction.subtitle}
                          </p>
                        </div>
                      </button>
                    ))}

                    {matchingHubs.map((hub) => (
                      <button
                        key={hub.id}
                        type="button"
                        onClick={() =>
                          handleSelectDirectionsEntry({ kind: 'hub', hub })
                        }
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left hover:bg-[#EFE8DA]/50"
                      >
                        {renderHubIcon(hub.kind)}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#1C1917]">
                            {hub.name}
                          </p>
                          <p className="truncate text-[10px] text-[#1C1917]/60">
                            {hub.area} • {hub.kind}
                          </p>
                        </div>
                      </button>
                    ))}

                    <div className="bg-[#EFE8DA]/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#7A501C]">
                      <span className="inline-flex items-center gap-1.5">
                        {isSearching && (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        )}
                        {isSearching
                          ? 'Searching Cagayan de Oro places...'
                          : `Places in Cagayan de Oro (${livePlaces.length})`}
                      </span>
                    </div>

                    {livePlaces.map((place) => (
                      <button
                        key={place.id}
                        type="button"
                        onClick={() =>
                          handleSelectDirectionsEntry({ kind: 'place', place })
                        }
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left hover:bg-[#EFE8DA]/50"
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1C1917]/60" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#1C1917]">
                            {place.name}
                          </p>
                          <p className="truncate text-[10px] text-[#1C1917]/60">
                            {place.subtitle}
                          </p>
                        </div>
                      </button>
                    ))}
                  </>
                )}
              </div>
            ) : (
              <div className="min-h-0 flex-1 overflow-y-auto p-4">
                {activeRoute && destination ? (
                  <div className="space-y-4">
                    {/* Hairline Route Summary Ledger */}
                    <div className="grid grid-cols-3 border-y border-[#1C1917]/15 bg-white py-3 text-center">
                      <div>
                        <p className="flex items-center justify-center gap-1 font-mono text-xs uppercase tracking-wider text-[#7A501C]">
                          <Wallet className="h-3.5 w-3.5" />
                          Fare
                        </p>
                        <p className="mt-0.5 text-xs font-bold text-[#1C1917]">
                          {activeRoute.totalFareRangePhp}
                        </p>
                      </div>
                      <div className="border-x border-[#1C1917]/15">
                        <p className="flex items-center justify-center gap-1 font-mono text-xs uppercase tracking-wider text-[#7A501C]">
                          <Clock className="h-3.5 w-3.5" />
                          Time
                        </p>
                        <p className="mt-0.5 text-xs font-bold text-[#1C1917]">
                          {activeRoute.totalDurationMin} min
                        </p>
                      </div>
                      <div>
                        <p className="flex items-center justify-center gap-1 font-mono text-xs uppercase tracking-wider text-[#7A501C]">
                          <RouteIcon className="h-3.5 w-3.5" />
                          Dist
                        </p>
                        <p className="mt-0.5 text-xs font-bold text-[#1C1917]">
                          {activeRoute.distanceKm ?? '—'} km
                        </p>
                      </div>
                    </div>

                    <RouteStepList
                      legs={activeRoute.legs}
                      commuterTip={activeRoute.commuterTip}
                    />
                  </div>
                ) : (
                  <div className="border border-[#1C1917]/15 bg-white p-5 text-center">
                    <p className="font-display text-xl italic text-[#1C1917]">
                      Select a destination above
                    </p>
                    <p className="mt-1 text-xs text-[#1C1917]/65">
                      Type any Cagayan de Oro street, barangay, school, or
                      heritage landmark in the <strong>To:</strong> field.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Pinned Sidebar Footer with Get App (PWA) */}
        {onOpenInstallApp && (
          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#1C1917]/15 bg-[#EFE8DA]/90 px-4 py-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#1C1917]/65">
              Beta · CDO Transit Atlas
            </span>
            <button
              type="button"
              onClick={onOpenInstallApp}
              className="inline-flex items-center gap-1.5 border border-[#1C1917] bg-[#1C1917] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E7C68E] transition-colors hover:bg-[#9A6B2F] hover:border-[#9A6B2F] hover:text-white"
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>{isAppInstalled ? 'Web App Installed' : 'Get App'}</span>
            </button>
          </div>
        )}
      </aside>

      {/* High-Contrast Dark Edge Collapse Handle */}
      <button
        type="button"
        onClick={onToggleCollapse}
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        title={isCollapsed ? 'Show panel' : 'Collapse panel'}
        className={`pointer-events-auto fixed top-1/2 z-20 hidden h-14 w-7 -translate-y-1/2 items-center justify-center border border-l-0 border-[#E7C68E]/40 bg-[#1C1917] text-[#E7C68E] shadow-xl transition-all duration-300 ease-out hover:bg-[#9A6B2F] hover:text-white md:flex ${
          isCollapsed ? 'left-0' : 'left-[22.5rem] lg:left-[25.5rem]'
        }`}
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </button>
    </>
  );
};
