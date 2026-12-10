import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_ARTWORK, HERO_COPY } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const artworkWrapRef = useRef<HTMLDivElement>(null);
  const scrimLeftRef = useRef<HTMLDivElement>(null);
  const diveVignetteRef = useRef<HTMLDivElement>(null);
  const diveBlackoutRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);
  const telemetryRef = useRef<HTMLDivElement>(null);
  const [videoError, setVideoError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    const buildTimeline = (origin: string, targetScale: number) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=55%',
          pin: true,
          scrub: 0.18,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Clear foreground typography & HUD swiftly as dive starts
      if (foregroundRef.current) {
        tl.to(
          foregroundRef.current,
          {
            y: -44,
            scale: 0.96,
            opacity: 0,
            ease: 'power2.in',
            duration: 0.34,
          },
          0
        );
      }

      if (hudRef.current) {
        tl.to(
          hudRef.current,
          {
            y: -16,
            opacity: 0,
            ease: 'power1.in',
            duration: 0.22,
          },
          0
        );
      }

      if (telemetryRef.current) {
        tl.to(
          telemetryRef.current,
          {
            y: 16,
            opacity: 0,
            ease: 'power1.in',
            duration: 0.22,
          },
          0
        );
      }

      // Lift left scrim briefly so the visor & roses are visible before plunging into darkness
      if (scrimLeftRef.current) {
        tl.to(
          scrimLeftRef.current,
          {
            opacity: 0.12,
            ease: 'power1.out',
            duration: 0.3,
          },
          0
        );
      }

      // Fast camera plunge straight inside the character's head
      if (artworkWrapRef.current) {
        tl.fromTo(
          artworkWrapRef.current,
          {
            scale: 1,
            opacity: 1,
            transformOrigin: origin,
          },
          {
            scale: targetScale,
            transformOrigin: origin,
            ease: 'power2.in',
            duration: 1,
          },
          0
        );

        // Darken the artwork itself as you enter close to the skull/visor
        tl.to(
          artworkWrapRef.current,
          {
            opacity: 0.08,
            ease: 'power2.in',
            duration: 0.55,
          },
          0.42
        );
      }

      // Tight dark tunnel vignette closing in as we get close
      if (diveVignetteRef.current) {
        tl.fromTo(
          diveVignetteRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'power2.in',
            duration: 0.55,
          },
          0.16
        );
      }

      // Full obsidian blackout at peak entry before releasing into Archive
      if (diveBlackoutRef.current) {
        tl.fromTo(
          diveBlackoutRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'power2.in',
            duration: 0.45,
          },
          0.52
        );
      }

      return tl;
    };

    mm.add('(min-width: 1024px)', () => {
      const tl = buildTimeline('65% 43.5%', 5.0);
      return () => tl.kill();
    });

    mm.add('(max-width: 1023px)', () => {
      const tl = buildTimeline('59% 33%', 4.2);
      return () => tl.kill();
    });

    ScrollTrigger.refresh();

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0D0204] flex flex-col justify-between pt-24 sm:pt-28 pb-7 sm:pb-9"
    >
      {/* Background Crimson Radial Stage */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 68% 45%, rgba(163, 22, 33, 0.34) 0%, rgba(110, 13, 20, 0.28) 28%, rgba(26, 4, 7, 0.88) 65%, #0D0204 100%)',
        }}
      />

      {/* Right-anchored Hero Artwork with Scrubbed Dive into Head */}
      <div
        ref={artworkWrapRef}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div className="w-full h-full lg:translate-x-[11.5%]">
          {!reducedMotion && !videoError ? (
            <video
              autoPlay
              muted
              playsInline
              preload="auto"
              poster={HERO_ARTWORK.src}
              aria-label={HERO_ARTWORK.alt}
              onError={() => setVideoError(true)}
              className="w-full h-full object-cover object-[66%_20%] sm:object-[62%_center] lg:object-center opacity-95 sm:opacity-100"
            >
              <source src={HERO_ARTWORK.videoSrc} type="video/mp4" />
            </video>
          ) : !imageError ? (
            <img
              src={HERO_ARTWORK.src}
              alt={HERO_ARTWORK.alt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover object-[66%_20%] sm:object-[62%_center] lg:object-center opacity-95 sm:opacity-100"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-end pr-12 bg-gradient-to-br from-[#1A0407] via-[#6E0D14]/40 to-[#0D0204]">
              <div className="w-80 h-96 rounded-2xl border border-[#FFBEC3]/15 flex flex-col items-center justify-center text-center p-6 glass-surface">
                <span className="font-mono text-xs text-[#C4AEB0] tracking-widest">
                  {HERO_ARTWORK.caption}
                </span>
                <p className="mt-3 text-sm text-[#C4AEB0]">
                  Place hero-figure.jpg inside /public or verify media paths in src/data/content.ts.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Seamless Left-Edge Blend & Contrast Scrims */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-0 w-[34%] bg-gradient-to-r from-[#0D0204] via-[#0D0204]/90 to-transparent"
        />
        <div
          ref={scrimLeftRef}
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D0204] via-[#0D0204]/85 sm:via-[#0D0204]/70 to-transparent lg:w-[58%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D0204] via-transparent to-[#0D0204]/55"
        />
      </div>

      {/* Interior Mind-Chamber Tunnel Vignette (darkens around the head as you approach) */}
      <div
        ref={diveVignetteRef}
        aria-hidden="true"
        className="absolute inset-0 z-[5] pointer-events-none opacity-0"
        style={{
          background:
            'radial-gradient(circle at 65% 43.5%, rgba(13, 2, 4, 0.22) 0%, rgba(13, 2, 4, 0.94) 34%, #0D0204 68%)',
        }}
      />

      {/* Deep Obsidian Interior Blackout at Peak Entry */}
      <div
        ref={diveBlackoutRef}
        aria-hidden="true"
        className="absolute inset-0 z-[6] pointer-events-none bg-[#0D0204] opacity-0"
      />

      {/* Subtle Technical HUD Corner Ticks */}
      <div
        ref={hudRef}
        aria-hidden="true"
        className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10 hidden sm:flex items-center justify-between text-[11px] font-mono tracking-[0.18em] text-[#C4AEB0]/75"
      >
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 border-t border-l border-[#FF4757]/70" />
          <span>NOTHUMAN // LABS &amp; ARCHIVE</span>
        </div>
        <div className="flex items-center gap-3">
          <span>35.6762° N · 139.6503° E</span>
          <span className="inline-block w-2 h-2 border-t border-r border-[#FF4757]/70" />
        </div>
      </div>

      {/* Main Editorial Left Stage */}
      <div
        ref={foregroundRef}
        className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10 my-auto py-10 sm:py-14 will-change-transform"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-[11px] sm:text-xs tracking-[0.22em] text-[#FF4757] uppercase mb-5 sm:mb-6"
          >
            {HERO_COPY.eyebrow}
          </motion.p>

          <h1 className="font-display font-medium tracking-[-0.02em] text-[#F7F2F2] text-[clamp(2.65rem,5.4vw,4.75rem)] leading-[1.03] [text-wrap:balance]">
            {HERO_COPY.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${index === 1 ? 'italic font-normal' : ''}`}
                  initial={reducedMotion ? { opacity: 1, y: 0 } : { y: '108%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: reducedMotion ? 0 : 0.1 + index * 0.11,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: reducedMotion ? 0 : 0.34,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-6 max-w-xl text-base sm:text-lg leading-[1.68] text-[#C4AEB0]"
          >
            {HERO_COPY.subcopy}
          </motion.p>

          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: reducedMotion ? 0 : 0.44,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <MagneticButton
              onClick={() => onNavigate('archive')}
              className="group px-6 py-3.5 rounded-full bg-[#A31621] hover:bg-[#FF4757] text-[#F7F2F2] text-sm font-medium tracking-wide border border-[#FFBEC3]/25 transition-all duration-200 shadow-[0_0_32px_rgba(163,22,33,0.48)] hover:shadow-[0_0_40px_rgba(255,71,87,0.5)] gap-2.5"
            >
              <span>{HERO_COPY.primaryCta}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => onNavigate('logs')}
              className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#FFBEC3]/18 bg-[#160609]/60 backdrop-blur-md text-sm font-medium text-[#F7F2F2] hover:border-[#FF4757]/55 hover:bg-[#6E0D14]/35 transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <span>{HERO_COPY.secondaryCta}</span>
              <ArrowDownRight className="w-4 h-4 text-[#C4AEB0] group-hover:text-[#FF4757] transition-colors" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Telemetry Strip */}
      <div
        ref={telemetryRef}
        className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10"
      >
        <div className="pt-4 border-t border-[#FFBEC3]/14 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono tracking-[0.16em] text-[#C4AEB0]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-2 text-[#F7F2F2]">
              <span aria-hidden="true" className="text-[#FF4757]">
                ◆
              </span>
              {HERO_COPY.telemetry[0]}
            </span>
            <span aria-hidden="true" className="text-[#FFBEC3]/25">
              /
            </span>
            <span>{HERO_COPY.telemetry[1]}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('archive')}
            className="inline-flex items-center gap-2 hover:text-[#FF4757] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{HERO_COPY.telemetry[2]}</span>
            <span aria-hidden="true" className="text-[#FF4757]">
              ↓
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
