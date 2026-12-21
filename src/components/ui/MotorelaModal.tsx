import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import { MotorelaIcon } from '../icons/CustomIcons';

interface MotorelaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MotorelaModal: React.FC<MotorelaModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="motorela-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88dvh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-amber-50/70 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-600 text-white shadow-sm">
                  <MotorelaIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                    Living Heritage &amp; Advocacy
                  </span>
                  <h2
                    id="motorela-modal-title"
                    className="text-base font-extrabold text-slate-900"
                  >
                    The 1964 Cagayan de Oro Motorela
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Motorela heritage modal"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-4 overflow-y-auto px-5 py-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3.5">
                <p className="font-bold text-amber-950">
                  Invented in CDO in 1964 • Patent No. 2243
                </p>
                <p className="mt-1 text-xs text-amber-900">
                  Created by Cagayan de Oro mechanic and inventor{' '}
                  <strong>Rafael D. Floirendo Sr.</strong>, the motorela fuses
                  “motorized” and “caritela” into a four-wheeled covered cab
                  built around a motorcycle—designed to carry 6 to 7 passengers
                  safely and affordably.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
                  Open-Source Vernacular Design
                </h3>
                <p className="mt-1">
                  Rather than remaining locked behind corporate manufacturing,
                  the motorela evolved through local CDO welding shops and
                  tinkers. Hand-painted signboards, custom roof canopies, and
                  compact chassis proportions turned it into a kinetic folk art
                  form woven into the city’s everyday streetscape.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
                  Why Public Transit Matters for Heritage
                </h3>
                <p className="mt-1">
                  Car-centric tourism isolates landmarks behind parking lots and
                  congested avenues. By framing ₱10 motorela hops and jeepney
                  corridors as the primary way to reach Gaston Park, the Old
                  Water Tower, and Macahambus, <em>Sakay Kagay-an</em> treats
                  commuter infrastructure itself as living cultural heritage.
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <ShieldCheck className="h-4 w-4 text-teal-600" />
                  <span>Read more on Wikipedia: Motorela</span>
                </div>
                <a
                  href="https://en.wikipedia.org/wiki/Motorela"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-[11px] font-bold text-white hover:bg-slate-800"
                >
                  Open <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
