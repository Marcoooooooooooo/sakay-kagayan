# Sakay Kagay-an — Cagayan de Oro Heritage & Commuter Guide

**Live Site:** https://sakay-kagayan.pages.dev

An interactive 2D / 2.5D / 3D commuter route finder and cultural heritage tourism web application for **Cagayan de Oro City** (developed for Arts 1, Department of Art Studies, University of the Philippines Diliman).

## Features
- **Anywhere-to-Anywhere CDO Route Finder:** Search any place, barangay, school, mall, or landmark in Cagayan de Oro (via Photon + Nominatim OSM geocoding) or drop a custom pin / use GPS, with street-aligned OSRM routing and official CDO LPTRP route codes (`Lumbia R1/R2`, `Carmen R3`, `Bulua R4/R5`, `Puerto R1`, `Macabalan R1/R5`).
- **13 Curated Starting Points & 6 Heritage Landmarks:** Covers Cogon Market, Plaza Divisoria, Macabalan Seaport, major malls (SM, Ayala Centrio, Limketkai, Gaisano), and Laguindingan Airport, connecting to historic museums, plazas, churches, and Macahambus Cave.
- **Live Traffic Snapped to OSM Roads:** Real-time TomTom Flow Segment telemetry mapped onto 18 exact OpenStreetMap arterial corridors in Cagayan de Oro (with automatic Manila-time fallback when no API key is configured).
- **2D Default + Lazy-Cached 3D Terrain & Satellite:** Fast flat 2D mode on initial load; 3D AWS Terrarium elevation and Esri World Imagery tiles cache locally only on demand when switching to 3D.
- **1964 Motorela Heritage Brochure & Blueprint:** Comprehensive tourism brochure chronicling Rafael D. Floirendo Sr.'s 1964 invention (Philippine Patent No. 2243), interactive 7-part architectural blueprint, comparison table, folk craft guide, RTA overview, and interactive Bisaya commuter phrasebook.

## Tech Stack
- **Frontend:** React 18, TypeScript (strict), Tailwind CSS v3, Framer Motion, Lucide React
- **Mapping:** MapLibre GL JS v4.7 (`OpenFreeMap` Liberty vector tiles + OSRM + TomTom Flow Segment Data + AWS Terrarium DEM + Esri World Imagery)
- **Build & Hosting:** Vite 6 + Cloudflare Pages

## Local Setup & Deployment
```bash
npm install
cp .env.example .env   # optional: add VITE_TOMTOM_API_KEY
npm run dev
```

Build and deploy to Cloudflare Pages:
```bash
npm run build
npm run deploy
```
