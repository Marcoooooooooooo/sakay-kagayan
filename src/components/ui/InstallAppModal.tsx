import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Download, Share2, Smartphone, X } from 'lucide-react';

interface InstallAppModalProps {
  isOpen: boolean;
  canPromptInstall: boolean;
  isInstalled: boolean;
  onTriggerInstall: () => Promise<boolean>;
  onClose: () => void;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({
  isOpen,
  canPromptInstall,
  isInstalled,
  onTriggerInstall,
  onClose,
}) => {
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleInstall = async () => {
    setInstalling(true);
    try {
      await onTriggerInstall();
    } finally {
      setInstalling(false);
    }
  };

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
          aria-labelledby="install-app-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden border border-[#1C1917]/25 bg-[#F5F0E6] text-[#1C1917] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#1C1917]/15 bg-[#1C1917] px-5 py-4 text-[#F5F0E6]">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center border border-[#E7C68E]/40 bg-[#E7C68E]/10 text-[#E7C68E]">
                  <Smartphone className="h-4 w-4" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E7C68E]">
                    Progressive Web App
                  </span>
                  <h2
                    id="install-app-title"
                    className="font-display text-xl font-medium text-white"
                  >
                    Get <span className="italic">Sakay Kagay-an</span> App
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close install dialog"
                className="flex h-8 w-8 items-center justify-center border border-white/20 text-[#F5F0E6]/80 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5 text-xs leading-relaxed">
              <p className="text-[#1C1917]/80">
                Install <strong>Sakay Kagay-an</strong> on your phone or
                desktop as a standalone web app—no app store needed, launches
                full-screen straight into Cagayan de Oro’s route atlas.
              </p>

              {isInstalled ? (
                <div className="flex items-center gap-2.5 border border-emerald-700/30 bg-emerald-50 p-3.5 text-emerald-900">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
                  <span className="font-semibold">
                    Sakay Kagay-an is already installed on this device.
                  </span>
                </div>
              ) : canPromptInstall ? (
                <button
                  type="button"
                  onClick={handleInstall}
                  disabled={installing}
                  className="flex w-full items-center justify-center gap-2 bg-[#1C1917] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E7C68E] transition-colors hover:bg-[#9A6B2F] hover:text-white disabled:opacity-60"
                >
                  <Download className="h-4 w-4" />
                  <span>{installing ? 'Installing...' : 'Install Web App Now'}</span>
                </button>
              ) : (
                <div className="space-y-2.5 border border-[#1C1917]/15 bg-white p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A501C]">
                    Quick Browser Install Steps
                  </p>
                  <ul className="space-y-2 text-xs text-[#1C1917]/80">
                    <li className="flex items-start gap-2">
                      <span className="font-mono font-bold text-[#9A6B2F]">1.</span>
                      <span>
                        <strong>Chrome / Edge (Desktop &amp; Android):</strong>{' '}
                        Click the <strong>Install</strong> icon in the address
                        bar or open browser menu → <em>Install Sakay Kagay-an</em>.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-mono font-bold text-[#9A6B2F]">2.</span>
                      <span className="inline-flex flex-wrap items-center gap-1">
                        <strong>iPhone / iPad Safari:</strong> Tap{' '}
                        <Share2 className="inline h-3.5 w-3.5 text-[#7A501C]" />{' '}
                        <strong>Share</strong> → <strong>Add to Home Screen</strong>.
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
