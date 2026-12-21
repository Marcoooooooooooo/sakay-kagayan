import type { RouteLeg } from '../types';

export interface CorridorSegment {
  id: string;
  fromHubId: string;
  toAnchorId: string; // Either a hub id or a direct spot id
  leg: RouteLeg;
  tip?: string;
}

export const corridors: CorridorSegment[] = [
  {
    "id": "cor-sm-downtown-cogon",
    "fromHubId": "hub-sm-downtown",
    "toAnchorId": "hub-cogon",
    "leg": {
      "mode": "motorela",
      "instruction": "Board a Cogon-bound motorela outside SM CDO Downtown Premier along Osmeña St. to Cogon Public Market.",
      "routeCodeOrSign": "SM Downtown – Cogon",
      "fareEstimatePhp": 10,
      "durationMinutes": 5,
      "path": [
        [
          124.6544,
          8.48402
        ],
        [
          124.65344,
          8.48422
        ],
        [
          124.65244,
          8.47881
        ],
        [
          124.65059,
          8.47893
        ],
        [
          124.65006,
          8.47718
        ],
        [
          124.65145,
          8.47699
        ]
      ]
    }
  },
  {
    "id": "cor-sm-downtown-divisoria",
    "fromHubId": "hub-sm-downtown",
    "toAnchorId": "hub-divisoria",
    "leg": {
      "mode": "motorela",
      "instruction": "Flag a Divisoria-bound motorela along C.M. Recto Ave. or Corrales Ave. down to Plaza Divisoria.",
      "routeCodeOrSign": "SM Downtown – Divisoria",
      "fareEstimatePhp": 10,
      "durationMinutes": 6,
      "path": [
        [
          124.6544,
          8.48402
        ],
        [
          124.65344,
          8.48422
        ],
        [
          124.65313,
          8.48259
        ],
        [
          124.64932,
          8.48314
        ],
        [
          124.64643,
          8.4785
        ],
        [
          124.64606,
          8.47729
        ],
        [
          124.64565,
          8.47738
        ],
        [
          124.64572,
          8.47763
        ]
      ]
    }
  },
  {
    "id": "cor-sm-downtown-three-cultures",
    "fromHubId": "hub-sm-downtown",
    "toAnchorId": "spot-three-cultures",
    "tip": "Walk to the C.M. Recto corner or hop on any northbound Corrales Ext. motorela/multicab for ₱10.",
    "leg": {
      "mode": "motorela",
      "instruction": "Take a short northbound motorela from C.M. Recto Ave. onto Corrales Extension straight to Capitol University.",
      "routeCodeOrSign": "C.M. Recto – Capitol Univ.",
      "fareEstimatePhp": 10,
      "durationMinutes": 5,
      "path": [
        [
          124.6544,
          8.48402
        ],
        [
          124.65344,
          8.48422
        ],
        [
          124.65365,
          8.48534
        ],
        [
          124.65051,
          8.48601
        ],
        [
          124.65266,
          8.49033
        ],
        [
          124.65153,
          8.49088
        ],
        [
          124.6513,
          8.49038
        ]
      ]
    }
  },
  {
    "id": "cor-sm-uptown-divisoria",
    "fromHubId": "hub-sm-uptown",
    "toAnchorId": "hub-divisoria",
    "leg": {
      "mode": "jeepney",
      "instruction": "Board a Carmen (R3) / Uptown jeepney along Masterson Ave. outside SM City Uptown, heading down to Carmen and Plaza Divisoria.",
      "routeCodeOrSign": "Carmen (R3) / Uptown – Divisoria",
      "fareEstimatePhp": 15,
      "durationMinutes": 16,
      "path": [
        [
          124.62246,
          8.45601
        ],
        [
          124.62274,
          8.45716
        ],
        [
          124.62462,
          8.45677
        ],
        [
          124.62558,
          8.4598
        ],
        [
          124.62568,
          8.46045
        ],
        [
          124.62493,
          8.46341
        ],
        [
          124.62492,
          8.46407
        ],
        [
          124.62631,
          8.46643
        ],
        [
          124.62705,
          8.46828
        ],
        [
          124.62859,
          8.46999
        ],
        [
          124.62887,
          8.47116
        ],
        [
          124.62939,
          8.47219
        ],
        [
          124.63039,
          8.47285
        ],
        [
          124.63028,
          8.47354
        ],
        [
          124.63067,
          8.47423
        ],
        [
          124.6311,
          8.47424
        ],
        [
          124.6323,
          8.47342
        ],
        [
          124.63327,
          8.47296
        ],
        [
          124.63401,
          8.47287
        ],
        [
          124.636,
          8.47304
        ],
        [
          124.63758,
          8.47292
        ],
        [
          124.63776,
          8.47302
        ],
        [
          124.63783,
          8.47326
        ],
        [
          124.63781,
          8.47659
        ],
        [
          124.64178,
          8.47601
        ],
        [
          124.64238,
          8.47797
        ],
        [
          124.646,
          8.47699
        ],
        [
          124.64606,
          8.47729
        ],
        [
          124.64565,
          8.47738
        ],
        [
          124.64572,
          8.47763
        ]
      ]
    }
  },
  {
    "id": "cor-sm-uptown-macahambus",
    "fromHubId": "hub-sm-uptown",
    "toAnchorId": "spot-macahambus",
    "tip": "Flag any southbound Lumbia (R1/R2) jeepney along Masterson Ave. outside SM Uptown and ask to be dropped at Macahambus Cave.",
    "leg": {
      "mode": "jeepney",
      "instruction": "Ride a southbound Lumbia (R1/R2) jeepney along Masterson Ave. and Cagayan de Oro–Bukidnon Rd. to the Macahambus Cave turnoff.",
      "routeCodeOrSign": "Lumbia (R1/R2) – Uptown Jeepney",
      "fareEstimatePhp": 20,
      "durationMinutes": 22,
      "path": [
        [
          124.62246,
          8.45601
        ],
        [
          124.62274,
          8.45716
        ],
        [
          124.62462,
          8.45677
        ],
        [
          124.62315,
          8.4518
        ],
        [
          124.61928,
          8.43523
        ],
        [
          124.61893,
          8.43447
        ],
        [
          124.61693,
          8.43262
        ],
        [
          124.61659,
          8.43211
        ],
        [
          124.61661,
          8.43123
        ],
        [
          124.61734,
          8.42987
        ],
        [
          124.61711,
          8.42829
        ],
        [
          124.61546,
          8.42583
        ],
        [
          124.61321,
          8.41984
        ],
        [
          124.61339,
          8.41791
        ],
        [
          124.61184,
          8.41099
        ],
        [
          124.61198,
          8.41043
        ],
        [
          124.61276,
          8.40908
        ],
        [
          124.61272,
          8.40819
        ],
        [
          124.61242,
          8.40659
        ],
        [
          124.61099,
          8.40374
        ],
        [
          124.61109,
          8.39963
        ],
        [
          124.61175,
          8.39901
        ],
        [
          124.61195,
          8.39859
        ],
        [
          124.6115,
          8.3974
        ],
        [
          124.61183,
          8.39647
        ],
        [
          124.61156,
          8.3959
        ],
        [
          124.61148,
          8.39395
        ],
        [
          124.61104,
          8.39233
        ],
        [
          124.61033,
          8.39085
        ],
        [
          124.60995,
          8.38892
        ],
        [
          124.61,
          8.38614
        ],
        [
          124.60943,
          8.3836
        ],
        [
          124.60977,
          8.38089
        ],
        [
          124.61007,
          8.38037
        ],
        [
          124.61012,
          8.37982
        ],
        [
          124.61005,
          8.37937
        ],
        [
          124.60965,
          8.37884
        ]
      ]
    }
  },
  {
    "id": "cor-ayala-centrio-divisoria",
    "fromHubId": "hub-ayala-centrio",
    "toAnchorId": "hub-divisoria",
    "leg": {
      "mode": "motorela",
      "instruction": "Board a southbound motorela along Corrales Ave. outside Ayala Centrio Mall heading to Plaza Divisoria.",
      "routeCodeOrSign": "Centrio – Divisoria",
      "fareEstimatePhp": 10,
      "durationMinutes": 6,
      "path": [
        [
          124.65035,
          8.4849
        ],
        [
          124.6503,
          8.48536
        ],
        [
          124.65051,
          8.48601
        ],
        [
          124.64933,
          8.48621
        ],
        [
          124.65048,
          8.48589
        ],
        [
          124.64987,
          8.48405
        ],
        [
          124.64643,
          8.4785
        ],
        [
          124.64606,
          8.47729
        ],
        [
          124.64565,
          8.47738
        ],
        [
          124.64572,
          8.47763
        ]
      ]
    }
  },
  {
    "id": "cor-ayala-centrio-museo-de-oro",
    "fromHubId": "hub-ayala-centrio",
    "toAnchorId": "spot-museo-de-oro",
    "tip": "Ask the driver for \"Xavier University / XU Gate\"; bring a valid ID for the campus visitor log-in.",
    "leg": {
      "mode": "motorela",
      "instruction": "Take a southbound motorela straight down Corrales Ave. from Ayala Centrio to the Xavier University main gate.",
      "routeCodeOrSign": "Corrales – Xavier Univ.",
      "fareEstimatePhp": 10,
      "durationMinutes": 7,
      "path": [
        [
          124.65035,
          8.4849
        ],
        [
          124.6503,
          8.48536
        ],
        [
          124.65051,
          8.48601
        ],
        [
          124.6483,
          8.48651
        ],
        [
          124.64524,
          8.48143
        ],
        [
          124.64438,
          8.47867
        ],
        [
          124.64529,
          8.47837
        ],
        [
          124.64496,
          8.47664
        ],
        [
          124.64586,
          8.47638
        ],
        [
          124.64593,
          8.47669
        ],
        [
          124.64632,
          8.47659
        ],
        [
          124.64618,
          8.476
        ],
        [
          124.64602,
          8.47599
        ]
      ]
    }
  },
  {
    "id": "cor-ayala-centrio-three-cultures",
    "fromHubId": "hub-ayala-centrio",
    "toAnchorId": "spot-three-cultures",
    "tip": "Capitol University is just 850m north along Corrales Ext.—an easy walk or a ₱10 motorela hop.",
    "leg": {
      "mode": "walk",
      "instruction": "Cross C.M. Recto Ave. and walk north along Corrales Extension directly to Capitol University.",
      "routeCodeOrSign": "Corrales Ext. Walk",
      "fareEstimatePhp": 0,
      "durationMinutes": 10,
      "path": [
        [
          124.65035,
          8.4849
        ],
        [
          124.6503,
          8.48536
        ],
        [
          124.65073,
          8.48656
        ],
        [
          124.65266,
          8.49033
        ],
        [
          124.65153,
          8.49088
        ],
        [
          124.6513,
          8.49038
        ]
      ]
    }
  },
  {
    "id": "cor-limketkai-cogon",
    "fromHubId": "hub-limketkai",
    "toAnchorId": "hub-cogon",
    "leg": {
      "mode": "motorela",
      "instruction": "Board a Cogon-bound motorela outside Limketkai Center along Limketkai Dr. and J.R. Borja Ave. to Cogon Market.",
      "routeCodeOrSign": "Limketkai – Cogon",
      "fareEstimatePhp": 10,
      "durationMinutes": 5,
      "path": [
        [
          124.65711,
          8.48129
        ],
        [
          124.65716,
          8.48044
        ],
        [
          124.65636,
          8.47999
        ],
        [
          124.65609,
          8.47964
        ],
        [
          124.65586,
          8.47908
        ],
        [
          124.65578,
          8.4782
        ],
        [
          124.65373,
          8.47865
        ],
        [
          124.65351,
          8.47677
        ],
        [
          124.65145,
          8.47699
        ]
      ]
    }
  },
  {
    "id": "cor-gaisano-city-divisoria",
    "fromHubId": "hub-gaisano-city",
    "toAnchorId": "hub-divisoria",
    "leg": {
      "mode": "motorela",
      "instruction": "Flag a Divisoria-bound motorela outside Gaisano City Mall along C.M. Recto Ave. / Corrales Ave.",
      "routeCodeOrSign": "Gaisano City – Divisoria",
      "fareEstimatePhp": 10,
      "durationMinutes": 6,
      "path": [
        [
          124.65109,
          8.48593
        ],
        [
          124.64933,
          8.48621
        ],
        [
          124.65048,
          8.48589
        ],
        [
          124.64987,
          8.48405
        ],
        [
          124.64643,
          8.4785
        ],
        [
          124.64606,
          8.47729
        ],
        [
          124.64565,
          8.47738
        ],
        [
          124.64572,
          8.47763
        ]
      ]
    }
  },
  {
    "id": "cor-gaisano-city-three-cultures",
    "fromHubId": "hub-gaisano-city",
    "toAnchorId": "spot-three-cultures",
    "tip": "Capitol University is right behind Gaisano City along Corrales Ext.—a quick 8-minute walk or ₱10 motorela hop.",
    "leg": {
      "mode": "walk",
      "instruction": "Walk north from Gaisano City Mall along Corrales Extension to Capitol University.",
      "routeCodeOrSign": "Corrales Ext. Walk",
      "fareEstimatePhp": 0,
      "durationMinutes": 8,
      "path": [
        [
          124.65109,
          8.48593
        ],
        [
          124.65051,
          8.48601
        ],
        [
          124.65266,
          8.49033
        ],
        [
          124.65153,
          8.49088
        ],
        [
          124.6513,
          8.49038
        ]
      ]
    }
  },
  {
    "id": "cor-gaisano-carmen-divisoria",
    "fromHubId": "hub-gaisano-carmen",
    "toAnchorId": "hub-divisoria",
    "leg": {
      "mode": "motorela",
      "instruction": "Board an eastbound motorela outside Gaisano Carmen crossing Ysalina Bridge into Plaza Divisoria.",
      "routeCodeOrSign": "Carmen – Divisoria",
      "fareEstimatePhp": 10,
      "durationMinutes": 7,
      "path": [
        [
          124.63584,
          8.47967
        ],
        [
          124.63579,
          8.4794
        ],
        [
          124.63784,
          8.47919
        ],
        [
          124.63781,
          8.47659
        ],
        [
          124.64178,
          8.47601
        ],
        [
          124.64238,
          8.47797
        ],
        [
          124.646,
          8.47699
        ],
        [
          124.64606,
          8.47729
        ],
        [
          124.64565,
          8.47738
        ],
        [
          124.64572,
          8.47763
        ]
      ]
    }
  },
  {
    "id": "cor-gaisano-carmen-gaston",
    "fromHubId": "hub-gaisano-carmen",
    "toAnchorId": "spot-gaston-park",
    "tip": "Any Carmen–Divisoria motorela crosses Ysalina Bridge right beside Gaston Park and the Cathedral; just say \"Gaston Park\".",
    "leg": {
      "mode": "motorela",
      "instruction": "Ride a motorela from Gaisano Carmen across Ysalina Bridge and disembark right at Gaston Park.",
      "routeCodeOrSign": "Carmen – Gaston / Cathedral",
      "fareEstimatePhp": 10,
      "durationMinutes": 5,
      "path": [
        [
          124.63584,
          8.47967
        ],
        [
          124.63579,
          8.4794
        ],
        [
          124.63784,
          8.47919
        ],
        [
          124.63781,
          8.47659
        ],
        [
          124.64133,
          8.47612
        ],
        [
          124.64165,
          8.47591
        ],
        [
          124.6416,
          8.47551
        ],
        [
          124.64181,
          8.47582
        ]
      ]
    }
  },
  {
    "id": "cor-gaisano-carmen-macahambus",
    "fromHubId": "hub-gaisano-carmen",
    "toAnchorId": "spot-macahambus",
    "tip": "Walk two blocks south to Carmen Market / Vamenta Blvd. to catch any Lumbia (R2/R3) jeepney.",
    "leg": {
      "mode": "jeepney",
      "instruction": "Board a Lumbia (R2/R3) jeepney from Carmen Market along Vamenta Blvd. and Masterson Ave. to the Macahambus Cave turnoff.",
      "routeCodeOrSign": "Lumbia (R2) – Carmen Jeepney",
      "fareEstimatePhp": 28,
      "durationMinutes": 30,
      "path": [
        [
          124.63584,
          8.47967
        ],
        [
          124.63579,
          8.4794
        ],
        [
          124.63784,
          8.47919
        ],
        [
          124.63776,
          8.47302
        ],
        [
          124.63752,
          8.47291
        ],
        [
          124.636,
          8.47304
        ],
        [
          124.63354,
          8.47291
        ],
        [
          124.6329,
          8.47308
        ],
        [
          124.6311,
          8.47424
        ],
        [
          124.63067,
          8.47423
        ],
        [
          124.63028,
          8.47354
        ],
        [
          124.63039,
          8.47285
        ],
        [
          124.62939,
          8.47219
        ],
        [
          124.62887,
          8.47116
        ],
        [
          124.62859,
          8.46999
        ],
        [
          124.62705,
          8.46828
        ],
        [
          124.62631,
          8.46643
        ],
        [
          124.62492,
          8.46407
        ],
        [
          124.62493,
          8.46341
        ],
        [
          124.62565,
          8.4608
        ],
        [
          124.62562,
          8.45995
        ],
        [
          124.62338,
          8.4527
        ],
        [
          124.61928,
          8.43523
        ],
        [
          124.61893,
          8.43447
        ],
        [
          124.61693,
          8.43262
        ],
        [
          124.61659,
          8.43211
        ],
        [
          124.61661,
          8.43123
        ],
        [
          124.61734,
          8.42987
        ],
        [
          124.61711,
          8.42829
        ],
        [
          124.61546,
          8.42583
        ],
        [
          124.61321,
          8.41984
        ],
        [
          124.61339,
          8.41791
        ],
        [
          124.61184,
          8.41099
        ],
        [
          124.61198,
          8.41043
        ],
        [
          124.61276,
          8.40908
        ],
        [
          124.61272,
          8.40819
        ],
        [
          124.61242,
          8.40659
        ],
        [
          124.61099,
          8.40374
        ],
        [
          124.61109,
          8.39963
        ],
        [
          124.61175,
          8.39901
        ],
        [
          124.61195,
          8.39859
        ],
        [
          124.6115,
          8.3974
        ],
        [
          124.61183,
          8.39647
        ],
        [
          124.61156,
          8.3959
        ],
        [
          124.61148,
          8.39395
        ],
        [
          124.61104,
          8.39233
        ],
        [
          124.61033,
          8.39085
        ],
        [
          124.60995,
          8.38892
        ],
        [
          124.61,
          8.38614
        ],
        [
          124.60943,
          8.3836
        ],
        [
          124.60977,
          8.38089
        ],
        [
          124.61007,
          8.38037
        ],
        [
          124.61012,
          8.37982
        ],
        [
          124.61005,
          8.37937
        ],
        [
          124.60965,
          8.37884
        ]
      ]
    }
  },
  {
    "id": "cor-gaisano-bulua-divisoria",
    "fromHubId": "hub-gaisano-bulua",
    "toAnchorId": "hub-divisoria",
    "leg": {
      "mode": "jeepney",
      "instruction": "Board an eastbound Bulua (R5) – Divisoria or Bulua (R4) – Cogon jeepney along the National Highway to Plaza Divisoria.",
      "routeCodeOrSign": "Bulua (R5) – Divisoria",
      "fareEstimatePhp": 15,
      "durationMinutes": 18,
      "path": [
        [
          124.61292,
          8.50422
        ],
        [
          124.62426,
          8.5045
        ],
        [
          124.62529,
          8.50424
        ],
        [
          124.62602,
          8.50381
        ],
        [
          124.62683,
          8.50296
        ],
        [
          124.63226,
          8.49302
        ],
        [
          124.63301,
          8.49195
        ],
        [
          124.63393,
          8.49109
        ],
        [
          124.63508,
          8.49043
        ],
        [
          124.63908,
          8.48911
        ],
        [
          124.63963,
          8.48883
        ],
        [
          124.63906,
          8.48727
        ],
        [
          124.63846,
          8.48476
        ],
        [
          124.63861,
          8.4845
        ],
        [
          124.63852,
          8.48325
        ],
        [
          124.63814,
          8.48114
        ],
        [
          124.64168,
          8.47996
        ],
        [
          124.64166,
          8.47818
        ],
        [
          124.646,
          8.47699
        ],
        [
          124.64606,
          8.47729
        ],
        [
          124.64565,
          8.47738
        ],
        [
          124.64572,
          8.47763
        ]
      ]
    }
  },
  {
    "id": "cor-gaisano-uptown-divisoria",
    "fromHubId": "hub-gaisano-uptown",
    "toAnchorId": "hub-divisoria",
    "leg": {
      "mode": "jeepney",
      "instruction": "Ride a northbound Lumbia (R1) / Balulang (R2) jeepney down Masterson Ave. to Carmen and Plaza Divisoria.",
      "routeCodeOrSign": "Lumbia (R1) / Uptown – Divisoria",
      "fareEstimatePhp": 18,
      "durationMinutes": 22,
      "path": [
        [
          124.61697,
          8.43089
        ],
        [
          124.61682,
          8.43083
        ],
        [
          124.61654,
          8.43148
        ],
        [
          124.61666,
          8.43228
        ],
        [
          124.61893,
          8.43447
        ],
        [
          124.61928,
          8.43523
        ],
        [
          124.62338,
          8.4527
        ],
        [
          124.62562,
          8.45995
        ],
        [
          124.62565,
          8.4608
        ],
        [
          124.62493,
          8.46341
        ],
        [
          124.62492,
          8.46407
        ],
        [
          124.62631,
          8.46643
        ],
        [
          124.62705,
          8.46828
        ],
        [
          124.62859,
          8.46999
        ],
        [
          124.62887,
          8.47116
        ],
        [
          124.62939,
          8.47219
        ],
        [
          124.63035,
          8.47278
        ],
        [
          124.63042,
          8.473
        ],
        [
          124.63031,
          8.47363
        ],
        [
          124.63062,
          8.47417
        ],
        [
          124.63089,
          8.4743
        ],
        [
          124.63327,
          8.47296
        ],
        [
          124.63401,
          8.47287
        ],
        [
          124.636,
          8.47304
        ],
        [
          124.63758,
          8.47292
        ],
        [
          124.63776,
          8.47302
        ],
        [
          124.63783,
          8.47326
        ],
        [
          124.63781,
          8.47659
        ],
        [
          124.64178,
          8.47601
        ],
        [
          124.64238,
          8.47797
        ],
        [
          124.646,
          8.47699
        ],
        [
          124.64606,
          8.47729
        ],
        [
          124.64565,
          8.47738
        ],
        [
          124.64572,
          8.47763
        ]
      ]
    }
  },
  {
    "id": "cor-gaisano-uptown-macahambus",
    "fromHubId": "hub-gaisano-uptown",
    "toAnchorId": "spot-macahambus",
    "tip": "Southbound Lumbia (R1/R2) jeepneys pass directly in front of Gaisano City Uptown—only a 14-minute ride to Macahambus.",
    "leg": {
      "mode": "jeepney",
      "instruction": "Board a southbound Lumbia (R1/R2) jeepney outside Gaisano Uptown along Masterson Ave. to the Macahambus Cave turnoff.",
      "routeCodeOrSign": "Lumbia (R1/R2) – Uptown Jeepney",
      "fareEstimatePhp": 15,
      "durationMinutes": 14,
      "path": [
        [
          124.61697,
          8.43089
        ],
        [
          124.61682,
          8.43083
        ],
        [
          124.61729,
          8.43003
        ],
        [
          124.61737,
          8.42962
        ],
        [
          124.61711,
          8.42829
        ],
        [
          124.61546,
          8.42583
        ],
        [
          124.61321,
          8.41984
        ],
        [
          124.61339,
          8.41791
        ],
        [
          124.61185,
          8.41117
        ],
        [
          124.61191,
          8.4106
        ],
        [
          124.61266,
          8.40929
        ],
        [
          124.61279,
          8.4088
        ],
        [
          124.61242,
          8.40659
        ],
        [
          124.61099,
          8.40374
        ],
        [
          124.61109,
          8.39963
        ],
        [
          124.61175,
          8.39901
        ],
        [
          124.61195,
          8.39859
        ],
        [
          124.6115,
          8.3974
        ],
        [
          124.61183,
          8.39647
        ],
        [
          124.61156,
          8.3959
        ],
        [
          124.61148,
          8.39395
        ],
        [
          124.61104,
          8.39233
        ],
        [
          124.61033,
          8.39085
        ],
        [
          124.60995,
          8.38892
        ],
        [
          124.61,
          8.38614
        ],
        [
          124.60943,
          8.3836
        ],
        [
          124.60977,
          8.38089
        ],
        [
          124.61007,
          8.38037
        ],
        [
          124.61012,
          8.37982
        ],
        [
          124.61005,
          8.37937
        ],
        [
          124.60965,
          8.37884
        ]
      ]
    }
  },
  {
    "id": "cor-gaisano-puerto-cogon",
    "fromHubId": "hub-gaisano-puerto",
    "toAnchorId": "hub-cogon",
    "leg": {
      "mode": "jeepney",
      "instruction": "Board a westbound Puerto (R1) / Bugo – Cogon jeepney along Sayre Highway and National Highway to Cogon Public Market.",
      "routeCodeOrSign": "Puerto (R1) / Bugo – Cogon",
      "fareEstimatePhp": 25,
      "durationMinutes": 30,
      "path": [
        [
          124.75148,
          8.50061
        ],
        [
          124.75111,
          8.50024
        ],
        [
          124.75047,
          8.501
        ],
        [
          124.74983,
          8.50044
        ],
        [
          124.74938,
          8.49997
        ],
        [
          124.74716,
          8.49679
        ],
        [
          124.74615,
          8.49569
        ],
        [
          124.73917,
          8.48927
        ],
        [
          124.73482,
          8.48626
        ],
        [
          124.73112,
          8.48393
        ],
        [
          124.72683,
          8.48078
        ],
        [
          124.72271,
          8.47849
        ],
        [
          124.71606,
          8.47535
        ],
        [
          124.71419,
          8.47435
        ],
        [
          124.71322,
          8.47369
        ],
        [
          124.71118,
          8.47198
        ],
        [
          124.71016,
          8.47134
        ],
        [
          124.70871,
          8.47072
        ],
        [
          124.70713,
          8.4703
        ],
        [
          124.70439,
          8.46968
        ],
        [
          124.70286,
          8.46977
        ],
        [
          124.69213,
          8.47478
        ],
        [
          124.69132,
          8.47487
        ],
        [
          124.68748,
          8.47472
        ],
        [
          124.68335,
          8.47416
        ],
        [
          124.68153,
          8.47444
        ],
        [
          124.68061,
          8.47492
        ],
        [
          124.6776,
          8.47693
        ],
        [
          124.67243,
          8.47979
        ],
        [
          124.66942,
          8.48131
        ],
        [
          124.66682,
          8.48216
        ],
        [
          124.66519,
          8.47896
        ],
        [
          124.66511,
          8.4781
        ],
        [
          124.66391,
          8.47701
        ],
        [
          124.66382,
          8.47653
        ],
        [
          124.664,
          8.4761
        ],
        [
          124.66398,
          8.47562
        ],
        [
          124.66221,
          8.47593
        ],
        [
          124.6608,
          8.47644
        ],
        [
          124.65971,
          8.4763
        ],
        [
          124.65733,
          8.47652
        ],
        [
          124.65658,
          8.47645
        ],
        [
          124.65145,
          8.47699
        ]
      ]
    }
  },
  {
    "id": "cor-macabalan-port-cogon",
    "fromHubId": "hub-macabalan-port",
    "toAnchorId": "hub-cogon",
    "tip": "Outside the Macabalan Port gate, look for jeepneys marked \"Macabalan (R1) / Pier – Cogon\" or motorelas along Julio Pacana St.",
    "leg": {
      "mode": "jeepney",
      "instruction": "Board a Macabalan (R1/R3) Centro – Cogon jeepney outside the Port of Cagayan de Oro along Julio Pacana St. and Corrales Ext. to Cogon Public Market.",
      "routeCodeOrSign": "Macabalan (R1) – Cogon",
      "fareEstimatePhp": 13,
      "durationMinutes": 14,
      "path": [
        [
          124.66359,
          8.4986
        ],
        [
          124.66349,
          8.49865
        ],
        [
          124.66312,
          8.49798
        ],
        [
          124.66266,
          8.49791
        ],
        [
          124.66216,
          8.49789
        ],
        [
          124.66209,
          8.4989
        ],
        [
          124.66073,
          8.4984
        ],
        [
          124.66089,
          8.49789
        ],
        [
          124.66089,
          8.49626
        ],
        [
          124.65639,
          8.49457
        ],
        [
          124.65376,
          8.49209
        ],
        [
          124.65226,
          8.48964
        ],
        [
          124.65048,
          8.48589
        ],
        [
          124.65208,
          8.48556
        ],
        [
          124.6515,
          8.48277
        ],
        [
          124.65107,
          8.47909
        ],
        [
          124.65102,
          8.4789
        ],
        [
          124.65059,
          8.47893
        ],
        [
          124.65006,
          8.47718
        ],
        [
          124.65145,
          8.47699
        ]
      ]
    }
  },
  {
    "id": "cor-macabalan-port-divisoria",
    "fromHubId": "hub-macabalan-port",
    "toAnchorId": "hub-divisoria",
    "tip": "Tell the driver \"Divisoria\" or \"Pier–Carmen\" when boarding at the port gate; exact ₱13 coins help.",
    "leg": {
      "mode": "jeepney",
      "instruction": "Ride a Macabalan (R5) Centro jeepney or Pier motorela down Julio Pacana St. and Corrales Ave. to Plaza Divisoria.",
      "routeCodeOrSign": "Macabalan (R5) – Divisoria / Carmen",
      "fareEstimatePhp": 13,
      "durationMinutes": 13,
      "path": [
        [
          124.66359,
          8.4986
        ],
        [
          124.66349,
          8.49865
        ],
        [
          124.66312,
          8.49798
        ],
        [
          124.66266,
          8.49791
        ],
        [
          124.66216,
          8.49789
        ],
        [
          124.66209,
          8.4989
        ],
        [
          124.66073,
          8.4984
        ],
        [
          124.66089,
          8.49789
        ],
        [
          124.66089,
          8.49626
        ],
        [
          124.65647,
          8.49462
        ],
        [
          124.65376,
          8.49209
        ],
        [
          124.65226,
          8.48964
        ],
        [
          124.65092,
          8.48701
        ],
        [
          124.64983,
          8.48398
        ],
        [
          124.64643,
          8.4785
        ],
        [
          124.64606,
          8.47729
        ],
        [
          124.64565,
          8.47738
        ],
        [
          124.64572,
          8.47763
        ]
      ]
    }
  },
  {
    "id": "cor-macabalan-port-three-cultures",
    "fromHubId": "hub-macabalan-port",
    "toAnchorId": "spot-three-cultures",
    "tip": "Capitol University is directly along the Macabalan–Corrales Ext. corridor—ask the driver to drop you at Capitol Univ. gate.",
    "leg": {
      "mode": "jeepney",
      "instruction": "Board any Macabalan (R1/R5) jeepney or motorela heading south on Julio Pacana St. directly to Capitol University.",
      "routeCodeOrSign": "Macabalan (R1) – Capitol Univ.",
      "fareEstimatePhp": 13,
      "durationMinutes": 8,
      "path": [
        [
          124.66359,
          8.4986
        ],
        [
          124.66349,
          8.49865
        ],
        [
          124.66312,
          8.49798
        ],
        [
          124.66216,
          8.49789
        ],
        [
          124.66209,
          8.4989
        ],
        [
          124.65687,
          8.49698
        ],
        [
          124.65397,
          8.49563
        ],
        [
          124.65238,
          8.49536
        ],
        [
          124.65142,
          8.49204
        ],
        [
          124.65101,
          8.4911
        ],
        [
          124.65153,
          8.49088
        ],
        [
          124.6513,
          8.49038
        ]
      ]
    }
  },
  {
    "id": "cor-laguindingan-divisoria",
    "fromHubId": "hub-laguindingan",
    "toAnchorId": "hub-divisoria",
    "tip": "Magnum Express shuttles (₱200) run directly to Limketkai/Divisoria; budget travelers can also take a Rural Transit airport bus (~₱100) to Agora/Bulua.",
    "leg": {
      "mode": "shuttle",
      "instruction": "Board a Magnum Express Airport Shuttle Van (or Rural Transit airport bus) at Laguindingan Airport Arrivals bound for downtown Cagayan de Oro (Divisoria).",
      "routeCodeOrSign": "Magnum Express / Airport Shuttle",
      "fareEstimatePhp": 200,
      "durationMinutes": 50,
      "path": [
        [
          124.45376,
          8.61367
        ],
        [
          124.45707,
          8.61396
        ],
        [
          124.45746,
          8.61437
        ],
        [
          124.45861,
          8.61447
        ],
        [
          124.45893,
          8.61464
        ],
        [
          124.45941,
          8.61525
        ],
        [
          124.45954,
          8.61638
        ],
        [
          124.4607,
          8.61741
        ],
        [
          124.46064,
          8.61799
        ],
        [
          124.46076,
          8.61866
        ],
        [
          124.46139,
          8.62051
        ],
        [
          124.46189,
          8.62114
        ],
        [
          124.4622,
          8.62271
        ],
        [
          124.46376,
          8.62267
        ],
        [
          124.46796,
          8.62147
        ],
        [
          124.47082,
          8.62106
        ],
        [
          124.47321,
          8.62013
        ],
        [
          124.47397,
          8.62001
        ],
        [
          124.47397,
          8.6197
        ],
        [
          124.47409,
          8.61956
        ],
        [
          124.47681,
          8.61708
        ],
        [
          124.47677,
          8.616
        ],
        [
          124.47617,
          8.61293
        ],
        [
          124.47523,
          8.61058
        ],
        [
          124.47365,
          8.60399
        ],
        [
          124.47307,
          8.60315
        ],
        [
          124.47147,
          8.60229
        ],
        [
          124.46993,
          8.60029
        ],
        [
          124.46911,
          8.5987
        ],
        [
          124.46805,
          8.59551
        ],
        [
          124.4672,
          8.59416
        ],
        [
          124.4663,
          8.59326
        ],
        [
          124.46613,
          8.59283
        ],
        [
          124.46608,
          8.59017
        ],
        [
          124.46631,
          8.58452
        ],
        [
          124.46523,
          8.58208
        ],
        [
          124.46505,
          8.58141
        ],
        [
          124.46482,
          8.57936
        ],
        [
          124.46495,
          8.57894
        ],
        [
          124.46563,
          8.5781
        ],
        [
          124.46847,
          8.57546
        ],
        [
          124.46876,
          8.57502
        ],
        [
          124.46877,
          8.57443
        ],
        [
          124.46823,
          8.57347
        ],
        [
          124.46796,
          8.57263
        ],
        [
          124.46891,
          8.57269
        ],
        [
          124.47174,
          8.57205
        ],
        [
          124.47801,
          8.56985
        ],
        [
          124.47947,
          8.56951
        ],
        [
          124.48078,
          8.56992
        ],
        [
          124.49085,
          8.5741
        ],
        [
          124.49278,
          8.5742
        ],
        [
          124.50072,
          8.57416
        ],
        [
          124.50347,
          8.57431
        ],
        [
          124.50449,
          8.57404
        ],
        [
          124.51004,
          8.57183
        ],
        [
          124.5134,
          8.57065
        ],
        [
          124.51624,
          8.56863
        ],
        [
          124.52387,
          8.56233
        ],
        [
          124.52747,
          8.55959
        ],
        [
          124.52833,
          8.55897
        ],
        [
          124.53114,
          8.55747
        ],
        [
          124.53173,
          8.55701
        ],
        [
          124.53254,
          8.55583
        ],
        [
          124.53314,
          8.55369
        ],
        [
          124.53512,
          8.54857
        ],
        [
          124.53723,
          8.54526
        ],
        [
          124.53959,
          8.54088
        ],
        [
          124.54071,
          8.53978
        ],
        [
          124.5494,
          8.53407
        ],
        [
          124.55008,
          8.53376
        ],
        [
          124.55088,
          8.5336
        ],
        [
          124.55254,
          8.53372
        ],
        [
          124.5537,
          8.53396
        ],
        [
          124.55825,
          8.53547
        ],
        [
          124.5611,
          8.5355
        ],
        [
          124.56677,
          8.5363
        ],
        [
          124.56798,
          8.53614
        ],
        [
          124.56894,
          8.53562
        ],
        [
          124.56964,
          8.53481
        ],
        [
          124.57051,
          8.5329
        ],
        [
          124.57134,
          8.52985
        ],
        [
          124.57138,
          8.529
        ],
        [
          124.57107,
          8.5278
        ],
        [
          124.57098,
          8.52612
        ],
        [
          124.57077,
          8.52489
        ],
        [
          124.57087,
          8.52433
        ],
        [
          124.57132,
          8.52346
        ],
        [
          124.572,
          8.52285
        ],
        [
          124.57494,
          8.52121
        ],
        [
          124.58454,
          8.51263
        ],
        [
          124.5939,
          8.5039
        ],
        [
          124.59537,
          8.5033
        ],
        [
          124.59642,
          8.50319
        ],
        [
          124.60342,
          8.50347
        ],
        [
          124.61196,
          8.50419
        ],
        [
          124.62064,
          8.50446
        ],
        [
          124.62426,
          8.5045
        ],
        [
          124.62529,
          8.50424
        ],
        [
          124.62586,
          8.50393
        ],
        [
          124.62683,
          8.50296
        ],
        [
          124.63226,
          8.49302
        ],
        [
          124.63301,
          8.49195
        ],
        [
          124.63393,
          8.49109
        ],
        [
          124.63508,
          8.49043
        ],
        [
          124.63908,
          8.48911
        ],
        [
          124.63963,
          8.48883
        ],
        [
          124.63906,
          8.48727
        ],
        [
          124.63846,
          8.48476
        ],
        [
          124.63861,
          8.4845
        ],
        [
          124.63852,
          8.48325
        ],
        [
          124.63814,
          8.48114
        ],
        [
          124.64168,
          8.47996
        ],
        [
          124.64166,
          8.47818
        ],
        [
          124.646,
          8.47699
        ],
        [
          124.64606,
          8.47729
        ],
        [
          124.64565,
          8.47738
        ],
        [
          124.64572,
          8.47763
        ]
      ]
    }
  }
];
