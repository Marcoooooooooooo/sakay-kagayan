import type { CommercialAttraction } from '../types';

export const attractions: CommercialAttraction[] = [
  {
    id: 'attr-amaya-view',
    name: 'Amaya View',
    subtitle: 'Hilltop Adventure Park & Panorama',
    category: 'mountain-view',
    area: 'Indahag Hills',
    coordinates: [124.65652, 8.4231],
    description:
      'Premier mountain-top leisure park perched in Indahag Hills offering sweeping vistas of Cagayan de Oro and Macajalar Bay, Noah’s Ark replica, paragliding, and cliffside dining.',
    address: 'Sitio Sto. Niño, Brgy. Indahag, Cagayan de Oro 9000',
    phone: '+63 917 149 0641',
    website: 'https://www.facebook.com/AmayaViewCDO/',
    hours: {
      open: '07:00',
      close: '21:00',
      displayHours: 'Daily 7:00 AM – 9:00 PM',
      notes: 'Paragliding & outdoor rides run weather-permitting 8:00 AM – 5:00 PM.',
    },
    admissionNote: 'Day-pass entrance & ride packages available at gate',
    commuteNote:
      'From Cogon Market or Divisoria, ride an Indahag jeepney or multicab uphill and alight at Amaya View junction (or take a habal-habal / Grab from Indahag proper).',
    highlights: [
      'Panoramic Macajalar Bay & CDO skyline view deck',
      'Noah’s Ark architectural landmark & Larapan Cafe',
      'Paragliding launch site & Hugo Sky Lounge',
    ],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/CAG_Skyline_Aug_2020_as_seen_from_Upper_Puerto.jpg/960px-CAG_Skyline_Aug_2020_as_seen_from_Upper_Puerto.jpg',
    externalLinks: [
      {
        label: 'Amaya View Official Page',
        url: 'https://www.facebook.com/AmayaViewCDO/',
        sourceType: 'official',
      },
      {
        label: 'View on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.42310&mlon=124.65652#map=16/8.42310/124.65652',
        sourceType: 'map',
      },
    ],
  },
  {
    id: 'attr-ultra-winds',
    name: 'Ultra Winds Mountain Resort',
    subtitle: 'Mountain Ridge Resort & Infinity View',
    category: 'resort',
    area: 'Brgy. Pualas / Upper CDO',
    coordinates: [124.64502, 8.41639],
    description:
      'Cool upland mountain resort overlooking the Cagayan de Oro river valley, known for its infinity pool, Bluetail Cafe, cliffside villas, and misty highland sunsets.',
    address: 'CDO Convention Center Access Rd., Brgy. Pualas, Baungon / Upper CDO',
    phone: '+63 908 811 7060',
    website: 'https://www.ultrawindsresort.com/',
    hours: {
      open: '06:00',
      close: '22:00',
      displayHours: 'Daily 6:00 AM – 10:00 PM',
      notes: 'Bluetail Cafe & Infinity Restaurant serve 7:00 AM – 9:00 PM.',
    },
    admissionNote: 'Consumable entrance fee for walk-in day guests',
    commuteNote:
      'Take an Indahag or Talakag-bound jeepney/bus from Cogon or Agora toward Pualas junction, then transfer via local habal-habal or private shuttle to the ridge.',
    highlights: [
      'Ridge-top infinity pool overlooking CDO river valley',
      'Bluetail Cafe & open-air mountain dining',
      'Cool highland climate 25 minutes from downtown',
    ],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Cagayan_De_Oro_skyline_%28Misamis_Oriental%3B_11-27-2021%29.jpg/960px-Cagayan_De_Oro_skyline_%28Misamis_Oriental%3B_11-27-2021%29.jpg',
    externalLinks: [
      {
        label: 'Ultra Winds Mountain Resort',
        url: 'https://www.ultrawindsresort.com/',
        sourceType: 'official',
      },
      {
        label: 'View on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.41639&mlon=124.64502#map=16/8.41639/124.64502',
        sourceType: 'map',
      },
    ],
  },
  {
    id: 'attr-high-ridge',
    name: 'High Ridge',
    subtitle: 'Hilltop Sunset Restaurant & Lookout',
    category: 'mountain-view',
    area: 'Upper Macasandig',
    coordinates: [124.64781, 8.4625],
    description:
      'Beloved open-air hilltop restaurant and lookout in Upper Macasandig offering 180-degree twilight views of downtown Cagayan de Oro’s city lights.',
    address: 'Bontula, Upper Macasandig, Cagayan de Oro 9000',
    phone: '+63 917 326 1361',
    website: 'https://highridgecdo.com/',
    hours: {
      open: '15:00',
      close: '22:00',
      displayHours: 'Daily 3:00 PM – 10:00 PM',
      notes: 'Best visited between 5:00 PM and 8:00 PM for sunset & city-lights dining.',
    },
    admissionNote: 'Consumable entry / dining reservation recommended on weekends',
    commuteNote:
      'Ride a Macasandig motorela or jeepney from Divisoria/Cogon to Upper Macasandig (Bontula junction), then take a short habal-habal or taxi up the ridge road.',
    highlights: [
      'Iconic 180-degree twilight skyline view of downtown CDO',
      'Open-air sunset deck & grilled Filipino favorites',
      'Only 15 minutes uphill from Divisoria',
    ],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Cagayan_De_Oro_skyline_%28Misamis_Oriental%3B_11-27-2021%29.jpg/960px-Cagayan_De_Oro_skyline_%28Misamis_Oriental%3B_11-27-2021%29.jpg',
    externalLinks: [
      {
        label: 'High Ridge CDO Official Site',
        url: 'https://highridgecdo.com/',
        sourceType: 'official',
      },
      {
        label: 'View on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.46250&mlon=124.64781#map=16/8.46250/124.64781',
        sourceType: 'map',
      },
    ],
  },
  {
    id: 'attr-seven-seas',
    name: 'Seven Seas Waterpark & Resort',
    subtitle: 'Pirate-Themed Waterpark (Metro CDO)',
    category: 'waterpark',
    area: 'Barra, Opol (West Metro)',
    coordinates: [124.60809, 8.519],
    description:
      'Northern Mindanao’s largest pirate-themed waterpark in neighboring Barra, Opol, featuring extreme water slides, a 5,000-sqm wave pool, and lazy river.',
    address: 'Barra, Opol, Misamis Oriental 9016',
    phone: '+63 917 677 7678',
    website: 'https://www.sevenseaswaterparkresort.com/',
    hours: {
      open: '09:00',
      close: '17:00',
      displayHours: 'Daily 9:00 AM – 5:00 PM',
      notes: 'Ticket booths open at 8:30 AM; slides close at 4:45 PM.',
    },
    admissionNote: 'Day pass tickets required (weekday & weekend rates)',
    commuteNote:
      'From Cogon, Gaisano City, or Bulua Terminal, board an Opol or Iponan-Barra jeepney and alight at Barra junction (a short tricab/motorela ride to the gate).',
    highlights: [
      'Buccaneer Bay wave pool & Plank Drop extreme slides',
      'Mighty Mighty River & kids’ splash fortress',
      '15–20 minutes west of downtown CDO via National Highway',
    ],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/CDO_CM_Recto_Avenue%2C_Bulua_%28Cagayan_De_Oro_City%3B_12-08-2023%29.jpg/960px-CDO_CM_Recto_Avenue%2C_Bulua_%28Cagayan_De_Oro_City%3B_12-08-2023%29.jpg',
    externalLinks: [
      {
        label: 'Seven Seas Waterpark Official Site',
        url: 'https://www.sevenseaswaterparkresort.com/',
        sourceType: 'official',
      },
      {
        label: 'View on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.51900&mlon=124.60809#map=16/8.51900/124.60809',
        sourceType: 'map',
      },
    ],
  },
  {
    id: 'attr-rio-de-oro',
    name: 'Rio de Oro Boulevard',
    subtitle: 'Riverfront Esplanade & Sunset Walk',
    category: 'riverfront',
    area: 'Poblacion Riverfront',
    coordinates: [124.64165, 8.48008],
    description:
      'Scenic landscaped esplanade hugging the eastern bank of the Cagayan de Oro River beside City Hall and Ysalina Bridge—popular for jogging, street food, and golden-hour strolls.',
    address: 'Rio de Oro Blvd., Brgy. 1–6, Poblacion, Cagayan de Oro 9000',
    website: 'https://cagayandeoro.gov.ph/',
    hours: {
      is24Hours: true,
      displayHours: 'Open 24 hours (Peak walk 5:00 AM – 9:00 PM)',
      notes: 'Free public riverfront promenade; brightest and busiest at dawn and sunset.',
    },
    admissionNote: 'Free public promenade',
    commuteNote:
      'Board any Divisoria or Carmen–Ysalina Bridge motorela and alight near City Hall / Burgos St., then walk 2 minutes west to the riverfront esplanade.',
    highlights: [
      'Unobstructed views of Ysalina Bridge & Cagayan River',
      'Connected directly to Gaston Park and City Hall',
      'Car-friendly jogging & evening food-stall promenade',
    ],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Gaston_Park_fountain_sunset_%28Capistrano%2C_Cagayan_De_Oro_City%3B_12-06-2023%29.jpg/960px-Gaston_Park_fountain_sunset_%28Capistrano%2C_Cagayan_De_Oro_City%3B_12-06-2023%29.jpg',
    externalLinks: [
      {
        label: 'View on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.48008&mlon=124.64165#map=16/8.48008/124.64165',
        sourceType: 'map',
      },
    ],
  },
  {
    id: 'attr-divine-mercy',
    name: 'Divine Mercy Shrine',
    subtitle: '50-Foot Hilltop Pilgrimage Shrine',
    category: 'shrine',
    area: 'El Salvador (West Corridor)',
    coordinates: [124.52772, 8.54788],
    description:
      'Iconic 50-foot statue of Jesus Christ overlooking Macajalar Bay in El Salvador City, reachable via the Stairway to Heaven inside the sacred heart chamber.',
    address: 'Divine Mercy Hills, Brgy. Ulaliman, El Salvador, Misamis Oriental 9017',
    phone: '(088) 555-0244',
    website: 'https://www.facebook.com/DivineMercyShrineElSalvador/',
    hours: {
      open: '06:00',
      close: '18:00',
      displayHours: 'Daily 6:00 AM – 6:00 PM',
      notes: 'Daily Mass & 3:00 PM Divine Mercy Chaplet; modest dress code observed.',
    },
    admissionNote: 'Free admission (donations welcome)',
    commuteNote:
      'From Bulua Westbound Terminal or Gaisano Bulua, ride an El Salvador / Iligan jeepney or bus and alight at Divine Mercy Hills junction (~25 min west), then walk or ride a motorela uphill.',
    highlights: [
      '50-foot statue overlooking Macajalar Bay',
      '200-step Stairway to Heaven into the Heart Chamber',
      'Major Northern Mindanao pilgrimage & heritage stop',
    ],
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Saint_Agustine_Cathedral_%28Capistrano%2C_Cagayan_De_Oro_City%3B_12-08-2023%29.jpg/960px-Saint_Agustine_Cathedral_%28Capistrano%2C_Cagayan_De_Oro_City%3B_12-08-2023%29.jpg',
    externalLinks: [
      {
        label: 'View on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.54788&mlon=124.52772#map=16/8.54788/124.52772',
        sourceType: 'map',
      },
    ],
  },
];
