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
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-panel-title"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-sm flex-col border-l border-[#1C1917]/20 bg-[#F5F0E6] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#1C1917]/15 bg-[#1C1917] px-5 py-4 text-[#F5F0E6]">
              <div className="flex items-center gap-2.5">
                <Sliders className="h-4 w-4 text-[#E7C68E]" />
                <div>
                  <h2
                    id="settings-panel-title"
                    className="font-display text-lg font-medium"
                  >
                    Map &amp; Commuter <span className="italic">Settings</span>
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#F5F0E6]/65">
                    3D terrain, traffic, contrast &amp; fares
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close settings"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
              {/* Group 1: Map Mode & Lazy 3D Terrain */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => toggleGroup('mapMode')}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 font-extrabold text-slate-900"
                >
                  <span className="flex items-center gap-2">
                    <Mountain className="h-4 w-4 text-amber-600" />
                    Map View &amp; Realistic 3D
                  </span>
                  {openGroups.mapMode ? (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                {openGroups.mapMode && (
                  <div className="space-y-2.5 border-t border-slate-200/80 px-3.5 py-3">
                    <div className="grid grid-cols-3 gap-1.5">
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
                            className={`rounded-xl border p-2 text-center transition-colors ${
                              active
                                ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <p className="font-extrabold">{m.label}</p>
                            <p
                              className={`text-[10px] ${
                                active ? 'text-amber-300' : 'text-slate-400'
                              }`}
                            >
                              {m.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <label className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
                      <div>
                        <p className="font-bold text-slate-800">
                          Realistic Satellite + Buildings in 3D
                        </p>
                        <p className="text-[10px] text-slate-500">
                          Drapes Esri imagery + 3D buildings &amp; roads
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={settings.realistic3DSatellite}
                        onChange={(e) =>
                          onUpdateSettings({
                            realistic3DSatellite: e.target.checked,
                          })
                        }
                        className="h-4 w-4 accent-amber-600"
                      />
                    </label>

                    <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
                      <div>
                        <p className="font-bold text-slate-800">
                          3D Terrain &amp; Imagery Cache
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {terrainCacheCount === 0
                            ? 'Not loaded (0 tiles — zero preload)'
                            : `Cached ${terrainCacheCount} tiles locally`}
                        </p>
                      </div>
                      {terrainCacheCount > 0 && (
                        <button
                          type="button"
                          onClick={() => void clearTerrainCache()}
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-100"
                        >
                          <Trash2 className="h-3 w-3" />
                          Clear
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Group 2: Traffic Corridors */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => toggleGroup('traffic')}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 font-extrabold text-slate-900"
                >
                  <span className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-emerald-600" />
                    Traffic Corridors (Live PHT)
                  </span>
                  {openGroups.traffic ? (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                {openGroups.traffic && (
                  <div className="space-y-2 border-t border-slate-200/80 px-3.5 py-3">
                    <label className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
                      <div>
                        <p className="font-bold text-slate-800">
                          Show CDO Traffic Areas
                        </p>
                        <p className="text-[10px] text-slate-500">
                          Real-time TomTom speeds snapped to 18 CDO OSM roads
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={settings.showTraffic}
                        onChange={(e) =>
                          onUpdateSettings({ showTraffic: e.target.checked })
                        }
                        className="h-4 w-4 accent-emerald-600"
                      />
                    </label>

                    <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <label className="block text-[10px] font-bold uppercase tracking-wide text-slate-500">
                          TomTom Live Traffic Flow Key
                        </label>
                        {settings.tomtomApiKey.trim() && (
                          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-extrabold uppercase text-emerald-800">
                            Live TomTom Active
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
                        className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-800 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Group 3: Road & Surface Contrast */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => toggleGroup('contrast')}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 font-extrabold text-slate-900"
                >
                  <span className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-teal-600" />
                    Road &amp; Surface Contrast
                  </span>
                  {openGroups.contrast ? (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                {openGroups.contrast && (
                  <div className="grid grid-cols-3 gap-1.5 border-t border-slate-200/80 px-3.5 py-3">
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
                          className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 transition-colors ${
                            active
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span
                            className={`h-4 w-8 rounded-md border-2 ${c.swatch}`}
                          />
                          <span className="text-[11px] font-bold leading-tight">
                            {c.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Group 4: Fare Profile */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => toggleGroup('fares')}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 font-extrabold text-slate-900"
                >
                  <span className="flex items-center gap-2">
                    <Coins className="h-4 w-4 text-amber-600" />
                    Commuter Fare Profile
                  </span>
                  {openGroups.fares ? (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                {openGroups.fares && (
                  <div className="grid grid-cols-2 gap-1.5 border-t border-slate-200/80 px-3.5 py-3">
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
                          className={`rounded-xl border px-2.5 py-2 text-left text-[11px] font-bold transition-colors ${
                            active
                              ? 'border-amber-500 bg-amber-50 text-amber-950 ring-1 ring-amber-400'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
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
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => toggleGroup('display')}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 font-extrabold text-slate-900"
                >
                  <span className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-indigo-600" />
                    Map &amp; Interface Options
                  </span>
                  {openGroups.display ? (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                {openGroups.display && (
                  <div className="space-y-2 border-t border-slate-200/80 px-3.5 py-3">
                    {(
                      [
                        {
                          key: 'showOriginPins',
                          label: 'Show all Hub, Mall, Seaport & Airport pins',
                        },
                        {
                          key: 'showLegend',
                          label: 'Show transit & traffic legend on map',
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
                        className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2"
                      >
                        <span className="font-semibold text-slate-700">
                          {item.label}
                        </span>
                        <input
                          type="checkbox"
                          checked={settings[item.key]}
                          onChange={(e) =>
                            onUpdateSettings({ [item.key]: e.target.checked })
                          }
                          className="h-4 w-4 accent-amber-600"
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
