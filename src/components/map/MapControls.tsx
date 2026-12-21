import React from 'react';
import { Activity, Compass, Minus, Plus, Settings2 } from 'lucide-react';
import type { MapMode } from '../../types';

interface MapControlsProps {
  mapMode: MapMode;
  showTraffic: boolean;
  hasLiveTomTom: boolean;
  onChangeMapMode: (mode: MapMode) => void;
  onToggleTraffic: () => void;
  onOpenSettings: () => void;
  onRecenter: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  hasActiveRoute: boolean;
  showLegend: boolean;
}

const MODE_OPTIONS: { value: MapMode; label: string; title: string }[] = [
  { value: '2d', label: '2D', title: 'Flat 2D mode (fastest)' },
  { value: '2.5d', label: '2.5D', title: 'Tilted 3D buildings' },
  {
    value: '3d-terrain',
    label: '3D',
    title: 'Realistic 3D satellite + buildings + terrain (cached on demand)',
  },
];

export const MapControls: React.FC<MapControlsProps> = ({
  mapMode,
  showTraffic,
  hasLiveTomTom,
  onChangeMapMode,
  onToggleTraffic,
  onOpenSettings,
  onRecenter,
  onZoomIn,
  onZoomOut,
  hasActiveRoute,
  showLegend,
}) => {
  return (
    <>
      <div className="pointer-events-auto fixed right-3 top-[6.8rem] z-20 flex flex-col items-end gap-2 md:right-4 md:top-4">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleTraffic}
            aria-pressed={showTraffic}
            title={
              hasLiveTomTom
                ? 'Live TomTom traffic active (click any road for live km/h)'
                : 'CDO traffic corridors active'
            }
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-extrabold shadow-md backdrop-blur-md transition-colors ${
              showTraffic
                ? 'border-emerald-300 bg-espresso text-emerald-400'
                : 'border-slate-200/90 bg-white/95 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Activity className="h-3 w-3" />
            <span>{hasLiveTomTom ? 'Live Traffic' : 'Traffic'}</span>
            {showTraffic && (
              <span className="flex items-center gap-0.5 pl-0.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
              </span>
            )}
          </button>

          <div
            role="group"
            aria-label="Map view mode"
            className="flex items-center overflow-hidden rounded-full border border-slate-200/90 bg-white/95 p-0.5 shadow-md backdrop-blur-md"
          >
            {MODE_OPTIONS.map((opt) => {
              const active = mapMode === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChangeMapMode(opt.value)}
                  aria-pressed={active}
                  title={opt.title}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold transition-colors ${
                    active
                      ? 'bg-espresso text-amber-400 shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open map and commuter settings"
            title="Map & Commuter Settings"
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-slate-700 shadow-md backdrop-blur-md transition-colors hover:bg-slate-100 md:flex"
          >
            <Settings2 className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-md backdrop-blur-md">
          <button
            type="button"
            onClick={onZoomIn}
            aria-label="Zoom in"
            className="flex h-9 w-9 items-center justify-center text-slate-700 transition-colors hover:bg-slate-100 active:bg-slate-200"
          >
            <Plus className="h-4 w-4" />
          </button>
          <div className="h-px bg-slate-200" />
          <button
            type="button"
            onClick={onZoomOut}
            aria-label="Zoom out"
            className="flex h-9 w-9 items-center justify-center text-slate-700 transition-colors hover:bg-slate-100 active:bg-slate-200"
          >
            <Minus className="h-4 w-4" />
          </button>
          <div className="h-px bg-slate-200" />
          <button
            type="button"
            onClick={onRecenter}
            aria-label="Recenter map"
            title="Recenter map"
            className="flex h-9 w-9 items-center justify-center text-slate-700 transition-colors hover:bg-slate-100 active:bg-slate-200"
          >
            <Compass className="h-4 w-4" />
          </button>
        </div>
      </div>

      {hasActiveRoute && showLegend && (
        <div
          className="pointer-events-auto fixed bottom-10 right-3 z-10 hidden flex-wrap items-center gap-3 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold text-slate-700 shadow-md backdrop-blur-md md:flex"
          aria-label="Transit mode map legend"
        >
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-4 rounded-full bg-[#EA580C]" />
            Motorela
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-4 rounded-full bg-[#0284C7]" />
            Jeepney
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-4 rounded-full bg-[#7C3AED]" />
            Shuttle
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 border-b-2 border-dashed border-[#1E293B]" />
            Walk
          </span>
        </div>
      )}
    </>
  );
};
