import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function AmbientCanvas() {
  const canvasRef = useRef(null);
  const bloomRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.25);

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      targetX: width * 0.5,
      targetY: height * 0.5,
      visible: false,
    };

    const particleCount = width < 768 ? 16 : 30;
    const particles = Array.from({ length: particleCount }, (_, idx) => {
      const tint = idx % 7 === 0 ? 'ivory' : idx % 3 === 0 ? 'rose' : 'crimson';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -(0.12 + Math.random() * 0.24),
        radius: 1.0 + Math.random() * 1.7,
        alpha: 0.18 + Math.random() * 0.38,
        phase: Math.random() * Math.PI * 2,
        tint,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      if (!pointer.visible) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.visible = true;
        if (bloomRef.current) {
          bloomRef.current.style.opacity = '1';
        }
      }
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
    };

    const handlePointerLeave = () => {
      pointer.visible = false;
      if (bloomRef.current) {
        bloomRef.current.style.opacity = '0';
      }
    };

    resize();

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.visible) {
        pointer.x += (pointer.targetX - pointer.x) * 0.18;
        pointer.y += (pointer.targetY - pointer.y) * 0.18;

        if (bloomRef.current) {
          bloomRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx + Math.sin(time * 0.0006 + p.phase) * 0.12;
          p.y += p.vy;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const flicker = reducedMotion
          ? 1
          : 0.72 + 0.28 * Math.sin(time * 0.0014 + p.phase);
        const alpha = p.alpha * flicker;

        if (p.tint === 'ivory') {
          ctx.fillStyle = `rgba(247, 242, 242, ${alpha * 0.72})`;
        } else if (p.tint === 'rose') {
          ctx.fillStyle = `rgba(255, 71, 87, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(163, 22, 33, ${alpha * 1.15})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reducedMotion) {
      drawFrame(0);
    } else {
      const renderLoop = (time) => {
        if (!document.hidden) {
          drawFrame(time);
        }
        animationFrameId = window.requestAnimationFrame(renderLoop);
      };
      animationFrameId = window.requestAnimationFrame(renderLoop);
    }

    window.addEventListener('resize', resize, { passive: true });
    if (!reducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', handlePointerLeave);
    }

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [reducedMotion]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none"
      />
      {!reducedMotion && (
        <div
          ref={bloomRef}
          aria-hidden="true"
          className="fixed top-0 left-0 z-30 pointer-events-none w-[340px] h-[340px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
          style={{
            transform: 'translate3d(-50vw, -50vh, 0) translate(-50%, -50%)',
            background:
              'radial-gradient(circle, rgba(255, 71, 87, 0.14) 0%, rgba(163, 22, 33, 0.08) 38%, rgba(110, 13, 20, 0.03) 58%, transparent 74%)',
          }}
        />
      )}
    </>
  );
}
