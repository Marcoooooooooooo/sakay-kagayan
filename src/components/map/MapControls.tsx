import React from 'react';
import { Activity, LocateFixed, Minus, Plus, Settings2 } from 'lucide-react';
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
            className={`flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] shadow-md backdrop-blur-md transition-colors ${
              showTraffic
                ? 'border-[#1C1917] bg-[#1C1917] text-[#E7C68E]'
                : 'border-[#1C1917]/20 bg-[#F5F0E6]/95 text-[#1C1917] hover:bg-white'
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            <span>{hasLiveTomTom ? 'Live Traffic' : 'Traffic'}</span>
            {showTraffic && (
              <span
                className="flex items-center gap-0.5 pl-0.5"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
              </span>
            )}
          </button>

          <div
            role="group"
            aria-label="Map view mode"
            className="flex items-center overflow-hidden border border-[#1C1917]/20 bg-[#F5F0E6]/95 p-0.5 shadow-md backdrop-blur-md"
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
                  className={`px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-[#1C1917] text-[#E7C68E]'
                      : 'text-[#1C1917]/75 hover:bg-white'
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
            className="hidden h-8 w-8 items-center justify-center border border-[#1C1917]/20 bg-[#F5F0E6]/95 text-[#1C1917] shadow-md backdrop-blur-md transition-colors hover:bg-white md:flex"
          >
            <Settings2 className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col overflow-hidden border border-[#1C1917]/20 bg-[#F5F0E6]/95 shadow-md backdrop-blur-md">
          <button
            type="button"
            onClick={onZoomIn}
            aria-label="Zoom in"
            className="flex h-9 w-9 items-center justify-center text-[#1C1917] transition-colors hover:bg-white active:bg-[#EFE8DA]"
          >
            <Plus className="h-4 w-4" />
          </button>
          <div className="h-px bg-[#1C1917]/15" />
          <button
            type="button"
            onClick={onZoomOut}
            aria-label="Zoom out"
            className="flex h-9 w-9 items-center justify-center text-[#1C1917] transition-colors hover:bg-white active:bg-[#EFE8DA]"
          >
            <Minus className="h-4 w-4" />
          </button>
          <div className="h-px bg-[#1C1917]/15" />
          <button
            type="button"
            onClick={onRecenter}
            aria-label="Reset to Cagayan de Oro City view"
            title="Reset to Cagayan de Oro City view"
            className="flex h-9 w-9 items-center justify-center text-[#1C1917] transition-colors hover:bg-white active:bg-[#EFE8DA]"
          >
            <LocateFixed className="h-4 w-4" />
          </button>
        </div>
      </div>

      {hasActiveRoute && showLegend && (
        <div
          className="pointer-events-auto fixed bottom-10 right-3 z-10 hidden flex-wrap items-center gap-3.5 border border-[#1C1917]/20 bg-[#F5F0E6]/95 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#1C1917] shadow-md backdrop-blur-md md:flex"
          aria-label="Transit mode map legend"
        >
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-4 bg-[#EA580C]" />
            Motorela
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-4 bg-[#0284C7]" />
            Jeepney
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-4 bg-[#7C3AED]" />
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
