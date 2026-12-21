import maplibregl from 'maplibre-gl';

const CACHE_NAME = 'sakay-kagayan-3d-cache-v1';
const TERRARIUM_BASE = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium';
const IMAGERY_BASE =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile';

const memoryCache = new Map<string, ArrayBuffer>();
let terrainProtocolRegistered = false;
let imageryProtocolRegistered = false;
let cachedTileCount = 0;

const listeners = new Set<(count: number) => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener(cachedTileCount);
  }
}

export function subscribeTerrainCacheCount(
  listener: (count: number) => void
): () => void {
  listeners.add(listener);
  listener(cachedTileCount);
  return () => {
    listeners.delete(listener);
  };
}

export function getTerrainCacheCount(): number {
  return cachedTileCount;
}

async function fetchWithCache(
  cacheKey: string,
  upstreamUrl: string,
  contentType: string,
  signal: AbortSignal
): Promise<ArrayBuffer> {
  const memHit = memoryCache.get(cacheKey);
  if (memHit) {
    return memHit.slice(0);
  }

  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(CACHE_NAME);
      const cachedResp = await cache.match(upstreamUrl);
      if (cachedResp) {
        const buf = await cachedResp.arrayBuffer();
        memoryCache.set(cacheKey, buf);
        cachedTileCount = memoryCache.size;
        notifyListeners();
        return buf.slice(0);
      }
    } catch {
      // Ignore Cache API errors in restricted contexts
    }
  }

  const response = await fetch(upstreamUrl, { signal, mode: 'cors' });
  if (!response.ok) {
    throw new Error(`Tile HTTP ${response.status}`);
  }

  const buf = await response.arrayBuffer();
  memoryCache.set(cacheKey, buf);
  cachedTileCount = memoryCache.size;
  notifyListeners();

  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(
        upstreamUrl,
        new Response(buf.slice(0), { headers: { 'Content-Type': contentType } })
      );
    } catch {
      // Non-fatal
    }
  }

  return buf.slice(0);
}

/**
 * Registers the lazy-cached Terrarium DEM protocol ONLY when the user
 * explicitly activates 3D Terrain mode. Zero terrain tiles are fetched on initial load.
 */
export function ensureTerrainProtocolRegistered(): void {
  if (terrainProtocolRegistered) return;
  terrainProtocolRegistered = true;

  maplibregl.addProtocol(
    'cached-terrarium',
    async (params, abortController) => {
      const tilePath = params.url.replace('cached-terrarium://', '');
      const upstreamUrl = `${TERRARIUM_BASE}/${tilePath}`;
      const data = await fetchWithCache(
        `dem:${tilePath}`,
        upstreamUrl,
        'image/png',
        abortController.signal
      );
      return { data };
    }
  );
}

/**
 * Registers the lazy-cached Esri World Imagery protocol ONLY when realistic 3D
 * satellite mode is activated. Zero satellite tiles are fetched on initial 2D load.
 */
export function ensureImageryProtocolRegistered(): void {
  if (imageryProtocolRegistered) return;
  imageryProtocolRegistered = true;

  maplibregl.addProtocol(
    'cached-imagery',
    async (params, abortController) => {
      const tilePath = params.url.replace('cached-imagery://', '');
      const upstreamUrl = `${IMAGERY_BASE}/${tilePath}`;
      const data = await fetchWithCache(
        `img:${tilePath}`,
        upstreamUrl,
        'image/jpeg',
        abortController.signal
      );
      return { data };
    }
  );
}

export async function clearTerrainCache(): Promise<void> {
  memoryCache.clear();
  cachedTileCount = 0;
  if (typeof caches !== 'undefined') {
    try {
      await caches.delete(CACHE_NAME);
    } catch {
      // Ignore
    }
  }
  notifyListeners();
}
