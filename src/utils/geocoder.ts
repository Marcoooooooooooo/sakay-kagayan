import type { LngLat } from '../types';

export interface GeocodedPlace {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  coordinates: LngLat;
}

interface LocalCdoPlace extends GeocodedPlace {
  areaTags: string[];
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

interface TomTomSearchResult {
  id?: string;
  type?: string;
  poi?: { name?: string };
  address?: {
    freeformAddress?: string;
    streetName?: string;
    municipalitySubdivision?: string;
    municipality?: string;
  };
  position?: { lat?: number; lon?: number };
}

const LOCAL_CDO_PLACES: LocalCdoPlace[] = [
  // Pagatpat
  {
    id: 'local-pagatpat-hall',
    name: 'Pagatpat Barangay Hall',
    shortName: 'Pagatpat Brgy. Hall',
    subtitle: 'Pagatpat, Cagayan de Oro',
    coordinates: [124.6085, 8.4605],
    areaTags: ['pagatpat', 'barangay hall', 'west'],
  },
  {
    id: 'local-pagatpat-nhs',
    name: 'Pagatpat National High School',
    shortName: 'Pagatpat NHS',
    subtitle: 'Pagatpat, Cagayan de Oro',
    coordinates: [124.6062, 8.4589],
    areaTags: ['pagatpat', 'school', 'high school'],
  },
  {
    id: 'local-pagatpat-paseo',
    name: 'Paseo de Oro, Pagatpat',
    shortName: 'Paseo de Oro',
    subtitle: 'Pagatpat, Cagayan de Oro',
    coordinates: [124.6209, 8.4535],
    areaTags: ['pagatpat', 'subdivision', 'paseo de oro'],
  },
  {
    id: 'local-pagatpat-pueblo',
    name: 'Macapagal Drive / Pueblo de Oro Approach',
    shortName: 'Macapagal Dr, Pagatpat',
    subtitle: 'Pagatpat – Upper Carmen, Cagayan de Oro',
    coordinates: [124.6186, 8.4594],
    areaTags: ['pagatpat', 'macapagal', 'pueblo', 'uptown'],
  },
  {
    id: 'local-pagatpat-prawn-house',
    name: 'Prawn House Seafood & Suites',
    shortName: 'Prawn House Pagatpat',
    subtitle: 'Pacific St., Pagatpat, Cagayan de Oro',
    coordinates: [124.6204, 8.4547],
    areaTags: ['pagatpat', 'restaurant', 'pacific'],
  },
  // Carmen
  {
    id: 'local-carmen-market',
    name: 'Carmen Public Market',
    shortName: 'Carmen Market',
    subtitle: 'Vamenta Blvd., Carmen, Cagayan de Oro',
    coordinates: [124.6365, 8.4748],
    areaTags: ['carmen', 'market', 'vamenta'],
  },
  {
    id: 'local-carmen-coc',
    name: 'PHINMA Cagayan de Oro College (COC)',
    shortName: 'PHINMA COC Carmen',
    subtitle: 'Max Suniel St., Carmen, Cagayan de Oro',
    coordinates: [124.6348, 8.4819],
    areaTags: ['carmen', 'school', 'college', 'coc', 'max suniel'],
  },
  {
    id: 'local-carmen-madonna',
    name: 'Madonna & Child Hospital',
    shortName: 'Madonna Hospital',
    subtitle: 'J.V. Seriña St., Carmen, Cagayan de Oro',
    coordinates: [124.6352, 8.4718],
    areaTags: ['carmen', 'hospital', 'serina'],
  },
  {
    id: 'local-carmen-hall',
    name: 'Carmen Barangay Hall',
    shortName: 'Carmen Brgy. Hall',
    subtitle: 'Vamenta Blvd., Carmen, Cagayan de Oro',
    coordinates: [124.6378, 8.4781],
    areaTags: ['carmen', 'barangay hall', 'vamenta'],
  },
  {
    id: 'local-carmen-liceo',
    name: 'Liceo de Cagayan University',
    shortName: 'Liceo de Cagayan',
    subtitle: 'R.N. Pelaez Blvd., Carmen / Kauswagan',
    coordinates: [124.6384, 8.4867],
    areaTags: ['carmen', 'kauswagan', 'university', 'liceo'],
  },
  // Cogon & Poblacion
  {
    id: 'local-cogon-ororama',
    name: 'Ororama Supercenter Cogon',
    shortName: 'Ororama Cogon',
    subtitle: 'J.R. Borja St., Cogon, Cagayan de Oro',
    coordinates: [124.6542, 8.4767],
    areaTags: ['cogon', 'mall', 'supermarket', 'jr borja'],
  },
  {
    id: 'local-cogon-nmmc',
    name: 'Northern Mindanao Medical Center (NMMC)',
    shortName: 'NMMC Hospital',
    subtitle: 'Capitol Compound, Cogon / Poblacion',
    coordinates: [124.6499, 8.4822],
    areaTags: ['cogon', 'poblacion', 'hospital', 'nmmc', 'capitol'],
  },
  {
    id: 'local-cogon-xu',
    name: 'Xavier University – Ateneo de Cagayan',
    shortName: 'Xavier University',
    subtitle: 'Corrales Ave., Poblacion, Cagayan de Oro',
    coordinates: [124.6468, 8.4757],
    areaTags: ['poblacion', 'cogon', 'divisoria', 'school', 'xavier', 'xu'],
  },
  {
    id: 'local-cogon-capitol',
    name: 'Capitol University',
    shortName: 'Capitol University',
    subtitle: 'Corrales Ext. – Osmeña St., Cagayan de Oro',
    coordinates: [124.6524, 8.4884],
    areaTags: ['cogon', 'lapasan', 'university', 'capitol'],
  },
  // Other Major CDO Barangays
  {
    id: 'local-bulua-terminal',
    name: 'Bulua Westbound Integrated Bus Terminal',
    shortName: 'Westbound Terminal',
    subtitle: 'Bulua, Cagayan de Oro',
    coordinates: [124.6143, 8.5044],
    areaTags: ['bulua', 'terminal', 'westbound'],
  },
  {
    id: 'local-kauswagan-polymedic',
    name: 'CDO Polymedic Medical Plaza',
    shortName: 'Polymedic Kauswagan',
    subtitle: 'National Hwy, Kauswagan, Cagayan de Oro',
    coordinates: [124.6331, 8.4932],
    areaTags: ['kauswagan', 'hospital', 'polymedic'],
  },
  {
    id: 'local-lapasan-agora',
    name: 'Agora Market & Eastbound Bus Terminal',
    shortName: 'Agora Terminal',
    subtitle: 'Lapasan, Cagayan de Oro',
    coordinates: [124.6615, 8.4832],
    areaTags: ['lapasan', 'agora', 'terminal', 'market'],
  },
  {
    id: 'local-lumbia-hall',
    name: 'Lumbia Barangay Hall & Plaza',
    shortName: 'Lumbia Brgy. Hall',
    subtitle: 'Lumbia, Cagayan de Oro',
    coordinates: [124.6024, 8.4046],
    areaTags: ['lumbia', 'uptown', 'barangay hall'],
  },
  {
    id: 'local-balulang-hall',
    name: 'Balulang Barangay Hall',
    shortName: 'Balulang Brgy. Hall',
    subtitle: 'Balulang, Cagayan de Oro',
    coordinates: [124.6291, 8.4522],
    areaTags: ['balulang', 'uptown', 'barangay hall'],
  },
  {
    id: 'local-patag-camp',
    name: 'Camp Evangelista (4ID), Patag',
    shortName: 'Camp Evangelista',
    subtitle: 'Patag, Cagayan de Oro',
    coordinates: [124.6194, 8.4876],
    areaTags: ['patag', 'camp', 'carmen'],
  },
];

const searchCache = new Map<string, GeocodedPlace[]>();

function shortenName(name: string): string {
  return name.length > 26 ? `${name.slice(0, 24)}…` : name;
}

function isInsideCdoBounds(lng: number, lat: number): boolean {
  return lng >= 124.38 && lng <= 124.82 && lat >= 8.32 && lat <= 8.66;
}

async function fetchTomTomNearby(
  lat: number,
  lon: number,
  encodedKey: string,
  signal: AbortSignal
): Promise<GeocodedPlace[]> {
  try {
    const url = `https://api.tomtom.com/search/2/nearbySearch/.json?lat=${lat}&lon=${lon}&radius=2200&limit=6&key=${encodedKey}`;
    const res = await fetch(url, { signal });
    if (!res.ok) return [];
    const data = (await res.json()) as { results?: TomTomSearchResult[] };
    const out: GeocodedPlace[] = [];
    for (const item of data.results ?? []) {
      const pos = item.position;
      const name = item.poi?.name || item.address?.streetName;
      if (
        !pos ||
        typeof pos.lon !== 'number' ||
        typeof pos.lat !== 'number' ||
        !name ||
        !isInsideCdoBounds(pos.lon, pos.lat)
      ) {
        continue;
      }
      out.push({
        id: `tt-near-${item.id ?? out.length}-${pos.lon.toFixed(4)}`,
        name,
        shortName: shortenName(name),
        subtitle:
          item.address?.freeformAddress ||
          item.address?.municipalitySubdivision ||
          'Cagayan de Oro',
        coordinates: [
          Math.round(pos.lon * 100000) / 100000,
          Math.round(pos.lat * 100000) / 100000,
        ],
      });
    }
    return out;
  } catch {
    return [];
  }
}

/**
 * Multi-engine free + TomTom CDO place search:
 * Local CDO Barangay Directory + TomTom Fuzzy/Nearby POI + Photon OSM + Nominatim fallback.
 */
export async function searchCdoPlaces(
  query: string,
  signal?: AbortSignal,
  tomtomApiKey?: string
): Promise<GeocodedPlace[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const apiKey = (
    tomtomApiKey ??
    import.meta.env.VITE_TOMTOM_API_KEY ??
    ''
  ).trim();
  const cacheKey = `${q.toLowerCase()}::${apiKey ? 'tt' : 'osm'}`;
  const cached = searchCache.get(cacheKey);
  if (cached) return cached;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 5000);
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
    // 1. Instant local CDO barangay & landmark matches
    const qLower = q.toLowerCase();
    for (const local of LOCAL_CDO_PLACES) {
      const hay = `${local.name} ${local.subtitle} ${local.areaTags.join(' ')}`.toLowerCase();
      if (hay.includes(qLower)) {
        pushUnique({
          id: local.id,
          name: local.name,
          shortName: local.shortName,
          subtitle: local.subtitle,
          coordinates: local.coordinates,
        });
      }
    }

    // 2. Parallel TomTom Fuzzy Search + Photon OSM
    let topGeoCenter: { lat: number; lon: number } | null = null;
    const encodedKey = apiKey ? encodeURIComponent(apiKey) : '';

    const tomtomPromise = encodedKey
      ? fetch(
          `https://api.tomtom.com/search/2/search/${encodeURIComponent(
            `${q} Cagayan de Oro`
          )}.json?key=${encodedKey}&limit=8&lat=8.4772&lon=124.6459&radius=28000&countrySet=PH`,
          { signal: controller.signal }
        )
          .then(async (res) => {
            if (!res.ok) return [] as TomTomSearchResult[];
            const data = (await res.json()) as {
              results?: TomTomSearchResult[];
            };
            return data.results ?? [];
          })
          .catch(() => [] as TomTomSearchResult[])
      : Promise.resolve([] as TomTomSearchResult[]);

    const photonPromise = fetch(
      `https://photon.komoot.io/api/?q=${encodeURIComponent(
        q
      )}&lat=8.4772&lon=124.6459&bbox=124.38,8.32,124.82,8.66&limit=8`,
      { signal: controller.signal }
    )
      .then(async (res) => {
        if (!res.ok) return [] as PhotonFeature[];
        const data = (await res.json()) as { features?: PhotonFeature[] };
        return data.features ?? [];
      })
      .catch(() => [] as PhotonFeature[]);

    const [ttResults, photonResults] = await Promise.all([
      tomtomPromise,
      photonPromise,
    ]);

    for (const item of ttResults) {
      const pos = item.position;
      if (
        !pos ||
        typeof pos.lon !== 'number' ||
        typeof pos.lat !== 'number' ||
        !isInsideCdoBounds(pos.lon, pos.lat)
      ) {
        continue;
      }
      if (item.type === 'Geography' && !topGeoCenter) {
        topGeoCenter = { lat: pos.lat, lon: pos.lon };
      }
      const name =
        item.poi?.name ||
        item.address?.streetName ||
        item.address?.municipalitySubdivision ||
        item.address?.freeformAddress;
      if (!name) continue;
      pushUnique({
        id: `tt-${item.id ?? results.length}-${pos.lon.toFixed(4)}`,
        name,
        shortName: shortenName(name),
        subtitle:
          item.address?.freeformAddress ||
          item.address?.municipalitySubdivision ||
          'Cagayan de Oro',
        coordinates: [
          Math.round(pos.lon * 100000) / 100000,
          Math.round(pos.lat * 100000) / 100000,
        ],
      });
    }

    for (const feat of photonResults) {
      const coords = feat.geometry?.coordinates;
      const p = feat.properties;
      if (!coords || !p || !isInsideCdoBounds(coords[0], coords[1])) continue;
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

    // 3. If user searched a barangay/area name, enrich with real nearby POIs inside that area
    if (
      encodedKey &&
      (topGeoCenter || results.length < 6) &&
      !controller.signal.aborted
    ) {
      const center = topGeoCenter ??
        (results[0]
          ? { lat: results[0].coordinates[1], lon: results[0].coordinates[0] }
          : null);
      if (center) {
        const nearby = await fetchTomTomNearby(
          center.lat,
          center.lon,
          encodedKey,
          controller.signal
        );
        for (const n of nearby) {
          pushUnique(n);
        }
      }
    }

    // 4. Nominatim fallback if still sparse
    if (results.length < 3 && !controller.signal.aborted) {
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
            if (!isInsideCdoBounds(lng, lat)) continue;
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

    const finalResults = results.slice(0, 10);
    if (finalResults.length > 0) {
      searchCache.set(cacheKey, finalResults);
    }
    return finalResults;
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
