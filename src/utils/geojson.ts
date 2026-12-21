import type { CommuteRoute, LngLat, TransitMode } from '../types';

export interface RouteLineFeature {
  type: 'Feature';
  properties: {
    mode: TransitMode;
    legIndex: number;
    routeCodeOrSign: string;
  };
  geometry: {
    type: 'LineString';
    coordinates: LngLat[];
  };
}

export interface RouteFeatureCollection {
  type: 'FeatureCollection';
  features: RouteLineFeature[];
}

export interface RouteEndpointFeature {
  type: 'Feature';
  properties: {
    kind: 'start' | 'transfer' | 'end';
    mode?: TransitMode;
  };
  geometry: {
    type: 'Point';
    coordinates: LngLat;
  };
}

export interface RouteEndpointsCollection {
  type: 'FeatureCollection';
  features: RouteEndpointFeature[];
}

/**
 * Converts an active CommuteRoute into a GeoJSON FeatureCollection of LineStrings,
 * preserving each leg's transit mode for distinct MapLibre styling.
 */
export function buildRouteFeatureCollection(
  route: CommuteRoute | null
): RouteFeatureCollection {
  if (!route) {
    return { type: 'FeatureCollection', features: [] };
  }

  return {
    type: 'FeatureCollection',
    features: route.legs.map((leg, legIndex) => ({
      type: 'Feature',
      properties: {
        mode: leg.mode,
        legIndex,
        routeCodeOrSign: leg.routeCodeOrSign ?? '',
      },
      geometry: {
        type: 'LineString',
        coordinates: leg.path,
      },
    })),
  };
}

/**
 * Builds Point features for route start, intermediate transfer nodes, and destination.
 */
export function buildRouteEndpointsCollection(
  route: CommuteRoute | null
): RouteEndpointsCollection {
  if (!route || route.legs.length === 0) {
    return { type: 'FeatureCollection', features: [] };
  }

  const features: RouteEndpointFeature[] = [];
  const firstLeg = route.legs[0];
  const lastLeg = route.legs[route.legs.length - 1];

  if (firstLeg.path.length > 0) {
    features.push({
      type: 'Feature',
      properties: { kind: 'start', mode: firstLeg.mode },
      geometry: { type: 'Point', coordinates: firstLeg.path[0] },
    });
  }

  for (let i = 1; i < route.legs.length; i += 1) {
    const leg = route.legs[i];
    if (leg.path.length > 0) {
      features.push({
        type: 'Feature',
        properties: { kind: 'transfer', mode: leg.mode },
        geometry: { type: 'Point', coordinates: leg.path[0] },
      });
    }
  }

  if (lastLeg.path.length > 0) {
    features.push({
      type: 'Feature',
      properties: { kind: 'end', mode: lastLeg.mode },
      geometry: {
        type: 'Point',
        coordinates: lastLeg.path[lastLeg.path.length - 1],
      },
    });
  }

  return { type: 'FeatureCollection', features };
}

/**
 * Computes a southwest/northeast bounding box enclosing the active origin,
 * selected destination coordinates, and all coordinates along the commute legs.
 */
export function computeRouteBounds(
  originCoords: LngLat,
  destCoords: LngLat,
  route: CommuteRoute | null
): [LngLat, LngLat] {
  const points: LngLat[] = [originCoords, destCoords];
  if (route) {
    for (const leg of route.legs) {
      for (const pt of leg.path) {
        points.push(pt);
      }
    }
  }

  let minLng = points[0][0];
  let maxLng = points[0][0];
  let minLat = points[0][1];
  let maxLat = points[0][1];

  for (const [lng, lat] of points) {
    if (lng < minLng) minLng = lng;
    if (lng > maxLng) maxLng = lng;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  }

  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}
