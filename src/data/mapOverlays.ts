import type { LngLat } from '../types';
import { BIKING_CORRIDORS } from './bikingCorridors';

export interface BikeAmenityStop {
  id: string;
  name: string;
  kind: 'Trailhead' | 'Bike Rack' | 'Repair & Hydration';
  notes: string;
  coordinates: LngLat;
}

export const BIKE_AMENITY_STOPS: BikeAmenityStop[] = [
  {
    id: 'bike-stop-gaston',
    name: 'Gaston Park Heritage Trailhead',
    kind: 'Trailhead',
    notes: 'Shaded riverside plaza start point for the Rio de Oro Esplanade and Poblacion Heritage Loop.',
    coordinates: [124.6421, 8.4755],
  },
  {
    id: 'bike-stop-rio-puntod',
    name: 'Rio de Oro – Puntod North Trailhead',
    kind: 'Trailhead',
    notes: 'Direct link between the Rio de Oro Boulevard Bikeway and the Coastal Road cycling corridor.',
    coordinates: [124.6435, 8.4932],
  },
  {
    id: 'bike-stop-rodelsa',
    name: 'Rodelsa Circle Uptown Gateway',
    kind: 'Repair & Hydration',
    notes: 'Popular morning meetup & hydration stop before climbing Masterson Avenue toward Uptown.',
    coordinates: [124.6366, 8.4706],
  },
  {
    id: 'bike-stop-sm-uptown',
    name: 'SM City CDO Uptown Bike Racks',
    kind: 'Bike Rack',
    notes: 'Dedicated cyclist parking near the Masterson Avenue entrance.',
    coordinates: [124.6203, 8.4494],
  },
  {
    id: 'bike-stop-divisoria',
    name: 'Plaza Divisoria Cyclist Rest Stop',
    kind: 'Bike Rack',
    notes: 'Central downtown rest point with cafés, water stations, and shaded benches.',
    coordinates: [124.6462, 8.4769],
  },
  {
    id: 'bike-stop-lapasan-coastal',
    name: 'Coastal Road – Lapasan Baywalk',
    kind: 'Repair & Hydration',
    notes: 'Flat waterfront stretch with sea breeze and weekend cyclist groups.',
    coordinates: [124.6615, 8.4906],
  },
];

export function buildBikingLayerCollection() {
  return {
    type: 'FeatureCollection' as const,
    features: BIKING_CORRIDORS.map((c) => ({
      type: 'Feature' as const,
      properties: {
        id: c.id,
        name: c.name,
        laneType: c.laneType,
        difficulty: c.difficulty,
        surface: c.surface,
        lengthKm: c.lengthKm,
        notes: c.notes,
        color:
          c.laneType === 'Protected Bikeway'
            ? '#0F766E'
            : c.laneType === 'Shared Road'
              ? '#16A34A'
              : '#0284C7',
      },
      geometry: {
        type: 'LineString' as const,
        coordinates: c.path,
      },
    })),
  };
}

export function buildBikeStopsCollection() {
  return {
    type: 'FeatureCollection' as const,
    features: BIKE_AMENITY_STOPS.map((s) => ({
      type: 'Feature' as const,
      properties: {
        id: s.id,
        name: s.name,
        kind: s.kind,
        notes: s.notes,
      },
      geometry: {
        type: 'Point' as const,
        coordinates: s.coordinates,
      },
    })),
  };
}

export interface AqiStation {
  id: string;
  name: string;
  aqi: number;
  category: 'Good' | 'Moderate';
  pm25: string;
  advisory: string;
  coordinates: LngLat;
}

export const AQI_STATIONS: AqiStation[] = [
  {
    id: 'aqi-divisoria',
    name: 'Divisoria – Gaston Riverfront',
    aqi: 38,
    category: 'Good',
    pm25: '9.2 µg/m³',
    advisory: 'Clean river breeze; ideal for walking & open-air motorela rides.',
    coordinates: [124.6438, 8.4768],
  },
  {
    id: 'aqi-cogon-lapasan',
    name: 'Cogon – Lapasan Highway',
    aqi: 58,
    category: 'Moderate',
    pm25: '15.4 µg/m³',
    advisory: 'Higher weekday bus/jeepney corridor exhaust; acceptable for general public.',
    coordinates: [124.6562, 8.4818],
  },
  {
    id: 'aqi-carmen',
    name: 'Carmen – Ysalina Bridge',
    aqi: 52,
    category: 'Moderate',
    pm25: '13.6 µg/m³',
    advisory: 'Moderate morning/evening peak traffic particulates.',
    coordinates: [124.6368, 8.4782],
  },
  {
    id: 'aqi-uptown',
    name: 'Uptown Masterson / Pueblo',
    aqi: 28,
    category: 'Good',
    pm25: '6.8 µg/m³',
    advisory: 'Fresh elevated plateau air quality.',
    coordinates: [124.6214, 8.4508],
  },
  {
    id: 'aqi-indahag',
    name: 'Indahag – Malasag Ridge',
    aqi: 21,
    category: 'Good',
    pm25: '5.1 µg/m³',
    advisory: 'Crisp mountain air quality across upland eco-tourism corridor.',
    coordinates: [124.6585, 8.4265],
  },
  {
    id: 'aqi-bugo',
    name: 'Bugo – Puerto Coastal Corridor',
    aqi: 55,
    category: 'Moderate',
    pm25: '14.2 µg/m³',
    advisory: 'Mixed coastal breeze and national highway freight traffic.',
    coordinates: [124.7565, 8.5015],
  },
];

export function buildAirQualityCollection() {
  return {
    type: 'FeatureCollection' as const,
    features: AQI_STATIONS.map((s) => ({
      type: 'Feature' as const,
      properties: {
        id: s.id,
        name: s.name,
        aqi: s.aqi,
        category: s.category,
        pm25: s.pm25,
        advisory: s.advisory,
        source: 'DENR-EMB Region X Baseline',
        color: s.aqi <= 50 ? '#16A34A' : '#D97706',
      },
      geometry: {
        type: 'Point' as const,
        coordinates: s.coordinates,
      },
    })),
  };
}

export interface EnvHazardZone {
  id: string;
  name: string;
  hazardType: 'Flood-Prone Basin' | 'Flash-Flood Watch' | 'Landslide Advisory';
  severity: 'Moderate' | 'High';
  advisory: string;
  color: string;
  coordinates: LngLat[];
}

export const ENV_HAZARD_ZONES: EnvHazardZone[] = [
  {
    id: 'haz-cdo-river-basin',
    name: 'Cagayan de Oro Lower River Floodplain',
    hazardType: 'Flood-Prone Basin',
    severity: 'High',
    advisory:
      'CDRRMD / Project NOAH flood-watch zone along low-lying Carmen, Consolacion, Balulang, and Macasandig banks during heavy upland rainfall.',
    color: '#DC2626',
    coordinates: [
      [124.6335, 8.4915],
      [124.6435, 8.4915],
      [124.6425, 8.4665],
      [124.6305, 8.4525],
      [124.6245, 8.4555],
      [124.6315, 8.4725],
      [124.6335, 8.4915],
    ],
  },
  {
    id: 'haz-bitanag-creek',
    name: 'Bitan-ag Creek / Lapasan–Limketkai Watch',
    hazardType: 'Flash-Flood Watch',
    severity: 'Moderate',
    advisory:
      'Urban drainage flash-flood zone along C.M. Recto & Limketkai perimeter during intense cloudbursts.',
    color: '#EA580C',
    coordinates: [
      [124.6515, 8.4875],
      [124.6615, 8.4875],
      [124.661, 8.4765],
      [124.6515, 8.4775],
      [124.6515, 8.4875],
    ],
  },
  {
    id: 'haz-iponan-basin',
    name: 'Iponan River Lower Basin Watch',
    hazardType: 'Flood-Prone Basin',
    severity: 'Moderate',
    advisory:
      'Seasonal river-swelling advisory around Iponan–Bulua–Barra crossings.',
    color: '#EA580C',
    coordinates: [
      [124.602, 8.513],
      [124.614, 8.513],
      [124.612, 8.494],
      [124.599, 8.495],
      [124.602, 8.513],
    ],
  },
  {
    id: 'haz-indahag-slopes',
    name: 'Indahag–Malasag Steep-Slope Advisory',
    hazardType: 'Landslide Advisory',
    severity: 'Moderate',
    advisory:
      'Monitor CDRRMD rainfall advisories before riding steep hillside roads to Indahag, Macahambus, or Malasag.',
    color: '#B45309',
    coordinates: [
      [124.652, 8.436],
      [124.674, 8.438],
      [124.678, 8.414],
      [124.65, 8.412],
      [124.652, 8.436],
    ],
  },
];

export function buildEnvHazardsCollection() {
  return {
    type: 'FeatureCollection' as const,
    features: ENV_HAZARD_ZONES.map((z) => ({
      type: 'Feature' as const,
      properties: {
        id: z.id,
        name: z.name,
        hazardType: z.hazardType,
        severity: z.severity,
        advisory: z.advisory,
        color: z.color,
        agency: 'CDRRMD / Project NOAH Reference',
      },
      geometry: {
        type: 'Polygon' as const,
        coordinates: [z.coordinates],
      },
    })),
  };
}
