import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './hooks/useReducedMotion';
import { AmbientCanvas } from './components/AmbientCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ArchiveGrid } from './components/ArchiveGrid';
import { SpecimenModal } from './components/SpecimenModal';
import { ManifestoReveal } from './components/ManifestoReveal';
import { LabLogs } from './components/LabLogs';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  const [selectedSpecimen, setSelectedSpecimen] = useState(null);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    const isModalOpen = selectedSpecimen !== null || isLogModalOpen;
    if (lenis) {
      if (isModalOpen) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lenis, selectedSpecimen, isLogModalOpen]);

  const handleNavigate = useCallback(
    (sectionId) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      if (lenis && !reducedMotion) {
        lenis.scrollTo(target, { offset: -12 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [lenis, reducedMotion]
  );

  const handleScrollTop = useCallback(() => {
    if (lenis && !reducedMotion) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [lenis, reducedMotion]);

  return (
    <div className="relative min-h-screen bg-[#0D0204] text-[#F7F2F2]">
      <AmbientCanvas />
      <Navbar onNavigate={handleNavigate} />

      <main>
        <Hero onNavigate={handleNavigate} />
        <ArchiveGrid onSelectSpecimen={setSelectedSpecimen} />
        <ManifestoReveal />
        <LabLogs onModalChange={setIsLogModalOpen} />
      </main>

      <Footer onScrollTop={handleScrollTop} onNavigate={handleNavigate} />

      <SpecimenModal
        specimen={selectedSpecimen}
        onClose={() => setSelectedSpecimen(null)}
      />
    </div>
  );
}

export default function App() {
  const lenisRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const update = (time) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, [reducedMotion]);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: reducedMotion ? 1 : 0.1,
        smoothWheel: !reducedMotion,
        wheelMultiplier: 1.05,
        touchMultiplier: 1.5,
      }}
    >
      <AppContent />
    </ReactLenis>
  );
}
