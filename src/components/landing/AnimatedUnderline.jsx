import React from 'react';
import { motion } from 'framer-motion';

/**
 * A hand-drawn-style glowing underline that draws itself from the
 * left and finishes at the bottom-right tip — matching the reference swoosh.
 *
 * The stroke is animated via SVG pathLength (0 -> 1) so the line literally
 * "draws" along its path. A blurred duplicate underneath provides the glow.
 */
export default function AnimatedUnderline({
  className = '',
  duration = 1.6,
  delay = 0.3,
  color = '#ffffff',
  strokeWidth = 3,
}) {
  // viewBox path: starts mid-left, sweeps right with a gentle dip,
  // curls back through the middle, then dives down to the bottom-right.
  const d =
    'M8 34 ' +
    'C 70 14, 150 14, 232 26 ' +
    'C 286 34, 300 50, 252 56 ' +
    'C 196 63, 96 58, 150 40 ' +
    'C 196 25, 268 40, 300 70';

  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration, delay, ease: 'easeInOut' },
        opacity: { duration: 0.2, delay },
      },
    },
  };

  return (
    <svg
      viewBox="0 0 310 80"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id="underline-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Glow layer */}
      <motion.path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth + 2}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#underline-glow)"
        opacity={0.6}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={draw}
      />

      {/* Crisp line on top */}
      <motion.path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={draw}
      />
    </svg>
  );
}
