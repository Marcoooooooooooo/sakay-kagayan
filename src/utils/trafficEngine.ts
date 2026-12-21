import type { TrafficCorridor, TrafficSeverity } from '../types';
import { trafficCorridors } from '../data/trafficCorridors';

export interface TrafficStatusInfo {
  severity: TrafficSeverity;
  color: string;
  label: string;
  delayNote: string;
  phtTimeLabel: string;
}

export interface LiveTomTomReading {
  currentSpeed: number;
  freeFlowSpeed: number;
  speedRatio: number;
  confidence: number;
  roadClosure: boolean;
  fetchedAt: number;
}

const TOMTOM_CACHE_TTL_MS = 120_000;
const REQUEST_TIMEOUT_MS = 6_000;
const BATCH_SIZE = 6;

const liveCache = new Map<
  string,
  { readings: Record<string, LiveTomTomReading>; fetchedAt: number }
>();

function getManilaClock(now: Date): {
  hour: number;
  isWeekend: boolean;
  timeStr: string;
} {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila',
    hour: 'numeric',
    minute: '2-digit',
    weekday: 'short',
    hour12: true,
  }).formatToParts(now);

  const hour24Str = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila',
    hour: 'numeric',
    hour12: false,
  }).format(now);

  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourVal = parseInt(hour24Str, 10) % 24;
  const isWeekend = weekday === 'Sat' || weekday === 'Sun';

  const timeStr = parts
    .filter((p) => p.type !== 'weekday' && p.type !== 'literal')
    .map((p) => p.value)
    .join(':');
  const dayPeriod = parts.find((p) => p.type === 'dayPeriod')?.value ?? '';
  const formatted = `${hourVal % 12 || 12}:${parts.find((p) => p.type === 'minute')?.value ?? '00'} ${dayPeriod} PHT`;

  return { hour: hourVal, isWeekend, timeStr: formatted || timeStr };
}

export function evaluateCorridorTraffic(
  corridor: TrafficCorridor,
  now: Date = new Date()
): TrafficStatusInfo {
  const { hour, isWeekend, timeStr } = getManilaClock(now);

  const isMorningRush = !isWeekend && hour >= 7 && hour <= 9;
  const isLunchPeak = hour >= 11 && hour <= 13;
  const isEveningRush = hour >= 16 && hour <= 19;
  const isLateNight = hour >= 22 || hour <= 5;

  let severity: TrafficSeverity = 'light';

  if (isLateNight) {
    severity = 'light';
  } else if (isEveningRush) {
    severity =
      corridor.peakProfile === 'cbd' || corridor.peakProfile === 'bridge'
        ? 'heavy'
        : 'moderate';
  } else if (isMorningRush) {
    severity =
      corridor.peakProfile === 'bridge' || corridor.peakProfile === 'highway'
        ? 'heavy'
        : 'moderate';
  } else if (isLunchPeak) {
    severity = corridor.peakProfile === 'cbd' ? 'moderate' : 'light';
  } else if (hour >= 10 && hour <= 20) {
    severity =
      corridor.peakProfile === 'cbd' || corridor.peakProfile === 'bridge'
        ? 'moderate'
        : 'light';
  }

  if (severity === 'heavy') {
    return {
      severity,
      color: '#DC2626',
      label: 'Heavy Congestion',
      delayNote: '+8–15 min slower than free flow',
      phtTimeLabel: timeStr,
    };
  }
  if (severity === 'moderate') {
    return {
      severity,
      color: '#F59E0B',
      label: 'Moderate Flow',
      delayNote: '+3–6 min typical queue at intersections',
      phtTimeLabel: timeStr,
    };
  }
  return {
    severity,
    color: '#16A34A',
    label: 'Smooth / Light Flow',
    delayNote: 'Normal travel speed',
    phtTimeLabel: timeStr,
  };
}

async function fetchCorridorReading(
  corridor: TrafficCorridor,
  encodedKey: string
): Promise<[string, LiveTomTomReading] | null> {
  const [lng, lat] = corridor.samplePoint;
  const url = `https://api.tomtom.com/traffic/services/4/flowSegmentData/relative0/16/json?point=${lat},${lng}&key=${encodedKey}`;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      flowSegmentData?: {
        currentSpeed?: number;
        freeFlowSpeed?: number;
        confidence?: number;
        roadClosure?: boolean;
      };
    };
    const seg = data?.flowSegmentData;
    if (
      !seg ||
      typeof seg.currentSpeed !== 'number' ||
      typeof seg.freeFlowSpeed !== 'number'
    ) {
      return null;
    }
    const freeFlowSpeed = Math.max(1, seg.freeFlowSpeed);
    const speedRatio = seg.currentSpeed / freeFlowSpeed;
    return [
      corridor.id,
      {
        currentSpeed: seg.currentSpeed,
        freeFlowSpeed: seg.freeFlowSpeed,
        speedRatio,
        confidence: typeof seg.confidence === 'number' ? seg.confidence : 0.8,
        roadClosure: Boolean(seg.roadClosure),
        fetchedAt: Date.now(),
      },
    ];
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function fetchLiveTomTomTraffic(
  apiKey: string
): Promise<Record<string, LiveTomTomReading>> {
  const cleanKey = apiKey.trim();
  if (!cleanKey) return {};

  const cached = liveCache.get(cleanKey);
  if (cached && Date.now() - cached.fetchedAt < TOMTOM_CACHE_TTL_MS) {
    return cached.readings;
  }

  const encodedKey = encodeURIComponent(cleanKey);
  const readings: Record<string, LiveTomTomReading> = {};

  for (let i = 0; i < trafficCorridors.length; i += BATCH_SIZE) {
    const batch = trafficCorridors.slice(i, i + BATCH_SIZE);
    const settled = await Promise.allSettled(
      batch.map((corridor) => fetchCorridorReading(corridor, encodedKey))
    );
    for (const outcome of settled) {
      if (outcome.status === 'fulfilled' && outcome.value) {
        const [id, reading] = outcome.value;
        readings[id] = reading;
      }
    }
  }

  if (Object.keys(readings).length > 0) {
    liveCache.set(cleanKey, { readings, fetchedAt: Date.now() });
  }

  return readings;
}

function formatLiveReadingStatus(
  reading: LiveTomTomReading,
  timeStr: string
): TrafficStatusInfo {
  if (reading.roadClosure) {
    return {
      severity: 'heavy',
      color: '#7F1D1D',
      label: 'Road Closure',
      delayNote: 'Closed per live TomTom sensor',
      phtTimeLabel: timeStr,
    };
  }

  const speedLabel = `${Math.round(reading.currentSpeed)} km/h live (free-flow ${Math.round(reading.freeFlowSpeed)} km/h)`;

  if (reading.speedRatio < 0.48) {
    return {
      severity: 'heavy',
      color: '#DC2626',
      label: 'Heavy Congestion',
      delayNote: speedLabel,
      phtTimeLabel: timeStr,
    };
  }
  if (reading.speedRatio < 0.72) {
    return {
      severity: 'moderate',
      color: '#F59E0B',
      label: 'Moderate Flow',
      delayNote: speedLabel,
      phtTimeLabel: timeStr,
    };
  }
  return {
    severity: 'light',
    color: '#16A34A',
    label: 'Smooth Flow',
    delayNote: speedLabel,
    phtTimeLabel: timeStr,
  };
}

export function buildTrafficFeatureCollection(
  now: Date = new Date(),
  liveReadings?: Record<string, LiveTomTomReading>
) {
  const { timeStr } = getManilaClock(now);

  return {
    type: 'FeatureCollection' as const,
    features: trafficCorridors.map((corridor) => {
      const live = liveReadings?.[corridor.id];
      const status = live
        ? formatLiveReadingStatus(live, timeStr)
        : evaluateCorridorTraffic(corridor, now);

      return {
        type: 'Feature' as const,
        properties: {
          id: corridor.id,
          name: corridor.name,
          roadSummary: corridor.roadSummary,
          roadClass: corridor.roadClass,
          severity: status.severity,
          color: status.color,
          label: status.label,
          delayNote: status.delayNote,
          phtTimeLabel: status.phtTimeLabel,
          source: live ? 'tomtom' : 'estimate',
          currentSpeed: live ? Math.round(live.currentSpeed) : null,
          freeFlowSpeed: live ? Math.round(live.freeFlowSpeed) : null,
        },
        geometry: {
          type: 'LineString' as const,
          coordinates: corridor.path,
        },
      };
    }),
  };
}
