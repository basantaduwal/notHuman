import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MANIFESTO_TEXT } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const EMPHASIS_WORDS = new Set([
  'discipline,',
  'beauty,',
  'curiosity,',
  'feeling.',
  'notHuman',
  'wild',
  'grow',
]);

export function ManifestoReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const words = useMemo(() => MANIFESTO_TEXT.split(' '), []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const wordEls = gsap.utils.toArray<HTMLElement>('.manifesto-word');
      gsap.fromTo(
        wordEls,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative z-10 py-28 sm:py-40 border-t border-[#FFBEC3]/12 bg-gradient-to-b from-[#0D0204] via-[#1A0407]/75 to-[#0D0204]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Editorial Marker */}
          <div className="lg:col-span-3 lg:sticky lg:top-28">
            <p className="font-mono text-xs tracking-[0.2em] text-[#FF4757] uppercase">
              02 // THESIS
            </p>
            <p className="mt-3 text-xs sm:text-sm text-[#C4AEB0] leading-relaxed max-w-xs">
              A design philosophy built on the tension between structural rigor and untamed organic warmth.
            </p>
          </div>

          {/* Right Scrubbed Word-by-Word Statement */}
          <div className="lg:col-span-9">
            <blockquote className="font-display font-normal text-[clamp(1.85rem,3.6vw,3.35rem)] leading-[1.24] tracking-[-0.015em] text-[#F7F2F2]">
              {words.map((word, index) => {
                const isEmphasized = EMPHASIS_WORDS.has(word);
                return (
                  <React.Fragment key={`${word}-${index}`}>
                    <span
                      className={`manifesto-word inline-block transition-opacity ${
                        reducedMotion ? 'opacity-100' : 'opacity-20'
                      } ${
                        isEmphasized
                          ? 'italic text-[#FF4757] font-medium'
                          : 'text-[#F7F2F2]'
                      }`}
                    >
                      {word}
                    </span>{' '}
                  </React.Fragment>
                );
              })}
            </blockquote>

            <div className="mt-10 pt-6 border-t border-[#FFBEC3]/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.16em] text-[#C4AEB0]/80">
              <span>SYNTHESIS PRINCIPLE — 01</span>
              <span>PRECISION × VULNERABILITY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
