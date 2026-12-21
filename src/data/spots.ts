import type { HeritageSpot } from '../types';

export const spots: HeritageSpot[] = [
  {
    id: 'spot-city-museum',
    name: 'City Museum of CDO (Old Water Tower)',
    subtitle: '1922 Historic Reservoir & Heritage Studies Center',
    category: 'museum',
    iconKey: 'museum',
    coordinates: [124.6426, 8.475],
    cameraPitch: 55,
    cameraBearing: -20,
    yearEstablished: '1922 (Museum 2008)',
    address: 'Fernandez St. cor. Gaston Park, Brgy. 1, Cagayan de Oro',
    visitingInfo:
      'Open Tue–Sat (approx. 8:00 AM – 5:00 PM). Free or minimal local heritage admission; walkable from Gaston Park and Cathedral.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Cagayan_De_Oro_City_Museum_%28Dolores%2C_Cagayan_De_Oro_City%3B_12-08-2023%29.jpg/960px-Cagayan_De_Oro_City_Museum_%28Dolores%2C_Cagayan_De_Oro_City%3B_12-08-2023%29.jpg',
    heritageBlurb:
      'Constructed between 1919 and 1922 as Cagayan de Oro’s municipal water reservoir, this cylindrical concrete tower is the city’s oldest surviving public structure. Through adaptive reuse, it now houses the City Museum and Heritage Studies Center beside Gaston Park.',
    historyParagraphs: [
      'Built between 1919 and 1922 during the American colonial administration of Cagayan de Misamis, the reinforced-concrete Old Water Tower was engineered to supply clean pressurized water to the growing Poblacion townsite around Gaston Park and Plaza Divisoria.',
      'After decades of municipal service and surviving World War II bombings, the landmark stood as a quiet sentinel of early 20th-century civic engineering. In 2008, the City Government of Cagayan de Oro converted the cylindrical structure into the City Museum of Cagayan de Oro and Heritage Studies Center.',
      'Today, its curved gallery walls preserve archival photographs of pre-war Cagayan de Misamis, scale dioramas of the 1622 Kalambaguhan settlement, cultural mapping records, and historical exhibits on local revolutionary figures.',
    ],
    highlights: [
      'Oldest surviving public civic structure in Cagayan de Oro (completed 1922)',
      'Cylindrical reinforced-concrete waterworks architecture adapted for museum galleries',
      'Archival photo collection of old Cagayan de Misamis and wartime reconstruction',
      'Steps away from Gaston Park and St. Augustine Metropolitan Cathedral',
    ],
    timelineMilestones: [
      {
        year: '1919–1922',
        event:
          'Constructed as the municipal waterworks reservoir serving Poblacion.',
      },
      {
        year: '1945',
        event:
          'Weathered World War II liberation bombardment that damaged neighboring buildings.',
      },
      {
        year: '2008',
        event:
          'Inaugurated through adaptive reuse as the City Museum & Heritage Studies Center.',
      },
    ],
    sources: [
      'City Museum of Cagayan de Oro & Heritage Studies Center (Local Cultural Mapping Archive)',
      'Philippine Information Agency (PIA-10) Heritage Features',
      'OpenStreetMap & Wikimedia Commons Documentation',
    ],
    advocacyNote:
      'Preserving historic civic infrastructure alongside ₱10 motorela routes keeps downtown heritage accessible without private cars.',
    externalLinks: [
      {
        label: 'Cagayan de Oro Heritage Overview (Wikipedia)',
        url: 'https://en.wikipedia.org/wiki/Cagayan_de_Oro',
        sourceType: 'article',
      },
      {
        label: 'View Exact Location on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.4750&mlon=124.6426#map=18/8.4750/124.6426',
        sourceType: 'map',
      },
    ],
  },
  {
    id: 'spot-gaston-park',
    name: 'Gaston Park',
    subtitle: 'Historic Civic Plaza & Riverfront Commons',
    category: 'park',
    iconKey: 'park',
    coordinates: [124.6421, 8.4755],
    cameraPitch: 52,
    cameraBearing: -15,
    yearEstablished: '1622 Settlement Core',
    address: 'Capistrano St. & Archbishop Hayes St., Brgy. 1, Cagayan de Oro',
    visitingInfo:
      'Open daily 24 hours; illuminated musical fountain operates in the evenings. Directly served by Divisoria–Gaston motorelas.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Gaston_Park_fountain_sunset_%28Capistrano%2C_Cagayan_De_Oro_City%3B_12-06-2023%29.jpg/960px-Gaston_Park_fountain_sunset_%28Capistrano%2C_Cagayan_De_Oro_City%3B_12-06-2023%29.jpg',
    heritageBlurb:
      'Named after former Misamis Oriental governor Segundo Gaston, this tree-lined plaza served as the historic town square of old Cagayan de Misamis. Anchored beside the Cagayan River and the Cathedral, it remains a vital pedestrian commons for civic gatherings.',
    historyParagraphs: [
      'Gaston Park marks the historic nucleus of modern Cagayan de Oro. In 1622, Augustinian Recollect friars led by Fray Agustín de San Pedro (“El Padre Capitán”) persuaded local Bukidnon-Lumad settlers from nearby Kalambaguhan to relocate onto this defensible riverfront promontory beside the Cagayan River.',
      'Structured as a classic Spanish-era plaza mayor flanked by the church, civic buildings, and open promenade, the square later bore the name of Misamis Oriental Governor Segundo Gaston. On April 7, 1900, the surrounding streets witnessed the fierce Battle of Cagayan de Misamis during the Philippine-American War.',
      'Today, shaded by century-old acacia trees and anchored by its central fountain, Gaston Park connects the Cathedral, Archbishop’s Palace, City Hall, and the 1922 City Museum in a continuous walkable civic triangle.',
    ],
    highlights: [
      '1622 historic settlement heart of Cagayan de Misamis beside the Cagayan River',
      'Site of the April 7, 1900 Battle of Cagayan de Misamis commemoration',
      'Illuminated musical fountain and evening civic gathering commons',
      'Direct pedestrian link to St. Augustine Cathedral and City Museum',
    ],
    timelineMilestones: [
      {
        year: '1622',
        event:
          'Kalambaguhan settlement relocated to the riverfront promontory under Recollect missions.',
      },
      {
        year: '1900',
        event:
          'Surrounding plaza served as battleground during the April 7 Battle of Cagayan de Misamis.',
      },
      {
        year: '1900s–Present',
        event:
          'Named for Governor Segundo Gaston and preserved as CDO’s flagship public commons.',
      },
    ],
    sources: [
      'Fr. Francisco R. Demetrio, S.J., The Village: Early Cagayan de Oro in Legend and History',
      'National Historical Commission of the Philippines (NHCP) Local Markers',
      'Wikipedia — Gaston Park & Cagayan de Oro History',
    ],
    advocacyNote:
      'Car-free plazas like Gaston Park thrive when linked directly to shared, low-fare motorela and walking corridors.',
    externalLinks: [
      {
        label: 'Gaston Park History (Wikipedia)',
        url: 'https://en.wikipedia.org/wiki/Gaston_Park',
        sourceType: 'article',
      },
      {
        label: 'View Exact Location on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.4755&mlon=124.6421#map=18/8.4755/124.6421',
        sourceType: 'map',
      },
    ],
  },
  {
    id: 'spot-cathedral',
    name: 'St. Augustine Metropolitan Cathedral',
    subtitle: 'Seat of the Archdiocese of Cagayan de Oro',
    category: 'religious',
    iconKey: 'cathedral',
    coordinates: [124.6417, 8.475],
    cameraPitch: 55,
    cameraBearing: -25,
    yearEstablished: '1622 (Current Church 1946–1950)',
    address: 'Fernandez St. & Capistrano St., Brgy. 1, Cagayan de Oro',
    visitingInfo:
      'Open daily for visitors and Masses (approx. 5:30 AM – 7:30 PM). Modest attire appreciated; steps from Gaston Park.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Saint_Agustine_Cathedral_%28Capistrano%2C_Cagayan_De_Oro_City%3B_12-08-2023%29.jpg/960px-Saint_Agustine_Cathedral_%28Capistrano%2C_Cagayan_De_Oro_City%3B_12-08-2023%29.jpg',
    heritageBlurb:
      'Tracing its origins to 17th-century Augustinian Recollect missions, the cathedral stands at the spiritual and historic heart of Cagayan de Oro. Rebuilt after World War II destruction, its Gothic-inspired facade faces Gaston Park and the City Museum.',
    historyParagraphs: [
      'The parish traces its lineage to 1622–1624 when Augustinian Recollect missionaries erected the first chapel of San Agustín in Cagayan de Misamis. Over the centuries, earlier timber and stone churches stood on this site—including an 1845 stone-and-brick temple overseen by Fr. Simón Loscos.',
      'During World War II, Allied bombing raids in 1945 destroyed the 19th-century church. Immediately after the war, Bishop (later Archbishop) James T.G. Hayes, S.J. spearheaded its reconstruction between 1946 and 1950 in an elegant Neo-Gothic design.',
      'Elevated to Metropolitan Cathedral in 1951, the sanctuary is celebrated for its pointed arch windows fitted with vibrant stained glass imported from New York, standing directly opposite Gaston Park.',
    ],
    highlights: [
      'Continuously active parish site since the 1622–1624 Recollect mission',
      '1946–1950 Neo-Gothic reconstruction led by Archbishop James T.G. Hayes, S.J.',
      'Historic stained-glass windows imported from New York',
      'Seat of the Roman Catholic Archdiocese of Cagayan de Oro',
    ],
    timelineMilestones: [
      {
        year: '1622–1624',
        event:
          'First San Agustín chapel established by Augustinian Recollect missionaries.',
      },
      {
        year: '1845',
        event:
          'Permanent stone-and-brick church constructed under Fr. Simón Loscos.',
      },
      {
        year: '1945',
        event:
          'Destroyed during World War II liberation air raids.',
      },
      {
        year: '1946–1951',
        event:
          'Rebuilt in Neo-Gothic style and elevated to Metropolitan Cathedral.',
      },
    ],
    sources: [
      'Archdiocese of Cagayan de Oro Historical Registry',
      'Wikipedia — Saint Augustine Metropolitan Cathedral & Archdiocese of CDO',
      'Fr. Francisco R. Demetrio, S.J. Historical Archives',
    ],
    advocacyNote:
      'Safe sidewalks and short-hop motorela drop-offs protect the walkable historic triangle around the Cathedral and riverfront.',
    externalLinks: [
      {
        label: 'St. Augustine Metropolitan Cathedral (Wikipedia)',
        url: 'https://en.wikipedia.org/wiki/Saint_Augustine_Metropolitan_Cathedral',
        sourceType: 'article',
      },
      {
        label: 'Archdiocese of Cagayan de Oro (Wikipedia)',
        url: 'https://en.wikipedia.org/wiki/Archdiocese_of_Cagayan_de_Oro',
        sourceType: 'archive',
      },
      {
        label: 'View Exact Location on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.4750&mlon=124.6417#map=18/8.4750/124.6417',
        sourceType: 'map',
      },
    ],
  },
  {
    id: 'spot-museo-de-oro',
    name: 'Museo de Oro (Xavier University)',
    subtitle: 'Mindanao Ethnohistory & Archaeology Collection',
    category: 'museum',
    iconKey: 'culture',
    coordinates: [124.646, 8.4759],
    cameraPitch: 52,
    cameraBearing: -10,
    yearEstablished: 'August 27, 1967',
    address: 'Xavier University – Ateneo de Cagayan, Corrales Ave., CDO',
    visitingInfo:
      'Open Tue–Sat (8:00 AM – 12:00 NN, 1:00 PM – 5:00 PM). Campus ID/visitor log at Corrales Ave. gate.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/en/thumb/0/08/Xavier_University_Ateneo_De_Cagayan_%28Corrales_Avenue%2C_Cagayan_De_Oro_City%3B_12-06-2023%29.jpg/960px-Xavier_University_Ateneo_De_Cagayan_%28Corrales_Avenue%2C_Cagayan_De_Oro_City%3B_12-06-2023%29.jpg',
    heritageBlurb:
      'Established within Xavier University – Ateneo de Cagayan, Museo de Oro is recognized as the first folkloric museum in the Philippines. Its galleries preserve Mindanao ethnohistory, Maranao and Lumad material culture, and archaeological finds from Huluga Caves.',
    historyParagraphs: [
      'Founded on August 27, 1967 by renowned Jesuit scholar, anthropologist, and folklorist Fr. Francisco R. Demetrio, S.J. (1920–1996) as the Xavier Folklife Museum and Archives, Museo de Oro holds the distinction of being the first folklife museum in the Philippines and the second museum established in Mindanao.',
      'Its four permanent galleries trace Northern Mindanao’s deep past—from Neolithic and Metal Age artifacts excavated at nearby Huluga Caves and Open Site to Bukidnon-Higaonon-Lumad oral epics, Maranao brassware, and Spanish-American colonial records of Cagayan de Misamis.',
      'Situated along Corrales Avenue inside Xavier University, the museum embodies how university archives and walkable downtown transit keep scholarly heritage open to students and travelers alike.',
    ],
    highlights: [
      'First folklife museum in the Philippines, founded in 1967 by Fr. Francisco Demetrio, S.J.',
      'Archaeological artifacts excavated from Cagayan de Oro’s Huluga Caves',
      'Ethnographic collections of Bukidnon, Higaonon, Lumad, and Maranao communities',
      'Dedicated gallery on local Cagayan de Misamis history & folklore archives',
    ],
    timelineMilestones: [
      {
        year: '1967',
        event:
          'Founded August 27 by Fr. Francisco R. Demetrio, S.J. as Xavier Folklife Museum & Archives.',
      },
      {
        year: '1970s–1990s',
        event:
          'Expanded Mindanao ethnohistory, Huluga archaeology, and Philippine folkloristics collections.',
      },
      {
        year: 'Present',
        event:
          'Continues as Northern Mindanao’s premier university museum and archival research center.',
      },
    ],
    sources: [
      'Xavier University – Ateneo de Cagayan (Museo de Oro Institutional Profile)',
      'Fr. Francisco R. Demetrio, S.J., Dictionary of Philippine Folk Beliefs and Customs',
      'VisitMuseums.ph & National Commission for Culture and the Arts (NCCA)',
    ],
    advocacyNote:
      'Located just a five-minute walk or motorela hop from Divisoria, university museums demonstrate how dense transit-served campuses democratize heritage.',
    externalLinks: [
      {
        label: 'Xavier University – Ateneo de Cagayan Official Site',
        url: 'https://www.xu.edu.ph/',
        sourceType: 'official',
      },
      {
        label: 'Xavier University Heritage Profile (Wikipedia)',
        url: 'https://en.wikipedia.org/wiki/Xavier_University_%E2%80%93_Ateneo_de_Cagayan',
        sourceType: 'article',
      },
      {
        label: 'View Exact Location on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.4759&mlon=124.6460#map=18/8.4759/124.6460',
        sourceType: 'map',
      },
    ],
  },
  {
    id: 'spot-three-cultures',
    name: 'Museum of Three Cultures (Capitol Univ.)',
    subtitle: 'Northern Mindanao Tri-People Heritage Gallery',
    category: 'museum',
    iconKey: 'culture',
    coordinates: [124.6515, 8.49],
    cameraPitch: 50,
    cameraBearing: -15,
    yearEstablished: '2008',
    address: 'Capitol University, Corrales Ext. – Osmeña St., Cagayan de Oro',
    visitingInfo:
      'Open Mon–Sat during university hours (approx. 8:30 AM – 4:30 PM). Accessible via Corrales Ext. / Macabalan motorelas and jeepneys.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/CUMC.jpg/960px-CUMC.jpg',
    heritageBlurb:
      'Housed inside Capitol University along Corrales Extension, the Museum of Three Cultures showcases the intertwined histories of Northern Mindanao’s Lumad, Maranao Muslim, and Christian migrant communities. Opened in 2008, it highlights indigenous textiles, brassware, and oral traditions.',
    historyParagraphs: [
      'Inaugurated in 2008 inside Capitol University along Corrales Extension, the Museum of Three Cultures was curated to honor the three foundational cultural streams of Northern Mindanao: the Indigenous Peoples (Higaonon, Bukidnon, and Subanen/Lumad), the Bangsamoro (principally Maranao), and Christian lowland settlers.',
      'Its galleries display finely woven abaca and cotton textiles, intricate Maranao *okir* woodcarvings, ceremonial *kulintang* and *gador* brassware, alongside historic photographs chronicling Cagayan de Oro’s transformation from a riverfront settlement into a regional metropolis.',
      'Located just north of C.M. Recto Avenue near Agora and Macabalan Port, it offers travelers arriving by sea or bus an immediate window into Mindanao’s pluralistic cultural fabric.',
    ],
    highlights: [
      'Tri-people curatorial focus: Indigenous Lumad, Maranao Muslim & Christian heritage',
      'Authentic Maranao okir carvings, kulintang ensembles, and ceremonial brassware',
      'Traditional handwoven textiles and Northern Mindanao photographic history',
      'Directly served by Macabalan and Corrales Extension transit lines',
    ],
    timelineMilestones: [
      {
        year: '1971',
        event:
          'Cagayan Capitol College (now Capitol University) founded along Corrales Extension.',
      },
      {
        year: '2008',
        event:
          'Museum of Three Cultures officially opened to celebrate Mindanao tri-people heritage.',
      },
    ],
    sources: [
      'Capitol University — Museum of Three Cultures Official Curatorial Guide',
      'Wikipedia — Capitol University',
    ],
    advocacyNote:
      'Direct Corrales Extension jeepneys and motorelas connect downtown commuters to northern cultural institutions without needing private vehicles.',
    externalLinks: [
      {
        label: 'Capitol University Museum of Three Cultures (Official)',
        url: 'https://www.cu.edu.ph/museum-of-three-cultures/',
        sourceType: 'official',
      },
      {
        label: 'Capitol University (Wikipedia)',
        url: 'https://en.wikipedia.org/wiki/Capitol_University',
        sourceType: 'article',
      },
      {
        label: 'View Exact Location on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.4900&mlon=124.6515#map=18/8.4900/124.6515',
        sourceType: 'map',
      },
    ],
  },
  {
    id: 'spot-macahambus',
    name: 'Macahambus Cave & Gorge',
    subtitle: '1900 Battle of Makahambus Hill & Limestone Gorge',
    category: 'nature',
    iconKey: 'cave',
    coordinates: [124.6098, 8.3788],
    cameraPitch: 48,
    cameraBearing: -20,
    yearEstablished: 'Battle of June 4, 1900',
    address: 'Macahambus Hill, Brgy. Bayanga / Lumbia corridor, CDO',
    visitingInfo:
      'Daytime eco-heritage park (approx. 8:00 AM – 5:00 PM). Ride Cogon–Lumbia (R1/R2) jeepney along Masterson Ave. south of SM Uptown.',
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/LABANAN_SA_BUROL_NG_MAKAHAMBUS.jpg/330px-LABANAN_SA_BUROL_NG_MAKAHAMBUS.jpg',
    heritageBlurb:
      'Overlooking the Cagayan River south of downtown, Macahambus Cave and Gorge mark the site of the June 4, 1900 Battle of Makahambus Hill—the first Filipino victory over American forces in Mindanao during the Philippine-American War.',
    historyParagraphs: [
      'Perched high above a dramatic bend of the Cagayan River in southern Cagayan de Oro, Macahambus Cave and Gorge combine limestone karst geology with one of Mindanao’s proudest revolutionary milestones.',
      'On June 4, 1900, during the Philippine-American War, Kagay-anon defenders under Major Apolinar Velez and Colonel Nicolas Capistrano fortified the natural hilltop ridge and canyon approaches, repelling an assault by the U.S. 40th Infantry Regiment—achieving the first documented Filipino victory over American forces in Mindanao.',
      'A National Historical Commission marker commemorates the battle near the cave entrance, where visitors can walk through the limestone cavern onto a viewing balcony overlooking the Cagayan River gorge below.',
    ],
    highlights: [
      'Site of the June 4, 1900 Battle of Makahambus Hill (first Filipino victory in Mindanao)',
      'Led by Kagay-anon revolutionary commander Major Apolinar Velez & Col. Nicolas Capistrano',
      'Natural limestone cavern opening onto a scenic veranda over the Cagayan River gorge',
      'Recognized with an official National Historical Commission historical marker',
    ],
    timelineMilestones: [
      {
        year: 'June 4, 1900',
        event:
          'Major Apolinar Velez’s forces defeat U.S. troops at the Battle of Makahambus Hill.',
      },
      {
        year: 'Post-War',
        event:
          'Preserved as a historic landmark and eco-heritage gorge along the Lumbia corridor.',
      },
    ],
    sources: [
      'National Historical Commission of the Philippines (NHCP) — Battle of Makahambus Hill',
      'Wikipedia — Macahambus Cave & Battle of Makahambus Hill',
    ],
    advocacyNote:
      'Riding the Cogon–Lumbia (R1) jeepney proves that even upland natural and historical landmarks can be explored sustainably by public transit.',
    externalLinks: [
      {
        label: 'Macahambus Cave (Wikipedia)',
        url: 'https://en.wikipedia.org/wiki/Macahambus_Cave',
        sourceType: 'article',
      },
      {
        label: 'Battle of Makahambus Hill (Wikipedia)',
        url: 'https://en.wikipedia.org/wiki/Battle_of_Makahambus_Hill',
        sourceType: 'archive',
      },
      {
        label: 'View Exact Location on OpenStreetMap',
        url: 'https://www.openstreetmap.org/?mlat=8.3788&mlon=124.6098#map=17/8.3788/124.6098',
        sourceType: 'map',
      },
    ],
  },
];
