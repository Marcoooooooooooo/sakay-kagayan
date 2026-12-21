import React, { useEffect, useMemo, useState } from 'react';
import { Loader2, MapPin, Navigation, Search, Sparkles, X } from 'lucide-react';
import type {
  CommercialAttraction,
  DestinationPoint,
  HeritageSpot,
  TransitHub,
} from '../../types';
import { type GeocodedPlace, searchCdoPlaces } from '../../utils/geocoder';

interface DestinationSearchBoxProps {
  spots: HeritageSpot[];
  attractions?: CommercialAttraction[];
  hubs: TransitHub[];
  onSelectDestination: (dest: DestinationPoint) => void;
  onCloseAfterSelect?: () => void;
}

export const DestinationSearchBox: React.FC<DestinationSearchBoxProps> = ({
  spots,
  attractions = [],
  hubs,
  onSelectDestination,
  onCloseAfterSelect,
}) => {
  const [query, setQuery] = useState('');
  const [livePlaces, setLivePlaces] = useState<GeocodedPlace[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const matchingSpots = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return spots.filter((s) =>
      `${s.name} ${s.subtitle} ${s.category}`.toLowerCase().includes(q)
    );
  }, [query, spots]);

  const matchingAttractions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return attractions.filter((a) =>
      `${a.name} ${a.subtitle} ${a.area} ${a.category}`.toLowerCase().includes(q)
    );
  }, [attractions, query]);

  const matchingHubs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return hubs
      .filter((h) =>
        `${h.name} ${h.shortName} ${h.area} ${(h.aliases ?? []).join(' ')}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 4);
  }, [hubs, query]);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setLivePlaces([]);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    setIsSearching(true);
    const timer = window.setTimeout(() => {
      searchCdoPlaces(q, controller.signal).then((places) => {
        if (!controller.signal.aborted) {
          setLivePlaces(places);
          setIsSearching(false);
        }
      });
    }, 300);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const pickPlace = (place: GeocodedPlace) => {
    onSelectDestination({
      type: 'place',
      id: place.id,
      name: place.name,
      shortName: place.shortName,
      subtitle: place.subtitle,
      coordinates: place.coordinates,
    });
    setQuery('');
    onCloseAfterSelect?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    if (matchingSpots.length > 0) {
      onSelectDestination({ type: 'heritage', spot: matchingSpots[0] });
      setQuery('');
      onCloseAfterSelect?.();
    } else if (matchingAttractions.length > 0) {
      onSelectDestination({
        type: 'attraction',
        attraction: matchingAttractions[0],
      });
      setQuery('');
      onCloseAfterSelect?.();
    } else if (matchingHubs.length > 0) {
      onSelectDestination({ type: 'hub', hub: matchingHubs[0] });
      setQuery('');
      onCloseAfterSelect?.();
    } else if (livePlaces.length > 0) {
      pickPlace(livePlaces[0]);
    }
  };

  const hasQuery = query.trim().length >= 2;

  return (
    <div className="relative">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-teal-600" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="To: Search any place in CDO (NMMC, High Ridge, hotel...)"
          aria-label="Search destination in Cagayan de Oro"
          className="w-full rounded-xl border border-teal-200 bg-white py-2 pl-8 pr-8 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/25"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear destination search"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {hasQuery && (
        <div className="mt-1.5 max-h-60 space-y-1.5 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
          {matchingSpots.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => {
                onSelectDestination({ type: 'heritage', spot });
                setQuery('');
                onCloseAfterSelect?.();
              }}
              className="flex w-full items-center gap-2 rounded-xl bg-amber-50/70 px-2.5 py-2 text-left transition-colors hover:bg-amber-100/70"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-600" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-slate-900">
                  {spot.name}
                </p>
                <p className="truncate text-[10px] text-amber-800">
                  Heritage Spot • {spot.subtitle}
                </p>
              </div>
            </button>
          ))}

          {matchingHubs.map((h) => (
            <button
              key={`dest-${h.id}`}
              type="button"
              onClick={() => {
                onSelectDestination({ type: 'hub', hub: h });
                setQuery('');
                onCloseAfterSelect?.();
              }}
              className="flex w-full items-center gap-2 rounded-xl bg-slate-50 px-2.5 py-2 text-left transition-colors hover:bg-slate-100"
            >
              <Navigation className="h-3.5 w-3.5 shrink-0 text-slate-600" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-slate-900">
                  {h.name}
                </p>
                <p className="truncate text-[10px] text-slate-500">
                  {h.area} • {h.kind}
                </p>
              </div>
            </button>
          ))}

          <div className="space-y-1 pt-0.5">
            <p className="flex items-center gap-1.5 px-1 text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
              {isSearching && <Loader2 className="h-3 w-3 animate-spin" />}
              <span>
                {isSearching
                  ? 'Searching Cagayan de Oro places...'
                  : `Places in Cagayan de Oro (${livePlaces.length})`}
              </span>
            </p>
            {livePlaces.map((place) => (
              <button
                key={place.id}
                type="button"
                onClick={() => pickPlace(place)}
                className="flex w-full items-center gap-2 rounded-xl border border-teal-100 bg-teal-50/40 px-2.5 py-2 text-left transition-colors hover:bg-teal-50"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-slate-900">
                    {place.name}
                  </p>
                  <p className="truncate text-[10px] text-slate-500">
                    {place.subtitle}
                  </p>
                </div>
              </button>
            ))}
            {!isSearching &&
              livePlaces.length === 0 &&
              matchingSpots.length === 0 &&
              matchingHubs.length === 0 && (
                <p className="px-2 py-2 text-center text-[11px] text-slate-500">
                  No matching CDO places found. Try a street, school, or barangay
                  name.
                </p>
              )}
          </div>
        </div>
      )}
    </div>
  );
};
