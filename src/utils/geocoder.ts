import type { LngLat } from '../types';

export interface GeocodedPlace {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  coordinates: LngLat;
}

interface PhotonFeature {
  geometry?: { coordinates?: [number, number] };
  properties?: {
    osm_id?: number;
    name?: string;
    street?: string;
    district?: string;
    suburb?: string;
    city?: string;
    county?: string;
    osm_value?: string;
  };
}

interface NominatimResult {
  place_id?: number;
  lon?: string;
  lat?: string;
  name?: string;
  display_name?: string;
  address?: {
    road?: string;
    suburb?: string;
    neighbourhood?: string;
    city?: string;
    town?: string;
    village?: string;
  };
}

const searchCache = new Map<string, GeocodedPlace[]>();

function shortenName(name: string): string {
  return name.length > 24 ? `${name.slice(0, 22)}…` : name;
}

/**
 * Dual-engine free CDO place search: Photon OSM primary + Nominatim fallback,
 * bounded to Cagayan de Oro & Laguindingan with in-memory caching.
 */
export async function searchCdoPlaces(
  query: string,
  signal?: AbortSignal
): Promise<GeocodedPlace[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const cacheKey = q.toLowerCase();
  const cached = searchCache.get(cacheKey);
  if (cached) return cached;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 4500);
  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort);

  const results: GeocodedPlace[] = [];
  const seen = new Set<string>();

  const pushUnique = (item: GeocodedPlace) => {
    const key = `${item.name.toLowerCase()}::${item.coordinates[0].toFixed(3)},${item.coordinates[1].toFixed(3)}`;
    if (seen.has(key)) return;
    seen.add(key);
    results.push(item);
  };

  try {
    // 1. Primary: Photon OSM bounded to CDO & Laguindingan
    try {
      const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
        q
      )}&lat=8.4772&lon=124.6459&bbox=124.38,8.32,124.82,8.66&limit=8`;
      const res = await fetch(url, { signal: controller.signal });
      if (res.ok) {
        const data = (await res.json()) as { features?: PhotonFeature[] };
        for (const feat of data.features ?? []) {
          const coords = feat.geometry?.coordinates;
          const p = feat.properties;
          if (!coords || !p) continue;
          const name = p.name || p.street || p.suburb;
          if (!name) continue;
          const subtitleParts = [
            p.street,
            p.district ?? p.suburb,
            p.city ?? p.county,
          ].filter((v): v is string => Boolean(v && v !== name));
          const subtitle =
            subtitleParts.slice(0, 2).join(', ') || 'Cagayan de Oro';
          pushUnique({
            id: `place-${p.osm_id ?? results.length}-${coords[0].toFixed(4)}`,
            name,
            shortName: shortenName(name),
            subtitle,
            coordinates: [
              Math.round(coords[0] * 100000) / 100000,
              Math.round(coords[1] * 100000) / 100000,
            ],
          });
        }
      }
    } catch {
      // Fall through to Nominatim
    }

    // 2. Fallback / Supplement: Nominatim bounded to CDO
    if (results.length < 2 && !controller.signal.aborted) {
      try {
        const nomUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
          `${q}, Cagayan de Oro`
        )}&format=json&addressdetails=1&limit=6&viewbox=124.38,8.66,124.82,8.32&bounded=1`;
        const res = await fetch(nomUrl, { signal: controller.signal });
        if (res.ok) {
          const items = (await res.json()) as NominatimResult[];
          for (const item of items) {
            if (!item.lon || !item.lat) continue;
            const lng = Math.round(parseFloat(item.lon) * 100000) / 100000;
            const lat = Math.round(parseFloat(item.lat) * 100000) / 100000;
            const name =
              item.name ||
              item.display_name?.split(',')[0]?.trim() ||
              'Cagayan de Oro Place';
            const addr = item.address;
            const subtitleParts = [
              addr?.road,
              addr?.suburb ?? addr?.neighbourhood ?? addr?.village,
              addr?.city ?? addr?.town,
            ].filter((v): v is string => Boolean(v && v !== name));
            const subtitle =
              subtitleParts.slice(0, 2).join(', ') || 'Cagayan de Oro';
            pushUnique({
              id: `nom-${item.place_id ?? results.length}-${lng.toFixed(4)}`,
              name,
              shortName: shortenName(name),
              subtitle,
              coordinates: [lng, lat],
            });
          }
        }
      } catch {
        // Ignore
      }
    }

    if (results.length > 0) {
      searchCache.set(cacheKey, results);
    }
    return results;
  } finally {
    window.clearTimeout(timeout);
    signal?.removeEventListener('abort', onAbort);
  }
}

/**
 * Reverse geocodes a dropped pin or GPS coordinate to a real CDO street/barangay name.
 */
export async function reverseGeocodeCdo(
  coords: LngLat,
  signal?: AbortSignal
): Promise<{ label: string; shortLabel: string } | null> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 3000);
  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort);

  try {
    const url = `https://photon.komoot.io/reverse?lon=${coords[0]}&lat=${coords[1]}`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    const data = (await res.json()) as { features?: PhotonFeature[] };
    const p = data.features?.[0]?.properties;
    if (!p) return null;

    const primary = p.name || p.street || p.suburb || p.district;
    const area = p.district ?? p.suburb ?? p.city;
    if (!primary) return null;

    const label = area && area !== primary ? `${primary}, ${area}` : primary;
    return {
      label,
      shortLabel: shortenName(primary),
    };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
    signal?.removeEventListener('abort', onAbort);
  }
}
