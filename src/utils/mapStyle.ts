import type maplibregl from 'maplibre-gl';
import { buildCdoNaturalCanopyCollection } from '../data/cdoGreenery';
import type { ContrastPreset } from '../types';

type PaintSnapshot = Record<string, Record<string, unknown>>;

const TARGET_LAYERS: Record<string, string[]> = {
  background: ['background-color'],
  landuse_residential: ['fill-color', 'fill-opacity'],
  park: ['fill-color', 'fill-opacity'],
  park_outline: ['line-color'],
  landcover_grass: ['fill-color', 'fill-opacity'],
  landcover_wood: ['fill-color', 'fill-opacity'],
  landcover_wetland: ['fill-color', 'fill-opacity'],
  landuse_pitch: ['fill-color', 'fill-opacity'],
  landuse_track: ['fill-color', 'fill-opacity'],
  landuse_cemetery: ['fill-color', 'fill-opacity'],
  landuse_school: ['fill-color', 'fill-opacity'],
  landuse_hospital: ['fill-color', 'fill-opacity'],
  water: ['fill-color'],
  building: ['fill-color', 'fill-outline-color'],
  'building-3d': ['fill-extrusion-color', 'fill-extrusion-opacity'],
  road_minor_casing: ['line-color'],
  road_service_track_casing: ['line-color'],
  road_link_casing: ['line-color'],
  bridge_street_casing: ['line-color'],
  road_secondary_tertiary_casing: ['line-color'],
  bridge_secondary_tertiary_casing: ['line-color'],
  road_trunk_primary_casing: ['line-color'],
  road_motorway_casing: ['line-color'],
  bridge_trunk_primary_casing: ['line-color'],
  bridge_motorway_casing: ['line-color'],
  road_minor: ['line-color'],
  road_service_track: ['line-color'],
  road_link: ['line-color'],
  bridge_street: ['line-color'],
  road_secondary_tertiary: ['line-color'],
  bridge_secondary_tertiary: ['line-color'],
  road_trunk_primary: ['line-color'],
  bridge_trunk_primary: ['line-color'],
  road_motorway: ['line-color'],
  bridge_motorway: ['line-color'],
  'highway-name-minor': ['text-color', 'text-halo-color', 'text-halo-width'],
  'highway-name-major': ['text-color', 'text-halo-color', 'text-halo-width'],
};

const STRAY_DASHED_LAYERS = [
  'boundary_3',
  'boundary_disputed',
  'boundary_2',
  'road_path_pedestrian',
  'tunnel_path_pedestrian',
  'bridge_path_pedestrian',
  'bridge_path_pedestrian_casing',
  'park_outline',
  'road_major_rail',
  'road_major_rail_hatching',
  'road_transit_rail',
  'road_transit_rail_hatching',
  'tunnel_major_rail',
  'tunnel_major_rail_hatching',
  'tunnel_transit_rail',
  'tunnel_transit_rail_hatching',
  'bridge_major_rail',
  'bridge_major_rail_hatching',
  'bridge_transit_rail',
  'bridge_transit_rail_hatching',
];

const snapshots = new WeakMap<maplibregl.Map, PaintSnapshot>();

export function captureOriginalPaints(map: maplibregl.Map): void {
  if (snapshots.has(map)) return;
  const snap: PaintSnapshot = {};
  for (const [layerId, props] of Object.entries(TARGET_LAYERS)) {
    if (!map.getLayer(layerId)) continue;
    snap[layerId] = {};
    for (const prop of props) {
      snap[layerId][prop] = map.getPaintProperty(layerId, prop);
    }
  }
  snapshots.set(map, snap);
}

/**
 * Hides OpenFreeMap Liberty's discontinuous gray dashed lines (sub-municipal
 * boundaries, disconnected pedestrian paths, rails, and park outlines).
 */
export function cleanStrayMapLines(map: maplibregl.Map): void {
  for (const id of STRAY_DASHED_LAYERS) {
    if (map.getLayer(id)) {
      try {
        map.setLayoutProperty(id, 'visibility', 'none');
      } catch {
        // Ignore if layer is locked or missing
      }
    }
  }
  const styleLayers = map.getStyle()?.layers ?? [];
  for (const layer of styleLayers) {
    if (layer.type !== 'line') continue;
    if (
      layer.id.startsWith('cdo-') ||
      layer.id.startsWith('route-') ||
      layer.id.startsWith('traffic-') ||
      layer.id.startsWith('biking-') ||
      layer.id.startsWith('measure-')
    ) {
      continue;
    }
    if (/boundary|rail|path_pedestrian|park_outline/i.test(layer.id)) {
      try {
        map.setLayoutProperty(layer.id, 'visibility', 'none');
      } catch {
        // Ignore
      }
    }
  }
}

/**
 * Adds lush Google-Maps-style greenery layers (supplemental CDO hillside/river
 * canopy + OpenMapTiles scrub/heath/grass/farmland/orchards/forests).
 */
export function ensureBotanicalLayers(map: maplibregl.Map): void {
  if (!map.getSource('cdo-natural-canopy')) {
    map.addSource('cdo-natural-canopy', {
      type: 'geojson',
      data: buildCdoNaturalCanopyCollection() as unknown as GeoJSON.GeoJSON,
    });
  }

  const canopyBeforeId = map.getLayer('landuse_residential')
    ? 'landuse_residential'
    : map.getLayer('water')
      ? 'water'
      : undefined;

  if (!map.getLayer('cdo-natural-canopy-fill')) {
    map.addLayer(
      {
        id: 'cdo-natural-canopy-fill',
        type: 'fill',
        source: 'cdo-natural-canopy',
        paint: {
          'fill-color': [
            'match',
            ['get', 'kind'],
            'wood',
            '#A6D69C',
            'park',
            '#94CD8E',
            '#BEE2B2',
          ],
          'fill-opacity': 0.72,
        },
      },
      canopyBeforeId
    );
  }

  if (!map.getSource('openmaptiles')) return;
  const beforeId = map.getLayer('water')
    ? 'water'
    : map.getLayer('building')
      ? 'building'
      : undefined;

  if (!map.getLayer('cdo-landcover-farmland')) {
    map.addLayer(
      {
        id: 'cdo-landcover-farmland',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'landcover',
        filter: ['==', ['get', 'class'], 'farmland'],
        paint: {
          'fill-color': '#C2DFAF',
          'fill-opacity': 0.72,
        },
      },
      beforeId
    );
  }

  if (!map.getLayer('cdo-landcover-scrub')) {
    map.addLayer(
      {
        id: 'cdo-landcover-scrub',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'landcover',
        filter: [
          'in',
          ['get', 'class'],
          ['literal', ['scrub', 'heath', 'grass', 'wood']],
        ],
        paint: {
          'fill-color': '#A8D69B',
          'fill-opacity': 0.68,
        },
      },
      beforeId
    );
  }

  if (!map.getLayer('cdo-landuse-greenery')) {
    map.addLayer(
      {
        id: 'cdo-landuse-greenery',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'landuse',
        filter: [
          'in',
          ['get', 'class'],
          [
            'literal',
            [
              'park',
              'garden',
              'recreation_ground',
              'village_green',
              'golf_course',
              'orchard',
              'allotments',
              'meadow',
              'forest',
            ],
          ],
        ],
        paint: {
          'fill-color': '#93CA8D',
          'fill-opacity': 0.88,
        },
      },
      beforeId
    );
  }
}

/**
 * Lazily adds lightweight AWS Terrarium DEM (capped at maxzoom 11 for smooth
 * 60fps performance) and optional vector hillshade for Terrain mode.
 */
export function ensureTerrainDemSource(map: maplibregl.Map): void {
  if (!map.getSource('cdo-terrain-dem')) {
    map.addSource('cdo-terrain-dem', {
      type: 'raster-dem',
      tiles: [
        'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
      ],
      encoding: 'terrarium',
      tileSize: 256,
      maxzoom: 11,
    });
  }
}

export function applyTerrainHillshade(
  map: maplibregl.Map,
  enabled: boolean
): void {
  if (enabled) {
    ensureTerrainDemSource(map);
    if (!map.getLayer('cdo-terrain-hillshade')) {
      const beforeId = map.getLayer('water')
        ? 'water'
        : map.getLayer('building')
          ? 'building'
          : undefined;
      map.addLayer(
        {
          id: 'cdo-terrain-hillshade',
          type: 'hillshade',
          source: 'cdo-terrain-dem',
          paint: {
            'hillshade-exaggeration': 0.44,
            'hillshade-highlight-color': '#FFFDF5',
            'hillshade-shadow-color': '#3A4D3E',
            'hillshade-accent-color': '#526B56',
          },
        },
        beforeId
      );
    }
    map.setLayoutProperty('cdo-terrain-hillshade', 'visibility', 'visible');
  } else if (map.getLayer('cdo-terrain-hillshade')) {
    map.setLayoutProperty('cdo-terrain-hillshade', 'visibility', 'none');
  }
}

function setPaintSafe(
  map: maplibregl.Map,
  layerId: string,
  prop: string,
  value: unknown
): void {
  if (!map.getLayer(layerId)) return;
  try {
    map.setPaintProperty(layerId, prop, value);
  } catch {
    // Ignore if style schema differs slightly
  }
}

export function applyContrastPreset(
  map: maplibregl.Map,
  preset: ContrastPreset
): void {
  if (preset === 'standard') {
    const snap = snapshots.get(map);
    if (snap) {
      for (const [layerId, props] of Object.entries(snap)) {
        for (const [prop, val] of Object.entries(props)) {
          if (val !== undefined) {
            setPaintSafe(map, layerId, prop, val);
          }
        }
      }
    }
    setPaintSafe(map, 'cdo-natural-canopy-fill', 'fill-color', [
      'match',
      ['get', 'kind'],
      'wood',
      '#B5DCA8',
      'park',
      '#A1D29B',
      '#C8E5BD',
    ]);
    setPaintSafe(map, 'cdo-natural-canopy-fill', 'fill-opacity', 0.62);
    setPaintSafe(map, 'cdo-landcover-scrub', 'fill-color', '#B5DCA8');
    setPaintSafe(map, 'cdo-landcover-scrub', 'fill-opacity', 0.56);
    setPaintSafe(map, 'cdo-landcover-farmland', 'fill-color', '#CFE3BE');
    setPaintSafe(map, 'cdo-landcover-farmland', 'fill-opacity', 0.55);
    setPaintSafe(map, 'cdo-landuse-greenery', 'fill-color', '#A5D399');
    setPaintSafe(map, 'cdo-landuse-greenery', 'fill-opacity', 0.68);
    return;
  }

  if (preset === 'high-contrast') {
    // Warm architectural parchment palette with lush Google-Maps-style greens
    setPaintSafe(map, 'background', 'background-color', '#F2EEE5');
    setPaintSafe(map, 'landuse_residential', 'fill-color', '#EAE4D8');
    setPaintSafe(map, 'landuse_residential', 'fill-opacity', 0.62);

    setPaintSafe(map, 'cdo-natural-canopy-fill', 'fill-color', [
      'match',
      ['get', 'kind'],
      'wood',
      '#A6D69C',
      'park',
      '#94CD8E',
      '#BEE2B2',
    ]);
    setPaintSafe(map, 'cdo-natural-canopy-fill', 'fill-opacity', 0.72);
    setPaintSafe(map, 'cdo-landcover-scrub', 'fill-color', '#A8D69B');
    setPaintSafe(map, 'cdo-landcover-scrub', 'fill-opacity', 0.68);

    setPaintSafe(map, 'landcover_wood', 'fill-color', '#86C28C');
    setPaintSafe(map, 'landcover_wood', 'fill-opacity', 0.88);
    setPaintSafe(map, 'landcover_grass', 'fill-color', '#A8D49A');
    setPaintSafe(map, 'landcover_grass', 'fill-opacity', 0.85);
    setPaintSafe(map, 'cdo-landcover-farmland', 'fill-color', '#C2DFAF');
    setPaintSafe(map, 'cdo-landcover-farmland', 'fill-opacity', 0.72);
    setPaintSafe(map, 'cdo-landuse-greenery', 'fill-color', '#93CA8D');
    setPaintSafe(map, 'cdo-landuse-greenery', 'fill-opacity', 0.88);
    setPaintSafe(map, 'park', 'fill-color', '#8EC889');
    setPaintSafe(map, 'park', 'fill-opacity', 0.88);
    setPaintSafe(map, 'landuse_pitch', 'fill-color', '#A5D396');
    setPaintSafe(map, 'landuse_pitch', 'fill-opacity', 0.85);
    setPaintSafe(map, 'landuse_track', 'fill-color', '#A5D396');
    setPaintSafe(map, 'landuse_track', 'fill-opacity', 0.85);
    setPaintSafe(map, 'landuse_cemetery', 'fill-color', '#B7D5A7');
    setPaintSafe(map, 'landuse_cemetery', 'fill-opacity', 0.82);
    setPaintSafe(map, 'landcover_wetland', 'fill-color', '#9AC8B8');
    setPaintSafe(map, 'landcover_wetland', 'fill-opacity', 0.75);
    setPaintSafe(map, 'landuse_school', 'fill-color', '#EFE9D2');
    setPaintSafe(map, 'landuse_school', 'fill-opacity', 0.82);
    setPaintSafe(map, 'landuse_hospital', 'fill-color', '#F4E2E2');
    setPaintSafe(map, 'landuse_hospital', 'fill-opacity', 0.82);

    setPaintSafe(map, 'water', 'fill-color', '#97CAE0');
    setPaintSafe(map, 'building', 'fill-color', '#D6CDC0');
    setPaintSafe(map, 'building', 'fill-outline-color', '#B3A694');
    setPaintSafe(map, 'building-3d', 'fill-extrusion-color', '#C9BFAF');
    setPaintSafe(map, 'building-3d', 'fill-extrusion-opacity', 0.88);

    // Warm architectural road casings
    for (const id of [
      'road_minor_casing',
      'road_service_track_casing',
      'road_link_casing',
      'bridge_street_casing',
    ]) {
      setPaintSafe(map, id, 'line-color', '#A39A8E');
    }
    for (const id of [
      'road_secondary_tertiary_casing',
      'bridge_secondary_tertiary_casing',
    ]) {
      setPaintSafe(map, id, 'line-color', '#8F7E66');
    }
    for (const id of [
      'road_trunk_primary_casing',
      'road_motorway_casing',
      'bridge_trunk_primary_casing',
      'bridge_motorway_casing',
    ]) {
      setPaintSafe(map, id, 'line-color', '#7C6543');
    }

    // Crisp golden-white road fills
    for (const id of [
      'road_minor',
      'road_service_track',
      'road_link',
      'bridge_street',
    ]) {
      setPaintSafe(map, id, 'line-color', '#FFFFFF');
    }
    for (const id of [
      'road_secondary_tertiary',
      'bridge_secondary_tertiary',
    ]) {
      setPaintSafe(map, id, 'line-color', '#FCEAA8');
    }
    for (const id of ['road_trunk_primary', 'bridge_trunk_primary']) {
      setPaintSafe(map, id, 'line-color', '#F6CE6B');
    }
    for (const id of ['road_motorway', 'bridge_motorway']) {
      setPaintSafe(map, id, 'line-color', '#F2B866');
    }

    for (const id of ['highway-name-minor', 'highway-name-major']) {
      setPaintSafe(map, id, 'text-color', '#1C1917');
      setPaintSafe(map, id, 'text-halo-color', '#FFFDF8');
      setPaintSafe(map, id, 'text-halo-width', 2);
    }
    return;
  }

  // 'dark-civic'
  setPaintSafe(map, 'background', 'background-color', '#19232E');
  setPaintSafe(map, 'landuse_residential', 'fill-color', '#202D3B');
  setPaintSafe(map, 'landuse_residential', 'fill-opacity', 0.8);
  setPaintSafe(map, 'cdo-natural-canopy-fill', 'fill-color', '#1E4634');
  setPaintSafe(map, 'cdo-natural-canopy-fill', 'fill-opacity', 0.72);
  setPaintSafe(map, 'cdo-landcover-scrub', 'fill-color', '#1E4A36');
  setPaintSafe(map, 'cdo-landcover-scrub', 'fill-opacity', 0.7);
  setPaintSafe(map, 'landcover_wood', 'fill-color', '#1E4A36');
  setPaintSafe(map, 'landcover_wood', 'fill-opacity', 0.88);
  setPaintSafe(map, 'park', 'fill-color', '#24553E');
  setPaintSafe(map, 'park', 'fill-opacity', 0.85);
  setPaintSafe(map, 'cdo-landuse-greenery', 'fill-color', '#24553E');
  setPaintSafe(map, 'cdo-landuse-greenery', 'fill-opacity', 0.85);
  setPaintSafe(map, 'landcover_grass', 'fill-color', '#224E3A');
  setPaintSafe(map, 'landcover_grass', 'fill-opacity', 0.8);
  setPaintSafe(map, 'cdo-landcover-farmland', 'fill-color', '#1C3D2F');
  setPaintSafe(map, 'cdo-landcover-farmland', 'fill-opacity', 0.68);
  setPaintSafe(map, 'landuse_pitch', 'fill-color', '#24553E');
  setPaintSafe(map, 'landuse_pitch', 'fill-opacity', 0.8);
  setPaintSafe(map, 'landuse_track', 'fill-color', '#24553E');
  setPaintSafe(map, 'landuse_track', 'fill-opacity', 0.8);
  setPaintSafe(map, 'landuse_cemetery', 'fill-color', '#1D4232');
  setPaintSafe(map, 'landuse_cemetery', 'fill-opacity', 0.78);
  setPaintSafe(map, 'landcover_wetland', 'fill-color', '#1C4844');
  setPaintSafe(map, 'landcover_wetland', 'fill-opacity', 0.75);
  setPaintSafe(map, 'landuse_school', 'fill-color', '#263344');
  setPaintSafe(map, 'landuse_school', 'fill-opacity', 0.8);
  setPaintSafe(map, 'landuse_hospital', 'fill-color', '#332833');
  setPaintSafe(map, 'landuse_hospital', 'fill-opacity', 0.8);

  setPaintSafe(map, 'water', 'fill-color', '#0F172A');
  setPaintSafe(map, 'building', 'fill-color', '#334155');
  setPaintSafe(map, 'building', 'fill-outline-color', '#475569');
  setPaintSafe(map, 'building-3d', 'fill-extrusion-color', '#475569');
  setPaintSafe(map, 'building-3d', 'fill-extrusion-opacity', 0.88);

  for (const id of [
    'road_minor_casing',
    'road_service_track_casing',
    'road_link_casing',
    'bridge_street_casing',
    'road_secondary_tertiary_casing',
    'bridge_secondary_tertiary_casing',
    'road_trunk_primary_casing',
    'road_motorway_casing',
    'bridge_trunk_primary_casing',
    'bridge_motorway_casing',
  ]) {
    setPaintSafe(map, id, 'line-color', '#0F172A');
  }

  for (const id of [
    'road_minor',
    'road_service_track',
    'road_link',
    'bridge_street',
  ]) {
    setPaintSafe(map, id, 'line-color', '#94A3B8');
  }
  for (const id of ['road_secondary_tertiary', 'bridge_secondary_tertiary']) {
    setPaintSafe(map, id, 'line-color', '#CBD5E1');
  }
  for (const id of [
    'road_trunk_primary',
    'bridge_trunk_primary',
    'road_motorway',
    'bridge_motorway',
  ]) {
    setPaintSafe(map, id, 'line-color', '#FDE68A');
  }

  for (const id of ['highway-name-minor', 'highway-name-major']) {
    setPaintSafe(map, id, 'text-color', '#F8FAFC');
    setPaintSafe(map, id, 'text-halo-color', '#0F172A');
    setPaintSafe(map, id, 'text-halo-width', 2);
  }
}
