# Sakay Kagay-an — Cagayan de Oro Heritage & Commuter Atlas

> **Arts 1 Creative Project • Form Follows Function in Everyday Philippine Mobility**  
> **Live Website:** **[https://sakay-kagayan.pages.dev](https://sakay-kagayan.pages.dev)**  
> **Project Status (Beta):** *Sakay Kagay-an* is currently in **Beta**. Commute routes, fare coverage, and local transit guides will expand to support more Cagayan de Oro sites, barangays, and tourist spots soon.

**Sakay Kagay-an** is an interactive cultural-heritage publication, Progressive Web App (PWA), and public-transit atlas for **Cagayan de Oro City, Northern Mindanao, Philippines**. Centered on the **1964 Cagayan de Oro Motorela** (*Philippine Patent No. 2243*) by **Rafael D. Floirendo Sr.**, the project examines how vernacular Filipino transport design embodies *"Form Follows Function"*—connecting 10 historic landmarks, 6 scenic/commercial attractions, and 16 transit hubs, markets, malls, and ports through car-free neighborhood mobility.

---

## Explore the Live Project

| Section | Direct Link | What You Can Explore |
| --- | --- | --- |
| **Overview (Editorial Cover)** | **[sakay-kagayan.pages.dev/#/](https://sakay-kagayan.pages.dev/#/)** | Magazine introduction, live transit ledger, and 10 curated Heritage Landmark plates. |
| **Interactive Transit Atlas** | **[sakay-kagayan.pages.dev/#/map](https://sakay-kagayan.pages.dev/#/map)** | Street-snapped multi-leg routing, CDO municipal boundary + dynamic outside-CDO mask, Google Maps–style botanical greenery, Layers (`Default`, `Terrain`, `Traffic`, road-snapped `Biking`, `Air Quality`, `Env Hazards`), Map Tools (`Measure Distance`, `Inspect Coords`), optimized `2D / 2.5D / 3D Terrain`, Holy Mass schedules, mobile peek drawer, and PWA **Get App**. |
| **1964 Motorela Monograph** | **[sakay-kagayan.pages.dev/#/motorela](https://sakay-kagayan.pages.dev/#/motorela)** | Seven-chapter illustrated cultural folio with centered TOC, Chapter I twin photographic plates, historical chronicle, folk craftsmanship, official 2026 CDO Motorela & LTFRB Jeepney fare matrices, 3-plate **Motorela Field Photography Gallery**, and Bisaya commuter phrasebook. |
| **Interactive 1964 Blueprint** | **[sakay-kagayan.pages.dev/#/blueprint](https://sakay-kagayan.pages.dev/#/blueprint)** | Static, crisp clickable architectural elevation & chassis plan (`Callouts 01–07`) of Patent No. 2243. |
| **About & Credits** | **[sakay-kagayan.pages.dev/#/about](https://sakay-kagayan.pages.dev/#/about)** | Dedicated editorial project dossier, Beta status, institutional credits, open-data attributions, and 2026 fare ordinance notice (also accessible as a lag-free modal on `#/map`). |

---

## Visual Tour of the Website

### Overview & Cultural Heritage Plates
![Sakay Kagay-an Overview Page](docs/screenshots/overview-hero.png)

### Interactive Cagayan de Oro Transit Atlas, CDO Boundary & Live Traffic
![Interactive Transit Map, CDO Boundary, Greenery and Live Traffic](docs/screenshots/interactive-map.png)

### Interactive Layers, OSRM-Snapped Biking Network & Air Quality
![Map Layers Popover with Road-Snapped Biking Routes and AQI Stations](docs/screenshots/map-layers-biking.png)

### Church Dossier, Holy Mass Schedules & Route Preview
![St. Augustine Metropolitan Cathedral Mass Schedule and Map Preview](docs/screenshots/cathedral-mass-route.png)

### Mobile Peek Drawer & Route-First UX
![Mobile Compact Peek Drawer Leaving Route Polyline Clear](docs/screenshots/mobile-peek-ux.png)

### 1964 Motorela Cultural Monograph
![1964 Motorela Monograph Hero and Centered Chapter TOC](docs/screenshots/motorela-monograph.png)

### Interactive Architectural Blueprint (Patent No. 2243)
![1964 Motorela Architectural Blueprint](docs/screenshots/blueprint.png)

### 2026 CDO Motorela & LTFRB Jeepney Fare Matrices
![2026 Official CDO Motorela Tiered Fare Matrix and LTFRB Jeepney Reference](docs/screenshots/civic-chapters.png)

### Dedicated About & Credits Dossier
![Dedicated About and Credits Page](docs/screenshots/about-page.png)

---

## Platform Capabilities & Recent Upgrades

- **Cartography, CDO Boundary & Layers (No Satellite):**
  - **Botanical Greenery & Clean Vector Styling:** Supplemental natural canopy polygons for CDO's upland ridges (Indahag–Macahambus, Malasag–Cugman, Lumbia, Bugo) and river corridors paired with OpenMapTiles scrub/wood/park layers, while hiding stray discontinuous OpenFreeMap dashed lines (`boundary_*`, `*_path_pedestrian`, `*_rail*`, `park_outline`).
  - **CDO Municipal Boundary & Dynamic Outside-CDO Mask:** Displays Cagayan de Oro's verified city border (`cdo-boundary-stroke`) and lightly veils outside areas when zoomed out; selecting any destination or origin outside CDO (such as Laguindingan Airport, Divine Mercy Shrine, Seven Seas, or Ultra Winds) automatically clears the veil.
  - **Interactive Layers & Map Tools (`LayersControl`):** Starts on **Default** vector map with **Terrain** hillshade (`maxzoom: 12`), **Traffic** (off by default; instant PHT calibration + live TomTom updates across 21 corridors), **Biking** (7 OSRM road/bridge-snapped cycling routes totaling ~49 km + 6 cyclist trailheads/racks/hydration stops), **Air Quality** (6 DENR-EMB Region X baseline AQI stations), **Env Hazards** (CDRRMD / Project NOAH flood & landslide advisory zones), plus **Measure Distance** and **Inspect Coordinates** tools.
  - **Smooth 3D Performance:** Removed heavy Esri satellite raster draping, capped DEM tiles at `maxzoom: 12`, restricted `building-3d` extrusions to `minzoom: 14.5`, and paused route-glow `requestAnimationFrame` loops in `2.5D` and `3D` modes.
- **Verified Multi-Leg Routing & Official 2026 Fare Matrices:**
  - **2026 Fare Compliance:** Reflects Cagayan de Oro's March 2026 fuel-indexed Motorela fare ordinance (**₱10–₱14** regular; **₱8–₱11.20** with statutory 20% Student/Senior/PWD discount) and the 2026 LTFRB Region X PUJ matrix (**₱14** traditional / **₱17** modern base 4 km).
  - **Accurate Junction-Split Outside-CDO & Hilltop Routes:** Uses highway-junction splitting (`splitPathAtNearest`) so multi-leg routes never overlap or cut diagonally across terrain—including **Divine Mercy Shrine** (Bulua R4/R5 Jeepney → Westbound Bus/Van to Ulaliman Junction → Habal-habal or ~12 min uphill walk, explicitly noting no CDO jeepney or e-bus climbs to the shrine), **Laguindingan Airport** (Magnum Express / Airport Shuttle), **Amaya View / Ultra Winds** (Indahag/Talakag Jeepney → hilltop transfer), and **Seven Seas Waterpark** (Opol/Barra Jeepney → local tricab/motorela).
- **UX, Church Schedules, Mobile & PWA:**
  - **Decluttered Explorer & Aligned Controls:** Zoom-aware pin hierarchy, Featured Highlights + synced Category Directory (`Heritage`, `Spots`, `Malls & Markets`, `Hubs & Ports`), high-contrast dark sidebar collapse handle, aligned top-right Settings & `+ / - / Recenter` stack, and lag-free modals.
  - **Holy Mass Schedules:** Added full Sunday, Weekday, and Saturday Mass schedules + pastoral notes for **St. Augustine Metropolitan Cathedral** and **Divine Mercy Shrine**.
  - **Mobile Peek UX & PWA:** Compact mobile `SpotDrawer` peek bar (~135px) keeps >75% of the screen clear for the map and route polyline while suppressing map popups on `< 768px`; includes full PWA support (`manifest.webmanifest`, `sw.js`, app icons, and a **Get App** button in the sidebar).

---

## Case Study & Thematic Breakdown

### 1. Introduction
Long before ride-hailing apps, Cagayan de Oro engineered its own solution to tropical urban mobility. **Sakay Kagay-an** documents the **motorela**—a symmetrical, four-wheeled motorized carriage born in 1964—and pairs its living design story with a working commuter atlas so residents and first-time visitors can navigate the *City of Golden Friendship* without a private car.

### 2. Historical Context
- **From Spanish-Era *Caritela* to 1964 Invention:** Coined from *"motorized"* and *"caritela"* (horse-drawn carriage), the motorela was invented in **1964** by Cagayan de Oro businessman and mechanic **Rafael D. Floirendo Sr.**, who coupled a covered twin-wheel passenger cabin behind a single motorcycle.
- **Philippine Patent No. 2243 (1965):** Registered in Manila in 1965, the design quickly became Northern Mindanao’s signature inner-city paratransit vehicle, shaping how Poblacion, Divisoria, Cogon, and Carmen grew around human-scale streets.

### 3. Architectural & Vernacular Form
Unlike asymmetric three-wheeled sidecar tricycles found elsewhere in the Philippines, Floirendo’s design places the motorcycle drive unit at the front center of a **symmetrical four-wheeled subframe**:
- **Engine & Fork (`01`):** 125cc–175cc four-stroke motorcycle providing steering, front suspension, and chain drive repairable at any neighborhood weld shop.
- **Windshield & Cowl (`02`) & Canopy (`03`):** Aerodynamic front fairing with roof-mounted luggage rack and galvanized steel rain overhang.
- **Rear Axle (`04`), Boarding Step (`05`) & Facing Benches (`06`):** Balanced dual rear wheels supporting twin facing benches for **6–8 passengers**, eliminating side-pull instability.

### 4. Aesthetic Choices & Craftsmanship
Every motorela is hand-finished by local tinsmiths, welders, and upholsterers—combining **riveted galvanized iron sheets**, **hand-lettered route signboards**, **colorful vinyl seat trim**, and **open-air side windows** for natural cross-ventilation in Mindanao’s tropical heat. Inside, the twin facing benches turn the cabin into a *"rolling sala"* where neighbors, students, and market vendors ride face-to-face.

### 5. Functionality & Everyday Mobility
Form directly serves function in Cagayan de Oro’s narrow historic grid:
- **32 Verified Locations:** Includes **10 Heritage Landmarks** (City Museum, Gaston Park, St. Augustine Cathedral, Museo de Oro, Museum of Three Cultures, Macahambus Cave, Plaza Divisoria, Provincial Capitol, CDO City Hall, MacArthur Memorial Marker), **6 Scenic Attractions** (Amaya View, Ultra Winds, High Ridge, Seven Seas Waterpark, Rio de Oro Blvd., Divine Mercy Shrine), and **16 Transit Hubs, Malls, Markets & Ports** (Cogon Market, Carmen Public Market, Agora & Bulua Bus Terminals, Limketkai, Centrio, SM Downtown & Uptown, Gaisano branches, Macabalan Seaport, and Laguindingan Airport).
- **Live Operating Status & Street-Snapped Routing:** Computes real-time Philippine Time (`Asia/Manila`) Open/Closed hours, multi-leg **Motorela + LPTRP Jeepney (`R1–R5`) + Highway Bus/Shuttle** routes with Student/Senior/PWD (-20%) fare discounts, and **21 continuous highway/arterial traffic corridors** calibrated from live TomTom flow.

### 6. Interpretation: Vitality in Art & Society
Today, the motorela remains indispensable to students of Xavier University, Capitol University, and Lourdes College, as well as market vendors and downtown commuters. At the same time, it faces modern urban pressures—from arterial highway restrictions under the **Local Public Transport Route Plan (LPTRP)** and **Roads and Traffic Administration (RTA)** to rising fuel costs and car-centric congestion. By mapping heritage landmarks directly onto everyday ₱10–₱14 (2026 tiered ordinance) motorela loops, *Sakay Kagay-an* advocates for preserving human-scale, shared public transit as living cultural heritage.

### 7. Conclusion
*Sakay Kagay-an* demonstrates that enduring architecture is not limited to monumental buildings—it also lives in everyday civic vehicles shaped by local climate, street geometry, and community life. Protecting the motorela and its walkable Poblacion corridors keeps Cagayan de Oro’s heritage accessible, affordable, and alive for future generations.

---

## How to Run Locally

### Prerequisites
- **Node.js** 20+ and **npm**

### Setup & Development
```bash
git clone https://github.com/Marcoooooooooooo/sakay-kagayan.git
cd sakay-kagayan
npm install
```

*(Optional)* To enable live TomTom traffic flow and POI search locally, create a `.env` file in the project root:
```env
VITE_TOMTOM_API_KEY=your_tomtom_api_key_here
```

Start the local development server:
```bash
npm run dev
```

Create a production build:
```bash
npm run build
```

---

## Rights, Dissemination & Institutional Credit

- **Institutional Credit Line:** **Arts 1, Department of Art Studies, Assoc. Prof. Gonzales, University of the Philippines**
- **Rights & Dissemination:** The author retains intellectual property over this project and its derivatives. Assoc. Prof. Gonzales and the Department of Art Studies, University of the Philippines, are granted the worldwide, indefinite right to disseminate this material strictly for non-profit, educational, and institutional purposes.

---

## Sources & Image Credits

- **Cagayan de Oro City Government:** Local Public Transport Route Plan (LPTRP), Roads and Traffic Administration (RTA) route guidelines (`cagayandeoro.gov.ph`), and the March 2026 CDO Motorela Fare Ordinance (amending City Ord. No. 13431-2018).
- **LTFRB Region X:** 2026 Public Utility Jeepney (Traditional & Modern PUJ) fare matrix.
- **National Historical Commission of the Philippines (NHCP):** Historical marker records for Labanan sa Burol ng Makahambus, Macabalan Wharf, and Plaza Divisoria.
- **Map, Elevation & Telemetry Data:** OpenStreetMap contributors, OpenFreeMap, OSRM (`router.project-osrm.org`), Photon (Komoot), TomTom Traffic Flow & Search APIs, and AWS Mapzen Terrarium DEM.
- **Environmental Reference Data:** DENR-EMB Region X (Air Quality baseline stations) and CDRRMD / Project NOAH (Flood & Landslide hazard reference zones).
- **Photography & Archives:** Wikimedia Commons contributors and official Cagayan de Oro venue portals.
