import type { LngLat } from '../types';

export type CanopyKind = 'wood' | 'grass' | 'park';

interface CanopyPatch {
  id: string;
  name: string;
  kind: CanopyKind;
  coordinates: LngLat[];
}

/**
 * Supplemental natural canopy polygons for Cagayan de Oro's upland ridges,
 * riverbanks, and civic parks so green coverage matches Google Maps' lush
 * botanical appearance even where OpenStreetMap landcover tags are sparse.
 */
const CANOPY_PATCHES: CanopyPatch[] = [
  {
    id: 'canopy-indahag-macahambus',
    name: 'Indahag–Macahambus Forested Ridge',
    kind: 'wood',
    coordinates: [
      [124.624, 8.438],
      [124.668, 8.442],
      [124.685, 8.426],
      [124.678, 8.396],
      [124.652, 8.374],
      [124.616, 8.382],
      [124.608, 8.408],
      [124.624, 8.438],
    ],
  },
  {
    id: 'canopy-malasag-cugman-hills',
    name: 'Malasag–Cugman–Mapawa Upland Hills',
    kind: 'wood',
    coordinates: [
      [124.678, 8.472],
      [124.716, 8.478],
      [124.756, 8.468],
      [124.782, 8.436],
      [124.762, 8.422],
      [124.702, 8.424],
      [124.674, 8.446],
      [124.678, 8.472],
    ],
  },
  {
    id: 'canopy-bugo-agusan-foothills',
    name: 'Puerto–Bugo–Agusan Foothills',
    kind: 'wood',
    coordinates: [
      [124.742, 8.51],
      [124.784, 8.512],
      [124.792, 8.486],
      [124.776, 8.468],
      [124.736, 8.478],
      [124.742, 8.51],
    ],
  },
  {
    id: 'canopy-lumbia-upper-balulang',
    name: 'Upper Balulang–Lumbia Greenbelt',
    kind: 'grass',
    coordinates: [
      [124.576, 8.452],
      [124.608, 8.456],
      [124.616, 8.422],
      [124.596, 8.392],
      [124.568, 8.404],
      [124.562, 8.432],
      [124.576, 8.452],
    ],
  },
  {
    id: 'canopy-iponan-pagatpat-west',
    name: 'Pagatpat–San Simon Western Hills',
    kind: 'grass',
    coordinates: [
      [124.525, 8.478],
      [124.558, 8.472],
      [124.562, 8.442],
      [124.534, 8.432],
      [124.514, 8.452],
      [124.525, 8.478],
    ],
  },
  {
    id: 'canopy-cdo-river-corridor-south',
    name: 'Cagayan River Riparian Green Corridor',
    kind: 'park',
    coordinates: [
      [124.633, 8.472],
      [124.639, 8.472],
      [124.636, 8.454],
      [124.629, 8.442],
      [124.623, 8.445],
      [124.63, 8.458],
      [124.633, 8.472],
    ],
  },
  {
    id: 'canopy-gaston-capitol-grove',
    name: 'Poblacion Civic Canopy',
    kind: 'park',
    coordinates: [
      [124.6408, 8.477],
      [124.6442, 8.477],
      [124.6442, 8.4742],
      [124.6408, 8.4742],
      [124.6408, 8.477],
    ],
  },
];

export function buildCdoNaturalCanopyCollection() {
  return {
    type: 'FeatureCollection' as const,
    features: CANOPY_PATCHES.map((p) => ({
      type: 'Feature' as const,
      properties: {
        id: p.id,
        name: p.name,
        kind: p.kind,
      },
      geometry: {
        type: 'Polygon' as const,
        coordinates: [p.coordinates],
      },
    })),
  };
}
