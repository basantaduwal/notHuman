import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  strength = 0.28,
  ariaLabel,
  type = 'button',
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 20, mass: 0.5 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const handlePointerMove = (e) => {
    if (reducedMotion || !ref.current || e.pointerType === 'touch') return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={reducedMotion ? undefined : { x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          onClick={onClick}
          className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 ${className}`}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          aria-label={ariaLabel}
          onClick={onClick}
          className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
