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
  const upper =
    totalPhp === 10
      ? 14
      : totalPhp <= 15
        ? totalPhp + 3
        : Math.round(totalPhp * 1.1);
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

  const anchorRoute = baseRoutes.find(
    (r) => r.fromHubId === anchorCorridor.toAnchorId && r.toSpotId === spot.id
  );

  if (!anchorRoute) {
    const anchorCoords = anchorCorridor.leg.path[anchorCorridor.leg.path.length - 1] ?? hub.coordinates;
    const dKm = haversineKm(anchorCoords, spot.coordinates);
    const isWalk = dKm <= 0.45;
    const lastLeg: RouteLeg = isWalk
      ? {
          mode: 'walk',
          instruction: `Walk from ${anchorCorridor.toAnchorId.replace('hub-', '')} to ${spot.name}.`,
          routeCodeOrSign: 'Direct Walk',
          fareEstimatePhp: 0,
          durationMinutes: Math.max(3, Math.round((dKm / 4.2) * 60)),
          path: [anchorCoords, spot.coordinates],
        }
      : {
          mode: dKm <= 3.5 ? 'motorela' : 'jeepney',
          instruction: `From ${anchorCorridor.toAnchorId.replace('hub-', '')}, ride a ${
            dKm <= 3.5 ? 'motorela' : 'CDO LPTRP jeepney'
          } to ${spot.name}.`,
          routeCodeOrSign:
            dKm <= 3.5
              ? 'Poblacion Motorela'
              : inferLptrpJeepneyLabel(anchorCoords, spot.coordinates),
          fareEstimatePhp: dKm <= 3.5 ? 10 : Math.min(25, Math.max(14, Math.round(14 + (dKm - 4.0) * 2))),
          durationMinutes: Math.max(6, Math.round((dKm / 14) * 60)),
          path: [anchorCoords, spot.coordinates],
        };
    const legs: RouteLeg[] = [anchorCorridor.leg, lastLeg];
    return {
      id: `route-${hub.id}-${spot.id}`,
      fromHubId: hub.id,
      toSpotId: spot.id,
      totalFareRangePhp: formatFareRange(legs),
      totalDurationMin: legs.reduce((s, l) => s + l.durationMinutes, 0),
      commuterTip: anchorCorridor.tip ?? `Ask the driver to drop you at ${spot.name}.`,
      legs,
    };
  }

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
  const streetPath =
    snappedFirstLegPath && snappedFirstLegPath.length >= 2
      ? snappedFirstLegPath
      : [origin.coordinates, spot.coordinates];

  if (directDistKm <= 0.55) {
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
          instruction: `Walk directly from ${origin.shortLabel} toward ${spot.name}.`,
          routeCodeOrSign: 'Direct Heritage Walk',
          fareEstimatePhp: 0,
          durationMinutes: walkMin,
          path: streetPath,
        },
      ],
    };
    return applyDiscount(directWalk, fareProfile);
  }

  if (directDistKm <= 3.8) {
    const mins = Math.max(6, Math.round((directDistKm / 14) * 60));
    const isCarmenArea =
      origin.coordinates[0] < 124.641 &&
      origin.coordinates[1] > 8.468 &&
      origin.coordinates[1] < 8.49;
    const legs: RouteLeg[] = [
      {
        mode: 'motorela',
        instruction: `Board a motorela from ${origin.shortLabel} bound for ${spot.name}.`,
        routeCodeOrSign: isCarmenArea
          ? 'Carmen – Divisoria Motorela'
          : 'CDO Downtown Motorela',
        fareEstimatePhp: 10,
        durationMinutes: mins,
        path: streetPath,
      },
    ];
    return applyDiscount(
      {
        id: `route-custom-${spot.id}`,
        fromHubId: origin.id,
        toSpotId: spot.id,
        totalFareRangePhp: formatFareRange(legs),
        totalDurationMin: mins,
        commuterTip: `Board directly near ${origin.shortLabel}; tell the driver "${spot.name}" before hopping in and say "Lugar lang!" when approaching.`,
        isEstimatedFromCustomPin: true,
        legs,
      },
      fareProfile
    );
  }

  const mins = Math.max(12, Math.round((directDistKm / 17) * 60));
  const fare = Math.min(45, Math.max(14, Math.round(14 + (directDistKm - 4.0) * 2.0)));
  const lptrpSign = inferLptrpJeepneyLabel(origin.coordinates, spot.coordinates);
  const legs: RouteLeg[] = [
    {
      mode: 'jeepney',
      instruction: `Board a ${lptrpSign} from ${origin.shortLabel} toward ${spot.name}.`,
      routeCodeOrSign: lptrpSign,
      fareEstimatePhp: fare,
      durationMinutes: mins,
      path: streetPath,
    },
  ];
  return applyDiscount(
    {
      id: `route-custom-${spot.id}`,
      fromHubId: origin.id,
      toSpotId: spot.id,
      totalFareRangePhp: formatFareRange(legs),
      totalDurationMin: mins,
      commuterTip: `Route follows real Cagayan de Oro streets from ${origin.shortLabel}. Confirm the signboard with the driver before boarding.`,
      isEstimatedFromCustomPin: true,
      legs,
    },
    fareProfile
  );
}

function hasPresetCorridor(origin: OriginPoint): boolean {
  if (origin.type !== 'preset') return false;
  return (
    origin.hub.id === 'hub-cogon' ||
    origin.hub.id === 'hub-divisoria' ||
    origin.hub.id === 'hub-carmen' ||
    corridors.some((c) => c.fromHubId === origin.hub.id)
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
    const hasCuratedBaseRoute = baseRoutes.some(
      (r) => r.toSpotId === destination.spot.id
    );
    if (
      hasCuratedBaseRoute &&
      (hasPresetCorridor(origin) || origin.type === 'custom') &&
      !snappedPaths?.mainLeg
    ) {
      return resolveCommuteRoute(
        origin,
        destination.spot,
        fareProfile,
        snappedPaths?.firstLeg
      );
    }
  }

  const destMeta =
    destination.type === 'heritage'
      ? {
          id: destination.spot.id,
          name: destination.spot.name,
          subtitle: destination.spot.subtitle,
          coordinates: destination.spot.coordinates,
        }
      : destination.type === 'attraction'
        ? {
            id: destination.attraction.id,
            name: destination.attraction.name,
            subtitle: destination.attraction.subtitle,
            coordinates: destination.attraction.coordinates,
          }
        : destination.type === 'hub'
          ? {
              id: destination.hub.id,
              name: destination.hub.name,
              subtitle: destination.hub.area,
              coordinates: destination.hub.coordinates,
            }
          : {
              id: destination.id,
              name: destination.name,
              subtitle: destination.subtitle,
              coordinates: destination.coordinates,
            };

  const originCoords =
    origin.type === 'preset' ? origin.hub.coordinates : origin.coordinates;
  const originLabel =
    origin.type === 'preset' ? origin.hub.shortName : origin.shortLabel;
  const originId = origin.type === 'preset' ? origin.hub.id : origin.id;
  const destCoords = destMeta.coordinates;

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
        id: `route-${originId}-${destMeta.id}`,
        fromHubId: originId,
        toSpotId: destMeta.id,
        totalFareRangePhp: 'Free (Walk)',
        totalDurationMin: walkMin,
        commuterTip: `${destMeta.name} is within walking distance of ${originLabel}.`,
        isEstimatedFromCustomPin: true,
        legs: [
          {
            mode: 'walk',
            instruction: `Walk from ${originLabel} to ${destMeta.name} (${destMeta.subtitle}).`,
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
      : Math.max(14, Math.round(14 + (lastMileKm - 4.0) * 2.0));
    const leg2Min = isMotorela
      ? Math.max(5, Math.round((lastMileKm / 14) * 60))
      : Math.max(12, Math.round((lastMileKm / 18) * 60));

    const legs: RouteLeg[] = [
      airportCorridor.leg,
      {
        mode: isMotorela ? 'motorela' : 'jeepney',
        instruction: `From Plaza Divisoria, ride a ${
          isMotorela ? 'motorela' : 'CDO LPTRP jeepney'
        } to ${destMeta.name}.`,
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
        id: `route-${originId}-${destMeta.id}`,
        fromHubId: originId,
        toSpotId: destMeta.id,
        totalFareRangePhp: formatFareRange(legs),
        totalDurationMin: legs.reduce((s, l) => s + l.durationMinutes, 0),
        commuterTip:
          'Magnum Express vans (₱200) drop off at Limketkai/Divisoria; transfer to a motorela or jeepney to your final destination.',
        legs,
      },
      fareProfile
    );
  }

  // Case B-2: Specialized Realistic Routes for Outside-CDO & Hilltop Destinations
  if (destMeta.id === 'hub-laguindingan' && dKm > 2.0) {
    const legs: RouteLeg[] = [
      {
        mode: 'shuttle',
        instruction: `From ${originLabel} (or Limketkai / Bulua Terminal), board a Magnum Express Van or Airport Bus bound directly for Laguindingan International Airport. (No city jeepneys serve the airport.)`,
        routeCodeOrSign: 'Magnum Express / Airport Shuttle',
        fareEstimatePhp: 200,
        durationMinutes: 50,
        path: mainPath,
      },
    ];
    return applyDiscount(
      {
        id: `route-${originId}-${destMeta.id}`,
        fromHubId: originId,
        toSpotId: destMeta.id,
        totalFareRangePhp: '₱200',
        totalDurationMin: 50,
        commuterTip:
          'City jeepneys do not enter Laguindingan Airport. Magnum Express vans depart regularly from Limketkai Center and Bulua Westbound Terminal.',
        legs,
      },
      fareProfile
    );
  }

  if (destMeta.id === 'attr-divine-mercy' && dKm > 1.5) {
    const junctionCoords: LngLat = [124.5305, 8.552];
    const buluaCoords: LngLat = [124.6194, 8.5048];
    const [highwayPath, uphillPath] = splitPathAtNearest(
      mainPath,
      junctionCoords
    );
    const isAlreadyWest = originCoords[0] < 124.615;
    let legs: RouteLeg[];
    if (isAlreadyWest) {
      legs = [
        {
          mode: 'shuttle',
          instruction: `From ${originLabel}, board an El Salvador / Iligan-bound rural bus or highway van and alight at Divine Mercy Hills Junction (Brgy. Ulaliman).`,
          routeCodeOrSign: 'Westbound Bus / Van (Ulaliman)',
          fareEstimatePhp: 30,
          durationMinutes: 20,
          path: highwayPath,
        },
        {
          mode: 'walk',
          instruction:
            'From the highway junction, ride a local habal-habal (₱20–₱30) or walk uphill (~12 min) to Divine Mercy Shrine. No jeepney or e-bus climbs up to the shrine.',
          routeCodeOrSign: 'Habal-habal / Uphill Approach',
          fareEstimatePhp: 0,
          durationMinutes: 12,
          path: uphillPath,
        },
      ];
    } else {
      const [jeepneyPath, busPath] = splitPathAtNearest(
        highwayPath,
        buluaCoords,
        1,
        2
      );
      legs = [
        {
          mode: 'jeepney',
          instruction: `From ${originLabel}, ride a Bulua (R4/R5) jeepney to Bulua Westbound Terminal.`,
          routeCodeOrSign: 'Bulua (R4/R5) Jeepney',
          fareEstimatePhp: 17,
          durationMinutes: 18,
          path: jeepneyPath,
        },
        {
          mode: 'shuttle',
          instruction:
            'At Bulua Westbound Terminal, board an Iligan / El Salvador highway bus or van and ask the conductor to drop you at Divine Mercy Hills Junction (Ulaliman).',
          routeCodeOrSign: 'Westbound Bus / Van (No direct jeepney)',
          fareEstimatePhp: 35,
          durationMinutes: 25,
          path: busPath,
        },
        {
          mode: 'walk',
          instruction:
            'From the Ulaliman highway junction, take a habal-habal (₱20–₱30) or walk uphill (~12 min) to Divine Mercy Shrine. No jeepney or e-bus goes directly to the shrine.',
          routeCodeOrSign: 'Habal-habal / Uphill Walk',
          fareEstimatePhp: 0,
          durationMinutes: 12,
          path: uphillPath,
        },
      ];
    }
    return applyDiscount(
      {
        id: `route-${originId}-${destMeta.id}`,
        fromHubId: originId,
        toSpotId: destMeta.id,
        totalFareRangePhp: isAlreadyWest ? '₱30 – ₱60' : '₱52 – ₱85',
        totalDurationMin: legs.reduce((s, l) => s + l.durationMinutes, 0),
        commuterTip:
          'Important: No CDO jeepney or e-bus goes directly up to Divine Mercy Shrine. Take a westbound bus/van to Ulaliman Junction, then transfer via habal-habal or walk uphill.',
        legs,
      },
      fareProfile
    );
  }

  if (
    (destMeta.id === 'attr-amaya-view' || destMeta.id === 'attr-ultra-winds') &&
    dKm > 2.0
  ) {
    const junctionCoords: LngLat =
      destMeta.id === 'attr-amaya-view'
        ? [124.6565, 8.431]
        : [124.6455, 8.422];
    const [highwayPath, uphillPath] = splitPathAtNearest(
      mainPath,
      junctionCoords
    );
    const legs: RouteLeg[] = [
      {
        mode: 'jeepney',
        instruction: `From ${originLabel} (or Cogon Market), board an Indahag / Talakag-bound jeepney or multicab up the ridge highway and alight at the ${destMeta.name} junction.`,
        routeCodeOrSign: 'Indahag / Talakag Jeepney',
        fareEstimatePhp: 22,
        durationMinutes: 22,
        path: highwayPath,
      },
      {
        mode: 'walk',
        instruction: `From the Indahag/Pualas highway junction, transfer via local habal-habal or resort shuttle (₱30–₱50) up the steep access road to ${destMeta.name}.`,
        routeCodeOrSign: 'Habal-habal / Hilltop Transfer',
        fareEstimatePhp: 0,
        durationMinutes: 8,
        path: uphillPath,
      },
    ];
    return applyDiscount(
      {
        id: `route-${originId}-${destMeta.id}`,
        fromHubId: originId,
        toSpotId: destMeta.id,
        totalFareRangePhp: '₱52 – ₱75 (incl. transfer)',
        totalDurationMin: 30,
        commuterTip: `Standard jeepneys drop off along the Indahag highway; arrange a habal-habal or Grab/taxi at the junction for the final uphill climb to ${destMeta.name}.`,
        legs,
      },
      fareProfile
    );
  }

  if (destMeta.id === 'attr-seven-seas' && dKm > 2.0) {
    const barraJunction: LngLat = [124.6085, 8.5145];
    const [highwayPath, localPath] = splitPathAtNearest(
      mainPath,
      barraJunction
    );
    const legs: RouteLeg[] = [
      {
        mode: 'jeepney',
        instruction: `From ${originLabel} (or Cogon / Bulua), ride an Opol or Barra-bound jeepney west along the National Highway and alight at Barra Junction (Opol).`,
        routeCodeOrSign: 'Opol / Barra Jeepney',
        fareEstimatePhp: 18,
        durationMinutes: 22,
        path: highwayPath,
      },
      {
        mode: 'motorela',
        instruction:
          'From Barra highway junction, ride a local tricab or motorela (₱10) ~600m coastal-side to the Seven Seas Waterpark gate.',
        routeCodeOrSign: 'Barra Local Tricab / Motorela',
        fareEstimatePhp: 10,
        durationMinutes: 4,
        path: localPath,
      },
    ];
    return applyDiscount(
      {
        id: `route-${originId}-${destMeta.id}`,
        fromHubId: originId,
        toSpotId: destMeta.id,
        totalFareRangePhp: formatFareRange(legs),
        totalDurationMin: 26,
        commuterTip:
          'Ask the Opol/Barra jeepney driver to drop you at Barra / Seven Seas junction; tricabs wait right at the corner.',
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
        instruction: `Board a motorela from ${originLabel} toward ${destMeta.name} (${destMeta.subtitle}).`,
        routeCodeOrSign: 'CDO Downtown Motorela',
        fareEstimatePhp: 10,
        durationMinutes: mins,
        path: mainPath,
      },
    ];
    return applyDiscount(
      {
        id: `route-${originId}-${destMeta.id}`,
        fromHubId: originId,
        toSpotId: destMeta.id,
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
  const fare = Math.min(45, Math.max(14, Math.round(14 + (dKm - 4.0) * 2.0)));
  const lptrpSign = inferLptrpJeepneyLabel(originCoords, destCoords);
  const legs: RouteLeg[] = [
    {
      mode: 'jeepney',
      instruction: `Board a ${lptrpSign} from ${originLabel} bound for ${destMeta.name} (${destMeta.subtitle}).`,
      routeCodeOrSign: lptrpSign,
      fareEstimatePhp: fare,
      durationMinutes: mins,
      path: mainPath,
    },
  ];
  return applyDiscount(
    {
      id: `route-${originId}-${destMeta.id}`,
      fromHubId: originId,
      toSpotId: destMeta.id,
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

function splitPathAtNearest(
  path: LngLat[],
  target: LngLat,
  minIndex = 1,
  maxIndexOffset = 1
): [LngLat[], LngLat[]] {
  if (path.length < 3) {
    return [path, [path[path.length - 1] ?? target, target]];
  }
  const maxIdx = Math.max(minIndex, path.length - 1 - maxIndexOffset);
  let bestIdx = minIndex;
  let bestDist = Infinity;
  for (let i = minIndex; i <= maxIdx; i += 1) {
    const d = haversineKm(path[i], target);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = i;
    }
  }
  return [path.slice(0, bestIdx + 1), path.slice(bestIdx)];
}

export async function snapDestinationRouteToRoad(
  origin: OriginPoint,
  destination: DestinationPoint,
  signal?: AbortSignal
): Promise<{ firstLeg?: LngLat[] | null; mainLeg?: LngLat[] | null }> {
  const originCoords =
    origin.type === 'preset' ? origin.hub.coordinates : origin.coordinates;

  if (destination.type === 'heritage') {
    const hasCuratedBaseRoute = baseRoutes.some(
      (r) => r.toSpotId === destination.spot.id
    );
    if (hasPresetCorridor(origin) && hasCuratedBaseRoute) return {};
    if (!hasCuratedBaseRoute || (origin.type === 'preset' && !hasPresetCorridor(origin))) {
      const from =
        origin.type === 'preset' && origin.hub.id === 'hub-laguindingan'
          ? ([124.6458, 8.4776] as LngLat)
          : originCoords;
      const mainLeg = await fetchOsrmRoadPath(from, destination.spot.coordinates, signal);
      return { mainLeg };
    }
    const firstLeg = await fetchOsrmRoadPath(
      originCoords,
      destination.spot.coordinates,
      signal
    );
    return { firstLeg };
  }

  const destCoords =
    destination.type === 'attraction'
      ? destination.attraction.coordinates
      : destination.type === 'hub'
        ? destination.hub.coordinates
        : destination.coordinates;

  // Arbitrary searched CDO place, commercial attraction, or hub/mall/market/port
  const from =
    origin.type === 'preset' && origin.hub.id === 'hub-laguindingan'
      ? ([124.6458, 8.4776] as LngLat)
      : originCoords;
  const mainLeg = await fetchOsrmRoadPath(from, destCoords, signal);
  return { mainLeg };
}
