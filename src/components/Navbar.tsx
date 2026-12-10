import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: 'Archive', target: 'archive' },
  { label: 'Philosophy', target: 'philosophy' },
  { label: 'Logs', target: 'logs' },
  { label: 'Terminal', target: 'terminal' },
];

export function GeometricRoseEmblem({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="13.5" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <path
        d="M16 4.5V27.5M4.5 16H27.5"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="0.75"
      />
      <path
        d="M16 8.5C19.5 8.5 22 11 22 14.5C22 18.5 18.5 22.5 16 23.5C13.5 22.5 10 18.5 10 14.5C10 11 12.5 8.5 16 8.5Z"
        stroke="#FF4757"
        strokeWidth="1.25"
      />
      <path
        d="M16 11.2C17.8 11.2 19.2 12.6 19.2 14.5C19.2 16.7 17.3 18.8 16 19.6C14.7 18.8 12.8 16.7 12.8 14.5C12.8 12.6 14.2 11.2 16 11.2Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="16" cy="15" r="1.4" fill="#FF4757" />
    </svg>
  );
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`mx-auto max-w-[1360px] pointer-events-auto rounded-full transition-all duration-300 ease-out border ${
          scrolled
            ? 'bg-[#120305]/85 backdrop-blur-xl border-[#FFBEC3]/20 py-2.5 px-4 sm:px-6 shadow-[0_14px_40px_rgba(0,0,0,0.55)]'
            : 'bg-transparent border-transparent py-3 px-1 sm:px-2 shadow-none'
        }`}
      >
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark + geometric rose emblem */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="inline-flex items-center gap-2.5 text-[#F7F2F2] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <GeometricRoseEmblem className="w-5 h-5 text-[#F7F2F2]" />
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
              notHuman
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#C4AEB0]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.target);
                }}
                className="relative py-1 hover:text-[#F7F2F2] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#FF4757] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary action + mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <MagneticButton
                onClick={() => handleNavClick('archive')}
                className="px-4 py-2 rounded-full text-xs font-mono uppercase tracking-[0.14em] bg-[#A31621]/90 hover:bg-[#FF4757] text-[#F7F2F2] border border-[#FFBEC3]/20 transition-colors duration-200 shadow-[0_0_24px_rgba(163,22,33,0.4)]"
              >
                Enter Lab
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#FFBEC3]/16 bg-[#1A0407]/80 text-[#F7F2F2] hover:border-[#FF4757]/50 transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mt-2 mx-auto max-w-[1360px] pointer-events-auto rounded-2xl glass-surface p-5 shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.target}
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.target);
                  }}
                  className="flex items-center justify-between py-3 px-3 rounded-xl text-base font-medium text-[#F7F2F2] hover:bg-[#6E0D14]/30 transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#C4AEB0]">0{NAV_ITEMS.indexOf(item) + 1}</span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick('archive')}
                className="mt-3 w-full py-3 px-4 rounded-full text-xs font-mono uppercase tracking-[0.14em] bg-[#A31621] hover:bg-[#FF4757] text-[#F7F2F2] transition-colors"
              >
                Enter Lab
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
