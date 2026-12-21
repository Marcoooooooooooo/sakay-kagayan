import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, ExternalLink, HeartHandshake, Scale, X } from 'lucide-react';
import { sourceAcknowledgments } from '../../data/citations';
import { MotorelaIcon } from '../icons/CustomIcons';

interface CreditsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAboutPage?: () => void;
}

export const CreditsModal: React.FC<CreditsModalProps> = ({
  isOpen,
  onClose,
  onOpenAboutPage,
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
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14110E]/55 p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="credits-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden border border-[#1C1917]/25 bg-[#F5F0E6] text-[#1C1917] shadow-2xl"
          >
            {/* Tourism Colophon Header */}
            <div className="flex items-center justify-between border-b border-[#1C1917]/15 bg-[#1C1917] px-6 py-4 text-[#F5F0E6]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center border border-[#E7C68E]/40 bg-[#E7C68E]/10 text-[#E7C68E]">
                  <MotorelaIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#E7C68E]">
                    Visit Cagayan de Oro • Project Colophon
                  </span>
                  <h2
                    id="credits-modal-title"
                    className="font-display text-2xl font-medium text-white"
                  >
                    About &amp; <span className="italic">Credits</span>
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close about and credits modal"
                className="flex h-8 w-8 items-center justify-center border border-white/20 text-[#F5F0E6]/80 hover:border-white/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-5 overflow-y-auto overscroll-contain px-6 py-5 text-xs leading-relaxed text-[#1C1917]/80 [contain:layout_paint]">
              {/* Project Story */}
              <div className="border border-[#1C1917]/15 bg-white p-4">
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 text-[#9A6B2F]" />
                  <h3 className="font-display text-xl font-medium text-[#1C1917]">
                    Why Sakay Kagay-an Exists
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed">
                  <strong>Sakay Kagay-an</strong> is a cultural tourism and
                  commuter navigation guide to{' '}
                  <strong>Cagayan de Oro City</strong>, built to help both
                  first-time visitors and locals explore museums, plazas,
                  cathedrals, malls, and ports via sustainable public transit—centered
                  around the city’s iconic <strong>1964 Motorela</strong>.
                </p>
              </div>

              {/* UP Diliman Arts 1 Course & Inventor Credit */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="border border-[#1C1917]/15 bg-[#EFE8DA]/75 p-4">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#7A501C]">
                    Academic Attribution
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#1C1917]">
                    Arts 1 — Department of Art Studies, Asso. Prof. Gonzales,
                    University of the Philippines
                  </p>
                </div>

                <div className="border border-[#1C1917]/15 bg-[#EFE8DA]/75 p-4">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#7A501C]">
                    Heritage Invention
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#1C1917]">
                    Honoring <strong>Rafael D. Floirendo Sr.</strong>, creator
                    of the 1964 Cagayan de Oro Motorela (Philippine Patent No.
                    2243).
                  </p>
                </div>
              </div>

              {/* Cultural & Data Acknowledgments */}
              <div>
                <div className="mb-2.5 flex items-center gap-2">
                  <HeartHandshake className="h-4 w-4 text-[#0284C7]" />
                  <h3 className="font-display text-xl font-medium text-[#1C1917]">
                    Map, Route &amp; Photography Acknowledgments
                  </h3>
                </div>
                <div className="divide-y divide-[#1C1917]/15 border-y border-[#1C1917]/15 bg-white">
                  {sourceAcknowledgments.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 px-4 py-3"
                    >
                      <div>
                        <p className="font-semibold text-[#1C1917]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#1C1917]/70">
                          {item.description}
                        </p>
                      </div>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${item.name}`}
                          className="shrink-0 border border-[#1C1917]/20 p-1.5 text-[#1C1917] hover:border-[#9A6B2F] hover:text-[#9A6B2F]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Intellectual Property & Tourism Note */}
              <div className="flex items-start gap-2.5 border-l-2 border-[#9A6B2F] bg-[#EFE8DA]/60 p-3.5 text-[#1C1917]/80">
                <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6B2F]" />
                <p className="text-xs leading-relaxed">
                  <strong>Open Heritage &amp; 2026 Fare Notice:</strong> Base map
                  data © OpenStreetMap contributors via OpenFreeMap. Landmark
                  photography is credited to Wikimedia Commons contributors
                  under CC BY-SA licenses. Motorela fares follow CDO’s 2026
                  fuel-indexed tiered ordinance (₱10–₱14 regular; ₱8–₱11.20
                  discounted) and jeepneys follow LTFRB 2026 rates (₱14
                  traditional / ₱17 modern base 4 km) with a mandatory 20%
                  discount for Students, Senior Citizens, and PWDs.
                </p>
              </div>

              {onOpenAboutPage && (
                <div className="flex justify-end border-t border-[#1C1917]/15 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAboutPage();
                    }}
                    className="inline-flex items-center gap-1.5 border border-[#1C1917] bg-[#1C1917] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#E7C68E] transition-colors hover:bg-[#9A6B2F] hover:border-[#9A6B2F] hover:text-white"
                  >
                    <span>Open Full About Page</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
