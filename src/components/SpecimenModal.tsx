import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Code2, X } from 'lucide-react';
import { Specimen } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SpecimenVisual } from './SpecimenVisual';

interface SpecimenModalProps {
  specimen: Specimen | null;
  onClose: () => void;
}

export function SpecimenModal({ specimen, onClose }: SpecimenModalProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!specimen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [specimen, onClose]);

  return (
    <AnimatePresence>
      {specimen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="specimen-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-end sm:p-4 lg:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.24 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#070102]/80 backdrop-blur-sm"
          />

          {/* Animated Drawer / Modal Panel */}
          <motion.div
            data-lenis-prevent
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, x: 40, scale: 0.98 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 32, scale: 0.98 }}
            transition={
              reducedMotion
                ? { duration: 0.01 }
                : { type: 'spring', stiffness: 320, damping: 32 }
            }
            className="relative z-10 w-full max-w-2xl h-full sm:h-auto sm:max-h-[90vh] overflow-y-auto rounded-none sm:rounded-2xl bg-[#140407]/95 backdrop-blur-xl border border-[#FFBEC3]/18 shadow-[0_24px_80px_rgba(0,0,0,0.8)] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              {/* Top Header */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#FFBEC3]/14">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#C4AEB0]">
                    <span className="text-[#FF4757]">{specimen.index}</span>
                    <span aria-hidden="true" className="text-[#FFBEC3]/25">
                      /
                    </span>
                    <span>{specimen.category}</span>
                    <span aria-hidden="true" className="text-[#FFBEC3]/25">
                      ·
                    </span>
                    <span>{specimen.year}</span>
                  </div>
                  <h2
                    id="specimen-modal-title"
                    className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#F7F2F2]"
                  >
                    {specimen.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close specimen details"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#FFBEC3]/18 text-[#C4AEB0] hover:text-[#F7F2F2] hover:border-[#FF4757] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Interactive Visual Stage */}
              <div className="mt-6">
                <SpecimenVisual
                  type={specimen.visualType}
                  interactive
                  className="h-56 sm:h-64 w-full cursor-crosshair"
                />
                <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-[#C4AEB0]/70">
                  INTERACTIVE STAGE — MOVE CURSOR ACROSS SPECIMEN TO PERTURB FIELD
                </p>
              </div>

              {/* Metrics Strip */}
              <div className="mt-6 grid grid-cols-3 gap-4 py-4 border-y border-[#FFBEC3]/12">
                {specimen.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#C4AEB0]/75">
                      {metric.label}
                    </div>
                    <div className="mt-1 font-mono text-sm sm:text-base font-medium text-[#F7F2F2]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Architectural Description & Observations */}
              <div className="mt-6 space-y-5">
                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF4757]">
                    Study Overview
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-[1.7] text-[#F7F2F2]/90">
                    {specimen.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#FF4757]">
                    Lab Observations
                  </h3>
                  <ul className="mt-2.5 space-y-2.5">
                    {specimen.observations.map((obs) => (
                      <li
                        key={obs}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#C4AEB0]"
                      >
                        <span aria-hidden="true" className="text-[#FF4757] mt-1 font-mono text-xs">
                          ◆
                        </span>
                        <span>{obs}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mediums as clean inline metadata */}
                <div className="pt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#C4AEB0]">
                  <span className="text-[#C4AEB0]/60 uppercase tracking-wider">Mediums:</span>
                  {specimen.mediums.map((m, i) => (
                    <React.Fragment key={m}>
                      <span className="text-[#F7F2F2]">{m}</span>
                      {i < specimen.mediums.length - 1 && (
                        <span aria-hidden="true" className="text-[#FF4757]/60">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 pt-5 border-t border-[#FFBEC3]/14 flex flex-wrap items-center justify-between gap-3">
              <a
                href={specimen.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#FFBEC3]/18 text-xs font-mono uppercase tracking-[0.14em] text-[#C4AEB0] hover:text-[#F7F2F2] hover:border-[#FFBEC3]/40 transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Inspect Source</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A31621] hover:bg-[#FF4757] text-xs font-mono uppercase tracking-[0.14em] text-[#F7F2F2] transition-colors"
              >
                <span>Return to Archive</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
