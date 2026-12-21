import type maplibregl from 'maplibre-gl';
import type { ContrastPreset } from '../types';

type PaintSnapshot = Record<string, Record<string, unknown>>;

const TARGET_LAYERS: Record<string, string[]> = {
  background: ['background-color'],
  landuse_residential: ['fill-color'],
  park: ['fill-color'],
  landcover_grass: ['fill-color'],
  landcover_wood: ['fill-color'],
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
    if (!snap) return;
    for (const [layerId, props] of Object.entries(snap)) {
      for (const [prop, val] of Object.entries(props)) {
        if (val !== undefined) {
          setPaintSafe(map, layerId, prop, val);
        }
      }
    }
    return;
  }

  if (preset === 'high-contrast') {
    // Distinct muted civic surface so bright white/gold roads pop clearly
    setPaintSafe(map, 'background', 'background-color', '#DCE3EC');
    setPaintSafe(map, 'landuse_residential', 'fill-color', '#D1DBE6');
    setPaintSafe(map, 'park', 'fill-color', '#BFE0BD');
    setPaintSafe(map, 'landcover_grass', 'fill-color', '#C7E4C4');
    setPaintSafe(map, 'landcover_wood', 'fill-color', '#B2D8B0');
    setPaintSafe(map, 'water', 'fill-color', '#7DD3FC');
    setPaintSafe(map, 'building', 'fill-color', '#B8C4D4');
    setPaintSafe(map, 'building', 'fill-outline-color', '#94A3B8');
    setPaintSafe(map, 'building-3d', 'fill-extrusion-color', '#CBD5E1');
    setPaintSafe(map, 'building-3d', 'fill-extrusion-opacity', 0.88);

    // Crisp dark road casings
    for (const id of [
      'road_minor_casing',
      'road_service_track_casing',
      'road_link_casing',
      'bridge_street_casing',
    ]) {
      setPaintSafe(map, id, 'line-color', '#64748B');
    }
    for (const id of [
      'road_secondary_tertiary_casing',
      'bridge_secondary_tertiary_casing',
    ]) {
      setPaintSafe(map, id, 'line-color', '#475569');
    }
    for (const id of [
      'road_trunk_primary_casing',
      'road_motorway_casing',
      'bridge_trunk_primary_casing',
      'bridge_motorway_casing',
    ]) {
      setPaintSafe(map, id, 'line-color', '#334155');
    }

    // High-visibility road ribbons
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
      setPaintSafe(map, id, 'line-color', '#FEF08A');
    }
    for (const id of ['road_trunk_primary', 'bridge_trunk_primary']) {
      setPaintSafe(map, id, 'line-color', '#FDE047');
    }
    for (const id of ['road_motorway', 'bridge_motorway']) {
      setPaintSafe(map, id, 'line-color', '#FDBA74');
    }

    // Crisp street names
    for (const id of ['highway-name-minor', 'highway-name-major']) {
      setPaintSafe(map, id, 'text-color', '#0F172A');
      setPaintSafe(map, id, 'text-halo-color', '#FFFFFF');
      setPaintSafe(map, id, 'text-halo-width', 2);
    }
    return;
  }

  // 'dark-civic'
  setPaintSafe(map, 'background', 'background-color', '#1E293B');
  setPaintSafe(map, 'landuse_residential', 'fill-color', '#243247');
  setPaintSafe(map, 'park', 'fill-color', '#1E3A2F');
  setPaintSafe(map, 'landcover_grass', 'fill-color', '#1E3A2F');
  setPaintSafe(map, 'landcover_wood', 'fill-color', '#173026');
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
