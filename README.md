# Sakay Kagay-an — Cagayan de Oro Heritage & Commuter Atlas

[![Live on Cloudflare Pages](https://img.shields.io/badge/Live%20Demo-sakay--kagayan.pages.dev-9A6B2F?style=flat-square)](https://sakay-kagayan.pages.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-1C1917?style=flat-square)](https://www.typescriptlang.org/)
[![React 18](https://img.shields.io/badge/React-18-1C1917?style=flat-square)](https://react.dev/)
[![MapLibre GL JS](https://img.shields.io/badge/MapLibre%20GL-4.7-1C1917?style=flat-square)](https://maplibre.org/)

**Sakay Kagay-an** is an editorial cultural-tourism web application and interactive public-transit atlas for **Cagayan de Oro City, Northern Mindanao, Philippines**. Built as an Arts 1 (UP Diliman) civic-heritage & commuting initiative, it pairs the living history of Rafael D. Floirendo Sr.’s **1964 Cagayan de Oro Motorela** (*Philippine Patent No. 2243*) with a Google Maps–style commuter route planner, real-time TomTom traffic telemetry, and verified local dossiers for 32 landmarks, attractions, malls, markets, and transit terminals.

---

## Live Application & Direct Routes

Production URL: **https://sakay-kagayan.pages.dev**

| Route | View | Description |
| --- | --- | --- |
| `#/` | **Overview (Landing Page)** | Editorial magazine introduction, 10 Heritage Landmark plates, and quick entry into the interactive map & monograph. |
| `#/map` | **Interactive Transit Atlas** | Full-screen MapLibre GL map with left Google Maps–style sidebar, live PHT Open/Closed hours, OSRM street-snapped routing, and TomTom traffic. |
| `#/motorela` | **1964 Motorela Monograph** | Seven-chapter illustrated cultural brochure covering origins, historical chronicle, Patent No. 2243 anatomy, folk craft, RTA/LPTRP rules, and Bisaya commuter guide. |
| `#/blueprint` | **Interactive 1964 Blueprint** | Deep-links directly into Chapter III of the Motorela Monograph with clickable callouts `01–07` inspecting the prime-mover subframe. |

---

## Key Features

### 1. Verified 32-Site Cagayan de Oro Directory
All 32 coordinates are audited against OpenStreetMap and TomTom Search, with bundled local photographs under `public/images/places/`:
- **10 Heritage Landmarks:** City Museum of Cagayan de Oro, Gaston Park, St. Augustine Metropolitan Cathedral, Museo de Oro (Xavier University), Museum of Three Cultures (Capitol University), Macahambus Hill Cave & Gorge, Plaza Divisoria (Golden Friendship Park), Misamis Oriental Provincial Capitol & Vicente de Lara Park, Cagayan de Oro City Hall, and General MacArthur Memorial Marker.
- **6 Commercial & Scenic Attractions:** Amaya View (Indahag Hills), Ultra Winds Mountain Resort, High Ridge, Seven Seas Waterpark & Resort (Barra, Opol), Rio de Oro Boulevard, and Divine Mercy Shrine (El Salvador).
- **16 Transit Hubs, Malls, Markets & Ports:** Cogon Market & Transit Terminal, Divisoria Kiosko Kagawasan, Carmen Market & Ysalina Bridge, Carmen Public Market, Agora Eastbound Integrated Bus Terminal, Bulua Westbound Integrated Bus Terminal, Limketkai Center, Ayala Malls Centrio, SM CDO Downtown Premier, SM City CDO Uptown, Gaisano City Mall, Gaisano Carmen, Gaisano Puerto, Gaisano Bulua, Macabalan Seaport (PPA Passenger Terminal), and Laguindingan International Airport (CGY).

### 2. Live Philippine Time (`Asia/Manila`) Open / Closed Engine
- [`src/utils/openHours.ts`](src/utils/openHours.ts) computes real-time **Open now**, **Closed**, or **Open 24 hours** status with next opening/closing times across Explore tabs, Place View dossiers, and map popups.
- Place Views for malls, markets, terminals, seaports, airports, heritage sites, and attractions display hero photography, hours, exact addresses, click-to-call phone numbers, official websites, and commuter/route notes.

### 3. Any-to-Any Street-Snapped Commuter Routing (`LPTRP` + Motorela)
- Supports preset hubs, **Search Any Place in CDO** (TomTom + Photon + Nominatim geocoding), **Use My GPS**, and **Pick on Map**.
- [`src/utils/routeEngine.ts`](src/utils/routeEngine.ts) resolves multi-leg routes combining **Magnum Express Airport Shuttles**, **CDO LPTRP Jeepneys (R1–R5)**, **Downtown Motorelas**, and **Walking segments**, snapped onto real Cagayan de Oro streets via OSRM with **Regular** and **Student / Senior / PWD (-20%)** fare profiles.

### 4. Continuous Live TomTom + IDW-Calibrated Traffic Network
- [`src/data/trafficCorridors.ts`](src/data/trafficCorridors.ts) models **21 stitched, gap-free highway and arterial corridors** from Laguindingan Airport through El Salvador, Opol, Bulua, Marcos Bridge, C.M. Recto Ave., Lapasan, Gusa, Cugman, Puerto, Sayre Highway, Coastal Road, Macabalan Port, Carmen/Vamenta, Masterson Ave. (Uptown → Macahambus), and Velez/Indahag.
- [`src/utils/trafficEngine.ts`](src/utils/trafficEngine.ts) polls live TomTom `flowSegmentData` and applies **Inverse-Distance Weighted (IDW)** spatial interpolation for outer/highland segments so the entire road network updates continuously without abrupt cut-offs.

### 5. Fast 2D Default with Zero-Preload 2.5D & 3D Terrain
- Loads in crisp flat **2D** by default (`zero preload` for DEM or Esri satellite tiles).
- Switching to **2.5D** extrudes OSM buildings; switching to **3D Terrain** caches AWS Terrarium elevation + Esri World Imagery on demand.

---

## Architecture & Project Structure

```text
sakay-kagayan/
├── public/
│   └── images/
│       ├── motorela/               # Real Cagayan de Oro / Bukidnon motorela photos
│       ├── places/                 # 32 locally bundled building & landmark photos
│       └── motorela-blueprint.jpg  # 1964 architectural blueprint plate
├── src/
│   ├── App.tsx                     # Hash router (#/, #/map, #/motorela, #/blueprint) & app state
│   ├── types/index.ts              # Domain models (HeritageSpot, TransitHub, CommercialAttraction, etc.)
│   ├── data/
│   │   ├── spots.ts                # 10 Heritage Landmarks with histories, milestones & sources
│   │   ├── attractions.ts          # 6 Commercial & Scenic Attractions
│   │   ├── hubs.ts                 # 16 Transit Terminals, Malls, Public Markets, Seaport & Airport
│   │   ├── corridors.ts            # Curated inter-hub transit corridors
│   │   ├── routes.ts               # Base inner-city motorela/jeepney routes
│   │   └── trafficCorridors.ts     # 21 continuous OSRM-snapped highway/arterial segments
│   ├── utils/
│   │   ├── openHours.ts            # Asia/Manila PHT open/closed evaluator
│   │   ├── routeEngine.ts          # Any-to-any multi-leg commuter router + OSRM snapping
│   │   ├── trafficEngine.ts        # Live TomTom flow fetcher + IDW spatial interpolation
│   │   ├── geocoder.ts             # CDO-bounded TomTom + Photon + Nominatim search
│   │   ├── mapStyle.ts             # Contrast presets & 2D/2.5D/3D layer styling
│   │   └── terrainCache.ts         # On-demand cached DEM & satellite tile protocols
│   └── components/
│       ├── map/                    # CityMap (MapLibre GL), LandmarkMarker, CommutePopup, MapControls
│       ├── pages/                  # LandingPage, MotorelaPage, MotorelaBlueprint
│       └── ui/                     # MapSidebar, SpotDrawer, SettingsPanel, EditorialNavbar, CreditsModal
└── package.json
```

---

## Local Development & Deployment

### Prerequisites
- **Node.js** 20+ and **npm**
- Optional: A **TomTom Maps API Key** for live traffic flow & POI search (`VITE_TOMTOM_API_KEY`).

### Setup
```bash
git clone https://github.com/Marcoooooooooooo/sakay-kagayan.git
cd sakay-kagayan
npm install
```

Create a `.env` file in the project root (excluded from Git via `.gitignore`):
```env
VITE_TOMTOM_API_KEY=your_tomtom_api_key_here
```

Run the development server:
```bash
npm run dev
```

Typecheck and create a production build:
```bash
npx tsc --noEmit && npm run build
```

Deploy to Cloudflare Pages:
```bash
npx wrangler pages deploy dist --project-name=sakay-kagayan --branch=main
```

---

## Data Sources & Attribution
- **Basemap & Road Geometry:** OpenStreetMap contributors via OpenFreeMap & OSRM (`router.project-osrm.org`)
- **Live Traffic & Search:** TomTom Traffic Flow API & TomTom Search API, Photon (Komoot), Nominatim
- **3D Elevation & Imagery (on demand):** Mapzen/AWS Terrain Tiles (Terrarium), Esri World Imagery
- **Transit Framework:** Cagayan de Oro Local Public Transport Route Plan (LPTRP) & Roads and Traffic Administration (RTA)
- **Photography & Archives:** Wikimedia Commons contributors, official venue portals, and Philippine historical markers (NHCP)
