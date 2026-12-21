import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
} from 'framer-motion';
import { X } from 'lucide-react';
import type {
  AppSettings,
  DestinationPoint,
  LngLat,
  MapCategoryFilter,
  MapMode,
  OriginPoint,
  TransitHub,
} from './types';
import { attractions } from './data/attractions';
import { cityConfig } from './data/cityConfig';
import { hubs } from './data/hubs';
import { spots } from './data/spots';
import { reverseGeocodeCdo } from './utils/geocoder';
import {
  resolveAnyToAnyRoute,
  snapDestinationRouteToRoad,
} from './utils/routeEngine';
import { subscribeTerrainCacheCount } from './utils/terrainCache';
import { CityMap } from './components/map/CityMap';
import { AboutPage } from './components/pages/AboutPage';
import { LandingPage } from './components/pages/LandingPage';
import { MotorelaPage } from './components/pages/MotorelaPage';
import { CreditsModal } from './components/ui/CreditsModal';
import { DestinationSearchBox } from './components/ui/DestinationSearchBox';
import { HeaderBar } from './components/ui/HeaderBar';
import { InstallAppModal } from './components/ui/InstallAppModal';
import { MapSidebar, type SidebarPanelMode } from './components/ui/MapSidebar';
import { OriginSearchBox } from './components/ui/OriginSearchBox';
import { SettingsPanel } from './components/ui/SettingsPanel';
import { SpotCarousel } from './components/ui/SpotCarousel';
import { SpotDrawer } from './components/ui/SpotDrawer';
import { usePwaInstall } from './hooks/usePwaInstall';

const TOMTOM_KEY_STORAGE = 'sakay-kagayan-tomtom-key';

const getInitialSettings = (): AppSettings => ({
  mapMode: '2d',
  baseLayer: 'default',
  contrastPreset: 'high-contrast',
  fareProfile: 'regular',
  showOriginPins: true,
  showLegend: true,
  showTraffic: false,
  showBiking: false,
  showAirQuality: false,
  showEnvHazards: false,
  animateRouteGlow: true,
  autoFitRoute: true,
  tomtomApiKey:
    (typeof window !== 'undefined'
      ? window.localStorage.getItem(TOMTOM_KEY_STORAGE)
      : null) ??
    import.meta.env.VITE_TOMTOM_API_KEY ??
    '',
});

type ActiveView = 'landing' | 'map' | 'motorela' | 'about';

const MOTORELA_SECTIONS = new Set([
  'origins',
  'chronicle',
  'blueprint',
  'craft',
  'routes-rta',
  'gallery',
  'heritage-trail',
  'higala-guide',
]);

function parseHashRoute(): { view: ActiveView; sectionId: string | null } {
  if (typeof window === 'undefined') return { view: 'landing', sectionId: null };
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase().trim();
  if (raw === 'map') return { view: 'map', sectionId: null };
  if (raw === 'about') return { view: 'about', sectionId: null };
  if (raw === 'blueprint' || raw === 'motorela/blueprint') {
    return { view: 'motorela', sectionId: 'blueprint' };
  }
  if (raw === 'motorela') return { view: 'motorela', sectionId: null };
  if (raw.startsWith('motorela/')) {
    const rawSec = raw.slice('motorela/'.length);
    const sec = rawSec === 'heritage-trail' ? 'gallery' : rawSec;
    return {
      view: 'motorela',
      sectionId: MOTORELA_SECTIONS.has(sec) ? sec : null,
    };
  }
  if (MOTORELA_SECTIONS.has(raw)) {
    return {
      view: 'motorela',
      sectionId: raw === 'heritage-trail' ? 'gallery' : raw,
    };
  }
  return { view: 'landing', sectionId: null };
}

export function App() {
  const initialRoute = useMemo(() => parseHashRoute(), []);
  const [activeView, setActiveView] = useState<ActiveView>(initialRoute.view);
  const [activeSection, setActiveSection] = useState<string | null>(
    initialRoute.sectionId
  );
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

  // Google-Maps-style panel state & modals
  const [panelMode, setPanelMode] = useState<SidebarPanelMode>('explore');
  const [activeCategoryFilter, setActiveCategoryFilter] =
    useState<MapCategoryFilter | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState<boolean>(false);
  const [mobileSearchTab, setMobileSearchTab] = useState<'from' | 'to'>('to');
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isCreditsOpen, setIsCreditsOpen] = useState<boolean>(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState<boolean>(false);
  const { canPromptInstall, isInstalled, triggerInstall } = usePwaInstall();

  const [settings, setSettings] = useState<AppSettings>(getInitialSettings);
  const [terrainCacheCount, setTerrainCacheCount] = useState<number>(0);

  useEffect(() => {
    return subscribeTerrainCacheCount(setTerrainCacheCount);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targetHash =
      activeView === 'map'
        ? '#/map'
        : activeView === 'about'
          ? '#/about'
          : activeView === 'motorela'
            ? activeSection === 'blueprint'
              ? '#/blueprint'
              : activeSection
                ? `#/motorela/${activeSection}`
                : '#/motorela'
            : '#/';
    const current = parseHashRoute();
    if (
      current.view !== activeView ||
      current.sectionId !== activeSection
    ) {
      window.location.hash = targetHash;
    }
  }, [activeSection, activeView]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onHashChange = () => {
      const next = parseHashRoute();
      setActiveView(next.view);
      setActiveSection(next.sectionId);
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
    setActiveCategoryFilter(null);
    setDestination({ type: 'hub', hub: found });
    setPanelMode('place');
    setIsSidebarCollapsed(false);
    setIsPickingOrigin(false);
  }, []);

  const handleSelectAttractionById = useCallback((attractionId: string) => {
    const found = attractions.find((a) => a.id === attractionId);
    if (!found) return;
    setActiveCategoryFilter(null);
    setDestination({ type: 'attraction', attraction: found });
    setPanelMode('place');
    setIsSidebarCollapsed(false);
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
    setActiveCategoryFilter(null);
    setDestination({ type: 'heritage', spot: found });
    setPanelMode('place');
    setIsSidebarCollapsed(false);
  }, []);

  const handleExploreSpotOnMap = useCallback((id: string) => {
    const found = spots.find((s) => s.id === id);
    if (found) {
      setActiveCategoryFilter(null);
      setDestination({ type: 'heritage', spot: found });
      setPanelMode('directions');
      setIsSidebarCollapsed(false);
    }
    setActiveView('map');
  }, []);

  const handleSelectDestination = useCallback(
    (dest: DestinationPoint, nextMode: SidebarPanelMode = 'place') => {
      setActiveCategoryFilter(null);
      setDestination(dest);
      setPanelMode(nextMode);
      setIsSidebarCollapsed(false);
    },
    []
  );

  const handleToggleCategoryFilter = useCallback(
    (category: MapCategoryFilter | null) => {
      setActiveCategoryFilter((curr) => {
        const next = category === null ? null : curr === category ? null : category;
        if (next) {
          setDestination(null);
          setPanelMode('explore');
        }
        return next;
      });
    },
    []
  );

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
    } else if (prevDest.type === 'attraction') {
      setOrigin({
        type: 'custom',
        id: `swap-${prevDest.attraction.id}`,
        label: prevDest.attraction.name,
        shortLabel:
          prevDest.attraction.name.length > 22
            ? `${prevDest.attraction.name.slice(0, 20)}…`
            : prevDest.attraction.name,
        coordinates: prevDest.attraction.coordinates,
      });
    } else if (prevDest.type === 'hub') {
      setOrigin({ type: 'preset', hub: prevDest.hub });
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
      setDestination({ type: 'hub', hub: prevOrigin.hub });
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
      <LandingPage
        onExploreMap={() => {
          setActiveSection(null);
          setActiveView('map');
        }}
        onOpenMotorela={() => {
          setActiveSection(null);
          setActiveView('motorela');
        }}
        onOpenBlueprint={() => {
          setActiveSection('blueprint');
          setActiveView('motorela');
        }}
        onExploreSpotOnMap={handleExploreSpotOnMap}
        onOpenCredits={() => {
          setActiveSection(null);
          setActiveView('about');
        }}
      />
    );
  }

  if (activeView === 'about') {
    return (
      <AboutPage
        onGoLanding={() => {
          setActiveSection(null);
          setActiveView('landing');
        }}
        onGoMap={() => {
          setActiveSection(null);
          setActiveView('map');
        }}
        onGoMotorela={() => {
          setActiveSection(null);
          setActiveView('motorela');
        }}
      />
    );
  }

  if (activeView === 'motorela') {
    return (
      <MotorelaPage
        targetSection={activeSection}
        onNavigateSection={(sec) => {
          setActiveView('motorela');
          setActiveSection(sec);
        }}
        onGoLanding={() => {
          setActiveSection(null);
          setActiveView('landing');
        }}
        onBackToMap={() => {
          setActiveSection(null);
          setActiveView('map');
        }}
        onExploreSpotOnMap={handleExploreSpotOnMap}
        onOpenCredits={() => {
          setActiveSection(null);
          setActiveView('about');
        }}
      />
    );
  }

  const isMobileViewport =
    typeof window !== 'undefined' && window.innerWidth < 768;
  const mapActiveRoute =
    panelMode === 'directions' || (isMobileViewport && destination !== null)
      ? activeRoute
      : null;

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#F5F0E6]">
      <CityMap
        cityConfig={cityConfig}
        hubs={hubs}
        spots={spots}
        attractions={attractions}
        origin={origin}
        destination={destination}
        activeRoute={mapActiveRoute}
        settings={settings}
        isSidebarCollapsed={isSidebarCollapsed}
        isDirectionsActive={panelMode === 'directions'}
        activeCategoryFilter={activeCategoryFilter}
        onToggleCategoryFilter={handleToggleCategoryFilter}
        isPickingOrigin={isPickingOrigin}
        onCancelPickOrigin={handleCancelPickOrigin}
        onPickCustomOrigin={handlePickCustomOrigin}
        onSelectSpot={handleSelectSpotById}
        onSelectAttraction={handleSelectAttractionById}
        onSelectHub={handleSelectPresetHubById}
        onChangeMapMode={handleChangeMapMode}
        onToggleTraffic={handleToggleTraffic}
        onUpdateSettings={updateSettings}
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
                attractions={attractions}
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
        onClose={() => {
          setDestination(null);
          setPanelMode('explore');
        }}
        variant="mobile"
      />

      {/* Desktop Google-Maps-Style Attached Left Sidebar */}
      <MapSidebar
        panelMode={panelMode}
        isCollapsed={isSidebarCollapsed}
        activeCategoryFilter={activeCategoryFilter}
        onChangeCategoryFilter={handleToggleCategoryFilter}
        onToggleCollapse={() => setIsSidebarCollapsed((v) => !v)}
        onChangePanelMode={setPanelMode}
        onGoLanding={() => setActiveView('landing')}
        onOpenMotorela={() => setActiveView('motorela')}
        onOpenSettings={handleOpenSettings}
        onOpenCredits={() => setIsCreditsOpen(true)}
        onOpenInstallApp={() => setIsInstallModalOpen(true)}
        isAppInstalled={isInstalled}
        spots={spots}
        attractions={attractions}
        hubs={hubs}
        origin={origin}
        destination={destination}
        activeRoute={activeRoute}
        fareProfile={settings.fareProfile}
        tomtomApiKey={settings.tomtomApiKey}
        isPickingOrigin={isPickingOrigin}
        onStartPickOnMap={() => setIsPickingOrigin(true)}
        onSelectPresetHubAsOrigin={handleSelectPresetHub}
        onUseCustomOrigin={handleUseCustomOrigin}
        onSelectDestination={handleSelectDestination}
        onClearDestination={() => setDestination(null)}
        onSwapOriginDest={handleSwapOriginAndDest}
      />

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
        onOpenAboutPage={() => {
          setActiveSection(null);
          setActiveView('about');
        }}
      />

      <InstallAppModal
        isOpen={isInstallModalOpen}
        canPromptInstall={canPromptInstall}
        isInstalled={isInstalled}
        onTriggerInstall={triggerInstall}
        onClose={() => setIsInstallModalOpen(false)}
      />
    </div>
  );
}

export default App;
