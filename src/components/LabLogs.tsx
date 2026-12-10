import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { LAB_LOGS, LabLog } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface LabLogsProps {
  onModalChange?: (isOpen: boolean) => void;
}

export function LabLogs({ onModalChange }: LabLogsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeLogIndex, setActiveLogIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();

  const activeLog: LabLog | null =
    activeLogIndex !== null ? LAB_LOGS[activeLogIndex] ?? null : null;

  useEffect(() => {
    onModalChange?.(activeLog !== null);
  }, [activeLog, onModalChange]);

  useEffect(() => {
    if (!activeLog) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLogIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveLogIndex((prev) =>
          prev === null ? null : (prev + 1) % LAB_LOGS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveLogIndex((prev) =>
          prev === null ? null : (prev - 1 + LAB_LOGS.length) % LAB_LOGS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLog]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.lab-log-row', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="logs"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 border-t border-[#FFBEC3]/12 bg-[#0D0204]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#FF4757] uppercase">
              03 // LOGS
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#F7F2F2] [text-wrap:balance]">
              Field Notes &amp; <span className="italic text-[#FF4757]">Essays</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#C4AEB0] leading-relaxed">
            Dispatches on motion architecture, darkroom color calibration, and botanical algorithms. Select an entry to open the reader.
          </p>
        </div>

        {/* Interactive Editorial List */}
        <div className="border-t border-[#FFBEC3]/14">
          {LAB_LOGS.map((log, idx) => (
            <button
              key={log.id}
              type="button"
              onClick={() => setActiveLogIndex(idx)}
              className="lab-log-row group relative w-full text-left py-7 sm:py-9 border-b border-[#FFBEC3]/14 transition-colors hover:bg-[#1A0407]/45 px-2 sm:px-4 cursor-pointer"
            >
              {/* Expanding Crimson Accent Line on Hover */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-px bg-[#FF4757] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline">
                {/* Monospace Date & Index */}
                <div className="lg:col-span-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-[0.14em] text-[#C4AEB0]">
                  <span className="text-[#FF4757]">{log.index}</span>
                  <span aria-hidden="true" className="text-[#FFBEC3]/25">
                    /
                  </span>
                  <span>{log.date}</span>
                </div>

                {/* Title & Excerpt */}
                <div className="lg:col-span-6">
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F7F2F2] group-hover:text-white transition-colors">
                    {log.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#C4AEB0] leading-relaxed max-w-2xl">
                    {log.excerpt}
                  </p>
                </div>

                {/* Topic, Read Time & Action */}
                <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-4 font-mono text-[11px] tracking-[0.14em] text-[#C4AEB0]">
                  <div className="flex items-center gap-2">
                    <span className="hidden sm:inline">{log.topic}</span>
                    <span aria-hidden="true" className="hidden sm:inline text-[#FFBEC3]/25">
                      ·
                    </span>
                    <span>{log.readTime}</span>
                  </div>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#FFBEC3]/16 group-hover:border-[#FF4757] group-hover:text-[#FF4757] transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal Reader View — Preserves Exact Scroll Position */}
      <AnimatePresence>
        {activeLog && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="log-reader-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.22 }}
              onClick={() => setActiveLogIndex(null)}
              className="fixed inset-0 bg-[#070102]/82 backdrop-blur-sm"
            />

            <motion.article
              data-lenis-prevent
              initial={
                reducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.985 }
              }
              transition={
                reducedMotion
                  ? { duration: 0.01 }
                  : { type: 'spring', stiffness: 310, damping: 32 }
              }
              className="relative z-10 w-full max-w-3xl h-full sm:h-auto sm:max-h-[88vh] overflow-y-auto rounded-none sm:rounded-2xl bg-[#140407]/95 backdrop-blur-xl border border-[#FFBEC3]/18 shadow-[0_24px_80px_rgba(0,0,0,0.85)] p-6 sm:p-10"
            >
              {/* Reader Top Bar */}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#FFBEC3]/14">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#C4AEB0]">
                  <span className="text-[#FF4757]">{activeLog.index}</span>
                  <span aria-hidden="true" className="text-[#FFBEC3]/25">
                    /
                  </span>
                  <span>{activeLog.date}</span>
                  <span aria-hidden="true" className="text-[#FFBEC3]/25">
                    ·
                  </span>
                  <span>{activeLog.readTime}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveLogIndex(null)}
                  aria-label="Close reader"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#FFBEC3]/18 text-[#C4AEB0] hover:text-[#F7F2F2] hover:border-[#FF4757] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Reader Content */}
              <div className="mt-8">
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#C4AEB0]">
                  {activeLog.topic}
                </p>
                <h2
                  id="log-reader-title"
                  className="mt-3 font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#F7F2F2] [text-wrap:balance]"
                >
                  {activeLog.title}
                </h2>

                <blockquote className="mt-6 py-4 border-y border-[#FFBEC3]/14 font-display italic text-xl sm:text-2xl text-[#FFBEC3]/90 leading-snug">
                  “{activeLog.epigraph}”
                </blockquote>

                <div className="mt-7 space-y-5 text-base leading-[1.75] text-[#F7F2F2]/88">
                  {activeLog.body.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Reader Pagination */}
              <div className="mt-10 pt-5 border-t border-[#FFBEC3]/14 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveLogIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + LAB_LOGS.length) % LAB_LOGS.length
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FFBEC3]/18 text-xs font-mono uppercase tracking-[0.12em] text-[#C4AEB0] hover:text-[#F7F2F2] hover:border-[#FF4757]/50 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous Entry</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveLogIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % LAB_LOGS.length
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FFBEC3]/18 text-xs font-mono uppercase tracking-[0.12em] text-[#C4AEB0] hover:text-[#F7F2F2] hover:border-[#FF4757]/50 transition-colors"
                >
                  <span>Next Entry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
