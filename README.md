<div align="center">

# Sakay Kagay-an
### Cagayan de Oro Cultural Heritage & Public-Transit Atlas

*Arts 1 Creative Project • Form Follows Function in Everyday Philippine Mobility*

[![Live Website](https://img.shields.io/badge/Live%20Website-sakay--kagayan.pages.dev-9A6B2F?style=for-the-badge)](https://sakay-kagayan.pages.dev)
[![Status](https://img.shields.io/badge/Status-Public%20Beta-1C1917?style=for-the-badge)](https://sakay-kagayan.pages.dev/#/about)
[![PWA Ready](https://img.shields.io/badge/PWA-Installable%20Web%20App-0F766E?style=for-the-badge)](https://sakay-kagayan.pages.dev/#/map)
[![2026 Fares](https://img.shields.io/badge/2026%20Fares-Motorela%20%26%20LTFRB-B45309?style=for-the-badge)](https://sakay-kagayan.pages.dev/#/motorela/routes-rta)

[Live App](https://sakay-kagayan.pages.dev) · [Interactive Map](https://sakay-kagayan.pages.dev/#/map) · [1964 Motorela Folio](https://sakay-kagayan.pages.dev/#/motorela) · [Blueprint](https://sakay-kagayan.pages.dev/#/blueprint) · [About](https://sakay-kagayan.pages.dev/#/about)

<br />

<img src="docs/screenshots/overview-hero.png" alt="Sakay Kagay-an Overview Cover" width="100%" />

</div>

> **Public Beta Notice:** *Sakay Kagay-an* is currently in **Beta**. Core Poblacion, Carmen, Cogon, Agora, Bulua, Uptown, and Laguindingan corridors are live, with commute routes and local transit guides expanding to more Cagayan de Oro barangays and tourist spots soon.

**Sakay Kagay-an** is an interactive cultural-heritage publication, Progressive Web App (PWA), and public-transit atlas for **Cagayan de Oro City, Northern Mindanao, Philippines**. Centered on the **1964 Cagayan de Oro Motorela** (*Philippine Patent No. 2243*) by **Rafael D. Floirendo Sr.**, the project examines how vernacular Filipino transport design embodies *"Form Follows Function"*—connecting **10 historic landmarks**, **6 scenic attractions**, and **16 transit hubs, markets, malls, and ports** through car-free neighborhood mobility.

---

## Explore the Live Project

| Section | Direct Link | Highlights |
| --- | --- | --- |
| **Overview (Editorial Cover)** | **[sakay-kagayan.pages.dev/#/](https://sakay-kagayan.pages.dev/#/)** | Magazine introduction, live transit ledger, and 10 curated Heritage Landmark plates. |
| **Interactive Transit Atlas** | **[sakay-kagayan.pages.dev/#/map](https://sakay-kagayan.pages.dev/#/map)** | Street-snapped multi-leg routing, CDO municipal boundary + dynamic outside mask, botanical greenery, Layers (`Default`, `Terrain`, `Traffic`, `Biking`, `Air Quality`, `Env Hazards`), Map Tools (`Measure Distance`, `Inspect Coords`), optimized `2D / 2.5D / 3D Terrain`, Holy Mass schedules, mobile peek drawer, and PWA **Get App**. |
| **1964 Motorela Monograph** | **[sakay-kagayan.pages.dev/#/motorela](https://sakay-kagayan.pages.dev/#/motorela)** | Seven-chapter illustrated cultural folio with centered TOC, twin Chapter I photo plates, folk craft, official 2026 CDO Motorela & LTFRB Jeepney fare matrices, 3-plate **Field Photography Gallery**, and Bisaya phrasebook. |
| **Interactive 1964 Blueprint** | **[sakay-kagayan.pages.dev/#/blueprint](https://sakay-kagayan.pages.dev/#/blueprint)** | Static, crisp clickable architectural elevation & chassis plan (`Callouts 01–07`) of Patent No. 2243. |
| **About & Credits** | **[sakay-kagayan.pages.dev/#/about](https://sakay-kagayan.pages.dev/#/about)** | Dedicated editorial project dossier, Beta status, institutional credits, open-data attributions, and 2026 fare ordinance notice. |

---

## Visual Tour

### Interactive Transit Atlas, Map Layers & Church Dossiers

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/screenshots/interactive-map.png" alt="Interactive Transit Map, CDO Boundary and Live Traffic" width="100%" />
      <br />
      <strong>Atlas, CDO Boundary &amp; Live Traffic</strong>
      <br />
      <sub>21 continuous TomTom-calibrated corridors, botanical greenery, outside-CDO mask, aligned controls &amp; PWA <em>Get App</em> footer.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/screenshots/map-layers-biking.png" alt="Map Layers Popover with OSRM Biking Routes and Air Quality" width="100%" />
      <br />
      <strong>Layers, Road-Snapped Biking &amp; AQI</strong>
      <br />
      <sub>7 OSRM-snapped cycling corridors (~49 km), 6 bike stops, Terrain hillshade, Air Quality &amp; Env Hazards.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/screenshots/cathedral-mass-route.png" alt="St. Augustine Metropolitan Cathedral Mass Schedule and Map Preview" width="100%" />
      <br />
      <strong>Church Dossier &amp; Holy Mass Schedule</strong>
      <br />
      <sub>Full Sunday, Weekday &amp; Saturday Mass schedules for St. Augustine Cathedral and Divine Mercy Shrine.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/screenshots/about-page.png" alt="Dedicated About and Credits Page" width="100%" />
      <br />
      <strong>Dedicated About &amp; Credits Dossier</strong>
      <br />
      <sub>Standalone editorial page at <code>#/about</code> (plus a lag-free modal on <code>#/map</code>).</sub>
    </td>
  </tr>
</table>

### Mobile-First Commuter UX & PWA

<table>
  <tr>
    <td width="320" align="center" valign="middle">
      <img src="docs/screenshots/mobile-iphone-mockup.png" alt="Sakay Kagay-an Mobile Peek Drawer on iPhone" width="275" />
    </td>
    <td valign="middle">
      <h4>Route-First Peek Drawer on iPhone &amp; Android</h4>
      <ul>
        <li><strong>Compact Peek Sheet (~135px):</strong> Displays place title, live Open/Closed status, fare, travel time, distance, and <code>Route Steps ▲</code>—leaving <strong>&gt;75% of the screen clear</strong> so the entire street-snapped route polyline stays visible.</li>
        <li><strong>Zero Popup Clutter:</strong> Suppresses overlapping map popups on mobile viewports (<code>&lt; 768px</code>) and auto-closes the <code>Layers</code> menu after toggling a map type or detail.</li>
        <li><strong>Instant Mobile Live Traffic:</strong> Renders PHT-calibrated speeds immediately on toggle while live TomTom readings update asynchronously.</li>
        <li><strong>Installable Web App (PWA):</strong> Includes <code>manifest.webmanifest</code>, service worker, app icons, and a <strong>Get App</strong> install flow.</li>
      </ul>
    </td>
  </tr>
</table>

### 1964 Motorela Monograph, Architectural Blueprint & 2026 Fare Matrices

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/screenshots/motorela-monograph.png" alt="1964 Motorela Monograph Hero and Centered TOC" width="100%" />
      <br />
      <strong>1964 Motorela Cultural Monograph</strong>
      <br />
      <sub>Centered chapter navigation, twin archival plates, folk craft pillars &amp; 3-plate field photography gallery.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/screenshots/blueprint.png" alt="1964 Motorela Architectural Blueprint" width="100%" />
      <br />
      <strong>Interactive Blueprint (Patent No. 2243)</strong>
      <br />
      <sub>Static, crisp clickable callouts <code>01–07</code> inspecting Floirendo's symmetrical 4-wheel prime-mover chassis.</sub>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/civic-chapters.png" alt="2026 Official CDO Motorela Tiered Fare Matrix and LTFRB Jeepney Reference" width="100%" />
  <br />
  <strong>2026 Official CDO Motorela Tiered Fare Matrix &amp; LTFRB Region X Jeepney Base Fares</strong>
</p>

---

## Platform Capabilities

| Area | Key Features |
| --- | --- |
| **Cartography & Boundary** | Supplemental Google Maps–style botanical canopy greenery, stray dashed-line cleanup, verified CDO municipal boundary (`cdo-boundary-stroke`), and dynamic outside-CDO mask that auto-clears for outside destinations (Airport, Divine Mercy, Seven Seas, Ultra Winds). |
| **Layers & Map Tools** | Starts on **Default** vector map with **Terrain** hillshade (`maxzoom: 12`, zero satellite), **Traffic**, **Biking** (7 OSRM-snapped routes + 6 stops), **Air Quality** (6 DENR-EMB baseline AQI stations), **Env Hazards** (CDRRMD / Project NOAH flood & landslide zones), **Measure Distance**, and **Inspect Coordinates**. |
| **3D Performance** | Removed heavy Esri satellite draping, capped DEM at `maxzoom: 12`, restricted `building-3d` extrusions to `minzoom: 14.5`, and paused route-glow animation loops in `2.5D` / `3D`. |
| **Verified Routing & 2026 Fares** | March 2026 CDO Motorela tiered ordinance (**₱10–₱14** regular; **₱8–₱11.20** discounted) & 2026 LTFRB Region X PUJ matrix (**₱14** traditional / **₱17** modern base 4 km), plus highway-junction-split multi-leg routing (`splitPathAtNearest`) for Divine Mercy Shrine (Bulua jeepney → westbound bus/van to Ulaliman Junction → habal-habal/uphill walk), Laguindingan Airport, Amaya View, Ultra Winds, and Seven Seas. |
| **Directory & Schedules** | 32 verified CDO locations with live `Asia/Manila` Open/Closed hours, contact info, external links, and **Holy Mass Schedules** on St. Augustine Cathedral and Divine Mercy Shrine. |

---

## Case Study & Thematic Breakdown

<details>
<summary><strong>Read the full 7-part Arts 1 thematic analysis ("Form Follows Function")</strong></summary>

1. **Introduction:** Long before ride-hailing apps, Cagayan de Oro engineered its own solution to tropical urban mobility. *Sakay Kagay-an* documents the **motorela**—a symmetrical, four-wheeled motorized carriage born in 1964—and pairs its living design story with a working commuter atlas.
2. **Historical Context:** Coined from *"motorized"* and *"caritela"* (Spanish-era horse-drawn carriage), the motorela was invented in **1964** by **Rafael D. Floirendo Sr.** and registered under **Philippine Patent No. 2243 (1965)** in Manila.
3. **Architectural & Vernacular Form:** Unlike asymmetric three-wheeled sidecar tricycles, Floirendo's design centers a **125cc–175cc motorcycle prime mover** in front of a **symmetrical four-wheeled tubular steel subframe** with dual rear wheels (`04`), low curb boarding step (`05`), and twin inward-facing benches (`06`) for **6–8 passengers**.
4. **Aesthetic Choices & Craftsmanship:** Hand-finished in neighborhood *talyer* shops using riveted galvanized iron aprons, hand-lettered route signboards, custom vinyl upholstery, and open-air windows with roll-down rain tarps—turning daily transit into a *"rolling sala."*
5. **Functionality & Everyday Mobility:** Connects 32 verified heritage landmarks, scenic spots, malls, markets, and ports via street-snapped **Motorela + LPTRP Jeepney (`R1–R5`) + Highway Bus/Shuttle** routes, live `Asia/Manila` operating hours, and 21 continuous traffic corridors.
6. **Vitality in Art & Society:** Indispensable to students of Xavier University, Capitol University, and Lourdes College as well as market vendors, the motorela faces modern pressures under LPTRP/RTA arterial rules and rising fuel costs. Mapping heritage landmarks directly onto everyday ₱10–₱14 (2026 tiered ordinance) loops advocates for preserving human-scale shared transit.
7. **Conclusion:** Enduring architecture is not limited to monumental buildings—it also lives in everyday civic vehicles shaped by local climate, street geometry, and community life.

</details>

---

## How to Run Locally

**Prerequisites:** Node.js 20+ and npm

```bash
git clone https://github.com/Marcoooooooooooo/sakay-kagayan.git
cd sakay-kagayan
npm install
npm run dev
```

*(Optional)* Create a `.env` file in the project root to enable live TomTom traffic flow and POI search locally:

```env
VITE_TOMTOM_API_KEY=your_tomtom_api_key_here
```

To build for production:

```bash
npm run build
```

---

## Rights, Dissemination & Institutional Credit

- **Institutional Credit Line:** **Arts 1, Department of Art Studies, Assoc. Prof. Gonzales, University of the Philippines**
- **Rights & Dissemination:** The author retains intellectual property over this project and its derivatives. Assoc. Prof. Gonzales and the Department of Art Studies, University of the Philippines, are granted the worldwide, indefinite right to disseminate this material strictly for non-profit, educational, and institutional purposes.

---

## Sources & Image Credits

- **Cagayan de Oro City Government:** Local Public Transport Route Plan (LPTRP), Roads and Traffic Administration (RTA) route guidelines (`cagayandeoro.gov.ph`), and March 2026 CDO Motorela Fare Ordinance (amending City Ord. No. 13431-2018).
- **LTFRB Region X:** 2026 Public Utility Jeepney (Traditional & Modern PUJ) fare matrix.
- **National Historical Commission of the Philippines (NHCP):** Historical marker records for Labanan sa Burol ng Makahambus, Macabalan Wharf, and Plaza Divisoria.
- **Map, Elevation & Telemetry Data:** OpenStreetMap contributors, OpenFreeMap, OSRM (`router.project-osrm.org`), Photon (Komoot), TomTom Traffic Flow & Search APIs, and AWS Mapzen Terrarium DEM.
- **Environmental Reference Data:** DENR-EMB Region X (Air Quality baseline stations) and CDRRMD / Project NOAH (Flood & Landslide hazard reference zones).
- **Photography & Archives:** Wikimedia Commons contributors and official Cagayan de Oro venue portals.
