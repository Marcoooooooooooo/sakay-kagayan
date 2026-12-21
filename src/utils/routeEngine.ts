import type {
  CommuteRoute,
  DestinationPoint,
  FareProfile,
  HeritageSpot,
  LngLat,
  OriginPoint,
  RouteLeg,
  TransitHub,
} from '../types';
import { corridors } from '../data/corridors';
import { hubs } from '../data/hubs';
import { routes as baseRoutes } from '../data/routes';

const EARTH_RADIUS_KM = 6371;

export function haversineKm(a: LngLat, b: LngLat): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b[1] - a[1]);
  const dLng = toRad(b[0] - a[0]);
  const lat1 = toRad(a[1]);
  const lat2 = toRad(b[1]);

  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function polylineDistanceKm(legs: RouteLeg[]): number {
  let total = 0;
  for (const leg of legs) {
    for (let i = 1; i < leg.path.length; i += 1) {
      total += haversineKm(leg.path[i - 1], leg.path[i]);
    }
  }
  return Math.round(total * 10) / 10;
}

function formatFareRange(legs: RouteLeg[]): string {
  const totalPhp = legs.reduce((acc, l) => acc + l.fareEstimatePhp, 0);
  if (totalPhp === 0) return 'Free (Walk)';
  const hasMotorized = legs.some((l) => l.fareEstimatePhp > 0);
  if (!hasMotorized) return 'Free (Walk)';
  const upper = totalPhp <= 15 ? totalPhp + 3 : Math.round(totalPhp * 1.1);
  return totalPhp === upper ? `₱${totalPhp}` : `₱${totalPhp} – ₱${upper}`;
}

function applyDiscount(
  route: CommuteRoute,
  fareProfile: FareProfile
): CommuteRoute {
  const distanceKm = route.distanceKm ?? polylineDistanceKm(route.legs);
  if (fareProfile === 'regular') {
    return { ...route, distanceKm };
  }

  const discountedLegs = route.legs.map((leg) => ({
    ...leg,
    fareEstimatePhp:
      leg.fareEstimatePhp > 0
        ? Math.max(8, Math.round(leg.fareEstimatePhp * 0.8))
        : 0,
  }));

  return {
    ...route,
    legs: discountedLegs,
    totalFareRangePhp: formatFareRange(discountedLegs),
    distanceKm,
  };
}

function findNearestHub(coords: LngLat): TransitHub {
  let best = hubs[0];
  let bestDist = haversineKm(coords, best.coordinates);
  for (let i = 1; i < hubs.length; i += 1) {
    const candidate = hubs[i];
    const dist = haversineKm(coords, candidate.coordinates);
    if (dist < bestDist) {
      best = candidate;
      bestDist = dist;
    }
  }
  return best;
}

function resolvePresetRoute(hub: TransitHub, spot: HeritageSpot): CommuteRoute {
  const directBase = baseRoutes.find(
    (r) => r.fromHubId === hub.id && r.toSpotId === spot.id
  );
  if (directBase) return directBase;

  const directCorridor = corridors.find(
    (c) => c.fromHubId === hub.id && c.toAnchorId === spot.id
  );
  if (directCorridor) {
    const walkTail: RouteLeg = {
      mode: 'walk',
      instruction: `Walk from the drop-off point into ${spot.name}.`,
      routeCodeOrSign: 'Final Approach',
      fareEstimatePhp: 0,
      durationMinutes: spot.id === 'spot-macahambus' ? 4 : 2,
      path: [
        directCorridor.leg.path[directCorridor.leg.path.length - 1],
        spot.coordinates,
      ],
    };
    const legs = [directCorridor.leg, walkTail];
    const totalDurationMin = legs.reduce((s, l) => s + l.durationMinutes, 0);
    return {
      id: `route-${hub.id}-${spot.id}`,
      fromHubId: hub.id,
      toSpotId: spot.id,
      totalFareRangePhp: formatFareRange(legs),
      totalDurationMin,
      commuterTip:
        directCorridor.tip ??
        `Tell the driver "${spot.name}" before boarding; keep small bills or coins ready.`,
      legs,
    };
  }

  const anchorCorridor =
    corridors.find(
      (c) =>
        c.fromHubId === hub.id &&
        (c.toAnchorId === 'hub-divisoria' || c.toAnchorId === 'hub-cogon')
    ) ?? corridors[0];

  const anchorRoute =
    baseRoutes.find(
      (r) => r.fromHubId === anchorCorridor.toAnchorId && r.toSpotId === spot.id
    ) ?? baseRoutes[0];

  const legs: RouteLeg[] = [anchorCorridor.leg, ...anchorRoute.legs];
  const totalDurationMin = legs.reduce((s, l) => s + l.durationMinutes, 0);

  return {
    id: `route-${hub.id}-${spot.id}`,
    fromHubId: hub.id,
    toSpotId: spot.id,
    totalFareRangePhp: formatFareRange(legs),
    totalDurationMin,
    commuterTip: anchorCorridor.tip ?? anchorRoute.commuterTip,
    legs,
  };
}

function inferLptrpJeepneyLabel(
  fromCoords: LngLat,
  toCoords: LngLat
): string {
  // Uptown / Lumbia / Masterson corridor
  if (toCoords[1] < 8.46 || fromCoords[1] < 8.46) {
    return 'Lumbia (R1/R2) / Carmen (R3) Jeepney';
  }
  // Eastern highway (Lapasan – Gusa – Puerto)
  if (toCoords[0] > 124.675 || fromCoords[0] > 124.675) {
    return 'Puerto (R1) / Bugo – Cogon Jeepney';
  }
  // Western highway (Bulua / Patag / Kauswagan)
  if (
    (toCoords[0] < 124.628 && toCoords[1] > 8.485) ||
    (fromCoords[0] < 124.628 && fromCoords[1] > 8.485)
  ) {
    return 'Bulua (R4/R5) – Divisoria Jeepney';
  }
  // Macabalan Seaport corridor
  if (
    (toCoords[1] > 8.492 && toCoords[0] > 124.65) ||
    (fromCoords[1] > 8.492 && fromCoords[0] > 124.65)
  ) {
    return 'Macabalan (R1/R5) – Cogon / Divisoria';
  }
  return 'CDO LPTRP City Jeepney';
}

export function resolveCommuteRoute(
  origin: OriginPoint,
  spot: HeritageSpot,
  fareProfile: FareProfile,
  snappedFirstLegPath?: LngLat[] | null
): CommuteRoute {
  if (origin.type === 'preset') {
    return applyDiscount(resolvePresetRoute(origin.hub, spot), fareProfile);
  }

  const directDistKm = haversineKm(origin.coordinates, spot.coordinates);
  if (directDistKm <= 0.45) {
    const walkMin = Math.max(2, Math.round((directDistKm / 4.2) * 60));
    const directWalk: CommuteRoute = {
      id: `route-custom-${spot.id}`,
      fromHubId: origin.id,
      toSpotId: spot.id,
      totalFareRangePhp: 'Free (Walk)',
      totalDurationMin: walkMin,
      commuterTip:
        'Your selected starting point is within easy walking distance of this heritage site.',
      isEstimatedFromCustomPin: true,
      legs: [
        {
          mode: 'walk',
          instruction: `Walk directly from your starting point toward ${spot.name}.`,
          routeCodeOrSign: 'Direct Heritage Walk',
          fareEstimatePhp: 0,
          durationMinutes: walkMin,
          path:
            snappedFirstLegPath && snappedFirstLegPath.length >= 2
              ? snappedFirstLegPath
              : [origin.coordinates, spot.coordinates],
        },
      ],
    };
    return applyDiscount(directWalk, fareProfile);
  }

  const nearestHub = findNearestHub(origin.coordinates);
  const accessDistKm = haversineKm(origin.coordinates, nearestHub.coordinates);
  const tailRoute = resolvePresetRoute(nearestHub, spot);

  if (accessDistKm <= 0.2) {
    return applyDiscount(
      {
        ...tailRoute,
        fromHubId: origin.id,
        isEstimatedFromCustomPin: true,
      },
      fareProfile
    );
  }

  const leg1Path =
    snappedFirstLegPath && snappedFirstLegPath.length >= 2
      ? snappedFirstLegPath
      : [origin.coordinates, nearestHub.coordinates];

  let firstLeg: RouteLeg;
  if (accessDistKm <= 0.65) {
    const walkMin = Math.max(3, Math.round((accessDistKm / 4.2) * 60));
    firstLeg = {
      mode: 'walk',
      instruction: `Walk to ${nearestHub.name} (${nearestHub.area}) to catch your main ride.`,
      routeCodeOrSign: `Walk → ${nearestHub.shortName}`,
      fareEstimatePhp: 0,
      durationMinutes: walkMin,
      path: leg1Path,
    };
  } else if (accessDistKm <= 3.5) {
    const mins = Math.max(5, Math.round((accessDistKm / 14) * 60));
    firstLeg = {
      mode: 'motorela',
      instruction: `Flag a nearby motorela and ask to be dropped at ${nearestHub.shortName}.`,
      routeCodeOrSign: `To ${nearestHub.shortName}`,
      fareEstimatePhp: 10,
      durationMinutes: mins,
      path: leg1Path,
    };
  } else {
    const mins = Math.max(10, Math.round((accessDistKm / 18) * 60));
    const fare = Math.min(35, 13 + Math.round((accessDistKm - 3.5) * 2.5));
    firstLeg = {
      mode: 'jeepney',
      instruction: `Take a highway jeepney or multicab toward ${nearestHub.name} (${nearestHub.area}).`,
      routeCodeOrSign: inferLptrpJeepneyLabel(
        origin.coordinates,
        nearestHub.coordinates
      ),
      fareEstimatePhp: fare,
      durationMinutes: mins,
      path: leg1Path,
    };
  }

  const legs = [firstLeg, ...tailRoute.legs];
  const totalDurationMin = legs.reduce((s, l) => s + l.durationMinutes, 0);

  return applyDiscount(
    {
      id: `route-custom-${spot.id}`,
      fromHubId: origin.id,
      toSpotId: spot.id,
      totalFareRangePhp: formatFareRange(legs),
      totalDurationMin,
      commuterTip: `First leg is street-snapped via ${nearestHub.shortName}. ${tailRoute.commuterTip}`,
      isEstimatedFromCustomPin: true,
      legs,
    },
    fareProfile
  );
}

/**
 * Resolves an anywhere-to-anywhere CommuteRoute across Cagayan de Oro,
 * supporting both Heritage Spots and arbitrary searched CDO places.
 */
export function resolveAnyToAnyRoute(
  origin: OriginPoint,
  destination: DestinationPoint,
  fareProfile: FareProfile,
  snappedPaths?: {
    firstLeg?: LngLat[] | null;
    mainLeg?: LngLat[] | null;
  }
): CommuteRoute {
  if (destination.type === 'heritage') {
    return resolveCommuteRoute(
      origin,
      destination.spot,
      fareProfile,
      snappedPaths?.firstLeg
    );
  }

  const originCoords =
    origin.type === 'preset' ? origin.hub.coordinates : origin.coordinates;
  const originLabel =
    origin.type === 'preset' ? origin.hub.shortName : origin.shortLabel;
  const originId = origin.type === 'preset' ? origin.hub.id : origin.id;
  const destCoords = destination.coordinates;

  const dKm = haversineKm(originCoords, destCoords);
  const mainPath =
    snappedPaths?.mainLeg && snappedPaths.mainLeg.length >= 2
      ? snappedPaths.mainLeg
      : [originCoords, destCoords];

  // Case A: Short walkable distance
  if (dKm <= 0.55) {
    const walkMin = Math.max(3, Math.round((dKm / 4.2) * 60));
    return applyDiscount(
      {
        id: `route-${originId}-${destination.id}`,
        fromHubId: originId,
        toSpotId: destination.id,
        totalFareRangePhp: 'Free (Walk)',
        totalDurationMin: walkMin,
        commuterTip: `${destination.name} is within walking distance of ${originLabel}.`,
        isEstimatedFromCustomPin: true,
        legs: [
          {
            mode: 'walk',
            instruction: `Walk from ${originLabel} to ${destination.name} (${destination.subtitle}).`,
            routeCodeOrSign: 'Direct Walk',
            fareEstimatePhp: 0,
            durationMinutes: walkMin,
            path: mainPath,
          },
        ],
      },
      fareProfile
    );
  }

  // Case B: From Laguindingan Airport -> Shuttle to Divisoria + Local leg
  if (origin.type === 'preset' && origin.hub.id === 'hub-laguindingan') {
    const airportCorridor = corridors.find(
      (c) => c.fromHubId === 'hub-laguindingan'
    )!;
    const divisoriaCoords: LngLat = [124.6458, 8.4776];
    const lastMileKm = haversineKm(divisoriaCoords, destCoords);
    const leg2Path =
      snappedPaths?.mainLeg && snappedPaths.mainLeg.length >= 2
        ? snappedPaths.mainLeg
        : [divisoriaCoords, destCoords];
    const isMotorela = lastMileKm <= 3.5;
    const leg2Fare = isMotorela
      ? 10
      : Math.max(13, Math.round(13 + (lastMileKm - 3.5) * 2.2));
    const leg2Min = isMotorela
      ? Math.max(5, Math.round((lastMileKm / 14) * 60))
      : Math.max(12, Math.round((lastMileKm / 18) * 60));

    const legs: RouteLeg[] = [
      airportCorridor.leg,
      {
        mode: isMotorela ? 'motorela' : 'jeepney',
        instruction: `From Plaza Divisoria, ride a ${
          isMotorela ? 'motorela' : 'CDO LPTRP jeepney'
        } to ${destination.name}.`,
        routeCodeOrSign: isMotorela
          ? 'Divisoria Motorela'
          : inferLptrpJeepneyLabel(divisoriaCoords, destCoords),
        fareEstimatePhp: leg2Fare,
        durationMinutes: leg2Min,
        path: leg2Path,
      },
    ];
    return applyDiscount(
      {
        id: `route-${originId}-${destination.id}`,
        fromHubId: originId,
        toSpotId: destination.id,
        totalFareRangePhp: formatFareRange(legs),
        totalDurationMin: legs.reduce((s, l) => s + l.durationMinutes, 0),
        commuterTip:
          'Magnum Express vans (₱200) drop off at Limketkai/Divisoria; transfer to a motorela or jeepney to your final destination.',
        legs,
      },
      fareProfile
    );
  }

  // Case C: Urban Motorela hop (<= 3.8 km)
  if (dKm <= 3.8) {
    const mins = Math.max(6, Math.round((dKm / 14) * 60));
    const legs: RouteLeg[] = [
      {
        mode: 'motorela',
        instruction: `Board a motorela from ${originLabel} toward ${destination.name} (${destination.subtitle}).`,
        routeCodeOrSign: 'CDO Downtown Motorela',
        fareEstimatePhp: 10,
        durationMinutes: mins,
        path: mainPath,
      },
    ];
    return applyDiscount(
      {
        id: `route-${originId}-${destination.id}`,
        fromHubId: originId,
        toSpotId: destination.id,
        totalFareRangePhp: formatFareRange(legs),
        totalDurationMin: mins,
        commuterTip:
          'Tell the motorela driver your exact street or landmark before boarding; say "Lugar lang!" when approaching.',
        isEstimatedFromCustomPin: true,
        legs,
      },
      fareProfile
    );
  }

  // Case D: Cross-city / Uptown / Highway CDO LPTRP Jeepney
  const mins = Math.max(14, Math.round((dKm / 17) * 60));
  const fare = Math.min(45, Math.max(13, Math.round(13 + (dKm - 3.8) * 2.2)));
  const lptrpSign = inferLptrpJeepneyLabel(originCoords, destCoords);
  const legs: RouteLeg[] = [
    {
      mode: 'jeepney',
      instruction: `Board a ${lptrpSign} from ${originLabel} bound for ${destination.name} (${destination.subtitle}).`,
      routeCodeOrSign: lptrpSign,
      fareEstimatePhp: fare,
      durationMinutes: mins,
      path: mainPath,
    },
  ];
  return applyDiscount(
    {
      id: `route-${originId}-${destination.id}`,
      fromHubId: originId,
      toSpotId: destination.id,
      totalFareRangePhp: formatFareRange(legs),
      totalDurationMin: mins,
      commuterTip:
        'Confirm the signboard with the driver or barker before boarding; ask to drop at the nearest corner to your destination.',
      isEstimatedFromCustomPin: true,
      legs,
    },
    fareProfile
  );
}

async function fetchOsrmRoadPath(
  from: LngLat,
  to: LngLat,
  signal?: AbortSignal
): Promise<LngLat[] | null> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 3500);
  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort);

  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${from[0]},${from[1]};${to[0]},${to[1]}?overview=full&geometries=geojson`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      routes?: Array<{ geometry?: { coordinates?: LngLat[] } }>;
    };
    const coords = data.routes?.[0]?.geometry?.coordinates;
    return coords && coords.length >= 2 ? coords : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
    signal?.removeEventListener('abort', onAbort);
  }
}

export async function snapDestinationRouteToRoad(
  origin: OriginPoint,
  destination: DestinationPoint,
  signal?: AbortSignal
): Promise<{ firstLeg?: LngLat[] | null; mainLeg?: LngLat[] | null }> {
  const originCoords =
    origin.type === 'preset' ? origin.hub.coordinates : origin.coordinates;

  if (destination.type === 'heritage') {
    if (origin.type !== 'custom') return {};
    const directDistKm = haversineKm(originCoords, destination.spot.coordinates);
    const target =
      directDistKm <= 0.45
        ? destination.spot.coordinates
        : findNearestHub(originCoords).coordinates;
    const firstLeg = await fetchOsrmRoadPath(originCoords, target, signal);
    return { firstLeg };
  }

  // Arbitrary searched CDO place
  const from =
    origin.type === 'preset' && origin.hub.id === 'hub-laguindingan'
      ? ([124.6458, 8.4776] as LngLat)
      : originCoords;
  const mainLeg = await fetchOsrmRoadPath(from, destination.coordinates, signal);
  return { mainLeg };
}
