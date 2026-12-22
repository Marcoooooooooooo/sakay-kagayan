# DESIGN.md — Warm Editorial Cartography Design System

> **Origin:** Distilled from **Sakay Kagay-an** (`sakay-kagayan.pages.dev`)  
> **Use Case:** Drop this file into any web app repository (especially cultural archives, tourism guides, civic tools, editorial publications, or interactive map/atlas apps) to reproduce this exact visual language consistently across human and AI-assisted builds.

---

## 1. Aesthetic Philosophy — *Warm Editorial Cartography*

This design system fuses **archival print-magazine typography** with **crisp, high-utility interactive interfaces**:

- **Warm Parchment Over Stark White:** Primary surfaces use warm archival paper (`#F5F0E6`) and linen (`#EFE8DA`), reserving pure white (`#FFFFFF`) strictly for inset cards, search inputs, and framed photographic plates.
- **Charcoal-Espresso Anchors:** Headers, active pills, primary CTAs, and sidebars anchor on deep espresso (`#1C1917`), never cold `#000000` or generic `#0F172A` slate.
- **Restrained Antique Gold Accents:** Gold (`#9A6B2F` on light, `#E7C68E` on dark, `#7A501C` for readable ochre text) signals heritage, active states, and section kickers—never neon gradients.
- **Sharp Architectural Geometry:** Editorial cards, sidebars, toolbars, modals, and photo plates use sharp `0px` corners (`rounded-none`) with `1px` hairline borders (`border-[#1C1917]/15` or `/20`). Rounded pills (`rounded-full` / `rounded-md`) are reserved strictly for map pins, status dots, and compact tags.
- **Serif + Italic Serif Voice:** Main titles pair light/regular display serif (`Cormorant Garamond`) with italicized contrast phrases (`<span className="italic font-normal text-[#9A6B2F]">...</span>`), grounded by clean humanist sans (`Plus Jakarta Sans`) and tabular monospace (`JetBrains Mono`) metadata.

---

## 2. Color System & Semantic Tokens

### 2.1 Core Surfaces & Ink

| Token | Hex | CSS Variable | Tailwind Usage | Role |
| --- | --- | --- | --- | --- |
| **Parchment** | `#F5F0E6` | `--bg-parchment` | `bg-[#F5F0E6]` / `bg-ivory` | Primary page, sidebar & modal body surface |
| **Warm Linen** | `#EFE8DA` | `--bg-linen` | `bg-[#EFE8DA]` | Secondary strips, table headers, search bar wells |
| **Ivory Tint** | `#FAF7F2` / `#FAF6EE` | `--bg-ivory-tint` | `bg-[#FAF6EE]` | Inset callout boxes, schedule cards, input wells |
| **Paper White** | `#FFFFFF` | `--bg-card` | `bg-white` | Elevated inset cards, photo plate mats, inputs |
| **Espresso Ink** | `#1C1917` | `--ink-primary` | `text-[#1C1917]` / `bg-espresso` | Primary text, dark headers, active buttons |
| **Obsidian Cover** | `#161412` / `#1B1815` | `--bg-obsidian` | `bg-[#1B1815]` | Full-bleed hero & monograph cover backgrounds |
| **Muted Ink** | `#5C544B` / `#3D3630` | `--ink-muted` | `text-[#1C1917]/75` | Secondary prose & captions (keep `>= 65%` opacity for contrast) |
| **Modal Scrim** | `#14110E` (55%) | `--scrim-dark` | `bg-[#14110E]/55` | Solid semi-transparent backdrop (**zero `backdrop-blur`**) |

### 2.2 Accent & Gold Hierarchy

| Token | Hex | CSS Variable | Role & Accessibility Note |
| --- | --- | --- | --- |
| **Antique Gold** | `#9A6B2F` | `--accent-gold` | Hover borders, drop-caps, primary accent (`kagayan-gold`) |
| **Deep Ochre** | `#7A501C` | `--accent-ochre` | **Accessible gold text on `#F5F0E6` / `#FFFFFF`** (use for kickers & links) |
| **Champagne Gold** | `#E7C68E` | `--accent-champagne` | **Accessible gold text/icons on `#1C1917` dark surfaces** |
| **Warm Brass** | `#D7B377` | `--accent-brass` | Sub-kickers & metadata labels on dark hero headers |

### 2.3 Semantic & Category Palette

| Meaning | Hex / Tailwind | Usage |
| --- | --- | --- |
| **Open / Good / Active** | `#047857` (`emerald-800` on `emerald-100`) | Live open status, good AQI (`<= 50`), smooth traffic (`#16A34A`) |
| **Closed / Alert / Boundary** | `#8B2635` (`rose-800` on `rose-100`) | Closed status, heavy/hazard alerts (`#DC2626`), municipal border |
| **Heritage / Museum** | `#B45309` (`amber-700`) | Historic & museum pins, moderate AQI (`#D97706`) |
| **Religious / Civic** | `#4338CA` (`indigo-700`) | Cathedrals, shrines, airports (`#4F46E5`) |
| **Nature / Biking** | `#0F766E` (`teal-700`) | Protected bikeways, parks, transit terminals |
| **Commercial / Jeepney** | `#2563EB` / `#0284C7` | Malls, public transit corridors, scenic bike trails |
| **Motorela / Shuttle** | `#EA580C` / `#7C3AED` | Local paratransit (`#EA580C`), intercity shuttle/bus (`#7C3AED`) |

---

## 3. Typography System & Legibility Rules

### 3.1 Font Pairing
1. **Display & Editorial Serif (`font-display` / `font-serif`):** `Cormorant Garamond` (`300, 400, 500, 600, 700` + `italic 300–600`)
2. **UI & Body Sans (`font-sans`):** `Plus Jakarta Sans` (`300, 400, 500, 600, 700`)
3. **Metadata & Kickers (`font-mono`):** `JetBrains Mono` (`400, 500, 600`)

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

### 3.2 Type Scale & Hierarchy

| Element | Classes |
| --- | --- |
| **Hero Display H1** | `font-display text-5xl font-light leading-[0.96] tracking-tight sm:text-7xl lg:text-[5.5rem]` |
| **Hero Italic Contrast** | `<span className="italic font-normal text-[#E7C68E]">...</span>` |
| **Section H2** | `font-display text-4xl font-light tracking-tight sm:text-5xl` |
| **Card / Place Title** | `font-display text-lg font-medium leading-snug` (or `text-3xl font-normal` in detail view) |
| **Editorial Drop Cap** | `first-letter:float-left first-letter:mr-3.5 first-letter:font-display first-letter:text-6xl first-letter:font-normal first-letter:leading-[0.82] first-letter:text-[#9A6B2F]` |
| **Section Kicker** | `font-mono text-xs uppercase tracking-[0.14em] text-[#7A501C]` |
| **Body Copy** | `text-sm font-light leading-relaxed text-[#1C1917]/80 sm:text-base` |

### 3.3 Hard Legibility Floor
- **Mono labels must stay `>= 11px–12px`** (`text-xs` preferred, `text-[10px]` only for ultra-compact status chips). Never use `9px` low-contrast gray mono text.
- **Clicked/selected labels on maps or canvases** must use high-contrast dark pills (`bg-[#1C1917] text-[#FFFDF8] border border-[#E7C68E]/70 px-2.5 py-1 text-xs font-bold shadow-lg`).

---

## 4. Borders, Radii & Spatial Layout

- **Hairline Dividers:** `border-[#1C1917]/15` for list dividers and table rules; `border-[#1C1917]/20` for interactive controls and cards.
- **Editorial Accent Rule:** `border-l-2 border-[#9A6B2F] bg-[#EFE8DA]/60 p-3.5` for advocacy notes, tips, and etymology callouts.
- **Control Grid Alignment:** Keep top-right icon buttons (`Settings`, `Zoom +`, `Zoom -`, `Recenter`) on an identical `w-9 h-9` (`36px`) right-aligned grid so vertical stacks align flush.
- **Attached Desktop Sidebar:** `w-[22.5rem] lg:w-[25.5rem]` fixed left, `bg-[#F5F0E6]`, paired with a high-contrast dark collapse handle (`h-14 w-7 border border-l-0 border-[#E7C68E]/40 bg-[#1C1917] text-[#E7C68E] shadow-xl`).

---

## 5. Reusable Component Recipes

### 5.1 Sticky Editorial Navbar (Transparent → Parchment)
```tsx
const navBgClass = isScrolled
  ? 'border-b border-[#1C1917]/12 bg-[#F5F0E6]/95 text-[#1C1917] backdrop-blur-md'
  : 'border-b border-white/10 bg-gradient-to-b from-[#14110E]/75 via-[#14110E]/40 to-transparent text-[#F5F0E6]';
```
- Left: Serif wordmark with italic surname/second word (`Sakay <span className="italic font-normal">Kagay-an</span>`).
- Center: Single-line uppercase links (`text-xs font-medium uppercase tracking-[0.14em]`) with a `1.5px` bottom active underline.
- Right: Sharp rectangular CTA (`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]`).

### 5.2 Framed Photographic Plate
```tsx
<figure className="border border-[#1C1917]/15 bg-white p-2.5 shadow-sm">
  <div className="aspect-[16/10] overflow-hidden bg-[#E2D9C7]">
    <img src="..." alt="..." loading="lazy" className="h-full w-full object-cover" />
  </div>
  <figcaption className="mt-2.5 px-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#1C1917]/75">
    Plate A • Caption text
  </figcaption>
</figure>
```

### 5.3 Hairline Stat Ledger
```tsx
<div className="grid grid-cols-2 border-y border-[#1C1917]/15 sm:grid-cols-4">
  {items.map((item, idx) => (
    <div key={item.label} className={`py-5 pr-4 ${idx > 0 ? 'sm:border-l sm:border-[#1C1917]/15 sm:pl-5' : ''}`}>
      <p className="font-display text-3xl font-light italic text-[#1C1917] sm:text-4xl">{item.figure}</p>
      <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#1C1917]/60">{item.label}</p>
    </div>
  ))}
</div>
```

### 5.4 Lag-Free Modal (Safe Over WebGL)
```tsx
<div className="fixed inset-0 z-50 flex items-center justify-center bg-[#14110E]/55 p-4" onClick={onClose}>
  <div
    onClick={(e) => e.stopPropagation()}
    className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden border border-[#1C1917]/25 bg-[#F5F0E6] text-[#1C1917] shadow-2xl"
  >
    {/* Dark Espresso Header + Scrollable Parchment Body */}
  </div>
</div>
```

### 5.5 Mobile Peek Drawer (`< 768px`)
- Default collapsed peek height (`~135px`): shows category tag, status pill, place title, compact metric pills, and a `Route Steps ▲` button (`min-h-[36px]`) so **>75% of the viewport remains open** for the map/canvas.
- Expanded state (`max-h-[78dvh]`): reveals hero media, segmented tabs, schedules/details, and step list without unmounting the container.

---

## 6. Cartography & Spatial UI Standards (Map Projects)

- **Botanical Parchment Map Palette (`high-contrast`):**
  - Land background `#F2EEE5`, residential `#EAE4D8`, water `#97CAE0`, buildings `#D6CDC0` (outline `#B3A694`).
  - Layered greenery: upland wood `#86C28C` / `#A6D69C`, parks `#8EC889`, scrub/grass `#A8D49A`, farmland `#C2DFAF`.
  - Road hierarchy: white minor roads (`#FFFFFF`), butter-cream secondary (`#FCEAA8`), warm gold trunk/primary (`#F6CE6B`), amber motorway (`#F2B866`), with warm stone casings (`#A39A8E` / `#7C6543`).
- **Stray Line Hygiene:** Hide noisy vector style artifacts (`boundary_3`, `boundary_disputed`, `*_path_pedestrian`, `*_rail*`, `park_outline`).
- **Boundary & Dynamic Outside Mask:** Render an inverted world-minus-city polygon veil (`fill-opacity` `0.52` zoomed out → `0.10` zoomed in) and automatically fade its opacity to `0` whenever the user selects an outside-city origin or destination.
- **3D & WebGL Performance Discipline:**
  - Cap DEM terrain tiles at `maxzoom: 12` (never preload heavy satellite rasters).
  - Restrict `building-3d` extrusions to `minzoom: 14.5`.
  - Pause continuous `requestAnimationFrame` glow animations when pitched in `2.5D` or `3D`.

---

## 7. Motion, Accessibility & Guardrails

1. **No `backdrop-blur` on full-screen modals/drawers over WebGL** — it causes severe compositor lag when opening, scrolling, or closing. Use solid semi-transparent dark scrims (`bg-[#14110E]/55`).
2. **No distracting infinite pulse animations on technical diagrams** — keep numbered blueprint/diagram callouts crisp and static.
3. **No mobile popup + bottom-sheet stacking** — suppress map hover/focus popups below `768px` when a bottom peek drawer is active.
4. **Always account for safe areas & mobile viewport height:** Use `h-[100dvh]`, `pb-safe`, and `pt-safe` in `index.css`.
5. **Framer Motion Discipline:** Keep transitions short (`0.14s–0.45s`, `easeOut`) and always use `viewport={{ once: true, amount: 'some' }}` for scroll reveals.

---

## 8. Drop-In Starter Kit

### CSS Base (`src/index.css`)
```css
:root {
  --bg-parchment: #F5F0E6;
  --bg-linen: #EFE8DA;
  --bg-ivory-tint: #FAF7F2;
  --bg-card: #FFFFFF;
  --ink-primary: #1C1917;
  --ink-muted: #5C544B;
  --accent-gold: #9A6B2F;
  --accent-ochre: #7A501C;
  --accent-champagne: #E7C68E;
}

@layer base {
  html, body, #root, button, input, select, textarea {
    font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  }
}

.pb-safe { padding-bottom: max(0.75rem, env(safe-area-inset-bottom)); }
.pt-safe { padding-top: max(0.75rem, env(safe-area-inset-top)); }
```

### Tailwind Config (`tailwind.config.js`)
```js
export default {
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ivory: '#F5F0E6',
        espresso: '#1C1917',
        'kagayan-gold': '#9A6B2F',
      },
    },
  },
};
```

### Prompt Snippet for Other Projects
> *"Follow `DESIGN.md` strictly: use the Warm Editorial Cartography palette (`#F5F0E6` parchment, `#EFE8DA` linen, `#1C1917` espresso anchors, `#9A6B2F`/`#7A501C`/`#E7C68E` antique gold), `Cormorant Garamond` serif + italic headings, `Plus Jakarta Sans` UI text, `JetBrains Mono` (`>= 11px`) kickers, sharp `1px` hairline borders, and zero full-screen `backdrop-blur` overlays."*
