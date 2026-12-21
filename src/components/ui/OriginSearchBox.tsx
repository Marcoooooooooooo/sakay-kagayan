import React, { useEffect, useMemo, useState } from 'react';
import {
  Anchor,
  Bus,
  Check,
  Crosshair,
  Loader2,
  LocateFixed,
  MapPin,
  Plane,
  Search,
  ShoppingBag,
  Store,
  X,
} from 'lucide-react';
import type { HubKind, OriginPoint, TransitHub } from '../../types';
import { type GeocodedPlace, searchCdoPlaces } from '../../utils/geocoder';
import { MotorelaIcon } from '../icons/CustomIcons';

interface OriginSearchBoxProps {
  hubs: TransitHub[];
  origin: OriginPoint;
  isPickingOrigin: boolean;
  onSelectPresetHub: (hub: TransitHub) => void;
  onStartPickOnMap: () => void;
  onUseCustomOrigin: (origin: OriginPoint) => void;
  onCloseAfterSelect?: () => void;
}

const KIND_FILTERS: { id: 'all' | HubKind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'terminal', label: 'Terminals' },
  { id: 'market', label: 'Markets' },
  { id: 'mall', label: 'Malls' },
  { id: 'seaport', label: 'Seaport' },
  { id: 'airport', label: 'Airport' },
];

export const OriginSearchBox: React.FC<OriginSearchBoxProps> = ({
  hubs,
  origin,
  isPickingOrigin,
  onSelectPresetHub,
  onStartPickOnMap,
  onUseCustomOrigin,
  onCloseAfterSelect,
}) => {
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | HubKind>('all');
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);
  const [livePlaces, setLivePlaces] = useState<GeocodedPlace[]>([]);
  const [isSearchingPlaces, setIsSearchingPlaces] = useState(false);

  const filteredHubs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hubs.filter((h) => {
      if (kindFilter !== 'all' && h.kind !== kindFilter) return false;
      if (!q) return true;
      const haystack = [
        h.name,
        h.shortName,
        h.area,
        h.kind,
        ...(h.aliases ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [hubs, kindFilter, query]);

  // Debounced Google-Maps-style live CDO place search via Photon + Nominatim fallback
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setLivePlaces([]);
      setIsSearchingPlaces(false);
      return;
    }

    const controller = new AbortController();
    setIsSearchingPlaces(true);
    const timer = window.setTimeout(() => {
      searchCdoPlaces(q, controller.signal).then((places) => {
        if (!controller.signal.aborted) {
          setLivePlaces(places);
          setIsSearchingPlaces(false);
        }
      });
    }, 300);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    if (filteredHubs.length > 0 && query.trim().length > 0) {
      onSelectPresetHub(filteredHubs[0]);
      onCloseAfterSelect?.();
    } else if (livePlaces.length > 0) {
      const place = livePlaces[0];
      onUseCustomOrigin({
        type: 'custom',
        id: place.id,
        label: place.name,
        shortLabel: place.shortName,
        coordinates: place.coordinates,
      });
      onCloseAfterSelect?.();
    }
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGpsStatus('Geolocation is not supported in this browser.');
      return;
    }
    setGpsStatus('Locating...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsStatus(null);
        onUseCustomOrigin({
          type: 'custom',
          id: 'custom-gps',
          label: 'My Current Location (GPS)',
          shortLabel: 'My Location',
          coordinates: [
            Math.round(pos.coords.longitude * 100000) / 100000,
            Math.round(pos.coords.latitude * 100000) / 100000,
          ],
        });
        onCloseAfterSelect?.();
      },
      () => {
        setGpsStatus('Location permission denied or unavailable.');
      },
      { enableHighAccuracy: false, timeout: 6000 }
    );
  };

  const renderKindIcon = (kind: HubKind) => {
    if (kind === 'seaport') return <Anchor className="h-3.5 w-3.5 text-sky-700" />;
    if (kind === 'airport') return <Plane className="h-3.5 w-3.5 text-indigo-600" />;
    if (kind === 'mall') return <ShoppingBag className="h-3.5 w-3.5 text-blue-600" />;
    if (kind === 'market') return <Store className="h-3.5 w-3.5 text-amber-600" />;
    if (kind === 'terminal') return <Bus className="h-3.5 w-3.5 text-teal-700" />;
    return <MotorelaIcon className="h-3.5 w-3.5 text-amber-600" />;
  };

  return (
    <div className="space-y-2.5">
      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search any CDO place, mall, school, street..."
          aria-label="Search starting location"
          className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-8 pr-8 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-1">
        {KIND_FILTERS.map((f) => {
          const active = kindFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setKindFilter(f.id)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                active
                  ? 'bg-espresso text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => {
            onStartPickOnMap();
            onCloseAfterSelect?.();
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-bold transition-colors ${
            isPickingOrigin
              ? 'border-rose-500 bg-rose-600 text-white'
              : 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100'
          }`}
        >
          <Crosshair className="h-3.5 w-3.5" />
          <span>{isPickingOrigin ? 'Click Map...' : 'Pick on Map'}</span>
        </button>

        <button
          type="button"
          onClick={handleUseMyLocation}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-bold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <LocateFixed className="h-3.5 w-3.5 text-teal-600" />
          <span>Use My GPS</span>
        </button>
      </div>

      {gpsStatus && (
        <p className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          {gpsStatus}
        </p>
      )}

      {origin.type === 'custom' && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] text-rose-900">
          <span className="flex items-center gap-1.5 truncate font-bold">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-600" />
            <span className="truncate">Active: {origin.label}</span>
          </span>
        </div>
      )}

      <div className="max-h-56 space-y-1.5 overflow-y-auto pr-0.5">
        {/* Live CDO Places (Google-Maps-style search) */}
        {query.trim().length >= 2 && (
          <div className="space-y-1">
            <p className="flex items-center gap-1.5 px-1 text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
              {isSearchingPlaces && (
                <Loader2 className="h-3 w-3 animate-spin" />
              )}
              <span>
                {isSearchingPlaces
                  ? 'Searching Cagayan de Oro places...'
                  : `Places in Cagayan de Oro (${livePlaces.length})`}
              </span>
            </p>
            {livePlaces.map((place) => (
              <button
                key={place.id}
                type="button"
                onClick={() => {
                  onUseCustomOrigin({
                    type: 'custom',
                    id: place.id,
                    label: place.name,
                    shortLabel: place.shortName,
                    coordinates: place.coordinates,
                  });
                  onCloseAfterSelect?.();
                }}
                className="flex w-full items-center gap-2 rounded-xl border border-teal-200/80 bg-teal-50/50 px-2.5 py-2 text-left transition-colors hover:bg-teal-50"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-700">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-slate-900">
                    {place.name}
                  </p>
                  <p className="truncate text-[10px] font-medium text-slate-500">
                    {place.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Curated Hubs, Malls, Seaport & Airport */}
        {filteredHubs.length === 0 && livePlaces.length === 0 && !isSearchingPlaces ? (
          <p className="py-3 text-center text-xs text-slate-500">
            No matching places found. Try “Pick on Map” to start from any street!
          </p>
        ) : (
          filteredHubs.map((hub) => {
            const isSelected =
              origin.type === 'preset' && origin.hub.id === hub.id;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => {
                  onSelectPresetHub(hub);
                  onCloseAfterSelect?.();
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left transition-colors ${
                  isSelected
                    ? 'border-amber-400 bg-amber-50/90'
                    : 'border-slate-200/80 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  {hub.imageUrl ? (
                    <img
                      src={hub.imageUrl}
                      alt={hub.shortName}
                      loading="lazy"
                      className="h-8 w-8 shrink-0 rounded-lg object-cover bg-slate-100"
                    />
                  ) : (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                      {renderKindIcon(hub.kind)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900">
                      {hub.name}
                    </p>
                    <p className="truncate text-[10px] font-medium text-slate-500">
                      {hub.area} •{' '}
                      {hub.kind === 'seaport'
                        ? 'Seaport'
                        : hub.kind === 'airport'
                        ? 'Airport Shuttle'
                        : hub.kind === 'mall'
                        ? 'Mall'
                        : hub.kind === 'market'
                        ? 'Public Market'
                        : 'Transit Terminal'}
                    </p>
                  </div>
                </div>
                {isSelected && (
                  <Check className="h-4 w-4 shrink-0 text-amber-600" />
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
