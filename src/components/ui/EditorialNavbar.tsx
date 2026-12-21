import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface EditorialNavbarProps {
  activePage: 'landing' | 'motorela' | 'about';
  isScrolled: boolean;
  onGoLanding: () => void;
  onGoMap: () => void;
  onGoMotorela: () => void;
  onOpenCredits: () => void;
}

export const EditorialNavbar: React.FC<EditorialNavbarProps> = ({
  activePage,
  isScrolled,
  onGoLanding,
  onGoMap,
  onGoMotorela,
  onOpenCredits,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navBgClass = isScrolled
    ? 'border-b border-[#1C1917]/12 bg-[#F5F0E6]/95 text-[#1C1917] backdrop-blur-md'
    : 'border-b border-white/10 bg-gradient-to-b from-[#14110E]/75 via-[#14110E]/40 to-transparent text-[#F5F0E6]';

  const ctaClass = isScrolled
    ? 'border-[#1C1917] bg-[#1C1917] text-[#F5F0E6] hover:bg-[#9A6B2F] hover:border-[#9A6B2F]'
    : 'border-[#F5F0E6]/75 bg-[#F5F0E6]/10 text-[#F5F0E6] backdrop-blur-sm hover:bg-[#F5F0E6] hover:text-[#1C1917]';

  const activeUnderline = isScrolled ? 'bg-[#1C1917]' : 'bg-[#C48A3A]';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${navBgClass}`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8 lg:px-12">
          {/* Left: Serif Brand Wordmark */}
          <button
            type="button"
            onClick={onGoLanding}
            className="shrink-0 whitespace-nowrap text-left font-display text-2xl font-medium tracking-tight sm:text-[1.65rem]"
          >
            Sakay <span className="italic font-normal">Kagay-an</span>
          </button>

          {/* Center: Single-line uppercase links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-9 md:flex"
          >
            <button
              type="button"
              onClick={onGoLanding}
              className="relative shrink-0 whitespace-nowrap py-1 text-xs font-medium uppercase tracking-[0.14em] opacity-90 transition-opacity hover:opacity-100"
            >
              Overview
              {activePage === 'landing' && (
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] ${activeUnderline}`}
                />
              )}
            </button>

            <button
              type="button"
              onClick={onGoMotorela}
              className="relative shrink-0 whitespace-nowrap py-1 text-xs font-medium uppercase tracking-[0.14em] opacity-90 transition-opacity hover:opacity-100"
            >
              1964 Motorela
              {activePage === 'motorela' && (
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] ${activeUnderline}`}
                />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCredits}
              className="relative shrink-0 whitespace-nowrap py-1 text-xs font-medium uppercase tracking-[0.14em] opacity-90 transition-opacity hover:opacity-100"
            >
              About
              {activePage === 'about' && (
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] ${activeUnderline}`}
                />
              )}
            </button>
          </nav>

          {/* Right: Architectural CTA + Mobile Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onGoMap}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${ctaClass}`}
            >
              <span>Explore Map</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 shrink-0 items-center justify-center md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F5F0E6] px-6 py-6 text-[#1C1917] md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#1C1917]/15 pb-4">
              <span className="font-display text-2xl font-medium tracking-tight">
                Sakay <span className="italic font-normal">Kagay-an</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onGoLanding();
                }}
                className="text-left font-display text-4xl font-light tracking-tight"
              >
                <span className="mr-3 font-mono text-xs text-[#9A6B2F]">01</span>
                <span className={activePage === 'landing' ? 'italic' : ''}>
                  Overview
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onGoMotorela();
                }}
                className="text-left font-display text-4xl font-light tracking-tight"
              >
                <span className="mr-3 font-mono text-xs text-[#9A6B2F]">02</span>
                <span className={activePage === 'motorela' ? 'italic' : ''}>
                  1964 Motorela
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onGoMap();
                }}
                className="text-left font-display text-4xl font-light italic tracking-tight text-[#9A6B2F]"
              >
                <span className="mr-3 font-mono text-xs not-italic">03</span>
                Explore Interactive Map
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCredits();
                }}
                className="text-left font-display text-4xl font-light tracking-tight"
              >
                <span className="mr-3 font-mono text-xs text-[#9A6B2F]">04</span>
                About &amp; Credits
              </button>
            </nav>

            <p className="border-t border-[#1C1917]/15 pt-4 font-mono text-xs uppercase tracking-[0.18em] text-[#1C1917]/60">
              Cagayan de Oro Cultural Heritage &amp; Commuter Guide
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
