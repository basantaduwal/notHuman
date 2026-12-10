import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { GeometricRoseEmblem } from './Navbar';
import { MagneticButton } from './MagneticButton';

interface FooterProps {
  onScrollTop: () => void;
  onNavigate: (sectionId: string) => void;
}

const EXTERNAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com', handle: '@nothuman-lab' },
  { label: 'X / Dispatch', href: 'https://x.com', handle: '@nothuman_sys' },
  { label: 'Email', href: 'mailto:hello@nothuman.studio', handle: 'hello@nothuman.studio' },
];

export function Footer({ onScrollTop, onNavigate }: FooterProps) {
  return (
    <footer
      id="terminal"
      className="relative z-10 pt-24 sm:pt-32 pb-10 border-t border-[#FFBEC3]/14 bg-[#0D0204] overflow-hidden"
    >
      {/* Subtle Crimson Ambient Uplight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-80 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 100%, rgba(163, 22, 33, 0.28) 0%, rgba(110, 13, 20, 0.12) 45%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Top Terminal Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-14 border-b border-[#FFBEC3]/12">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#FF4757] uppercase">
              04 // TERMINAL
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium text-[#F7F2F2] max-w-lg [text-wrap:balance]">
              Open for experimental collaborations, visual systems, and{' '}
              <span className="italic text-[#FF4757]">interactive builds.</span>
            </h2>
          </div>
        </div>

        {/* Middle Directory & Channels */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 border-b border-[#FFBEC3]/12">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[#F7F2F2]">
              <GeometricRoseEmblem className="w-5 h-5" />
              <span className="font-display text-xl font-semibold">notHuman</span>
            </div>
            <p className="text-sm text-[#C4AEB0] max-w-sm leading-relaxed">
              An independent laboratory exploring the synthesis of sharp computational systems and blooming organic craft.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#C4AEB0]/65">
              Index
            </p>
            <ul className="space-y-2 text-sm text-[#C4AEB0]">
              {[
                { label: '01 · Archive', id: 'archive' },
                { label: '02 · Philosophy', id: 'philosophy' },
                { label: '03 · Lab Logs', id: 'logs' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#F7F2F2] transition-colors font-mono text-xs tracking-wider"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#C4AEB0]/65">
              Channels
            </p>
            <ul className="space-y-2.5">
              {EXTERNAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between py-1 text-sm text-[#C4AEB0] hover:text-[#F7F2F2] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C4AEB0]/75 group-hover:text-[#FF4757]">
                      <span>{item.handle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Large Atmospheric Wordmark + Back to Top Row */}
        <div className="pt-12 pb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div className="font-display font-medium tracking-[-0.03em] leading-[0.88] text-[clamp(3.75rem,11vw,9.5rem)] text-[#F7F2F2] select-none">
            notHuman
          </div>

          <div className="shrink-0 self-start sm:self-center">
            <MagneticButton
              onClick={onScrollTop}
              ariaLabel="Scroll back to top"
              className="group px-7 py-3.5 rounded-full bg-[#240509] border border-[#A31621]/70 text-xs font-mono font-medium uppercase tracking-[0.22em] text-[#F7F2F2] hover:bg-[#38080F] hover:border-[#FF4757]/85 hover:shadow-[0_0_28px_rgba(163,22,33,0.38)] transition-all duration-200 gap-3"
            >
              <span>BACK TO TOP</span>
              <ArrowUp
                className="w-4 h-4 text-[#FF4757] transition-transform duration-200 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Sign-off Line */}
        <div className="pt-6 border-t border-[#FFBEC3]/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.16em] text-[#C4AEB0]/75">
          <span>© 2026 NOTHUMAN LABS. ALL RIGHTS RESERVED.</span>
          <span className="inline-flex items-center gap-2 text-[#C4AEB0]">
            <span aria-hidden="true" className="text-[#FF4757]">
              ◆
            </span>
            <span>STATUS: ACTIVE · SYS_01 // BLOOMING</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
