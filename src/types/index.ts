export type LngLat = [number, number];

export type TransitMode = 'motorela' | 'jeepney' | 'shuttle' | 'walk';

export type SpotCategory = 'museum' | 'park' | 'religious' | 'historic' | 'nature';

export type HubKind = 'hub' | 'mall' | 'seaport' | 'airport';

export type MapMode = '2d' | '2.5d' | '3d-terrain';

export type ContrastPreset = 'high-contrast' | 'standard' | 'dark-civic';

export type FareProfile = 'regular' | 'discounted';

export interface CityConfig {
  id: string;
  name: string;
  province: string;
  center: LngLat;
  defaultZoom: number;
  defaultPitch: number;
  defaultBearing: number;
  maxBounds: [LngLat, LngLat]; // Restrict panning to CDO & Laguindingan corridor
  tileStyleUrl: string;
}

export interface TransitHub {
  id: string;
  name: string;
  shortName: string;
  kind: HubKind;
  area: string;
  coordinates: LngLat;
  description: string;
  aliases?: string[];
  imageUrl?: string;
}

export type OriginPoint =
  | { type: 'preset'; hub: TransitHub }
  | {
      type: 'custom';
      id: string;
      label: string;
      shortLabel: string;
      coordinates: LngLat;
    };

export type DestinationPoint =
  | { type: 'heritage'; spot: HeritageSpot }
  | {
      type: 'place';
      id: string;
      name: string;
      shortName: string;
      subtitle: string;
      coordinates: LngLat;
    };

export interface AppSettings {
  mapMode: MapMode;
  contrastPreset: ContrastPreset;
  fareProfile: FareProfile;
  showOriginPins: boolean;
  showLegend: boolean;
  showTraffic: boolean;
  realistic3DSatellite: boolean;
  animateRouteGlow: boolean;
  autoFitRoute: boolean;
  tomtomApiKey: string;
}

export interface ExternalLink {
  label: string;
  url: string;
  sourceType: 'official' | 'archive' | 'article' | 'map';
}

export interface HeritageSpot {
  id: string;
  name: string;
  subtitle: string;
  category: SpotCategory;
  iconKey: 'museum' | 'cathedral' | 'park' | 'plaza' | 'cave' | 'culture';
  coordinates: LngLat;
  cameraPitch?: number;
  cameraBearing?: number;
  heritageBlurb: string; // 2–3 sentences max
  advocacyNote: string; // 1 sentence connecting site to commuter/public-space access
  externalLinks: ExternalLink[];
  imageUrl?: string;
  yearEstablished?: string;
  address?: string;
  visitingInfo?: string;
  historyParagraphs?: string[];
  highlights?: string[];
  timelineMilestones?: { year: string; event: string }[];
  sources?: string[];
}

export interface RouteLeg {
  mode: TransitMode;
  instruction: string; // e.g., "Board a motorela bound for Gaston Park"
  routeCodeOrSign?: string; // e.g., "Divisoria–Gaston" or "Lumbia (R1) Jeepney"
  fareEstimatePhp: number; // 0 for walking
  durationMinutes: number;
  path: LngLat[]; // GeoJSON coordinates for this specific leg
}

export interface CommuteRoute {
  id: string;
  fromHubId: string;
  toSpotId: string;
  totalFareRangePhp: string; // e.g., "₱10 – ₱13" or "Free (Walk)"
  totalDurationMin: number;
  commuterTip: string; // Practical local etiquette / landmark cue
  legs: RouteLeg[];
  distanceKm?: number;
  isEstimatedFromCustomPin?: boolean;
}

export interface CitationItem {
  id: string;
  chicagoText: string;
  url?: string;
}

export type TrafficSeverity = 'light' | 'moderate' | 'heavy';

export interface TrafficCorridor {
  id: string;
  name: string;
  roadSummary: string;
  peakProfile: 'cbd' | 'bridge' | 'highway' | 'uptown';
  roadClass: 'highway' | 'primary' | 'secondary';
  samplePoint: LngLat;
  path: LngLat[];
}
