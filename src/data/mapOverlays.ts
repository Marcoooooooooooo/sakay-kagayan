import type { LngLat } from '../types';

export interface BikingCorridor {
  id: string;
  name: string;
  laneType: 'Protected Bikeway' | 'Shared Road' | 'Scenic Trail';
  lengthKm: number;
  notes: string;
  path: LngLat[];
}

export const BIKING_CORRIDORS: BikingCorridor[] = [
  {
    id: 'bike-rio-de-oro',
    name: 'Rio de Oro Boulevard Riverfront Bikeway',
    laneType: 'Protected Bikeway',
    lengthKm: 2.1,
    notes: 'Dedicated riverside cycling & jogging path from City Hall past Ysalina Bridge to Puntod.',
    path: [
      [124.6416, 8.4758],
      [124.6412, 8.4792],
      [124.6409, 8.4828],
      [124.6411, 8.4864],
      [124.6419, 8.4902],
      [124.6438, 8.4944],
    ],
  },
  {
    id: 'bike-coastal-road',
    name: 'CDO Coastal Road Cycling Corridor',
    laneType: 'Protected Bikeway',
    lengthKm: 6.4,
    notes: 'Flat Macajalar Bay waterfront route connecting Puntod, Agora–Lapasan, and Gusa.',
    path: [
      [124.6442, 8.4945],
      [124.6518, 8.4926],
      [124.6612, 8.4906],
      [124.6695, 8.4875],
      [124.6778, 8.4852],
      [124.6876, 8.4828],
    ],
  },
  {
    id: 'bike-masterson-uptown',
    name: 'Masterson Avenue Uptown Bike Lane',
    laneType: 'Shared Road',
    lengthKm: 4.5,
    notes: 'Wide arterial shoulder climbing from Carmen–Rodelsa Circle past SM Uptown to Pueblo de Oro.',
    path: [
      [124.6366, 8.4712],
      [124.6345, 8.4662],
      [124.6295, 8.4605],
      [124.6242, 8.4548],
      [124.6202, 8.4488],
      [124.6168, 8.4426],
    ],
  },
  {
    id: 'bike-poblacion-heritage',
    name: 'Divisoria – Gaston – Capitol Heritage Loop',
    laneType: 'Scenic Trail',
    lengthKm: 2.4,
    notes: 'Low-speed historic Poblacion loop linking Gaston Park, Plaza Divisoria, and Vicente de Lara Park.',
    path: [
      [124.6421, 8.4754],
      [124.6458, 8.4765],
      [124.6488, 8.4774],
      [124.6494, 8.4812],
      [124.6462, 8.4815],
      [124.6421, 8.4792],
      [124.6421, 8.4754],
    ],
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
