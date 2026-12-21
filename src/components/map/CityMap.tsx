import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import maplibregl from 'maplibre-gl';
import { AlertTriangle, Bus, Compass, Crosshair, Landmark, ShoppingBag, X } from 'lucide-react';
import type {
  AppSettings,
  CityConfig,
  CommercialAttraction,
  CommuteRoute,
  DestinationPoint,
  HeritageSpot,
  LngLat,
  MapCategoryFilter,
  MapMode,
  OriginPoint,
  TransitHub,
} from '../../types';
import {
  buildRouteEndpointsCollection,
  buildRouteFeatureCollection,
  computeRouteBounds,
} from '../../utils/geojson';
import {
  applyContrastPreset,
  captureOriginalPaints,
  ensureBotanicalLayers,
} from '../../utils/mapStyle';
import { haversineKm, resolveAnyToAnyRoute } from '../../utils/routeEngine';
import {
  ensureImageryProtocolRegistered,
  ensureTerrainProtocolRegistered,
} from '../../utils/terrainCache';
import {
  buildTrafficFeatureCollection,
  fetchLiveTomTomTraffic,
} from '../../utils/trafficEngine';
import { CommutePopup } from './CommutePopup';
import {
  AttractionMarker,
  CustomDestinationMarker,
  CustomOriginMarker,
  HubMarker,
  LandmarkMarker,
} from './LandmarkMarker';
import { MapControls } from './MapControls';

const POPUP_MIN_ZOOM = 15.2;

// Hide ALL vector land/water polygons in 3D Satellite mode so Macajalar Bay coastline
// is pure Esri satellite imagery with zero angular vector trapezoids.
const SATELLITE_HIDDEN_LAYERS = [
  'water',
  'waterway_river',
  'waterway_other',
  'waterway_tunnel',
  'landuse_residential',
  'landuse_pitch',
  'landuse_track',
  'landuse_cemetery',
  'landuse_hospital',
  'landuse_school',
  'landcover_grass',
  'landcover_wood',
  'landcover_sand',
  'landcover_wetland',
  'landcover_ice',
  'park',
  'park_outline',
  'building',
  'road_area_pattern',
];

interface CityMapProps {
  cityConfig: CityConfig;
  hubs: TransitHub[];
  spots: HeritageSpot[];
  attractions: CommercialAttraction[];
  origin: OriginPoint;
  destination: DestinationPoint | null;
  activeRoute: CommuteRoute | null;
  settings: AppSettings;
  isSidebarCollapsed: boolean;
  isDirectionsActive: boolean;
  activeCategoryFilter: MapCategoryFilter | null;
  onToggleCategoryFilter: (category: MapCategoryFilter | null) => void;
  isPickingOrigin: boolean;
  onCancelPickOrigin: () => void;
  onPickCustomOrigin: (coords: LngLat) => void;
  onSelectSpot: (spotId: string) => void;
  onSelectAttraction: (attractionId: string) => void;
  onSelectHub: (hubId: string) => void;
  onChangeMapMode: (mode: MapMode) => void;
  onToggleTraffic: () => void;
  onOpenSettings: () => void;
}

type FocusedPoint =
  | { kind: 'spot'; spot: HeritageSpot }
  | { kind: 'attraction'; attraction: CommercialAttraction }
  | { kind: 'hub'; hub: TransitHub }
  | null;

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const CityMap: React.FC<CityMapProps> = ({
  cityConfig,
  hubs,
  spots,
  attractions,
  origin,
  destination,
  activeRoute,
  settings,
  isSidebarCollapsed,
  isDirectionsActive,
  activeCategoryFilter,
  onToggleCategoryFilter,
  isPickingOrigin,
  onCancelPickOrigin,
  onPickCustomOrigin,
  onSelectSpot,
  onSelectAttraction,
  onSelectHub,
  onChangeMapMode,
  onToggleTraffic,
  onOpenSettings,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const isLoadedRef = useRef<boolean>(false);

  const [webglSupported] = useState<boolean>(() => checkWebGLSupport());
  const [mapError, setMapError] = useState<string | null>(null);
  const [markerContainersReady, setMarkerContainersReady] = useState(false);
  const [isZoomedIn, setIsZoomedIn] = useState<boolean>(
    () => cityConfig.defaultZoom >= 14
  );
  const [focusedPoint, setFocusedPoint] = useState<FocusedPoint>(null);
  const dismissedFocusIdRef = useRef<string | null>(null);
  const hoverTimerRef = useRef<number | null>(null);

  const spotContainersRef = useRef<Record<string, HTMLDivElement>>({});
  const attractionContainersRef = useRef<Record<string, HTMLDivElement>>({});
  const hubContainersRef = useRef<Record<string, HTMLDivElement>>({});
  const customOriginElRef = useRef<HTMLDivElement | null>(null);
  const customOriginMarkerRef = useRef<maplibregl.Marker | null>(null);
  const customDestElRef = useRef<HTMLDivElement | null>(null);
  const customDestMarkerRef = useRef<maplibregl.Marker | null>(null);
  const popupElRef = useRef<HTMLDivElement | null>(null);
  const popupMarkerRef = useRef<maplibregl.Marker | null>(null);

  const activeRouteRef = useRef<CommuteRoute | null>(activeRoute);
  const settingsRef = useRef<AppSettings>(settings);
  const isPickingRef = useRef<boolean>(isPickingOrigin);
  const isSidebarCollapsedRef = useRef<boolean>(isSidebarCollapsed);
  const onPickCustomOriginRef = useRef(onPickCustomOrigin);
  const spotsRef = useRef(spots);
  const attractionsRef = useRef(attractions);
  const hubsRef = useRef(hubs);

  activeRouteRef.current = activeRoute;
  settingsRef.current = settings;
  isPickingRef.current = isPickingOrigin;
  isSidebarCollapsedRef.current = isSidebarCollapsed;
  onPickCustomOriginRef.current = onPickCustomOrigin;
  spotsRef.current = spots;
  attractionsRef.current = attractions;
  hubsRef.current = hubs;

  const prevMapModeRef = useRef<MapMode>(settings.mapMode);
  const lastFittedRouteKeyRef = useRef<string>('');
  const trafficFetchSeqRef = useRef<number>(0);
  const trafficPopupRef = useRef<maplibregl.Popup | null>(null);

  const originId = origin.type === 'preset' ? origin.hub.id : origin.id;
  const originLabel =
    origin.type === 'preset' ? origin.hub.shortName : origin.shortLabel;
  const originCoords: LngLat =
    origin.type === 'preset' ? origin.hub.coordinates : origin.coordinates;

  const selectedSpotId =
    destination?.type === 'heritage' ? destination.spot.id : null;
  const selectedAttractionId =
    destination?.type === 'attraction' ? destination.attraction.id : null;
  const selectedHubDestId =
    destination?.type === 'hub' ? destination.hub.id : null;
  const selectedSpot = useMemo(
    () => spots.find((s) => s.id === selectedSpotId) ?? null,
    [spots, selectedSpotId]
  );
  const destId =
    destination?.type === 'heritage'
      ? destination.spot.id
      : destination?.type === 'attraction'
        ? destination.attraction.id
        : destination?.type === 'hub'
          ? destination.hub.id
          : destination?.id ?? null;
  const destCoords: LngLat | null =
    destination?.type === 'heritage'
      ? destination.spot.coordinates
      : destination?.type === 'attraction'
        ? destination.attraction.coordinates
        : destination?.type === 'hub'
          ? destination.hub.coordinates
          : destination?.coordinates ?? null;

  const scheduleFocusPoint = useCallback((point: FocusedPoint) => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    const map = mapRef.current;
    if (!map || map.getZoom() < POPUP_MIN_ZOOM) return;
    hoverTimerRef.current = window.setTimeout(() => {
      if (mapRef.current && mapRef.current.getZoom() >= POPUP_MIN_ZOOM) {
        dismissedFocusIdRef.current = null;
        setFocusedPoint(point);
      }
    }, 180);
  }, []);

  const cancelHoverFocus = useCallback(() => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const syncTrafficOpacityForRoute = useCallback(
    (map: maplibregl.Map, hasRoute: boolean) => {
      if (map.getLayer('traffic-lines')) {
        map.setPaintProperty(
          'traffic-lines',
          'line-opacity',
          hasRoute ? 0.34 : 0.9
        );
      }
      if (map.getLayer('traffic-lines-casing')) {
        map.setPaintProperty(
          'traffic-lines-casing',
          'line-opacity',
          hasRoute ? 0.12 : 0.45
        );
      }
    },
    []
  );

  const syncRouteSources = useCallback(
    (map: maplibregl.Map, route: CommuteRoute | null) => {
      const lineSource = map.getSource('active-route') as
        | maplibregl.GeoJSONSource
        | undefined;
      const ptsSource = map.getSource('route-endpoints') as
        | maplibregl.GeoJSONSource
        | undefined;

      if (lineSource) {
        lineSource.setData(
          buildRouteFeatureCollection(route) as unknown as GeoJSON.GeoJSON
        );
      }
      if (ptsSource) {
        ptsSource.setData(
          buildRouteEndpointsCollection(route) as unknown as GeoJSON.GeoJSON
        );
      }
      syncTrafficOpacityForRoute(map, Boolean(route));
    },
    [syncTrafficOpacityForRoute]
  );

  const syncTrafficLayers = useCallback(
    (map: maplibregl.Map, showTraffic: boolean, tomtomKey: string) => {
      const vis = showTraffic ? 'visible' : 'none';
      for (const id of ['traffic-lines-casing', 'traffic-lines']) {
        if (map.getLayer(id)) {
          map.setLayoutProperty(id, 'visibility', vis);
        }
      }

      if (!showTraffic) {
        trafficPopupRef.current?.remove();
        return;
      }

      syncTrafficOpacityForRoute(map, Boolean(activeRouteRef.current));

      const seq = ++trafficFetchSeqRef.current;
      const cleanKey = tomtomKey.trim();
      const source = map.getSource('traffic-corridors') as
        | maplibregl.GeoJSONSource
        | undefined;

      if (!cleanKey) {
        if (source) {
          source.setData(
            buildTrafficFeatureCollection(new Date()) as unknown as GeoJSON.GeoJSON
          );
        }
        return;
      }

      void fetchLiveTomTomTraffic(cleanKey).then((readings) => {
        if (
          seq !== trafficFetchSeqRef.current ||
          !mapRef.current ||
          !isLoadedRef.current
        ) {
          return;
        }
        const liveSource = mapRef.current.getSource('traffic-corridors') as
          | maplibregl.GeoJSONSource
          | undefined;
        if (liveSource && Object.keys(readings).length > 0) {
          liveSource.setData(
            buildTrafficFeatureCollection(
              new Date(),
              readings
            ) as unknown as GeoJSON.GeoJSON
          );
        }
      });
    },
    []
  );

  const syncMapModeAndVisuals = useCallback(
    (
      map: maplibregl.Map,
      mode: MapMode,
      realisticSat: boolean,
      contrastPreset: AppSettings['contrastPreset'],
      shouldEasePitch: boolean
    ) => {
      const style = map.getStyle();
      const show3DBuildings = mode === '2.5d' || mode === '3d-terrain';
      const useSatellite = mode === '3d-terrain' && realisticSat;

      if (style?.layers) {
        const visibility = show3DBuildings ? 'visible' : 'none';
        for (const layer of style.layers) {
          if (layer.id === 'building-3d' || layer.type === 'fill-extrusion') {
            if (map.getLayer(layer.id)) {
              map.setLayoutProperty(layer.id, 'visibility', visibility);
            }
          }
        }
      }

      if (mode === '3d-terrain') {
        ensureTerrainProtocolRegistered();
        if (!map.getSource('terrain-dem')) {
          map.addSource('terrain-dem', {
            type: 'raster-dem',
            tiles: ['cached-terrarium://{z}/{x}/{y}.png'],
            tileSize: 256,
            encoding: 'terrarium',
            maxzoom: 14,
          });
        }

        if (!useSatellite) {
          if (!map.getLayer('terrain-hillshade')) {
            const beforeLayer = map.getLayer('building')
              ? 'building'
              : map.getLayer('road_minor_casing')
              ? 'road_minor_casing'
              : undefined;
            map.addLayer(
              {
                id: 'terrain-hillshade',
                type: 'hillshade',
                source: 'terrain-dem',
                paint: {
                  'hillshade-exaggeration': 0.35,
                  'hillshade-shadow-color': '#0F172A',
                  'hillshade-highlight-color': '#FFFFFF',
                },
              },
              beforeLayer
            );
          } else {
            map.setLayoutProperty('terrain-hillshade', 'visibility', 'visible');
          }
        } else if (map.getLayer('terrain-hillshade')) {
          // Hide hillshade over satellite sea/land to avoid polygon artifacts
          map.setLayoutProperty('terrain-hillshade', 'visibility', 'none');
        }

        map.setTerrain({
          source: 'terrain-dem',
          exaggeration: useSatellite ? 1.15 : 1.45,
        });

        if (useSatellite) {
          ensureImageryProtocolRegistered();
          if (!map.getSource('esri-satellite')) {
            map.addSource('esri-satellite', {
              type: 'raster',
              tiles: ['cached-imagery://{z}/{y}/{x}'],
              tileSize: 256,
              maxzoom: 18,
            });
          }
          if (!map.getLayer('esri-satellite-layer')) {
            const beforeRoads = map.getLayer('road_minor_casing')
              ? 'road_minor_casing'
              : map.getLayer('building')
              ? 'building'
              : undefined;
            map.addLayer(
              {
                id: 'esri-satellite-layer',
                type: 'raster',
                source: 'esri-satellite',
                paint: { 'raster-opacity': 1 },
              },
              beforeRoads
            );
          } else {
            map.setLayoutProperty('esri-satellite-layer', 'visibility', 'visible');
          }

          for (const layerId of SATELLITE_HIDDEN_LAYERS) {
            if (map.getLayer(layerId)) {
              map.setLayoutProperty(layerId, 'visibility', 'none');
            }
          }
          if (map.getLayer('building-3d')) {
            map.setPaintProperty('building-3d', 'fill-extrusion-color', '#E2E8F0');
            map.setPaintProperty('building-3d', 'fill-extrusion-opacity', 0.72);
          }
        } else {
          if (map.getLayer('esri-satellite-layer')) {
            map.setLayoutProperty('esri-satellite-layer', 'visibility', 'none');
          }
          for (const layerId of SATELLITE_HIDDEN_LAYERS) {
            if (map.getLayer(layerId)) {
              map.setLayoutProperty(layerId, 'visibility', 'visible');
            }
          }
          applyContrastPreset(map, contrastPreset);
        }
      } else {
        if (map.getTerrain()) {
          map.setTerrain(null);
        }
        if (map.getLayer('terrain-hillshade')) {
          map.setLayoutProperty('terrain-hillshade', 'visibility', 'none');
        }
        if (map.getLayer('esri-satellite-layer')) {
          map.setLayoutProperty('esri-satellite-layer', 'visibility', 'none');
        }
        for (const layerId of SATELLITE_HIDDEN_LAYERS) {
          if (map.getLayer(layerId)) {
            map.setLayoutProperty(layerId, 'visibility', 'visible');
          }
        }
        applyContrastPreset(map, contrastPreset);
      }

      if (shouldEasePitch) {
        const currentBearing = map.getBearing();
        const targetPitch = mode === '2d' ? 0 : mode === '3d-terrain' ? 58 : 52;
        const targetBearing =
          mode === '2d'
            ? 0
            : Math.abs(currentBearing) < 1
            ? cityConfig.defaultBearing
            : currentBearing;

        map.easeTo({
          pitch: targetPitch,
          bearing: targetBearing,
          duration: 500,
        });
      }
    },
    [cityConfig.defaultBearing]
  );

  const fitActiveRouteCamera = useCallback(
    (
      map: maplibregl.Map,
      startCoords: LngLat,
      endCoords: LngLat,
      spot: HeritageSpot | null,
      route: CommuteRoute | null
    ) => {
      if (!route) {
        const isMobile = window.innerWidth < 768;
        const mode = settingsRef.current.mapMode;
        map.flyTo({
          center: endCoords,
          zoom: 16,
          padding: isMobile
            ? {
                top: 96,
                right: 24,
                bottom: Math.round(window.innerHeight * 0.42),
                left: 24,
              }
            : { top: 60, right: 64, bottom: 60, left: 420 },
          pitch: mode === '2d' ? 0 : spot?.cameraPitch ?? 52,
          bearing:
            mode === '2d' ? 0 : spot?.cameraBearing ?? cityConfig.defaultBearing,
          duration: 800,
        });
        return;
      }

      const bounds = computeRouteBounds(startCoords, endCoords, route);
      const isMobile = window.innerWidth < 768;
      const mode = settingsRef.current.mapMode;

      map.fitBounds(bounds, {
        padding: isMobile
          ? {
              top: 108,
              right: 48,
              bottom: Math.round(window.innerHeight * 0.45),
              left: 48,
            }
          : { top: 64, right: 72, bottom: 64, left: 428 },
        pitch: mode === '2d' ? 0 : spot?.cameraPitch ?? 52,
        bearing:
          mode === '2d' ? 0 : spot?.cameraBearing ?? cityConfig.defaultBearing,
        maxZoom: 16.5,
        duration: 850,
      });
    },
    [cityConfig.defaultBearing]
  );

  useEffect(() => {
    if (!webglSupported || !containerRef.current) return;

    let map: maplibregl.Map;
    try {
      const initialMode = settingsRef.current.mapMode;
      map = new maplibregl.Map({
        container: containerRef.current,
        style: cityConfig.tileStyleUrl,
        center: cityConfig.center,
        zoom: cityConfig.defaultZoom,
        pitch: initialMode === '2d' ? 0 : cityConfig.defaultPitch,
        bearing: initialMode === '2d' ? 0 : cityConfig.defaultBearing,
        maxBounds: cityConfig.maxBounds,
        attributionControl: { compact: true },
      });
    } catch {
      setMapError('Unable to initialize the WebGL map canvas.');
      return;
    }

    mapRef.current = map;

    const spotMarkers: maplibregl.Marker[] = [];
    const attractionMarkers: maplibregl.Marker[] = [];
    const hubMarkers: maplibregl.Marker[] = [];

    for (const spot of spotsRef.current) {
      const el = document.createElement('div');
      spotContainersRef.current[spot.id] = el;
      const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat(spot.coordinates)
        .addTo(map);
      spotMarkers.push(marker);
    }

    for (const attraction of attractionsRef.current) {
      const el = document.createElement('div');
      attractionContainersRef.current[attraction.id] = el;
      const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat(attraction.coordinates)
        .addTo(map);
      attractionMarkers.push(marker);
    }

    for (const hub of hubsRef.current) {
      const el = document.createElement('div');
      hubContainersRef.current[hub.id] = el;
      const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat(hub.coordinates)
        .addTo(map);
      hubMarkers.push(marker);
    }

    const customEl = document.createElement('div');
    customOriginElRef.current = customEl;
    customOriginMarkerRef.current = new maplibregl.Marker({
      element: customEl,
      anchor: 'bottom',
    });

    const customDestEl = document.createElement('div');
    customDestElRef.current = customDestEl;
    customDestMarkerRef.current = new maplibregl.Marker({
      element: customDestEl,
      anchor: 'bottom',
    });

    const popupEl = document.createElement('div');
    popupElRef.current = popupEl;
    popupMarkerRef.current = new maplibregl.Marker({
      element: popupEl,
      anchor: 'bottom',
      offset: [0, -48],
    });

    setMarkerContainersReady(true);

    map.on('click', (e) => {
      if (isPickingRef.current) {
        onPickCustomOriginRef.current([
          Math.round(e.lngLat.lng * 100000) / 100000,
          Math.round(e.lngLat.lat * 100000) / 100000,
        ]);
        return;
      }
      setFocusedPoint(null);
    });

    // Auto-dismiss popups whenever user zooms out below threshold & update pin hierarchy
    map.on('zoom', () => {
      const z = map.getZoom();
      setIsZoomedIn(z >= 14);
      if (z < POPUP_MIN_ZOOM) {
        setFocusedPoint(null);
      }
    });

    // Only auto-open popup when zoomed in tightly (>= 15.2) directly over a spot
    map.on('moveend', () => {
      if (isPickingRef.current || map.getZoom() < POPUP_MIN_ZOOM) return;
      const c = map.getCenter();
      const centerLngLat: LngLat = [c.lng, c.lat];
      let nearestSpot: HeritageSpot | null = null;
      let nearestDist = 0.085; // 85m
      for (const sp of spotsRef.current) {
        const d = haversineKm(centerLngLat, sp.coordinates);
        if (d < nearestDist) {
          nearestDist = d;
          nearestSpot = sp;
        }
      }
      if (nearestSpot && dismissedFocusIdRef.current !== nearestSpot.id) {
        setFocusedPoint({ kind: 'spot', spot: nearestSpot });
      }
    });

    map.on('error', (e) => {
      if (
        e.error &&
        !isLoadedRef.current &&
        String(e.error).includes('Failed to fetch')
      ) {
        setMapError(
          'Map tiles could not be loaded. Check your internet connection.'
        );
      }
    });

    map.on('load', () => {
      isLoadedRef.current = true;
      captureOriginalPaints(map);
      ensureBotanicalLayers(map);

      if (typeof window !== 'undefined' && window.innerWidth >= 768 && !isSidebarCollapsedRef.current) {
        map.easeTo({
          center: cityConfig.center,
          zoom: cityConfig.defaultZoom,
          padding: { left: 390, top: 48, right: 24, bottom: 24 },
          duration: 0,
        });
      }

      map.addSource('traffic-corridors', {
        type: 'geojson',
        data: buildTrafficFeatureCollection() as unknown as GeoJSON.GeoJSON,
      });

      const trafficBeforeId = map.getLayer('highway-name-minor')
        ? 'highway-name-minor'
        : undefined;

      map.addLayer(
        {
          id: 'traffic-lines-casing',
          type: 'line',
          source: 'traffic-corridors',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: {
            'line-color': '#FFFFFF',
            'line-opacity': 0.45,
            'line-width': [
              'interpolate',
              ['linear'],
              ['zoom'],
              11,
              [
                'match',
                ['get', 'roadClass'],
                'highway',
                4,
                'primary',
                3.6,
                3.2,
              ],
              14,
              [
                'match',
                ['get', 'roadClass'],
                'highway',
                6.2,
                'primary',
                5.4,
                4.8,
              ],
              16,
              [
                'match',
                ['get', 'roadClass'],
                'highway',
                8.4,
                'primary',
                7.6,
                6.8,
              ],
              18,
              [
                'match',
                ['get', 'roadClass'],
                'highway',
                11.5,
                'primary',
                10,
                9,
              ],
            ],
          },
        },
        trafficBeforeId
      );

      map.addLayer(
        {
          id: 'traffic-lines',
          type: 'line',
          source: 'traffic-corridors',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: {
            'line-color': ['get', 'color'],
            'line-opacity': 0.9,
            'line-width': [
              'interpolate',
              ['linear'],
              ['zoom'],
              11,
              [
                'match',
                ['get', 'roadClass'],
                'highway',
                2.4,
                'primary',
                2.0,
                1.8,
              ],
              14,
              [
                'match',
                ['get', 'roadClass'],
                'highway',
                4.2,
                'primary',
                3.5,
                3.0,
              ],
              16,
              [
                'match',
                ['get', 'roadClass'],
                'highway',
                6.4,
                'primary',
                5.5,
                4.8,
              ],
              18,
              [
                'match',
                ['get', 'roadClass'],
                'highway',
                9.5,
                'primary',
                8.0,
                7.0,
              ],
            ],
          },
        },
        trafficBeforeId
      );

      map.on('mouseenter', 'traffic-lines', () => {
        if (!isPickingRef.current) {
          map.getCanvas().style.cursor = 'pointer';
        }
      });

      map.on('mouseleave', 'traffic-lines', () => {
        map.getCanvas().style.cursor = isPickingRef.current ? 'crosshair' : '';
      });

      map.on('click', 'traffic-lines', (e) => {
        if (isPickingRef.current) return;
        const feature = e.features?.[0];
        if (!feature || !feature.properties) return;

        const props = feature.properties as Record<string, unknown>;
        const name = String(props.name ?? 'CDO Corridor');
        const label = String(props.label ?? 'Traffic Flow');
        const delayNote = String(props.delayNote ?? '');
        const color = String(props.color ?? '#16A34A');
        const isLive = props.source === 'tomtom';
        const isCalibrated = props.source === 'interpolated';
        const badgeText = isLive
          ? 'Live TomTom'
          : isCalibrated
            ? 'Live-Calibrated'
            : 'PHT Estimate';

        trafficPopupRef.current?.remove();
        const container = document.createElement('div');
        container.className = 'min-w-[220px] max-w-[270px] bg-[#F5F0E6] p-2 font-sans text-xs text-[#1C1917]';

        const titleEl = document.createElement('div');
        titleEl.className = 'font-display text-lg font-medium leading-snug text-[#1C1917]';
        titleEl.textContent = name;

        const statusRow = document.createElement('div');
        statusRow.className = 'mt-2 flex items-center justify-between gap-2 border-t border-[#1C1917]/15 pt-2';

        const statusLeft = document.createElement('span');
        statusLeft.className = 'inline-flex items-center gap-1.5 text-xs font-semibold';
        const dot = document.createElement('span');
        dot.className = 'inline-block h-2.5 w-2.5 rounded-full';
        dot.style.backgroundColor = color;
        statusLeft.appendChild(dot);
        statusLeft.appendChild(document.createTextNode(label));

        const badge = document.createElement('span');
        badge.className = isLive
          ? 'border border-emerald-700/30 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-800'
          : 'border border-[#1C1917]/20 bg-[#EFE8DA] px-2 py-0.5 font-mono text-xs font-medium text-[#1C1917]';
        badge.textContent = badgeText;

        statusRow.appendChild(statusLeft);
        statusRow.appendChild(badge);

        const noteEl = document.createElement('div');
        noteEl.className = 'mt-1.5 text-xs text-[#1C1917]/75';
        noteEl.textContent = delayNote;

        container.appendChild(titleEl);
        container.appendChild(statusRow);
        if (delayNote) container.appendChild(noteEl);

        trafficPopupRef.current = new maplibregl.Popup({
          closeButton: true,
          closeOnClick: true,
          offset: 10,
          maxWidth: '260px',
        })
          .setLngLat(e.lngLat)
          .setDOMContent(container)
          .addTo(map);
      });

      map.addSource('active-route', {
        type: 'geojson',
        data: buildRouteFeatureCollection(
          activeRouteRef.current
        ) as unknown as GeoJSON.GeoJSON,
      });

      map.addSource('route-endpoints', {
        type: 'geojson',
        data: buildRouteEndpointsCollection(
          activeRouteRef.current
        ) as unknown as GeoJSON.GeoJSON,
      });

      map.addLayer({
        id: 'route-glow-motorela',
        type: 'line',
        source: 'active-route',
        filter: ['==', ['get', 'mode'], 'motorela'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#EA580C', 'line-width': 14, 'line-opacity': 0.28 },
      });

      map.addLayer({
        id: 'route-glow-jeepney',
        type: 'line',
        source: 'active-route',
        filter: ['==', ['get', 'mode'], 'jeepney'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#0284C7', 'line-width': 14, 'line-opacity': 0.28 },
      });

      map.addLayer({
        id: 'route-glow-shuttle',
        type: 'line',
        source: 'active-route',
        filter: ['==', ['get', 'mode'], 'shuttle'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#7C3AED', 'line-width': 14, 'line-opacity': 0.28 },
      });

      map.addLayer({
        id: 'route-outer-border',
        type: 'line',
        source: 'active-route',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#0F172A', 'line-width': 11.5, 'line-opacity': 0.9 },
      });

      map.addLayer({
        id: 'route-casing',
        type: 'line',
        source: 'active-route',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#FFFFFF', 'line-width': 9, 'line-opacity': 1 },
      });

      map.addLayer({
        id: 'route-line-motorela',
        type: 'line',
        source: 'active-route',
        filter: ['==', ['get', 'mode'], 'motorela'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#EA580C', 'line-width': 5.5 },
      });

      map.addLayer({
        id: 'route-line-jeepney',
        type: 'line',
        source: 'active-route',
        filter: ['==', ['get', 'mode'], 'jeepney'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#0284C7', 'line-width': 5.5 },
      });

      map.addLayer({
        id: 'route-line-shuttle',
        type: 'line',
        source: 'active-route',
        filter: ['==', ['get', 'mode'], 'shuttle'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#7C3AED', 'line-width': 5.5 },
      });

      map.addLayer({
        id: 'route-line-walk',
        type: 'line',
        source: 'active-route',
        filter: ['==', ['get', 'mode'], 'walk'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': '#1E293B',
          'line-width': 4,
          'line-dasharray': [1.6, 1.8],
        },
      });

      map.addLayer({
        id: 'route-endpoints-layer',
        type: 'circle',
        source: 'route-endpoints',
        paint: {
          'circle-radius': 5.5,
          'circle-color': [
            'match',
            ['get', 'kind'],
            'start',
            '#0F172A',
            'transfer',
            '#FFFFFF',
            '#D97706',
          ],
          'circle-stroke-width': 2.5,
          'circle-stroke-color': '#0F172A',
        },
      });

      syncMapModeAndVisuals(
        map,
        settingsRef.current.mapMode,
        settingsRef.current.realistic3DSatellite,
        settingsRef.current.contrastPreset,
        false
      );
      syncTrafficLayers(
        map,
        settingsRef.current.showTraffic,
        settingsRef.current.tomtomApiKey
      );
      syncRouteSources(map, activeRouteRef.current);
    });

    return () => {
      isLoadedRef.current = false;
      cancelHoverFocus();
      spotMarkers.forEach((m) => m.remove());
      attractionMarkers.forEach((m) => m.remove());
      hubMarkers.forEach((m) => m.remove());
      customOriginMarkerRef.current?.remove();
      customDestMarkerRef.current?.remove();
      popupMarkerRef.current?.remove();
      trafficPopupRef.current?.remove();
      map.remove();
      mapRef.current = null;
    };
  }, [
    cancelHoverFocus,
    cityConfig,
    syncMapModeAndVisuals,
    syncRouteSources,
    syncTrafficLayers,
    webglSupported,
  ]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.getCanvas().style.cursor = isPickingOrigin ? 'crosshair' : '';
  }, [isPickingOrigin]);

  useEffect(() => {
    const map = mapRef.current;
    const marker = customOriginMarkerRef.current;
    if (!map || !marker) return;
    if (origin.type === 'custom' && activeRoute !== null) {
      marker.setLngLat(origin.coordinates).addTo(map);
    } else {
      marker.remove();
    }
  }, [activeRoute, origin]);

  useEffect(() => {
    const map = mapRef.current;
    const marker = customDestMarkerRef.current;
    if (!map || !marker) return;
    if (destination?.type === 'place') {
      marker.setLngLat(destination.coordinates).addTo(map);
    } else {
      marker.remove();
    }
  }, [destination]);

  useEffect(() => {
    const map = mapRef.current;
    const marker = popupMarkerRef.current;
    if (!map || !marker) return;
    if (!focusedPoint || map.getZoom() < POPUP_MIN_ZOOM) {
      marker.remove();
      return;
    }
    const coords =
      focusedPoint.kind === 'spot'
        ? focusedPoint.spot.coordinates
        : focusedPoint.kind === 'attraction'
          ? focusedPoint.attraction.coordinates
          : focusedPoint.hub.coordinates;
    marker.setLngLat(coords).addTo(map);
  }, [focusedPoint]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!activeRoute || !settings.animateRouteGlow || prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const animate = (now: number) => {
      const map = mapRef.current;
      if (map && isLoadedRef.current) {
        const t = (now - start) / 1000;
        const opacity = 0.2 + 0.16 * (0.5 + 0.5 * Math.sin(t * 2.8));
        for (const id of [
          'route-glow-motorela',
          'route-glow-jeepney',
          'route-glow-shuttle',
        ]) {
          if (map.getLayer(id)) {
            map.setPaintProperty(id, 'line-opacity', opacity);
          }
        }
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [activeRoute, settings.animateRouteGlow]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isLoadedRef.current) return;

    syncRouteSources(map, activeRoute);

    const routeKey = `${originId}::${destId ?? ''}::${activeRoute ? 'dir' : 'place'}`;
    if (
      destCoords &&
      settings.autoFitRoute &&
      lastFittedRouteKeyRef.current !== routeKey
    ) {
      lastFittedRouteKeyRef.current = routeKey;
      fitActiveRouteCamera(
        map,
        originCoords,
        destCoords,
        selectedSpot,
        activeRoute
      );
    } else if (!destId) {
      lastFittedRouteKeyRef.current = '';
    }
  }, [
    activeRoute,
    destCoords,
    destId,
    fitActiveRouteCamera,
    originCoords,
    originId,
    selectedSpot,
    settings.autoFitRoute,
    syncRouteSources,
  ]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isLoadedRef.current) return;
    const modeChanged = prevMapModeRef.current !== settings.mapMode;
    prevMapModeRef.current = settings.mapMode;

    syncMapModeAndVisuals(
      map,
      settings.mapMode,
      settings.realistic3DSatellite,
      settings.contrastPreset,
      modeChanged
    );
  }, [
    settings.contrastPreset,
    settings.mapMode,
    settings.realistic3DSatellite,
    syncMapModeAndVisuals,
  ]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isLoadedRef.current) return;
    syncTrafficLayers(map, settings.showTraffic, settings.tomtomApiKey);
  }, [settings.showTraffic, settings.tomtomApiKey, syncTrafficLayers]);

  useEffect(() => {
    if (!settings.showTraffic || !settings.tomtomApiKey.trim()) return;
    const intervalId = window.setInterval(() => {
      const map = mapRef.current;
      if (map && isLoadedRef.current) {
        syncTrafficLayers(map, true, settings.tomtomApiKey);
      }
    }, 180_000);
    return () => window.clearInterval(intervalId);
  }, [settings.showTraffic, settings.tomtomApiKey, syncTrafficLayers]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isLoadedRef.current || !activeCategoryFilter) return;

    const coordsList: LngLat[] =
      activeCategoryFilter === 'heritage'
        ? spots.map((s) => s.coordinates)
        : activeCategoryFilter === 'attractions'
          ? attractions.map((a) => a.coordinates)
          : activeCategoryFilter === 'commercial'
            ? hubs
                .filter((h) => h.kind === 'mall' || h.kind === 'market')
                .map((h) => h.coordinates)
            : hubs
                .filter(
                  (h) =>
                    h.kind === 'terminal' ||
                    h.kind === 'seaport' ||
                    h.kind === 'airport'
                )
                .map((h) => h.coordinates);

    if (coordsList.length === 0) return;

    const bounds = new maplibregl.LngLatBounds(coordsList[0], coordsList[0]);
    for (const c of coordsList) bounds.extend(c);

    const desktopPad =
      typeof window !== 'undefined' && window.innerWidth >= 768 && !isSidebarCollapsed
        ? 420
        : 32;

    map.fitBounds(bounds, {
      padding: { top: 124, bottom: 64, left: desktopPad, right: 80 },
      maxZoom: 14.3,
      duration: 700,
    });
  }, [activeCategoryFilter, attractions, hubs, isSidebarCollapsed, spots]);

  const handleZoomIn = useCallback(() => {
    mapRef.current?.zoomIn({ duration: 250 });
  }, []);

  const handleZoomOut = useCallback(() => {
    mapRef.current?.zoomOut({ duration: 250 });
  }, []);

  const handleRecenter = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    if (activeCategoryFilter) {
      onToggleCategoryFilter(null);
    }
    if (destCoords) {
      fitActiveRouteCamera(
        map,
        originCoords,
        destCoords,
        selectedSpot,
        activeRoute
      );
    } else {
      const desktopPad =
        typeof window !== 'undefined' && window.innerWidth >= 768 && !isSidebarCollapsed
          ? 390
          : 20;
      map.flyTo({
        center: cityConfig.center,
        zoom: cityConfig.defaultZoom,
        pitch: settings.mapMode === '2d' ? 0 : cityConfig.defaultPitch,
        bearing: settings.mapMode === '2d' ? 0 : cityConfig.defaultBearing,
        padding: { left: desktopPad, top: 48, right: 24, bottom: 24 },
        duration: 650,
        essential: true,
      });
    }
  }, [
    activeCategoryFilter,
    activeRoute,
    cityConfig.center,
    cityConfig.defaultBearing,
    cityConfig.defaultPitch,
    cityConfig.defaultZoom,
    destCoords,
    fitActiveRouteCamera,
    isSidebarCollapsed,
    onToggleCategoryFilter,
    originCoords,
    selectedSpot,
    settings.mapMode,
  ]);

  const focusedSpotRoute = useMemo(() => {
    if (!focusedPoint || focusedPoint.kind === 'hub') return null;
    if (
      focusedPoint.kind === 'spot' &&
      selectedSpot &&
      focusedPoint.spot.id === selectedSpot.id &&
      activeRoute
    ) {
      return activeRoute;
    }
    if (
      focusedPoint.kind === 'attraction' &&
      selectedAttractionId === focusedPoint.attraction.id &&
      activeRoute
    ) {
      return activeRoute;
    }
    return resolveAnyToAnyRoute(
      origin,
      focusedPoint.kind === 'spot'
        ? { type: 'heritage', spot: focusedPoint.spot }
        : { type: 'attraction', attraction: focusedPoint.attraction },
      settings.fareProfile
    );
  }, [activeRoute, focusedPoint, origin, selectedAttractionId, selectedSpot, settings.fareProfile]);

  if (!webglSupported || mapError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-ivory px-6 text-center md:pl-[26rem]">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-700">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <h2 className="font-display text-base font-bold text-slate-900">
            Interactive Map Unavailable
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            {mapError ??
              'Your browser or device does not currently have WebGL enabled. You can still search all Cagayan de Oro commuter routes, fares, and heritage links using the panel.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label="Interactive Cagayan de Oro transit and heritage map"
      />

      {isPickingOrigin && (
        <div className="pointer-events-auto fixed left-1/2 top-20 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-rose-300 bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-xl md:top-5">
          <Crosshair className="h-4 w-4 animate-pulse" />
          <span>Click anywhere on the map to set starting point</span>
          <button
            type="button"
            onClick={onCancelPickOrigin}
            aria-label="Cancel picking starting point"
            className="ml-1 rounded-full bg-white/20 p-1 hover:bg-white/30"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Floating Google-Maps-Style Top Category Bar */}
      <div
        className={`pointer-events-auto fixed top-4 z-20 hidden flex-wrap items-center gap-1.5 transition-all duration-300 md:flex ${
          isSidebarCollapsed
            ? 'left-14 right-[24.5rem]'
            : 'left-[23.25rem] right-[24.5rem] lg:left-[26.25rem] lg:right-[24.5rem]'
        }`}
        role="toolbar"
        aria-label="Quick map category filters"
      >
        {(
          [
            {
              id: 'heritage',
              label: 'Heritage',
              icon: <Landmark className="h-3.5 w-3.5" />,
            },
            {
              id: 'attractions',
              label: 'Spots',
              icon: <Compass className="h-3.5 w-3.5" />,
            },
            {
              id: 'commercial',
              label: 'Malls & Mkt',
              icon: <ShoppingBag className="h-3.5 w-3.5" />,
            },
            {
              id: 'transit',
              label: 'Hubs & Ports',
              icon: <Bus className="h-3.5 w-3.5" />,
            },
          ] as const
        ).map((cat) => {
          const active = activeCategoryFilter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onToggleCategoryFilter(cat.id)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap border px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] shadow-md backdrop-blur-md transition-colors ${
                active
                  ? 'border-[#1C1917] bg-[#1C1917] text-[#E7C68E]'
                  : 'border-[#1C1917]/20 bg-[#F5F0E6]/95 text-[#1C1917] hover:bg-white'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          );
        })}

        {activeCategoryFilter && (
          <button
            type="button"
            onClick={() => onToggleCategoryFilter(null)}
            className="inline-flex items-center gap-1 whitespace-nowrap border border-[#8B2635]/30 bg-white/95 px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8B2635] shadow-md hover:bg-rose-50"
          >
            <X className="h-3 w-3" />
            <span>Clear</span>
          </button>
        )}
      </div>

      <MapControls
        mapMode={settings.mapMode}
        showTraffic={settings.showTraffic}
        hasLiveTomTom={Boolean(settings.tomtomApiKey.trim())}
        onChangeMapMode={onChangeMapMode}
        onToggleTraffic={onToggleTraffic}
        onOpenSettings={onOpenSettings}
        onRecenter={handleRecenter}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        hasActiveRoute={Boolean(activeRoute)}
        showLegend={settings.showLegend}
      />

      {markerContainersReady &&
        spots.map((spot) => {
          const container = spotContainersRef.current[spot.id];
          if (!container) return null;
          const isCatMatch = activeCategoryFilter === 'heritage';
          const isDimmed =
            activeCategoryFilter !== null && !isCatMatch;
          return createPortal(
            <LandmarkMarker
              spot={spot}
              isSelected={spot.id === selectedSpotId}
              compact={!isZoomedIn}
              showMiniPopup={isCatMatch}
              dimmed={isDimmed}
              onFocusPoint={() => scheduleFocusPoint({ kind: 'spot', spot })}
              onBlurPoint={cancelHoverFocus}
              onSelect={(id) => {
                cancelHoverFocus();
                if (mapRef.current && mapRef.current.getZoom() >= POPUP_MIN_ZOOM) {
                  dismissedFocusIdRef.current = null;
                  setFocusedPoint({ kind: 'spot', spot });
                } else {
                  setFocusedPoint(null);
                }
                onSelectSpot(id);
              }}
            />,
            container
          );
        })}

      {markerContainersReady &&
        attractions.map((attraction) => {
          const container = attractionContainersRef.current[attraction.id];
          if (!container) return null;
          const isCatMatch = activeCategoryFilter === 'attractions';
          const isDimmed =
            activeCategoryFilter !== null && !isCatMatch;
          return createPortal(
            <AttractionMarker
              attraction={attraction}
              isSelected={attraction.id === selectedAttractionId}
              compact={!isZoomedIn}
              showMiniPopup={isCatMatch}
              dimmed={isDimmed}
              onFocusPoint={() => scheduleFocusPoint({ kind: 'attraction', attraction })}
              onBlurPoint={cancelHoverFocus}
              onSelect={(id) => {
                cancelHoverFocus();
                if (mapRef.current && mapRef.current.getZoom() >= POPUP_MIN_ZOOM) {
                  dismissedFocusIdRef.current = null;
                  setFocusedPoint({ kind: 'attraction', attraction });
                } else {
                  setFocusedPoint(null);
                }
                onSelectAttraction(id);
              }}
            />,
            container
          );
        })}

      {markerContainersReady &&
        hubs.map((hub) => {
          const container = hubContainersRef.current[hub.id];
          if (!container) return null;
          const isActive =
            isDirectionsActive &&
            origin.type === 'preset' &&
            origin.hub.id === hub.id;
          const isCommercial = hub.kind === 'mall' || hub.kind === 'market';
          const isTransit =
            hub.kind === 'terminal' ||
            hub.kind === 'seaport' ||
            hub.kind === 'airport';
          const isCatMatch =
            (activeCategoryFilter === 'commercial' && isCommercial) ||
            (activeCategoryFilter === 'transit' && isTransit);
          const isDimmed =
            activeCategoryFilter !== null && !isCatMatch;
          if (!settings.showOriginPins && !isActive && !isCatMatch) return null;
          return createPortal(
            <HubMarker
              hub={hub}
              isActive={isActive}
              isSelected={hub.id === selectedHubDestId}
              compact={!isZoomedIn}
              showMiniPopup={isCatMatch}
              dimmed={isDimmed}
              onFocusPoint={() => scheduleFocusPoint({ kind: 'hub', hub })}
              onBlurPoint={cancelHoverFocus}
              onSelect={(id) => {
                cancelHoverFocus();
                if (mapRef.current && mapRef.current.getZoom() >= POPUP_MIN_ZOOM) {
                  dismissedFocusIdRef.current = null;
                  setFocusedPoint({ kind: 'hub', hub });
                } else {
                  setFocusedPoint(null);
                }
                onSelectHub(id);
              }}
            />,
            container
          );
        })}

      {markerContainersReady &&
        origin.type === 'custom' &&
        customOriginElRef.current &&
        createPortal(
          <CustomOriginMarker label={origin.shortLabel} />,
          customOriginElRef.current
        )}

      {markerContainersReady &&
        destination?.type === 'place' &&
        customDestElRef.current &&
        createPortal(
          <CustomDestinationMarker label={destination.shortName} />,
          customDestElRef.current
        )}

      {markerContainersReady &&
        focusedPoint &&
        popupElRef.current &&
        createPortal(
          <CommutePopup
            kind={focusedPoint.kind}
            spot={focusedPoint.kind === 'spot' ? focusedPoint.spot : undefined}
            attraction={
              focusedPoint.kind === 'attraction' ? focusedPoint.attraction : undefined
            }
            hub={focusedPoint.kind === 'hub' ? focusedPoint.hub : undefined}
            route={focusedSpotRoute}
            fareProfile={settings.fareProfile}
            originLabel={originLabel}
            isCurrentOrigin={
              focusedPoint.kind === 'hub' &&
              origin.type === 'preset' &&
              origin.hub.id === focusedPoint.hub.id
            }
            onAction={() => {
              if (focusedPoint.kind === 'spot') {
                onSelectSpot(focusedPoint.spot.id);
              } else if (focusedPoint.kind === 'attraction') {
                onSelectAttraction(focusedPoint.attraction.id);
              } else {
                onSelectHub(focusedPoint.hub.id);
              }
            }}
            onClose={() => {
              dismissedFocusIdRef.current =
                focusedPoint.kind === 'spot'
                  ? focusedPoint.spot.id
                  : focusedPoint.kind === 'attraction'
                    ? focusedPoint.attraction.id
                    : focusedPoint.hub.id;
              setFocusedPoint(null);
            }}
          />,
          popupElRef.current
        )}
    </div>
  );
};
