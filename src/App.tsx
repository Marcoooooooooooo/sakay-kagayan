import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  MapPin,
  Route,
  Settings2,
  Wallet,
  X,
} from 'lucide-react';
import type {
  AppSettings,
  DestinationPoint,
  LngLat,
  MapMode,
  OriginPoint,
  TransitHub,
} from './types';
import { cityConfig } from './data/cityConfig';
import { hubs } from './data/hubs';
import { spots } from './data/spots';
import { reverseGeocodeCdo } from './utils/geocoder';
import {
  resolveAnyToAnyRoute,
  snapDestinationRouteToRoad,
} from './utils/routeEngine';
import { subscribeTerrainCacheCount } from './utils/terrainCache';
import { MotorelaIcon } from './components/icons/CustomIcons';
import { CityMap } from './components/map/CityMap';
import { LandingPage } from './components/pages/LandingPage';
import { MotorelaPage } from './components/pages/MotorelaPage';
import { CreditsModal } from './components/ui/CreditsModal';
import { DestinationSearchBox } from './components/ui/DestinationSearchBox';
import { HeaderBar } from './components/ui/HeaderBar';
import { OriginSearchBox } from './components/ui/OriginSearchBox';
import { SettingsPanel } from './components/ui/SettingsPanel';
import { SpotCarousel } from './components/ui/SpotCarousel';
import { SpotDrawer } from './components/ui/SpotDrawer';
import { SpotThumbnail } from './components/ui/SpotThumbnail';

const TOMTOM_KEY_STORAGE = 'sakay-kagayan-tomtom-key';

const getInitialSettings = (): AppSettings => ({
  mapMode: '2d',
  contrastPreset: 'high-contrast',
  fareProfile: 'regular',
  showOriginPins: true,
  showLegend: true,
  showTraffic: true,
  realistic3DSatellite: true,
  animateRouteGlow: true,
  autoFitRoute: true,
  tomtomApiKey:
    (typeof window !== 'undefined'
      ? window.localStorage.getItem(TOMTOM_KEY_STORAGE)
      : null) ??
    import.meta.env.VITE_TOMTOM_API_KEY ??
    '',
});

type ActiveView = 'landing' | 'map' | 'motorela';

function getViewFromHash(): ActiveView {
  if (typeof window === 'undefined') return 'landing';
  if (window.location.hash === '#/map') return 'map';
  if (window.location.hash === '#/motorela') return 'motorela';
  return 'landing';
}

export function App() {
  const [activeView, setActiveView] = useState<ActiveView>(getViewFromHash);
  const [origin, setOrigin] = useState<OriginPoint>({
    type: 'preset',
    hub: hubs[0],
  });
  const [destination, setDestination] = useState<DestinationPoint | null>(null);
  const [isPickingOrigin, setIsPickingOrigin] = useState<boolean>(false);
  const [snappedPaths, setSnappedPaths] = useState<{
    firstLeg?: LngLat[] | null;
    mainLeg?: LngLat[] | null;
  }>({});

  // Collapsible panels & modals
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isOriginSectionOpen, setIsOriginSectionOpen] = useState<boolean>(true);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState<boolean>(false);
  const [mobileSearchTab, setMobileSearchTab] = useState<'from' | 'to'>('to');
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isCreditsOpen, setIsCreditsOpen] = useState<boolean>(false);

  const [settings, setSettings] = useState<AppSettings>(getInitialSettings);
  const [terrainCacheCount, setTerrainCacheCount] = useState<number>(0);

  useEffect(() => {
    return subscribeTerrainCacheCount(setTerrainCacheCount);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targetHash =
      activeView === 'motorela'
        ? '#/motorela'
        : activeView === 'map'
        ? '#/map'
        : '';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }, [activeView]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onHashChange = () => {
      setActiveView(getViewFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Snap custom origins & arbitrary CDO destinations onto real streets via OSRM
  useEffect(() => {
    if (!destination) {
      setSnappedPaths({});
      return;
    }
    if (destination.type === 'heritage' && origin.type !== 'custom') {
      setSnappedPaths({});
      return;
    }
    const controller = new AbortController();
    snapDestinationRouteToRoad(origin, destination, controller.signal).then(
      (res) => {
        if (!controller.signal.aborted) {
          setSnappedPaths(res);
        }
      }
    );
    return () => controller.abort();
  }, [origin, destination]);

  const activeRoute = useMemo(() => {
    if (!destination) return null;
    return resolveAnyToAnyRoute(
      origin,
      destination,
      settings.fareProfile,
      snappedPaths
    );
  }, [origin, destination, settings.fareProfile, snappedPaths]);

  const handleSelectPresetHubById = useCallback((hubId: string) => {
    const found = hubs.find((h) => h.id === hubId);
    if (!found) return;
    setOrigin({ type: 'preset', hub: found });
    setIsPickingOrigin(false);
  }, []);

  const handleSelectPresetHub = useCallback((hub: TransitHub) => {
    setOrigin({ type: 'preset', hub });
    setIsPickingOrigin(false);
  }, []);

  const handlePickCustomOrigin = useCallback((coords: LngLat) => {
    const tempId = `custom-${coords[0]}-${coords[1]}`;
    setOrigin({
      type: 'custom',
      id: tempId,
      label: `Pinned Street (${coords[1].toFixed(4)}, ${coords[0].toFixed(4)})`,
      shortLabel: 'Pinned Spot',
      coordinates: coords,
    });
    setIsPickingOrigin(false);

    reverseGeocodeCdo(coords).then((geo) => {
      if (!geo) return;
      setOrigin((curr) =>
        curr.type === 'custom' && curr.id === tempId
          ? { ...curr, label: geo.label, shortLabel: geo.shortLabel }
          : curr
      );
    });
  }, []);

  const handleUseCustomOrigin = useCallback((next: OriginPoint) => {
    setOrigin(next);
    setIsPickingOrigin(false);
    if (next.type === 'custom' && next.id === 'custom-gps') {
      reverseGeocodeCdo(next.coordinates).then((geo) => {
        if (!geo) return;
        setOrigin((curr) =>
          curr.type === 'custom' && curr.id === 'custom-gps'
            ? { ...curr, label: geo.label, shortLabel: geo.shortLabel }
            : curr
        );
      });
    }
  }, []);

  const handleSelectSpotById = useCallback((id: string) => {
    const found = spots.find((s) => s.id === id);
    if (!found) return;
    setDestination({ type: 'heritage', spot: found });
    setIsSidebarCollapsed(false);
  }, []);

  const handleExploreSpotOnMap = useCallback((id: string) => {
    const found = spots.find((s) => s.id === id);
    if (found) {
      setDestination({ type: 'heritage', spot: found });
      setIsSidebarCollapsed(false);
    }
    setActiveView('map');
  }, []);

  const handleSwapOriginAndDest = useCallback(() => {
    if (!destination) return;
    const prevOrigin = origin;
    const prevDest = destination;

    if (prevDest.type === 'heritage') {
      setOrigin({
        type: 'custom',
        id: `swap-${prevDest.spot.id}`,
        label: prevDest.spot.name,
        shortLabel:
          prevDest.spot.name.length > 22
            ? `${prevDest.spot.name.slice(0, 20)}…`
            : prevDest.spot.name,
        coordinates: prevDest.spot.coordinates,
      });
    } else {
      setOrigin({
        type: 'custom',
        id: `swap-${prevDest.id}`,
        label: prevDest.name,
        shortLabel: prevDest.shortName,
        coordinates: prevDest.coordinates,
      });
    }

    if (prevOrigin.type === 'preset') {
      setDestination({
        type: 'place',
        id: `dest-${prevOrigin.hub.id}`,
        name: prevOrigin.hub.name,
        shortName: prevOrigin.hub.shortName,
        subtitle: prevOrigin.hub.area,
        coordinates: prevOrigin.hub.coordinates,
      });
    } else {
      setDestination({
        type: 'place',
        id: `dest-${prevOrigin.id}`,
        name: prevOrigin.label,
        shortName: prevOrigin.shortLabel,
        subtitle: 'Cagayan de Oro',
        coordinates: prevOrigin.coordinates,
      });
    }
  }, [destination, origin]);

  const handleCancelPickOrigin = useCallback(() => {
    setIsPickingOrigin(false);
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      if (patch.tomtomApiKey !== undefined && typeof window !== 'undefined') {
        window.localStorage.setItem(TOMTOM_KEY_STORAGE, patch.tomtomApiKey);
      }
      return next;
    });
  }, []);

  const handleChangeMapMode = useCallback(
    (mapMode: MapMode) => updateSettings({ mapMode }),
    [updateSettings]
  );

  const handleToggleTraffic = useCallback(() => {
    setSettings((prev) => ({ ...prev, showTraffic: !prev.showTraffic }));
  }, []);

  const handleOpenSettings = useCallback(() => {
    setIsSettingsOpen(true);
  }, []);

  if (activeView === 'landing') {
    return (
      <>
        <LandingPage
          onExploreMap={() => setActiveView('map')}
          onOpenMotorela={() => setActiveView('motorela')}
          onExploreSpotOnMap={handleExploreSpotOnMap}
          onOpenCredits={() => setIsCreditsOpen(true)}
        />
        <CreditsModal
          isOpen={isCreditsOpen}
          onClose={() => setIsCreditsOpen(false)}
        />
      </>
    );
  }

  if (activeView === 'motorela') {
    return (
      <>
        <MotorelaPage
          onGoLanding={() => setActiveView('landing')}
          onBackToMap={() => setActiveView('map')}
          onExploreSpotOnMap={handleExploreSpotOnMap}
          onOpenCredits={() => setIsCreditsOpen(true)}
        />
        <CreditsModal
          isOpen={isCreditsOpen}
          onClose={() => setIsCreditsOpen(false)}
        />
      </>
    );
  }

  const originShortLabel =
    origin.type === 'preset' ? origin.hub.shortName : origin.shortLabel;

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-slate-100">
      <CityMap
        cityConfig={cityConfig}
        hubs={hubs}
        spots={spots}
        origin={origin}
        destination={destination}
        activeRoute={activeRoute}
        settings={settings}
        isPickingOrigin={isPickingOrigin}
        onCancelPickOrigin={handleCancelPickOrigin}
        onPickCustomOrigin={handlePickCustomOrigin}
        onSelectSpot={handleSelectSpotById}
        onSelectHub={handleSelectPresetHubById}
        onChangeMapMode={handleChangeMapMode}
        onToggleTraffic={handleToggleTraffic}
        onOpenSettings={handleOpenSettings}
      />

      {/* Mobile Floating Top Bar */}
      <HeaderBar
        origin={origin}
        isOriginSheetOpen={isMobileSearchOpen}
        onToggleOriginSheet={() => setIsMobileSearchOpen((v) => !v)}
        onGoLanding={() => setActiveView('landing')}
        onOpenMotorelaPage={() => setActiveView('motorela')}
        onOpenSettings={handleOpenSettings}
        onOpenCredits={() => setIsCreditsOpen(true)}
      />

      {/* Mobile Collapsible Dual Search Sheet (From / To any place in CDO) */}
      <AnimatePresence>
        {isMobileSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-3 top-[6.7rem] z-40 rounded-3xl border border-slate-200 bg-white p-3.5 shadow-2xl md:hidden"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="grid flex-1 grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setMobileSearchTab('to')}
                  className={`rounded-lg py-1 text-[11px] font-bold ${
                    mobileSearchTab === 'to'
                      ? 'bg-espresso text-white shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  To: Destination
                </button>
                <button
                  type="button"
                  onClick={() => setMobileSearchTab('from')}
                  className={`rounded-lg py-1 text-[11px] font-bold ${
                    mobileSearchTab === 'from'
                      ? 'bg-espresso text-white shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  From: Origin
                </button>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileSearchOpen(false)}
                aria-label="Close search sheet"
                className="rounded-full bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {mobileSearchTab === 'to' ? (
              <DestinationSearchBox
                spots={spots}
                hubs={hubs}
                onSelectDestination={setDestination}
                onCloseAfterSelect={() => setIsMobileSearchOpen(false)}
              />
            ) : (
              <OriginSearchBox
                hubs={hubs}
                origin={origin}
                isPickingOrigin={isPickingOrigin}
                onSelectPresetHub={handleSelectPresetHub}
                onStartPickOnMap={() => setIsPickingOrigin(true)}
                onUseCustomOrigin={handleUseCustomOrigin}
                onCloseAfterSelect={() => setIsMobileSearchOpen(false)}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Carousel (when no destination is selected) */}
      {!destination && !isMobileSearchOpen && (
        <SpotCarousel spots={spots} onSelectSpot={handleSelectSpotById} />
      )}

      {/* Mobile Bottom Sheet Drawer */}
      <SpotDrawer
        destination={destination}
        origin={origin}
        route={activeRoute}
        fareProfile={settings.fareProfile}
        onChangeOriginClick={() => {
          setMobileSearchTab('from');
          setIsMobileSearchOpen(true);
        }}
        onSwapOriginDest={handleSwapOriginAndDest}
        onClose={() => setDestination(null)}
        variant="mobile"
      />

      {/* Desktop Re-open Sidebar Pill (when collapsed) */}
      {isSidebarCollapsed && (
        <button
          type="button"
          onClick={() => setIsSidebarCollapsed(false)}
          className="pointer-events-auto fixed left-4 top-4 z-20 hidden items-center gap-2 rounded-2xl border border-slate-200 bg-espresso px-3.5 py-2.5 text-xs font-extrabold text-white shadow-xl transition-transform hover:bg-slate-800 md:flex"
        >
          <MotorelaIcon className="h-4 w-4 text-amber-400" />
          <span>Open Route Finder</span>
          <ChevronRight className="h-4 w-4 text-slate-400" />
        </button>
      )}

      {/* Desktop Floating Collapsible Left Sidebar (>= 768px) */}
      {!isSidebarCollapsed && (
        <aside
          aria-label="Sakay Kagay-an navigator"
          className="pointer-events-auto fixed left-4 top-4 bottom-4 z-20 hidden w-[24.5rem] flex-col overflow-hidden rounded-3xl border border-amber-200/70 bg-ivory/95 shadow-2xl backdrop-blur-md md:flex"
        >
          <div className="border-b border-slate-800 bg-espresso px-4 py-3.5 text-white">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setActiveView('landing')}
                title="Back to Sakay Kagay-an Landing Page"
                className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-85"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-espresso shadow-sm">
                  <MotorelaIcon className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="font-display text-lg font-medium tracking-tight">
                    Sakay <span className="italic">Kagay-an</span>
                  </h1>
                  <p className="text-[11px] text-amber-200/90">
                    Visit CDO • Heritage &amp; Commuter Guide
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setActiveView('motorela')}
                  title="1964 Motorela History & Blueprint"
                  className="flex h-8 items-center gap-1 rounded-full bg-amber-500/20 px-2.5 text-[11px] font-bold text-amber-300 transition-colors hover:bg-amber-500/30"
                >
                  <MotorelaIcon className="h-3.5 w-3.5" />
                  <span>1964</span>
                </button>
                <button
                  type="button"
                  onClick={handleOpenSettings}
                  title="Map & Commuter Settings"
                  aria-label="Open map and commuter settings"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 transition-colors hover:bg-white/20"
                >
                  <Settings2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsCreditsOpen(true)}
                  title="About & Credits"
                  aria-label="About and Academic Credits"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 transition-colors hover:bg-white/20"
                >
                  <Info className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsSidebarCollapsed(true)}
                  title="Collapse sidebar"
                  aria-label="Collapse sidebar"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 transition-colors hover:bg-white/20"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible Starting Point Search */}
          <div className="border-b border-slate-200/80 bg-slate-50/80">
            <div className="flex items-center justify-between px-4 py-2">
              <button
                type="button"
                onClick={() => setIsOriginSectionOpen((v) => !v)}
                aria-expanded={isOriginSectionOpen}
                className="flex min-w-0 flex-1 items-center justify-between text-left"
              >
                <span className="flex min-w-0 items-center gap-1.5 text-xs font-extrabold text-slate-800">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                  <span className="truncate">
                    From:{' '}
                    <span className="text-amber-700">{originShortLabel}</span>
                  </span>
                </span>
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {isOriginSectionOpen ? 'Hide' : 'Change'}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      isOriginSectionOpen ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              {destination && (
                <button
                  type="button"
                  onClick={handleSwapOriginAndDest}
                  title="Swap origin and destination"
                  aria-label="Swap origin and destination"
                  className="ml-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
                >
                  <ArrowLeftRight className="h-3 w-3" />
                </button>
              )}
            </div>

            {isOriginSectionOpen && (
              <div className="border-t border-slate-200/70 px-4 pb-3 pt-2.5">
                <OriginSearchBox
                  hubs={hubs}
                  origin={origin}
                  isPickingOrigin={isPickingOrigin}
                  onSelectPresetHub={handleSelectPresetHub}
                  onStartPickOnMap={() => setIsPickingOrigin(true)}
                  onUseCustomOrigin={handleUseCustomOrigin}
                />
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {destination ? (
              <SpotDrawer
                destination={destination}
                origin={origin}
                route={activeRoute}
                fareProfile={settings.fareProfile}
                onChangeOriginClick={() => setIsOriginSectionOpen(true)}
                onSwapOriginDest={handleSwapOriginAndDest}
                onClose={() => setDestination(null)}
                variant="desktop"
              />
            ) : (
              <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-3">
                {/* Search ANY destination in CDO */}
                <div className="mb-3">
                  <DestinationSearchBox
                    spots={spots}
                    hubs={hubs}
                    onSelectDestination={setDestination}
                  />
                </div>

                <div className="mb-2.5 flex items-center justify-between">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Heritage Destinations ({spots.length})
                  </h2>
                  <span className="text-[11px] font-semibold text-amber-700">
                    From {originShortLabel}
                  </span>
                </div>

                <div className="space-y-2">
                  {spots.map((spot) => {
                    const previewRoute = resolveAnyToAnyRoute(
                      origin,
                      { type: 'heritage', spot },
                      settings.fareProfile
                    );
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => handleSelectSpotById(spot.id)}
                        className="flex w-full items-start gap-3 rounded-2xl border border-amber-200/70 bg-white p-2.5 text-left transition-all hover:border-amber-400 hover:bg-amber-50/40 hover:shadow-sm"
                      >
                        <SpotThumbnail
                          imageUrl={spot.imageUrl}
                          alt={spot.name}
                          spot={spot}
                          className="h-14 w-14 shrink-0 rounded-xl"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-xs font-bold text-espresso">
                            {spot.name}
                          </p>
                          <p className="truncate text-[11px] text-slate-500">
                            {spot.subtitle}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 font-accent text-[10px] font-bold">
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-amber-900">
                              <Wallet className="h-2.5 w-2.5" />
                              {previewRoute.totalFareRangePhp}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">
                              <Clock className="h-2.5 w-2.5" />
                              {previewRoute.totalDurationMin} min
                            </span>
                            {previewRoute.distanceKm !== undefined && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">
                                <Route className="h-2.5 w-2.5" />
                                {previewRoute.distanceKm} km
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </AnimatePresence>
        </aside>
      )}

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={updateSettings}
        terrainCacheCount={terrainCacheCount}
      />

      <CreditsModal
        isOpen={isCreditsOpen}
        onClose={() => setIsCreditsOpen(false)}
      />
    </div>
  );
}

export default App;
