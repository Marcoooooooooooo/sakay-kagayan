import type { TransitHub } from '../types';

export const hubs: TransitHub[] = [
  {
    id: 'hub-cogon',
    name: 'Cogon Public Market',
    shortName: 'Cogon Market',
    kind: 'hub',
    area: 'Downtown',
    coordinates: [124.6515, 8.4774],
    description:
      'Major downtown jeepney and motorela terminal along J.R. Borja Ave. and Osmeña St., connecting barangays and heritage sites.',
    aliases: ['Cogon', 'Market', 'Terminal', 'JR Borja'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Cogon%2C_Cagayan_de_Oro_viewed_left.jpg/960px-Cogon%2C_Cagayan_de_Oro_viewed_left.jpg',
  },
  {
    id: 'hub-divisoria',
    name: 'Plaza Divisoria',
    shortName: 'Divisoria',
    kind: 'hub',
    area: 'Downtown',
    coordinates: [124.6458, 8.4776],
    description:
      'Historic civic park and primary downtown motorela transfer point between Velez St., Pabayo St., and Corrales Ave.',
    aliases: ['Divisoria', 'Plaza', 'Velez', 'Tirso Neri'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/CDO_city_proper%2C_A._Velez_Street-JR_Borja_%28Cagayan_De_Oro_City%3B_12-08-2023%29.jpg/960px-CDO_city_proper%2C_A._Velez_Street-JR_Borja_%28Cagayan_De_Oro_City%3B_12-08-2023%29.jpg',
  },
  {
    id: 'hub-macabalan-port',
    name: 'Port of Cagayan de Oro (Macabalan Seaport)',
    shortName: 'Macabalan Port',
    kind: 'seaport',
    area: 'Macabalan Pier',
    coordinates: [124.66359, 8.4986],
    description:
      'Northern Mindanao’s premier passenger and cargo seaport in Brgy. Macabalan, served by LPTRP Macabalan (R1/R5) jeepneys to Cogon and Divisoria.',
    aliases: [
      'Port',
      'Pier',
      'Seaport',
      'Sea Port',
      'Macabalan',
      '2GO',
      'Trans-Asia',
      'Cokaliong',
      'Ferry',
      'PPA',
    ],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Cagayan_de_Oro_International_Port.jpg/960px-Cagayan_de_Oro_International_Port.jpg',
  },
  {
    id: 'hub-sm-downtown',
    name: 'SM CDO Downtown Premier',
    shortName: 'SM Downtown',
    kind: 'mall',
    area: 'C.M. Recto',
    coordinates: [124.65467, 8.48434],
    description:
      'Flagship downtown mall along C.M. Recto Ave. and Osmeña St., served by motorelas and Lapasan/Cogon jeepneys.',
    aliases: ['SM', 'SM Premier', 'SM Downtown', 'CM Recto', 'Osmena'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/en/thumb/7/7a/SM_CDO_Downtown_Premier_%28CM_Recto_Avenue%2C_Cagayan_De_Oro_City%3B_12-06-2023%29.jpg/960px-SM_CDO_Downtown_Premier_%28CM_Recto_Avenue%2C_Cagayan_De_Oro_City%3B_12-06-2023%29.jpg',
  },
  {
    id: 'hub-sm-uptown',
    name: 'SM City CDO Uptown',
    shortName: 'SM Uptown',
    kind: 'mall',
    area: 'Upper Carmen',
    coordinates: [124.6225, 8.456],
    description:
      'Major uptown commercial hub along Masterson Ave. in Pueblo de Oro, linked to Lumbia (R1/R2) and Carmen (R3) jeepney routes.',
    aliases: ['SM', 'SM Uptown', 'SM City', 'Pueblo', 'Masterson', 'Upper Carmen'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/en/thumb/b/bc/SM_City_Cagayan_De_Oro_%28Masterson_Avenue%2C_Carmen%2C_Cagayan_De_Oro_City%3B_12-08-2023%29.jpg/960px-SM_City_Cagayan_De_Oro_%28Masterson_Avenue%2C_Carmen%2C_Cagayan_De_Oro_City%3B_12-08-2023%29.jpg',
  },
  {
    id: 'hub-ayala-centrio',
    name: 'Ayala Centrio Mall',
    shortName: 'Ayala Centrio',
    kind: 'mall',
    area: 'Corrales / C.M. Recto',
    coordinates: [124.65062, 8.48483],
    description:
      'Central mall at C.M. Recto Ave. corner Corrales Ave. with frequent motorelas toward Xavier University and Divisoria.',
    aliases: ['Ayala', 'Centrio', 'Corrales', 'CM Recto'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/en/thumb/5/5a/Ayala_Malls_Centrio_CDO_%28CM_Recto_Avenue%2C_Cagayan_De_Oro_City%3B_12-06-2023%29.jpg/960px-Ayala_Malls_Centrio_CDO_%28CM_Recto_Avenue%2C_Cagayan_De_Oro_City%3B_12-06-2023%29.jpg',
  },
  {
    id: 'hub-limketkai',
    name: 'Limketkai Center',
    shortName: 'Limketkai',
    kind: 'mall',
    area: 'Lapasan',
    coordinates: [124.65637, 8.48139],
    description:
      'Expansive commercial complex in Lapasan and primary downtown drop-off for Magnum Express airport shuttles.',
    aliases: ['LKK', 'Limketkai', 'Lapasan', 'Rosario'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/North_Concourse%2C_Limketkai_Center.jpg/960px-North_Concourse%2C_Limketkai_Center.jpg',
  },
  {
    id: 'hub-gaisano-city',
    name: 'Gaisano City Mall',
    shortName: 'Gaisano City',
    kind: 'mall',
    area: 'C.M. Recto',
    coordinates: [124.65109, 8.48595],
    description:
      'Classic downtown shopping center along C.M. Recto Ave. across Corrales Ext., minutes from Capitol University.',
    aliases: ['Gaisano', 'Gaisano Mall', 'Gaisano City', 'CM Recto'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/CM_Recto_Avenue.jpg/960px-CM_Recto_Avenue.jpg',
  },
  {
    id: 'hub-gaisano-carmen',
    name: 'Gaisano Carmen',
    shortName: 'Gaisano Carmen',
    kind: 'mall',
    area: 'Carmen',
    coordinates: [124.63605, 8.47963],
    description:
      'Westbank market-district mall along V. Neri St. near Ysalina Bridge and Carmen Market.',
    aliases: ['Gaisano', 'Carmen', 'Westbank', 'V Neri'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/CAG_Skyline_Aug_2020.jpg/960px-CAG_Skyline_Aug_2020.jpg',
  },
  {
    id: 'hub-gaisano-bulua',
    name: 'Gaisano Bulua',
    shortName: 'Gaisano Bulua',
    kind: 'mall',
    area: 'Bulua',
    coordinates: [124.61293, 8.50402],
    description:
      'Western highway commercial stop near Westbound Terminal along the National Highway in Bulua (Bulua R4/R5).',
    aliases: ['Gaisano', 'Bulua', 'Westbound'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/CDO_CM_Recto_Avenue%2C_Bulua_%28Cagayan_De_Oro_City%3B_12-08-2023%29.jpg/960px-CDO_CM_Recto_Avenue%2C_Bulua_%28Cagayan_De_Oro_City%3B_12-08-2023%29.jpg',
  },
  {
    id: 'hub-gaisano-uptown',
    name: 'Gaisano City Uptown',
    shortName: 'Gaisano Uptown',
    kind: 'mall',
    area: 'Balulang / Uptown',
    coordinates: [124.61719, 8.43104],
    description:
      'Uptown mall along Masterson Ave. along the direct Lumbia (R1/R2) jeepney corridor between Carmen and Macahambus.',
    aliases: ['Gaisano', 'Uptown', 'Masterson', 'Balulang'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Cagayan_De_Oro_skyline_%28Misamis_Oriental%3B_11-27-2021%29.jpg/960px-Cagayan_De_Oro_skyline_%28Misamis_Oriental%3B_11-27-2021%29.jpg',
  },
  {
    id: 'hub-gaisano-puerto',
    name: 'Gaisano Puerto',
    shortName: 'Gaisano Puerto',
    kind: 'mall',
    area: 'Puerto',
    coordinates: [124.75176, 8.50056],
    description:
      'Eastern gateway mall at Puerto junction along Sayre Highway, served by Puerto (R1) / Bugo–Cogon jeepneys.',
    aliases: ['Gaisano', 'Puerto', 'Sayre', 'East'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/CAG_Skyline_Aug_2020_as_seen_from_Upper_Puerto.jpg/960px-CAG_Skyline_Aug_2020_as_seen_from_Upper_Puerto.jpg',
  },
  {
    id: 'hub-laguindingan',
    name: 'Laguindingan Airport (CGY)',
    shortName: 'Laguindingan Airport',
    kind: 'airport',
    area: 'Laguindingan',
    coordinates: [124.45398, 8.6107],
    description:
      'Northern Mindanao’s primary air gateway, connected to downtown CDO (Limketkai & Divisoria) via Magnum Express shuttles and Rural Transit buses.',
    aliases: ['CGY', 'Airport', 'Laguindingan', 'Magnum', 'Flight', 'Shuttle'],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Laguindingan_International_Airport_main_building_2.JPG/960px-Laguindingan_International_Airport_main_building_2.JPG',
  },
];
