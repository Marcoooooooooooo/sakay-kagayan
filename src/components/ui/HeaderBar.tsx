import React from 'react';
import { ChevronDown, Info, MapPin, Settings2 } from 'lucide-react';
import type { OriginPoint } from '../../types';
import { MotorelaIcon } from '../icons/CustomIcons';

interface HeaderBarProps {
  origin: OriginPoint;
  isOriginSheetOpen: boolean;
  onToggleOriginSheet: () => void;
  onGoLanding: () => void;
  onOpenMotorelaPage: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
}

/**
 * Floating compact two-row top bar for mobile viewports (< 768px).
 */
export const HeaderBar: React.FC<HeaderBarProps> = ({
  origin,
  isOriginSheetOpen,
  onToggleOriginSheet,
  onGoLanding,
  onOpenMotorelaPage,
  onOpenSettings,
  onOpenCredits,
}) => {
  const originLabel =
    origin.type === 'preset' ? origin.hub.shortName : origin.shortLabel;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col gap-1.5 px-3 pt-3 md:hidden">
      {/* Row 1: Full brand title + Motorela page, Settings & Credits */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onGoLanding}
          title="Back to Landing Page"
          className="pointer-events-auto flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-amber-200/80 bg-ivory/95 px-3 py-1.5 text-left shadow-lg backdrop-blur-md"
        >
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-espresso text-amber-400">
            <MotorelaIcon className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate font-display text-base font-medium tracking-tight text-espresso">
              Sakay <span className="italic">Kagay-an</span>
            </h1>
            <p className="truncate text-[10px] font-medium text-slate-600">
              Visit CDO • Heritage Transit
            </p>
          </div>
        </button>

        <div className="pointer-events-auto flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenMotorelaPage}
            aria-label="1964 Motorela History & Blueprint"
            title="1964 Motorela Blueprint"
            className="flex h-10 items-center gap-1 rounded-2xl border border-amber-300 bg-amber-500 px-2.5 text-xs font-extrabold text-white shadow-lg transition-transform hover:bg-amber-600 active:scale-95"
          >
            <MotorelaIcon className="h-4 w-4" />
            <span>1964</span>
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open map and commuter settings"
            title="Settings"
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200/90 bg-white/95 text-slate-700 shadow-lg backdrop-blur-md transition-transform hover:bg-slate-50 active:scale-95"
          >
            <Settings2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenCredits}
            aria-label="About and Academic Credits"
            title="About & Credits"
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200/90 bg-white/95 text-slate-700 shadow-lg backdrop-blur-md transition-transform hover:bg-slate-50 active:scale-95"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Row 2: Compact clickable Route Search pill (From / To any place in CDO) */}
      <button
        type="button"
        onClick={onToggleOriginSheet}
        aria-expanded={isOriginSheetOpen}
        className="pointer-events-auto inline-flex w-fit max-w-[calc(100vw-8.5rem)] items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-md backdrop-blur-md"
      >
        <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-600" />
        <span className="truncate">From: {originLabel} • Search CDO</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform ${
            isOriginSheetOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
    </header>
  );
};
