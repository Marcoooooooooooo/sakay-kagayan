import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ChevronDown,
  ChevronRight,
  Coins,
  Eye,
  Layers,
  Mountain,
  Sliders,
  Trash2,
  X,
} from 'lucide-react';
import type {
  AppSettings,
  ContrastPreset,
  FareProfile,
  MapMode,
} from '../../types';
import { clearTerrainCache } from '../../utils/terrainCache';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  terrainCacheCount: number;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  terrainCacheCount,
}) => {
  const [openGroups, setOpenGroups] = useState({
    mapMode: true,
    traffic: true,
    contrast: true,
    fares: true,
    display: false,
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const toggleGroup = (key: keyof typeof openGroups) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#14110E]/65"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-panel-title"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-sm flex-col border-l border-[#1C1917]/20 bg-[#F5F0E6] text-[#1C1917] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#1C1917]/15 bg-[#1C1917] px-5 py-4 text-[#F5F0E6]">
              <div className="flex items-center gap-3">
                <Sliders className="h-4 w-4 text-[#E7C68E]" />
                <div>
                  <h2
                    id="settings-panel-title"
                    className="font-display text-xl font-medium leading-tight"
                  >
                    Map &amp; Commuter <span className="italic">Settings</span>
                  </h2>
                  <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F0E6]/70">
                    3D Terrain, Traffic &amp; Fares
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close settings"
                className="flex h-8 w-8 items-center justify-center border border-white/20 text-[#F5F0E6]/80 transition-colors hover:border-white/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 divide-y divide-[#1C1917]/15 overflow-y-auto text-xs">
              {/* Group 1: Map Mode & Lazy 3D Terrain */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleGroup('mapMode')}
                  className="flex w-full items-center justify-between bg-[#EFE8DA]/60 px-5 py-3.5 text-left transition-colors hover:bg-[#EFE8DA]"
                >
                  <span className="flex items-center gap-2.5 font-display text-lg font-medium text-[#1C1917]">
                    <Mountain className="h-4 w-4 text-[#9A6B2F]" />
                    Map View &amp; 3D Terrain
                  </span>
                  {openGroups.mapMode ? (
                    <ChevronDown className="h-4 w-4 text-[#1C1917]/60" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-[#1C1917]/60" />
                  )}
                </button>

                {openGroups.mapMode && (
                  <div className="space-y-3 border-t border-[#1C1917]/10 px-5 py-4">
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: '2d', label: '2D Flat', desc: 'Fastest' },
                          { id: '2.5d', label: '2.5D', desc: 'Buildings' },
                          {
                            id: '3d-terrain',
                            label: '3D Terrain',
                            desc: 'Real + DEM',
                          },
                        ] as { id: MapMode; label: string; desc: string }[]
                      ).map((m) => {
                        const active = settings.mapMode === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => onUpdateSettings({ mapMode: m.id })}
                            aria-pressed={active}
                            className={`border p-2.5 text-center transition-colors ${
                              active
                                ? 'border-[#1C1917] bg-[#1C1917] text-[#F5F0E6]'
                                : 'border-[#1C1917]/20 bg-white text-[#1C1917] hover:border-[#9A6B2F]'
                            }`}
                          >
                            <p className="font-semibold">{m.label}</p>
                            <p
                              className={`mt-0.5 font-mono text-xs ${
                                active ? 'text-[#E7C68E]' : 'text-[#1C1917]/60'
                              }`}
                            >
                              {m.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateSettings({ baseLayer: 'default' })}
                        aria-pressed={settings.baseLayer === 'default'}
                        className={`border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          settings.baseLayer === 'default'
                            ? 'border-[#1C1917] bg-[#1C1917] text-[#E7C68E]'
                            : 'border-[#1C1917]/20 bg-white text-[#1C1917] hover:border-[#9A6B2F]'
                        }`}
                      >
                        Default Vector
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateSettings({ baseLayer: 'terrain' })}
                        aria-pressed={settings.baseLayer === 'terrain'}
                        className={`border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          settings.baseLayer === 'terrain'
                            ? 'border-[#1C1917] bg-[#1C1917] text-[#E7C68E]'
                            : 'border-[#1C1917]/20 bg-white text-[#1C1917] hover:border-[#9A6B2F]'
                        }`}
                      >
                        Terrain Hillshade
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 border border-[#1C1917]/15 bg-white px-3.5 py-2.5">
                      <div>
                        <p className="font-semibold text-[#1C1917]">
                          3D Elevation Cache
                        </p>
                        <p className="mt-0.5 text-xs text-[#1C1917]/65">
                          {terrainCacheCount === 0
                            ? 'Not loaded (0 tiles — zero preload)'
                            : `Cached ${terrainCacheCount} tiles locally`}
                        </p>
                      </div>
                      {terrainCacheCount > 0 && (
                        <button
                          type="button"
                          onClick={() => void clearTerrainCache()}
                          className="inline-flex items-center gap-1 border border-rose-300 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-800 hover:bg-rose-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Clear
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Group 2: Traffic Corridors */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleGroup('traffic')}
                  className="flex w-full items-center justify-between bg-[#EFE8DA]/60 px-5 py-3.5 text-left transition-colors hover:bg-[#EFE8DA]"
                >
                  <span className="flex items-center gap-2.5 font-display text-lg font-medium text-[#1C1917]">
                    <Activity className="h-4 w-4 text-emerald-700" />
                    Traffic Corridors (Live PHT)
                  </span>
                  {openGroups.traffic ? (
                    <ChevronDown className="h-4 w-4 text-[#1C1917]/60" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-[#1C1917]/60" />
                  )}
                </button>

                {openGroups.traffic && (
                  <div className="space-y-3 border-t border-[#1C1917]/10 px-5 py-4">
                    <label className="flex cursor-pointer items-center justify-between gap-3 border border-[#1C1917]/15 bg-white px-3.5 py-2.5">
                      <div>
                        <p className="font-semibold text-[#1C1917]">
                          Show CDO Traffic Areas
                        </p>
                        <p className="mt-0.5 text-xs text-[#1C1917]/65">
                          Real-time TomTom speeds snapped to 18 CDO OSM roads
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={settings.showTraffic}
                        onChange={(e) =>
                          onUpdateSettings({ showTraffic: e.target.checked })
                        }
                        className="h-4 w-4 accent-[#9A6B2F]"
                      />
                    </label>

                    <div className="border border-[#1C1917]/15 bg-white p-3">
                      <div className="flex items-center justify-between gap-2">
                        <label className="font-mono text-xs font-medium uppercase tracking-wider text-[#1C1917]/70">
                          TomTom Traffic Key
                        </label>
                        {settings.tomtomApiKey.trim() && (
                          <span className="border border-emerald-700/30 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-800">
                            Live Active
                          </span>
                        )}
                      </div>
                      <input
                        type="password"
                        value={settings.tomtomApiKey}
                        onChange={(e) =>
                          onUpdateSettings({ tomtomApiKey: e.target.value })
                        }
                        placeholder="Paste key for live TomTom speed telemetry..."
                        className="mt-2 w-full border border-[#1C1917]/20 bg-[#FAF7F2] px-3 py-2 text-xs text-[#1C1917] focus:border-[#9A6B2F] focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Group 3: Road & Surface Contrast */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleGroup('contrast')}
                  className="flex w-full items-center justify-between bg-[#EFE8DA]/60 px-5 py-3.5 text-left transition-colors hover:bg-[#EFE8DA]"
                >
                  <span className="flex items-center gap-2.5 font-display text-lg font-medium text-[#1C1917]">
                    <Layers className="h-4 w-4 text-[#0284C7]" />
                    Road &amp; Surface Contrast
                  </span>
                  {openGroups.contrast ? (
                    <ChevronDown className="h-4 w-4 text-[#1C1917]/60" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-[#1C1917]/60" />
                  )}
                </button>

                {openGroups.contrast && (
                  <div className="grid grid-cols-3 gap-2 border-t border-[#1C1917]/10 px-5 py-4">
                    {(
                      [
                        {
                          id: 'high-contrast',
                          label: 'High Contrast',
                          swatch: 'bg-[#DCE3EC] border-[#334155]',
                        },
                        {
                          id: 'standard',
                          label: 'Standard',
                          swatch: 'bg-[#F8F4F0] border-slate-300',
                        },
                        {
                          id: 'dark-civic',
                          label: 'Dark Civic',
                          swatch: 'bg-[#1E293B] border-amber-400',
                        },
                      ] as {
                        id: ContrastPreset;
                        label: string;
                        swatch: string;
                      }[]
                    ).map((c) => {
                      const active = settings.contrastPreset === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() =>
                            onUpdateSettings({ contrastPreset: c.id })
                          }
                          aria-pressed={active}
                          className={`flex flex-col items-center gap-1.5 border p-2.5 transition-colors ${
                            active
                              ? 'border-[#1C1917] bg-[#1C1917] text-[#F5F0E6]'
                              : 'border-[#1C1917]/20 bg-white text-[#1C1917] hover:border-[#9A6B2F]'
                          }`}
                        >
                          <span className={`h-4 w-8 border-2 ${c.swatch}`} />
                          <span className="text-xs font-semibold leading-tight">
                            {c.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Group 4: Fare Profile */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleGroup('fares')}
                  className="flex w-full items-center justify-between bg-[#EFE8DA]/60 px-5 py-3.5 text-left transition-colors hover:bg-[#EFE8DA]"
                >
                  <span className="flex items-center gap-2.5 font-display text-lg font-medium text-[#1C1917]">
                    <Coins className="h-4 w-4 text-[#9A6B2F]" />
                    Commuter Fare Profile
                  </span>
                  {openGroups.fares ? (
                    <ChevronDown className="h-4 w-4 text-[#1C1917]/60" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-[#1C1917]/60" />
                  )}
                </button>

                {openGroups.fares && (
                  <div className="grid grid-cols-2 gap-2 border-t border-[#1C1917]/10 px-5 py-4">
                    {(
                      [
                        { id: 'regular', label: 'Regular Fare' },
                        {
                          id: 'discounted',
                          label: 'Student / Senior / PWD (−20%)',
                        },
                      ] as { id: FareProfile; label: string }[]
                    ).map((f) => {
                      const active = settings.fareProfile === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => onUpdateSettings({ fareProfile: f.id })}
                          aria-pressed={active}
                          className={`border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#9A6B2F] bg-[#EFE8DA] text-[#1C1917] ring-1 ring-[#9A6B2F]'
                              : 'border-[#1C1917]/20 bg-white text-[#1C1917]/80 hover:border-[#9A6B2F]'
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Group 5: Display & Map Toggles */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleGroup('display')}
                  className="flex w-full items-center justify-between bg-[#EFE8DA]/60 px-5 py-3.5 text-left transition-colors hover:bg-[#EFE8DA]"
                >
                  <span className="flex items-center gap-2.5 font-display text-lg font-medium text-[#1C1917]">
                    <Eye className="h-4 w-4 text-[#1C1917]/75" />
                    Map &amp; Interface Options
                  </span>
                  {openGroups.display ? (
                    <ChevronDown className="h-4 w-4 text-[#1C1917]/60" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-[#1C1917]/60" />
                  )}
                </button>

                {openGroups.display && (
                  <div className="space-y-2 border-t border-[#1C1917]/10 px-5 py-4">
                    {(
                      [
                        {
                          key: 'showOriginPins',
                          label: 'Show all Hub, Mall, Seaport & Airport pins',
                        },
                        {
                          key: 'showLegend',
                          label: 'Show transit mode legend on map',
                        },
                        {
                          key: 'animateRouteGlow',
                          label: 'Animate active route glow',
                        },
                        {
                          key: 'autoFitRoute',
                          label: 'Auto-fit camera on route change',
                        },
                      ] as const
                    ).map((item) => (
                      <label
                        key={item.key}
                        className="flex cursor-pointer items-center justify-between gap-3 border border-[#1C1917]/15 bg-white px-3.5 py-2.5"
                      >
                        <span className="font-medium text-[#1C1917]">
                          {item.label}
                        </span>
                        <input
                          type="checkbox"
                          checked={settings[item.key]}
                          onChange={(e) =>
                            onUpdateSettings({ [item.key]: e.target.checked })
                          }
                          className="h-4 w-4 accent-[#9A6B2F]"
                        />
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
