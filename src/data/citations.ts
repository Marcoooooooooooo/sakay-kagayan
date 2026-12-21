export interface SourceAck {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
}

export const sourceAcknowledgments: SourceAck[] = [
  {
    id: 'src-lptrp',
    name: 'CDO Local Public Transport Route Plan',
    category: 'Transit Routes',
    description:
      'Official District 1 & District 2 PUV route codes from the City Government of Cagayan de Oro & RTA.',
    url: 'https://sites.google.com/view/cdo-routes-lptrp/home',
  },
  {
    id: 'src-openfreemap',
    name: 'OpenFreeMap & OpenStreetMap',
    category: 'Base Map',
    description:
      'Community-mapped Cagayan de Oro streets, landmarks, and 3D building footprints rendered via MapLibre GL JS.',
    url: 'https://openfreemap.org/',
  },
  {
    id: 'src-tomtom',
    name: 'TomTom Traffic Flow',
    category: 'Live Traffic',
    description:
      'Real-time vector traffic flow tiles across Cagayan de Oro’s arterial highways and bridges.',
    url: 'https://developer.tomtom.com/',
  },
  {
    id: 'src-3d',
    name: 'Esri World Imagery & AWS Terrain',
    category: '3D View',
    description:
      'Satellite imagery and Terrarium elevation tiles loaded on demand when 3D Terrain mode is selected.',
    url: 'https://registry.opendata.aws/terrain-tiles/',
  },
  {
    id: 'src-xu',
    name: 'Xavier University – Museo de Oro',
    category: 'Museum',
    description:
      'Mindanao ethnohistory, Huluga Caves archaeology, and folkloric heritage collections.',
    url: 'https://www.xu.edu.ph/',
  },
  {
    id: 'src-cu',
    name: 'Capitol University – Museum of Three Cultures',
    category: 'Museum',
    description:
      'Northern Mindanao tri-people heritage celebrating Lumad, Maranao, and Christian communities.',
    url: 'https://www.cu.edu.ph/museum-of-three-cultures/',
  },
  {
    id: 'src-wikimedia',
    name: 'Wikimedia Commons & Wikipedia',
    category: 'Photos & History',
    description:
      'Landmark photography and archival records of Cagayan de Oro and the 1964 Motorela.',
    url: 'https://en.wikipedia.org/wiki/Motorela',
  },
];
