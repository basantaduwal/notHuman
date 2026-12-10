import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { Specimen, SPECIMENS } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SpecimenVisual } from './SpecimenVisual';

gsap.registerPlugin(ScrollTrigger);

interface ArchiveGridProps {
  onSelectSpecimen: (specimen: Specimen) => void;
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Specimens' },
  { id: 'systems', label: 'Morphology & Topology' },
  { id: 'studies', label: 'Optical & Motion' },
] as const;

type FilterId = (typeof FILTER_OPTIONS)[number]['id'];

function SpecimenCard({
  specimen,
  onSelect,
}: {
  specimen: Specimen;
  onSelect: (specimen: Specimen) => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!cardRef.current || e.pointerType === 'touch') return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setGlowPos((prev) => ({ ...prev, active: false }));
  };

  const spanClass =
    specimen.gridSpan === 'wide'
      ? 'lg:col-span-7'
      : specimen.gridSpan === 'narrow'
        ? 'lg:col-span-5'
        : 'lg:col-span-6';

  return (
    <div className={`specimen-card-wrap will-change-transform ${spanClass}`}>
      <button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(specimen)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="w-full h-full group relative text-left rounded-2xl glass-surface p-5 sm:p-6 transition-transform duration-300 ease-out hover:-translate-y-1 flex flex-col justify-between overflow-hidden cursor-pointer"
      >
      {/* Interactive Cursor-Tracking Radial Surface & Border Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 rounded-2xl"
        style={{
          opacity: glowPos.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${glowPos.x}% ${glowPos.y}%, rgba(255, 71, 87, 0.14), rgba(163, 22, 33, 0.06) 40%, transparent 70%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 rounded-2xl"
        style={{
          opacity: glowPos.active ? 1 : 0,
          boxShadow: 'inset 0 0 0 1px rgba(255, 71, 87, 0.35)',
        }}
      />

      <div className="relative z-10 w-full">
        {/* Top Metadata Row — Clean Unboxed Text with Typographic Separators */}
        <div className="flex items-center justify-between gap-4 text-[11px] font-mono tracking-[0.14em] text-[#C4AEB0]">
          <div className="flex items-center gap-2 min-w-0 truncate">
            <span className="text-[#FF4757]">{specimen.index}</span>
            <span aria-hidden="true" className="text-[#FFBEC3]/25">
              /
            </span>
            <span className="truncate">{specimen.category}</span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#C4AEB0] group-hover:text-[#FF4757] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
        </div>

        {/* Procedural Visual Stage */}
        <SpecimenVisual
          type={specimen.visualType}
          className="mt-4 h-44 sm:h-52 w-full"
        />

        {/* Editorial Title & Summary */}
        <div className="mt-5">
          <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium tracking-tight text-[#F7F2F2] group-hover:text-white transition-colors">
            {specimen.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#C4AEB0] line-clamp-2">
            {specimen.summary}
          </p>
        </div>
      </div>

      {/* Bottom Unboxed Tech / Medium Metadata */}
      <div className="relative z-10 mt-6 pt-4 border-t border-[#FFBEC3]/12 flex items-center justify-between gap-4 text-[11px] font-mono tracking-[0.08em] text-[#C4AEB0]/85 w-full">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {specimen.mediums.map((medium, idx) => (
            <React.Fragment key={medium}>
              <span>{medium}</span>
              {idx < specimen.mediums.length - 1 && (
                <span aria-hidden="true" className="text-[#FF4757]/60">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
        <span className="shrink-0 text-[#C4AEB0]/60">{specimen.year}</span>
      </div>
      </button>
    </div>
  );
}

export function ArchiveGrid({ onSelectSpecimen }: ArchiveGridProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const reducedMotion = useReducedMotion();

  const filteredSpecimens = SPECIMENS.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'systems') {
      return (
        item.visualType === 'phyllotaxis' ||
        item.visualType === 'vascular' ||
        item.visualType === 'resonance'
      );
    }
    return (
      item.visualType === 'waveform' ||
      item.visualType === 'refraction' ||
      item.visualType === 'typography'
    );
  });

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.specimen-card-wrap');
      cards.forEach((card, idx) => {
        const fromX = idx % 2 === 0 ? -96 : 96;
        gsap.fromTo(
          card,
          { x: fromX, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              end: 'top 60%',
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [reducedMotion, activeFilter]);

  return (
    <section
      id="archive"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 border-t border-[#FFBEC3]/12 bg-[#0D0204] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Section Header + Functional Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#FF4757] uppercase">
              01 // ARCHIVE
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#F7F2F2] [text-wrap:balance]">
              Selected <span className="italic text-[#FF4757]">Specimens</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#C4AEB0] leading-relaxed">
              Interactive systems, optical shaders, and botanical algorithms engineered inside the notHuman lab. Select any specimen to inspect notes and live mechanics.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter archive specimens"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#160609]/80 border border-[#FFBEC3]/14 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#A31621] text-[#F7F2F2]'
                      : 'text-[#C4AEB0] hover:text-[#F7F2F2]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {filteredSpecimens.map((specimen) => (
            <SpecimenCard
              key={specimen.id}
              specimen={specimen}
              onSelect={onSelectSpecimen}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
