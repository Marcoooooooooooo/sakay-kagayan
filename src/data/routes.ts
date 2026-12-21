import type { CommuteRoute } from '../types';

export const routes: CommuteRoute[] = [
  // =========================================================================
  // FROM HUB: COGON PUBLIC MARKET (hub-cogon)
  // =========================================================================
  {
    id: 'route-cogon-city-museum',
    fromHubId: 'hub-cogon',
    toSpotId: 'spot-city-museum',
    totalFareRangePhp: '₱10 – ₱14',
    totalDurationMin: 8,
    commuterTip:
      'Tell the motorela driver "Water Tower" or "City Museum" before boarding; exact ₱10 coins speed up drop-off at Fernandez St.',
    legs: [
      {
        mode: 'motorela',
        instruction:
          'Board a motorela at Cogon along J.R. Borja Ave. heading west toward Divisoria, turning down Pabayo St. and Fernandez St.',
        routeCodeOrSign: 'Cogon – Gaston / Divisoria',
        fareEstimatePhp: 10,
        durationMinutes: 7,
        path: [[124.64572,8.47763],[124.64565,8.47738],[124.64245,8.47819],[124.64194,8.4767],[124.64178,8.47637],[124.64148,8.47613],[124.63781,8.47659],[124.63783,8.47326],[124.63776,8.47302],[124.63758,8.47292],[124.636,8.47304],[124.63401,8.47287],[124.63327,8.47296],[124.6323,8.47342],[124.6311,8.47424],[124.63073,8.47427],[124.63028,8.47354],[124.63039,8.47285],[124.62939,8.47219],[124.62887,8.47116],[124.62859,8.46999],[124.62705,8.46828],[124.62631,8.46643],[124.62492,8.46407],[124.62493,8.46341],[124.62565,8.4608],[124.62562,8.45995],[124.62338,8.4527],[124.61928,8.43523],[124.61893,8.43447],[124.61693,8.43262],[124.61659,8.43211],[124.61661,8.43123],[124.61734,8.42987],[124.61711,8.42829],[124.61546,8.42583],[124.61321,8.41984],[124.61339,8.41791],[124.61184,8.41099],[124.61198,8.41043],[124.61276,8.40908],[124.61272,8.40819],[124.61242,8.40659],[124.61099,8.40374],[124.61109,8.39963],[124.61175,8.39901],[124.61195,8.39859],[124.6115,8.3974],[124.61183,8.39647],[124.61156,8.3959],[124.61148,8.39395],[124.61104,8.39233],[124.61033,8.39085],[124.60995,8.38892],[124.61,8.38614],[124.60943,8.3836],[124.60977,8.38089],[124.61007,8.38037],[124.61012,8.37982],[124.61005,8.37937],[124.60965,8.37884]],
      },
      {
        mode: 'walk',
        instruction:
          'Walk a few steps north onto J. Rizal St. to the Old Water Tower entrance.',
        routeCodeOrSign: 'Fernandez St. → J. Rizal St.',
        fareEstimatePhp: 0,
        durationMinutes: 1,
        path: [
          [124.64257, 8.47486],
          [124.64258, 8.47500],
          [124.6426, 8.4750],
        ],
      },
    ],
  },
  {
    id: 'route-cogon-gaston-park',
    fromHubId: 'hub-cogon',
    toSpotId: 'spot-gaston-park',
    totalFareRangePhp: '₱10 – ₱14',
    totalDurationMin: 9,
    commuterTip:
      'Ask for "Gaston Park" when flagging a motorela at Cogon; most Divisoria-bound units pass straight through Capistrano St.',
    legs: [
      {
        mode: 'motorela',
        instruction:
          'Ride a motorela from J.R. Borja Ave. via Pabayo St., turning west along Tirso Neri St. and south down Gen. Capistrano St. to Gaston Circle.',
        routeCodeOrSign: 'Cogon – Gaston Park',
        fareEstimatePhp: 10,
        durationMinutes: 8,
        path: [[124.65145,8.47699],[124.64864,8.4776],[124.64538,8.47883],[124.64513,8.47751],[124.64245,8.47819],[124.6416,8.47551],[124.64181,8.47582]],
      },
      {
        mode: 'walk',
        instruction: 'Cross the plaza walkway into the center of Gaston Park.',
        routeCodeOrSign: 'Gaston Circle',
        fareEstimatePhp: 0,
        durationMinutes: 1,
        path: [
          [124.64181, 8.47582],
          [124.6421, 8.4755],
        ],
      },
    ],
  },
  {
    id: 'route-cogon-cathedral',
    fromHubId: 'hub-cogon',
    toSpotId: 'spot-cathedral',
    totalFareRangePhp: '₱10 – ₱14',
    totalDurationMin: 9,
    commuterTip:
      'Simply say "Cathedral" or "Simbahan" to the driver; Sunday mornings see frequent motorelas queuing along Fernandez St.',
    legs: [
      {
        mode: 'motorela',
        instruction:
          'Take a motorela from Cogon Market along J.R. Borja Ave., Pabayo St., and M. Clemente Fernandez St. toward Gaston Circle.',
        routeCodeOrSign: 'Cogon – Cathedral / Gaston',
        fareEstimatePhp: 10,
        durationMinutes: 8,
        path: [[124.65145,8.47699],[124.64864,8.4776],[124.64538,8.47883],[124.6446,8.4748],[124.64235,8.47487],[124.64177,8.47506]],
      },
      {
        mode: 'walk',
        instruction:
          'Step off at the corner of Fernandez St. and walk into the Cathedral courtyard.',
        routeCodeOrSign: 'Cathedral Plaza',
        fareEstimatePhp: 0,
        durationMinutes: 1,
        path: [
          [124.64198, 8.47493],
          [124.64177, 8.47506],
          [124.6417, 8.4750],
        ],
      },
    ],
  },
  {
    id: 'route-cogon-museo-de-oro',
    fromHubId: 'hub-cogon',
    toSpotId: 'spot-museo-de-oro',
    totalFareRangePhp: '₱10 – ₱14',
    totalDurationMin: 8,
    commuterTip:
      'Tell the driver "XU" or "Xavier University" and disembark at the main Corrales Ave. gate; bring a valid ID for campus visitor log-in.',
    legs: [
      {
        mode: 'motorela',
        instruction:
          'Board a motorela along J.R. Borja Ave. heading to Pabayo St., turning onto Toribio Chaves St. and Corrales Ave. outside Xavier University.',
        routeCodeOrSign: 'Cogon – XU / Corrales',
        fareEstimatePhp: 10,
        durationMinutes: 6,
        path: [[124.65145,8.47699],[124.64864,8.4776],[124.64538,8.47883],[124.64496,8.47664],[124.64586,8.47638],[124.64593,8.47669],[124.64632,8.47659],[124.64618,8.476],[124.64602,8.47599]],
      },
      {
        mode: 'walk',
        instruction:
          'Enter the Xavier University main gate and follow the campus pathway to Museo de Oro.',
        routeCodeOrSign: 'XU Campus Walk',
        fareEstimatePhp: 0,
        durationMinutes: 2,
        path: [
          [124.64618, 8.47600],
          [124.64613, 8.47596],
          [124.6460, 8.4759],
        ],
      },
    ],
  },
  {
    id: 'route-cogon-three-cultures',
    fromHubId: 'hub-cogon',
    toSpotId: 'spot-three-cultures',
    totalFareRangePhp: '₱10 – ₱14',
    totalDurationMin: 12,
    commuterTip:
      'Look for "Capitol Univ." or "Puntod / Pier" signboards along Osmeña St.; ask the driver to drop you at the main Capitol University gate.',
    legs: [
      {
        mode: 'jeepney',
        instruction:
          'Catch a northbound jeepney or multicab at Cogon along Sergio Osmeña St. crossing C.M. Recto Ave. onto Corrales Extension.',
        routeCodeOrSign: 'Macabalan (R1) / Puntod – Cogon',
        fareEstimatePhp: 13,
        durationMinutes: 10,
        path: [[124.65145,8.47699],[124.65225,8.47689],[124.65253,8.47942],[124.65365,8.48534],[124.65051,8.48601],[124.65266,8.49033],[124.65153,8.49088],[124.6513,8.49038]],
      },
      {
        mode: 'walk',
        instruction:
          'Walk onto the Capitol University campus along Bacullio St. to the Museum of Three Cultures.',
        routeCodeOrSign: 'Capitol Univ. Campus',
        fareEstimatePhp: 0,
        durationMinutes: 2,
        path: [
          [124.65152, 8.49088],
          [124.65130, 8.49038],
          [124.6515, 8.4900],
        ],
      },
    ],
  },
  {
    id: 'route-cogon-macahambus',
    fromHubId: 'hub-cogon',
    toSpotId: 'spot-macahambus',
    totalFareRangePhp: '₱25 – ₱35',
    totalDurationMin: 38,
    commuterTip:
      'Board a jeepney marked "Lumbia" at Cogon terminal and tell the driver "Macahambus Cave" so they stop at the Cagayan de Oro–Bukidnon Rd. trailhead.',
    legs: [
      {
        mode: 'jeepney',
        instruction:
          'Ride a Cogon–Lumbia jeepney crossing Ysalina Bridge, heading south up Vamenta Blvd. and Masterson Ave. toward Brgy. Bayanga.',
        routeCodeOrSign: 'Lumbia (R1) – Cogon Jeepney',
        fareEstimatePhp: 30,
        durationMinutes: 34,
        path: [[124.65145,8.47699],[124.64864,8.4776],[124.64538,8.47883],[124.64513,8.47751],[124.64245,8.47819],[124.64194,8.4767],[124.64178,8.47637],[124.64148,8.47613],[124.63781,8.47659],[124.63783,8.47326],[124.63776,8.47302],[124.63758,8.47292],[124.636,8.47304],[124.63401,8.47287],[124.63327,8.47296],[124.6323,8.47342],[124.6311,8.47424],[124.63073,8.47427],[124.63028,8.47354],[124.63039,8.47285],[124.62939,8.47219],[124.62887,8.47116],[124.62859,8.46999],[124.62705,8.46828],[124.62631,8.46643],[124.62492,8.46407],[124.62493,8.46341],[124.62565,8.4608],[124.62562,8.45995],[124.62338,8.4527],[124.61928,8.43523],[124.61893,8.43447],[124.61693,8.43262],[124.61659,8.43211],[124.61661,8.43123],[124.61734,8.42987],[124.61711,8.42829],[124.61546,8.42583],[124.61321,8.41984],[124.61339,8.41791],[124.61184,8.41099],[124.61198,8.41043],[124.61276,8.40908],[124.61272,8.40819],[124.61242,8.40659],[124.61099,8.40374],[124.61109,8.39963],[124.61175,8.39901],[124.61195,8.39859],[124.6115,8.3974],[124.61183,8.39647],[124.61156,8.3959],[124.61148,8.39395],[124.61104,8.39233],[124.61033,8.39085],[124.60995,8.38892],[124.61,8.38614],[124.60943,8.3836],[124.60977,8.38089],[124.61007,8.38037],[124.61012,8.37982],[124.61005,8.37937],[124.60965,8.37884]],
      },
      {
        mode: 'walk',
        instruction:
          'Follow the shaded heritage footpath from the highway entrance down to Macahambus Cave & Gorge.',
        routeCodeOrSign: 'Macahambus Park Trail',
        fareEstimatePhp: 0,
        durationMinutes: 4,
        path: [
          [124.61012, 8.37982],
          [124.60964, 8.37884],
          [124.6098, 8.3788],
        ],
      },
    ],
  },

  // =========================================================================
  // FROM HUB: PLAZA DIVISORIA (hub-divisoria)
  // =========================================================================
  {
    id: 'route-divisoria-city-museum',
    fromHubId: 'hub-divisoria',
    toSpotId: 'spot-city-museum',
    totalFareRangePhp: '₱10',
    totalDurationMin: 5,
    commuterTip:
      'Flag any southbound motorela along Pabayo St. and ask for "Water Tower"; on cool mornings it is also an easy 6-minute walk.',
    legs: [
      {
        mode: 'motorela',
        instruction:
          'Board a motorela at Plaza Divisoria turning south onto Pabayo St. and west along M. Clemente Fernandez St.',
        routeCodeOrSign: 'Divisoria – Water Tower',
        fareEstimatePhp: 10,
        durationMinutes: 4,
        path: [[124.64572,8.47763],[124.64565,8.47738],[124.64513,8.47751],[124.6446,8.4748],[124.64257,8.47486],[124.64258,8.475]],
      },
      {
        mode: 'walk',
        instruction:
          'Walk a few steps north onto J. Rizal St. to the City Museum entrance.',
        routeCodeOrSign: 'Fernandez St. → J. Rizal St.',
        fareEstimatePhp: 0,
        durationMinutes: 1,
        path: [
          [124.64257, 8.47486],
          [124.64258, 8.47500],
          [124.6426, 8.4750],
        ],
      },
    ],
  },
  {
    id: 'route-divisoria-gaston-park',
    fromHubId: 'hub-divisoria',
    toSpotId: 'spot-gaston-park',
    totalFareRangePhp: '₱10',
    totalDurationMin: 5,
    commuterTip:
      'Tell the driver "Gaston Park" before boarding on Tirso Neri St.; keep ₱10 ready for quick disembarking.',
    legs: [
      {
        mode: 'motorela',
        instruction:
          'Hop on a motorela heading west on Tirso Neri St. and turning south onto Gen. Capistrano St. straight to Gaston Circle.',
        routeCodeOrSign: 'Divisoria – Gaston Park',
        fareEstimatePhp: 10,
        durationMinutes: 4,
        path: [[124.64572,8.47763],[124.64565,8.47738],[124.64245,8.47819],[124.6416,8.47551],[124.64181,8.47582]],
      },
      {
        mode: 'walk',
        instruction: 'Step across Gaston Circle into the shaded park grounds.',
        routeCodeOrSign: 'Gaston Circle',
        fareEstimatePhp: 0,
        durationMinutes: 1,
        path: [
          [124.64181, 8.47582],
          [124.6421, 8.4755],
        ],
      },
    ],
  },
  {
    id: 'route-divisoria-cathedral',
    fromHubId: 'hub-divisoria',
    toSpotId: 'spot-cathedral',
    totalFareRangePhp: 'Free (Walk)',
    totalDurationMin: 9,
    commuterTip:
      'Walk shaded sidewalks along Tirso Neri St. and Gen. Capistrano St.; during midday heat or rain, any Gaston-bound motorela takes this stretch for ₱10.',
    legs: [
      {
        mode: 'walk',
        instruction:
          'Walk west from Plaza Divisoria along Tirso Neri St., then turn south down Gen. Capistrano St. past Gaston Park to St. Augustine Cathedral.',
        routeCodeOrSign: 'Divisoria – Cathedral Heritage Walk',
        fareEstimatePhp: 0,
        durationMinutes: 9,
        path: [[124.64572,8.47763],[124.64565,8.47738],[124.64245,8.47819],[124.64161,8.47566],[124.64162,8.4753],[124.64177,8.47506]],
      },
    ],
  },
  {
    id: 'route-divisoria-museo-de-oro',
    fromHubId: 'hub-divisoria',
    toSpotId: 'spot-museo-de-oro',
    totalFareRangePhp: 'Free (Walk)',
    totalDurationMin: 5,
    commuterTip:
      'It is faster to walk from Divisoria to Xavier University than to ride; bring a valid ID for the university security desk.',
    legs: [
      {
        mode: 'walk',
        instruction:
          'Walk south on Pabayo St., turn east on Toribio Chaves St., and enter Xavier University via Corrales Ave. to Museo de Oro.',
        routeCodeOrSign: 'Divisoria – Corrales Ave. Walk',
        fareEstimatePhp: 0,
        durationMinutes: 5,
        path: [[124.64572,8.47763],[124.64565,8.47738],[124.64513,8.47751],[124.64496,8.47664],[124.64586,8.47638],[124.64593,8.47669],[124.64632,8.47659],[124.64618,8.476],[124.64602,8.47599]],
      },
    ],
  },
  {
    id: 'route-divisoria-three-cultures',
    fromHubId: 'hub-divisoria',
    toSpotId: 'spot-three-cultures',
    totalFareRangePhp: '₱10 – ₱14',
    totalDurationMin: 11,
    commuterTip:
      'Flag a northbound motorela along Velez St. heading to Macabalan or Capitol University; tell the driver "Capitol Univ." before boarding.',
    legs: [
      {
        mode: 'motorela',
        instruction:
          'Board a northbound motorela from Tirso Neri St. turning up Don Apolinar Velez St. and Julio Pacana St. to Capitol University.',
        routeCodeOrSign: 'Macabalan (R5) / Divisoria – Capitol Univ.',
        fareEstimatePhp: 10,
        durationMinutes: 9,
        path: [[124.64572,8.47763],[124.64565,8.47738],[124.64419,8.47775],[124.64524,8.48143],[124.65101,8.4911],[124.65153,8.49088],[124.6513,8.49038]],
      },
      {
        mode: 'walk',
        instruction:
          'Walk onto the Capitol University campus via Bacullio St. to the Museum of Three Cultures.',
        routeCodeOrSign: 'Capitol Univ. Campus',
        fareEstimatePhp: 0,
        durationMinutes: 2,
        path: [
          [124.65152, 8.49088],
          [124.65130, 8.49038],
          [124.6515, 8.4900],
        ],
      },
    ],
  },
  {
    id: 'route-divisoria-macahambus',
    fromHubId: 'hub-divisoria',
    toSpotId: 'spot-macahambus',
    totalFareRangePhp: '₱35 – ₱45',
    totalDurationMin: 42,
    commuterTip:
      'Take a quick motorela across Ysalina Bridge to Carmen Market, then transfer to a jeepney with a "Lumbia" signboard.',
    legs: [
      {
        mode: 'motorela',
        instruction:
          'Ride a motorela west from Divisoria across Ysalina Bridge via J.V. Seriña St. to the Carmen Market / Vamenta Blvd. transfer point.',
        routeCodeOrSign: 'Divisoria – Carmen Market',
        fareEstimatePhp: 10,
        durationMinutes: 7,
        path: [
          [124.64572, 8.47763],
          [124.64245, 8.47819],
          [124.64148, 8.47613],
          [124.63781, 8.47659],
          [124.63758, 8.47292],
          [124.63327, 8.47296],
        ],
      },
      {
        mode: 'jeepney',
        instruction:
          'Transfer to a Lumbia-bound jeepney along Vamenta Blvd. and Masterson Ave., continuing south to the Macahambus Cave road turnoff.',
        routeCodeOrSign: 'Lumbia (R2) – Carmen Jeepney',
        fareEstimatePhp: 30,
        durationMinutes: 31,
        path: [
          [124.63327, 8.47296],
          [124.63073, 8.47427],
          [124.62492, 8.46407],
          [124.62562, 8.45995],
          [124.61928, 8.43523],
          [124.61659, 8.43211],
          [124.61716, 8.42849],
          [124.61546, 8.42583],
          [124.61321, 8.41984],
          [124.61339, 8.41791],
          [124.61184, 8.41099],
          [124.61272, 8.40819],
          [124.61099, 8.40374],
          [124.61109, 8.39963],
          [124.61195, 8.39859],
          [124.61148, 8.39395],
          [124.60995, 8.38892],
          [124.60943, 8.38360],
          [124.61012, 8.37982],
        ],
      },
      {
        mode: 'walk',
        instruction:
          'Walk down the Macahambus Heritage Park trail from the highway to the cave and gorge overlook.',
        routeCodeOrSign: 'Macahambus Park Trail',
        fareEstimatePhp: 0,
        durationMinutes: 4,
        path: [
          [124.61012, 8.37982],
          [124.60964, 8.37884],
          [124.6098, 8.3788],
        ],
      },
    ],
  },
];
