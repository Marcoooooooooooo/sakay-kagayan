import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Bike,
  Crosshair,
  Layers,
  Map as MapIcon,
  Mountain,
  Ruler,
  Wind,
  X,
} from 'lucide-react';
import type { MapBaseLayer, MapTool } from '../../types';

interface LayersControlProps {
  baseLayer: MapBaseLayer;
  showTraffic: boolean;
  showBiking: boolean;
  showAirQuality: boolean;
  showEnvHazards: boolean;
  activeTool: MapTool;
  isSidebarCollapsed: boolean;
  hasMobileDestination: boolean;
  onChangeBaseLayer: (layer: MapBaseLayer) => void;
  onToggleTraffic: () => void;
  onToggleBiking: () => void;
  onToggleAirQuality: () => void;
  onToggleEnvHazards: () => void;
  onChangeTool: (tool: MapTool) => void;
}

export const LayersControl: React.FC<LayersControlProps> = ({
  baseLayer,
  showTraffic,
  showBiking,
  showAirQuality,
  showEnvHazards,
  activeTool,
  isSidebarCollapsed,
  hasMobileDestination,
  onChangeBaseLayer,
  onToggleTraffic,
  onToggleBiking,
  onToggleAirQuality,
  onToggleEnvHazards,
  onChangeTool,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const activeDetailsCount =
    (showTraffic ? 1 : 0) +
    (showBiking ? 1 : 0) +
    (showAirQuality ? 1 : 0) +
    (showEnvHazards ? 1 : 0);

  const desktopLeftClass = isSidebarCollapsed
    ? 'md:left-10'
    : 'md:left-[24.75rem] lg:left-[27.75rem]';

  const mobileBottomClass = hasMobileDestination
    ? 'bottom-[10.2rem]'
    : 'bottom-[7.5rem]';

  return (
    <div
      className={`pointer-events-auto fixed left-3 transition-all duration-300 md:bottom-5 ${
        isOpen ? 'z-40' : 'z-20'
      } ${mobileBottomClass} ${desktopLeftClass}`}
    >
      {isOpen && (
        <div
          role="dialog"
          aria-label="Map layers and tools"
          className="mb-2.5 flex max-h-[46dvh] w-[min(19.5rem,calc(100vw-1.5rem))] flex-col border border-[#1C1917]/25 bg-[#F5F0E6] text-[#1C1917] shadow-2xl md:max-h-[68dvh] md:w-80"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-[#1C1917]/15 bg-[#1C1917] px-3.5 py-2.5 text-[#F5F0E6]">
            <div className="flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#E7C68E]" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E7C68E]">
                Map Layers &amp; Tools
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close layers menu"
              className="flex h-6 w-6 items-center justify-center border border-white/20 text-[#F5F0E6]/80 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-3.5 overflow-y-auto p-3.5 text-xs">
            {/* Map Type (Default vs Terrain — NO Satellite) */}
            <div>
              <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A501C]">
                Map Type
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onChangeBaseLayer('default');
                    if (typeof window !== 'undefined' && window.innerWidth < 768) {
                      setIsOpen(false);
                    }
                  }}
                  aria-pressed={baseLayer === 'default'}
                  className={`flex items-center gap-2 border px-3 py-2.5 text-left transition-colors ${
                    baseLayer === 'default'
                      ? 'border-[#1C1917] bg-[#1C1917] text-[#F5F0E6]'
                      : 'border-[#1C1917]/20 bg-white text-[#1C1917] hover:border-[#9A6B2F]'
                  }`}
                >
                  <MapIcon
                    className={`h-4 w-4 shrink-0 ${
                      baseLayer === 'default' ? 'text-[#E7C68E]' : 'text-[#7A501C]'
                    }`}
                  />
                  <div>
                    <p className="font-semibold leading-none">Default</p>
                    <p
                      className={`mt-1 text-[10px] ${
                        baseLayer === 'default'
                          ? 'text-[#F5F0E6]/75'
                          : 'text-[#1C1917]/60'
                      }`}
                    >
                      Clean vector
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onChangeBaseLayer('terrain');
                    if (typeof window !== 'undefined' && window.innerWidth < 768) {
                      setIsOpen(false);
                    }
                  }}
                  aria-pressed={baseLayer === 'terrain'}
                  className={`flex items-center gap-2 border px-3 py-2.5 text-left transition-colors ${
                    baseLayer === 'terrain'
                      ? 'border-[#1C1917] bg-[#1C1917] text-[#F5F0E6]'
                      : 'border-[#1C1917]/20 bg-white text-[#1C1917] hover:border-[#9A6B2F]'
                  }`}
                >
                  <Mountain
                    className={`h-4 w-4 shrink-0 ${
                      baseLayer === 'terrain' ? 'text-[#E7C68E]' : 'text-[#047857]'
                    }`}
                  />
                  <div>
                    <p className="font-semibold leading-none">Terrain</p>
                    <p
                      className={`mt-1 text-[10px] ${
                        baseLayer === 'terrain'
                          ? 'text-[#F5F0E6]/75'
                          : 'text-[#1C1917]/60'
                      }`}
                    >
                      Hillshade
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Map Details */}
            <div className="border-t border-[#1C1917]/12 pt-3">
              <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A501C]">
                Map Details
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onToggleTraffic();
                    if (typeof window !== 'undefined' && window.innerWidth < 768) {
                      setIsOpen(false);
                    }
                  }}
                  aria-pressed={showTraffic}
                  className={`flex items-center gap-2 border px-2.5 py-2 text-left transition-colors ${
                    showTraffic
                      ? 'border-[#1C1917] bg-[#EFE8DA] font-semibold text-[#1C1917] ring-1 ring-[#9A6B2F]'
                      : 'border-[#1C1917]/15 bg-white text-[#1C1917]/80 hover:border-[#9A6B2F]'
                  }`}
                >
                  <Activity className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                  <span>Traffic</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onToggleBiking();
                    if (typeof window !== 'undefined' && window.innerWidth < 768) {
                      setIsOpen(false);
                    }
                  }}
                  aria-pressed={showBiking}
                  className={`flex items-center gap-2 border px-2.5 py-2 text-left transition-colors ${
                    showBiking
                      ? 'border-[#1C1917] bg-[#EFE8DA] font-semibold text-[#1C1917] ring-1 ring-[#0F766E]'
                      : 'border-[#1C1917]/15 bg-white text-[#1C1917]/80 hover:border-[#0F766E]'
                  }`}
                >
                  <Bike className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                  <span>Biking</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onToggleAirQuality();
                    if (typeof window !== 'undefined' && window.innerWidth < 768) {
                      setIsOpen(false);
                    }
                  }}
                  aria-pressed={showAirQuality}
                  className={`flex items-center gap-2 border px-2.5 py-2 text-left transition-colors ${
                    showAirQuality
                      ? 'border-[#1C1917] bg-[#EFE8DA] font-semibold text-[#1C1917] ring-1 ring-[#0284C7]'
                      : 'border-[#1C1917]/15 bg-white text-[#1C1917]/80 hover:border-[#0284C7]'
                  }`}
                >
                  <Wind className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                  <span>Air Quality</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onToggleEnvHazards();
                    if (typeof window !== 'undefined' && window.innerWidth < 768) {
                      setIsOpen(false);
                    }
                  }}
                  aria-pressed={showEnvHazards}
                  className={`flex items-center gap-2 border px-2.5 py-2 text-left transition-colors ${
                    showEnvHazards
                      ? 'border-[#1C1917] bg-[#EFE8DA] font-semibold text-[#1C1917] ring-1 ring-[#DC2626]'
                      : 'border-[#1C1917]/15 bg-white text-[#1C1917]/80 hover:border-[#DC2626]'
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
                  <span>Env Hazards</span>
                </button>
              </div>

              {(showBiking || showAirQuality || showEnvHazards) && (
                <div className="mt-2.5 space-y-1 border border-[#1C1917]/12 bg-white px-2.5 py-2 text-[11px] text-[#1C1917]/80">
                  {showBiking && (
                    <p className="flex items-center gap-1.5">
                      <span className="h-1 w-3.5 bg-[#0F766E]" />
                      <span>Protected Bikeway ·</span>
                      <span className="h-1 w-3.5 bg-[#16A34A]" />
                      <span>Shared ·</span>
                      <span className="h-1 w-3.5 bg-[#0284C7]" />
                      <span>Trail</span>
                    </p>
                  )}
                  {showAirQuality && (
                    <p className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
                      <span>Good AQI (≤50) ·</span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]" />
                      <span>Moderate (51–100)</span>
                    </p>
                  )}
                  {showEnvHazards && (
                    <p className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 bg-[#DC2626]/70" />
                      <span>Flood Basin ·</span>
                      <span className="h-2.5 w-2.5 bg-[#B45309]/70" />
                      <span>Landslide Watch</span>
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Map Tools */}
            <div className="border-t border-[#1C1917]/12 pt-3">
              <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A501C]">
                Map Tools
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onChangeTool(activeTool === 'measure' ? 'none' : 'measure');
                    setIsOpen(false);
                  }}
                  aria-pressed={activeTool === 'measure'}
                  className={`flex items-center gap-1.5 border px-2.5 py-2 text-left transition-colors ${
                    activeTool === 'measure'
                      ? 'border-[#1C1917] bg-[#1C1917] text-[#E7C68E]'
                      : 'border-[#1C1917]/15 bg-white text-[#1C1917] hover:border-[#9A6B2F]'
                  }`}
                >
                  <Ruler className="h-3.5 w-3.5 shrink-0" />
                  <span className="font-semibold">Measure Dist</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onChangeTool(activeTool === 'coords' ? 'none' : 'coords');
                    setIsOpen(false);
                  }}
                  aria-pressed={activeTool === 'coords'}
                  className={`flex items-center gap-1.5 border px-2.5 py-2 text-left transition-colors ${
                    activeTool === 'coords'
                      ? 'border-[#1C1917] bg-[#1C1917] text-[#E7C68E]'
                      : 'border-[#1C1917]/15 bg-white text-[#1C1917] hover:border-[#9A6B2F]'
                  }`}
                >
                  <Crosshair className="h-3.5 w-3.5 shrink-0" />
                  <span className="font-semibold">Inspect Coords</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Google Maps-Style Layers Pill Button */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-label="Open map layers and tools"
        className={`flex items-center gap-2 border px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] shadow-lg transition-colors ${
          isOpen || baseLayer === 'terrain' || activeDetailsCount > 0 || activeTool !== 'none'
            ? 'border-[#1C1917] bg-[#1C1917] text-[#E7C68E]'
            : 'border-[#1C1917]/25 bg-[#F5F0E6] text-[#1C1917] hover:bg-white'
        }`}
      >
        <Layers className="h-4 w-4" />
        <span>Layers</span>
        {(baseLayer === 'terrain' || activeDetailsCount > 0) && (
          <span className="rounded-full bg-[#E7C68E] px-1.5 py-0.5 text-[10px] font-bold leading-none text-[#1C1917]">
            {(baseLayer === 'terrain' ? 1 : 0) + activeDetailsCount}
          </span>
        )}
      </button>
    </div>
  );
};
