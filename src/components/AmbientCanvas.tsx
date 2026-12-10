import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  tint: 'crimson' | 'rose' | 'ivory';
}

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: width * 0.65,
      y: height * 0.42,
      targetX: width * 0.65,
      targetY: height * 0.42,
    };

    const particleCount = width < 768 ? 22 : 42;
    const particles: Particle[] = Array.from({ length: particleCount }, (_, idx) => {
      const tint: Particle['tint'] =
        idx % 7 === 0 ? 'ivory' : idx % 3 === 0 ? 'rose' : 'crimson';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -(0.12 + Math.random() * 0.28),
        radius: 0.9 + Math.random() * 1.9,
        alpha: 0.16 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        tint,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
    };

    resize();

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor bloom interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      // Soft organic crimson wave glow following pointer subtly
      const bloomRadius = Math.max(width, height) * 0.44;
      const bloom = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        bloomRadius
      );
      bloom.addColorStop(0, 'rgba(163, 22, 33, 0.13)');
      bloom.addColorStop(0.45, 'rgba(110, 13, 20, 0.06)');
      bloom.addColorStop(1, 'rgba(13, 2, 4, 0)');
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, width, height);

      // Slow organic ambient wave ribbon across lower atmosphere
      ctx.beginPath();
      const waveBaseY = height * 0.78;
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 64) {
        const yOffset =
          Math.sin(x * 0.0028 + time * 0.00045) * 26 +
          Math.cos(x * 0.0014 - time * 0.0003) * 18;
        ctx.lineTo(x, waveBaseY + yOffset);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      const waveGrad = ctx.createLinearGradient(0, waveBaseY - 40, 0, height);
      waveGrad.addColorStop(0, 'rgba(110, 13, 20, 0.07)');
      waveGrad.addColorStop(1, 'rgba(13, 2, 4, 0)');
      ctx.fillStyle = waveGrad;
      ctx.fill();

      // Floating crimson dust motes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx + Math.sin(time * 0.0006 + p.phase) * 0.14;
          p.y += p.vy;

          // Subtle cursor repulsion/drift
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 28000 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 167) * 0.25;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }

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
          ctx.fillStyle = `rgba(247, 242, 242, ${alpha * 0.75})`;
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
      const renderLoop = (time: number) => {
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
    }

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none"
    />
  );
}
