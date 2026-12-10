import React, { useMemo, useState } from 'react';
import { SpecimenVisualType } from '../data/content';

interface SpecimenVisualProps {
  type: SpecimenVisualType;
  interactive?: boolean;
  className?: string;
}

export function SpecimenVisual({
  type,
  interactive = false,
  className = '',
}: SpecimenVisualProps) {
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    setPointer({ x, y });
  };

  const phyllotaxisPoints = useMemo(() => {
    const goldenAngle = 137.508 * (Math.PI / 180);
    const total = 150;
    const shift = interactive ? (pointer.x - 0.5) * 0.12 : 0;
    return Array.from({ length: total }, (_, i) => {
      const r = 7.2 * Math.sqrt(i);
      const theta = i * (goldenAngle + shift);
      const x = 180 + r * Math.cos(theta);
      const y = 110 + r * Math.sin(theta);
      const size = 1.1 + (i / total) * 2.4;
      const isHighlight = i % 11 === 0 || i > total - 18;
      return { x, y, size, isHighlight, key: i };
    });
  }, [interactive, pointer.x]);

  const waveformPaths = useMemo(() => {
    const layers = 7;
    const ampShift = interactive ? (pointer.y - 0.5) * 28 : 0;
    const phaseShift = interactive ? (pointer.x - 0.5) * 2.2 : 0;

    return Array.from({ length: layers }, (_, layerIdx) => {
      const points: string[] = [];
      const freq = 0.022 + layerIdx * 0.004;
      const amp = 18 + layerIdx * 5 + ampShift * (layerIdx % 2 === 0 ? 1 : -0.6);
      for (let x = 0; x <= 360; x += 10) {
        const damping = Math.exp(-Math.abs(x - 180) * 0.0055);
        const y =
          110 +
          Math.sin(x * freq + layerIdx * 0.55 + phaseShift) * amp * damping;
        points.push(`${x === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      return {
        d: points.join(' '),
        opacity: 0.25 + (layerIdx / layers) * 0.65,
        stroke: layerIdx === 3 || layerIdx === 5 ? '#FF4757' : '#F7F2F2',
        key: layerIdx,
      };
    });
  }, [interactive, pointer.x, pointer.y]);

  const resonanceRings = useMemo(() => {
    const cx = interactive ? 180 + (pointer.x - 0.5) * 32 : 180;
    const cy = interactive ? 110 + (pointer.y - 0.5) * 22 : 110;
    return Array.from({ length: 8 }, (_, idx) => ({
      cx,
      cy,
      r: 16 + idx * 14,
      active: idx === 2 || idx === 5,
      opacity: 0.16 + (1 - idx / 8) * 0.45,
      key: idx,
    }));
  }, [interactive, pointer.x, pointer.y]);

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => interactive && setPointer({ x: 0.5, y: 0.5 })}
      className={`relative overflow-hidden bg-[#120305] border border-[#FFBEC3]/12 rounded-xl select-none ${className}`}
    >
      {/* Subtle Blueprint Grid Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,190,195,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,190,195,0.08) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {type === 'phyllotaxis' && (
        <svg viewBox="0 0 360 220" className="w-full h-full block" aria-hidden="true">
          <circle
            cx="180"
            cy="110"
            r="84"
            fill="none"
            stroke="#FFBEC3"
            strokeOpacity="0.14"
            strokeDasharray="3 4"
          />
          <line x1="180" y1="12" x2="180" y2="208" stroke="#FFBEC3" strokeOpacity="0.12" />
          <line x1="60" y1="110" x2="300" y2="110" stroke="#FFBEC3" strokeOpacity="0.12" />
          {phyllotaxisPoints.map((pt) => (
            <circle
              key={pt.key}
              cx={pt.x}
              cy={pt.y}
              r={pt.size}
              fill={pt.isHighlight ? '#FF4757' : '#F7F2F2'}
              fillOpacity={pt.isHighlight ? 0.88 : 0.45}
            />
          ))}
        </svg>
      )}

      {type === 'waveform' && (
        <svg viewBox="0 0 360 220" className="w-full h-full block" aria-hidden="true">
          <line x1="0" y1="110" x2="360" y2="110" stroke="#FFBEC3" strokeOpacity="0.14" />
          {waveformPaths.map((wave) => (
            <path
              key={wave.key}
              d={wave.d}
              fill="none"
              stroke={wave.stroke}
              strokeOpacity={wave.opacity}
              strokeWidth={wave.stroke === '#FF4757' ? '1.35' : '0.9'}
            />
          ))}
        </svg>
      )}

      {type === 'vascular' && (
        <svg viewBox="0 0 360 220" className="w-full h-full block" aria-hidden="true">
          <g strokeLinecap="round" fill="none">
            {/* Orthogonal circuit trunks */}
            <path
              d="M40 190 L120 190 L150 160 L150 112"
              stroke="#C4AEB0"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path
              d="M320 190 L240 190 L210 160 L210 120"
              stroke="#C4AEB0"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path
              d="M180 206 L180 125"
              stroke="#F7F2F2"
              strokeOpacity="0.7"
              strokeWidth="1.8"
            />
            {/* Organic branching rose capillaries */}
            <path
              d="M180 125 C178 96, 145 78, 122 52 C112 40, 102 36, 94 42"
              stroke="#FF4757"
              strokeWidth="1.4"
            />
            <path
              d="M180 125 C186 92, 214 70, 242 46 C252 38, 266 36, 272 44"
              stroke="#FF4757"
              strokeWidth="1.4"
            />
            <path
              d="M150 112 C136 98, 108 98, 86 84"
              stroke="#A31621"
              strokeWidth="1.2"
            />
            <path
              d="M210 120 C228 104, 256 102, 278 86"
              stroke="#A31621"
              strokeWidth="1.2"
            />
            <path
              d="M180 100 C180 74, 174 52, 180 30"
              stroke="#FF4757"
              strokeWidth="1.6"
            />
            {/* Terminal bloom nodes */}
            <circle cx="180" cy="30" r="4.5" fill="#FF4757" />
            <circle cx="94" cy="42" r="3.5" fill="#FF4757" />
            <circle cx="272" cy="44" r="3.5" fill="#FF4757" />
            <circle cx="86" cy="84" r="2.8" fill="#F7F2F2" fillOpacity="0.7" />
            <circle cx="278" cy="86" r="2.8" fill="#F7F2F2" fillOpacity="0.7" />
            <circle cx="180" cy="125" r="3.5" fill="#F7F2F2" />
          </g>
        </svg>
      )}

      {type === 'refraction' && (
        <div className="w-full h-full min-h-[160px] relative flex items-center justify-center">
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${pointer.x * 100}% ${pointer.y * 100}%, rgba(255,71,87,0.34) 0%, rgba(163,22,33,0.28) 32%, rgba(26,4,7,0.85) 75%)`,
            }}
          />
          <svg viewBox="0 0 360 220" className="w-full h-full block relative z-10" aria-hidden="true">
            <defs>
              <linearGradient id="chromePlate" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F7F2F2" stopOpacity="0.75" />
                <stop offset="48%" stopColor="#C4AEB0" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#FF4757" stopOpacity="0.45" />
              </linearGradient>
            </defs>
            <polygon
              points="115,40 245,40 275,180 85,180"
              fill="url(#chromePlate)"
              fillOpacity="0.16"
              stroke="#F7F2F2"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <ellipse
              cx={180 + (pointer.x - 0.5) * 40}
              cy={110 + (pointer.y - 0.5) * 24}
              rx="64"
              ry="26"
              fill="none"
              stroke="#FF4757"
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
            <line
              x1="75"
              y1="110"
              x2="285"
              y2="110"
              stroke="#FFBEC3"
              strokeOpacity="0.22"
              strokeDasharray="4 4"
            />
          </svg>
        </div>
      )}

      {type === 'typography' && (
        <div className="w-full h-full min-h-[160px] flex flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#C4AEB0]/75">
            <span>AG // MASK_CHOREOGRAPHY</span>
            <span>600 · ITALIC</span>
          </div>
          <div className="my-auto py-3 border-y border-[#FFBEC3]/14 flex items-baseline justify-between gap-4">
            <span className="font-display italic text-4xl sm:text-5xl text-[#F7F2F2] leading-none">
              Bloom
            </span>
            <span className="font-mono text-xs text-[#FF4757]">0.16, 1, 0.3, 1</span>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#C4AEB0]/70">
            <span>BASELINE GRID: 8PX</span>
            <span>OPTICAL +0.01EM</span>
          </div>
        </div>
      )}

      {type === 'resonance' && (
        <svg viewBox="0 0 360 220" className="w-full h-full block" aria-hidden="true">
          {resonanceRings.map((ring) => (
            <circle
              key={ring.key}
              cx={ring.cx}
              cy={ring.cy}
              r={ring.r}
              fill="none"
              stroke={ring.active ? '#FF4757' : '#F7F2F2'}
              strokeOpacity={ring.opacity}
              strokeWidth={ring.active ? '1.3' : '0.8'}
              strokeDasharray={ring.key % 2 === 1 ? '2 4' : undefined}
            />
          ))}
          <circle
            cx={resonanceRings[0].cx}
            cy={resonanceRings[0].cy}
            r="3"
            fill="#FF4757"
          />
        </svg>
      )}
    </div>
  );
}
