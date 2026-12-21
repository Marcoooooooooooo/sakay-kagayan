import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, ExternalLink, HeartHandshake, Scale, X } from 'lucide-react';
import { sourceAcknowledgments } from '../../data/citations';
import { MotorelaIcon } from '../icons/CustomIcons';

interface CreditsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreditsModal: React.FC<CreditsModalProps> = ({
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
          aria-labelledby="credits-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-amber-200/80 bg-ivory shadow-2xl"
          >
            {/* Tourism Colophon Header */}
            <div className="flex items-center justify-between border-b border-amber-200/70 bg-espresso px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500 text-espresso shadow-sm">
                  <MotorelaIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-accent text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    Visit Cagayan de Oro • Project Colophon
                  </span>
                  <h2
                    id="credits-modal-title"
                    className="font-display text-lg font-bold text-white"
                  >
                    About &amp; Credits — Sakay Kagay-an
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close about and credits modal"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-4 overflow-y-auto px-5 py-5 text-xs leading-relaxed text-slate-700">
              {/* Project Story */}
              <div className="rounded-2xl border border-amber-200/80 bg-white p-4 shadow-xs">
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 text-kagayan-gold" />
                  <h3 className="font-display text-sm font-bold text-espresso">
                    Why Explore CDO by Public Transit?
                  </h3>
                </div>
                <p className="mt-1.5 text-slate-600">
                  <em>Sakay Kagay-an</em> is an interactive cultural tourism and
                  commuter guide celebrating Cagayan de Oro’s{' '}
                  <strong>1964 Motorela</strong>—invented by{' '}
                  <strong>Rafael D. Floirendo Sr. (Patent #2243)</strong>. By
                  mapping real jeepney, motorela, seaport, and airport routes
                  alongside heritage landmarks, it invites travelers to experience
                  the City of Golden Friendship without relying on private cars.
                </p>
              </div>

              {/* Institutional Credit & IP */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-800 bg-espresso p-4 text-white">
                  <p className="font-accent text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    Academic Context
                  </p>
                  <p className="mt-1.5 font-display text-sm font-bold leading-snug text-white">
                    Arts 1 — Department of Art Studies, Asso. Prof. Gonzales,
                    University of the Philippines
                  </p>
                </div>

                <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200/80 bg-white p-4">
                  <Scale className="mt-0.5 h-4 w-4 shrink-0 text-kagayan-gold" />
                  <div>
                    <h3 className="font-display text-xs font-bold text-espresso">
                      Intellectual Property Notice
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                      The student author retains full intellectual property rights
                      over this project and its derivatives. The UP Department of
                      Art Studies holds non-profit educational dissemination
                      rights.
                    </p>
                  </div>
                </div>
              </div>

              {/* Open Data & Cultural Partners (Tourism Acknowledgments) */}
              <div>
                <div className="mb-2 flex items-center gap-1.5">
                  <HeartHandshake className="h-4 w-4 text-teal-600" />
                  <h3 className="font-display text-sm font-bold text-espresso">
                    Map, Transit &amp; Cultural Acknowledgments
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {sourceAcknowledgments.map((src) => (
                    <a
                      key={src.id}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-2xl border border-amber-200/70 bg-white p-3 transition-colors hover:border-amber-400 hover:bg-amber-50/40"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 font-accent text-[9px] font-bold uppercase tracking-wider text-amber-900">
                            {src.category}
                          </span>
                          <ExternalLink className="h-3 w-3 text-slate-400 group-hover:text-amber-700" />
                        </div>
                        <p className="mt-1.5 font-display text-xs font-bold text-espresso">
                          {src.name}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
                          {src.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Traveler Fare Note */}
              <p className="rounded-2xl border border-amber-200/70 bg-amber-50/70 p-3 text-[11px] text-amber-950">
                <strong>Traveler Note:</strong> Displayed motorela, jeepney, and
                airport shuttle fares (₱) and travel durations are approximate
                guides and may vary with local Cagayan de Oro RTA and LTFRB
                tariff updates.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
